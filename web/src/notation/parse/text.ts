/**
 * 简谱文本 DSL 解析器（纯 TS，禁止 import React）。
 *
 * 语法参考 jianpu-ly README 与 jpFun grammar.md（调研 §四），本项目取子集：
 *
 *   头部：`1=C 4/4 tempo=90`   （调号 / 拍号 / 速度，空格分隔）
 *   音符：`5` 中音 sol；`5'` 高八度；`5''` 高两个八度；`5,` 低八度；`5,,` 低两个八度
 *         `#4` `b7` `n3`        临时升/降/还原
 *         `5-` 二分；`5---` 全音符（增时线）；`5.` 附点；`5..` 双附点
 *         `5/` 八分；`5//` 十六分；`5///` 三十二分（减时线）
 *         `0` 四分休止；`0/` 八分休止；`0-` 二分休止（增时线写法）
 *   发音：`5!` 顿音(▼)；`5^` 保持音(-)；`5>` 重音(>)；`5~` 换气(v)
 *   歌词：行首 `L: 一 二 三` 下一小节起逐字对齐音符
 *   小节：`|` 分隔；`|]` 终止线；`||` 双小节线；`|: ` 反复起；`:|` 反复止；`:||:` 双向反复
 *
 * 解析产物 = 冻结契约 JianpuScoreModel（src/types/notation.ts）。
 */

import type {
  JianpuBarline,
  JianpuMeasure,
  JianpuNote,
  JianpuRest,
  JianpuScoreModel,
  JianpuVoice,
} from '@/types/notation'

/** 解析失败的具体位置与原因 */
export interface JianpuParseError {
  line: number
  message: string
}

/** 解析结果：成功带 model，失败带错误列表 */
export type JianpuParseResult =
  { ok: true; model: JianpuScoreModel } | { ok: false; errors: JianpuParseError[] }

/** 音符词法中间态 */
interface NoteTokenParts {
  pitch: number | null // null = 休止（'0'）
  octave: number
  accidental?: '#' | 'b' | 'n'
  augmentLines: number // 增时线个数
  shortenLines: number // 减时线个数
  dots: number
  articulation: ('staccato' | 'tenuto' | 'accent' | 'breath')[]
}

/** 词法：把一个音符 token 拆成结构化片段 */
function tokenizeNote(token: string): NoteTokenParts | null {
  const parts: NoteTokenParts = {
    pitch: null,
    octave: 0,
    augmentLines: 0,
    shortenLines: 0,
    dots: 0,
    articulation: [],
  }
  let rest = token

  // 发音记号尾缀（可叠加，顺序任意，但都取最后一个字符段）
  for (;;) {
    if (rest.endsWith('!')) {
      parts.articulation.push('staccato')
      rest = rest.slice(0, -1)
    } else if (rest.endsWith('^')) {
      parts.articulation.push('tenuto')
      rest = rest.slice(0, -1)
    } else if (rest.endsWith('>')) {
      parts.articulation.push('accent')
      rest = rest.slice(0, -1)
    } else if (rest.endsWith('~')) {
      parts.articulation.push('breath')
      rest = rest.slice(0, -1)
    } else {
      break
    }
  }

  // 附点（句点在尾部，减时线/增时线之前不与它们混合书写）
  while (rest.endsWith('.')) {
    parts.dots += 1
    rest = rest.slice(0, -1)
  }

  // 减时线（斜杠）与增时线（短横线）
  const slashMatch = rest.match(/\/+$/)
  if (slashMatch !== null && slashMatch[0] !== undefined) {
    parts.shortenLines = slashMatch[0].length
    rest = rest.slice(0, rest.length - slashMatch[0].length)
  }
  const dashMatch = rest.match(/-+$/)
  if (dashMatch !== null && dashMatch[0] !== undefined) {
    parts.augmentLines = dashMatch[0].length
    rest = rest.slice(0, rest.length - dashMatch[0].length)
  }

  // 八度点（撇号 = 高音，逗号 = 低音，可叠多个）
  const octaveMatch = rest.match(/('+|,+)/)
  if (octaveMatch !== null && octaveMatch[1] !== undefined) {
    const marks: string = octaveMatch[1]
    parts.octave = marks.startsWith("'") ? marks.length : -marks.length
    rest = rest.slice(0, rest.length - marks.length)
  }

  // 变音记号前缀
  if (rest.startsWith('#')) {
    parts.accidental = '#'
    rest = rest.slice(1)
  } else if (rest.startsWith('b') && rest.length >= 2 && /^[1-7]$/.test(rest.slice(1))) {
    parts.accidental = 'b'
    rest = rest.slice(1)
  } else if (rest.startsWith('n') && rest.length >= 2 && /^[1-7]$/.test(rest.slice(1))) {
    parts.accidental = 'n'
    rest = rest.slice(1)
  }

  // 音级或休止
  if (rest === '0') {
    parts.pitch = null
    return parts
  }
  if (/^[1-7]$/.test(rest)) {
    parts.pitch = Number(rest)
    return parts
  }
  return null
}

/** 时值换算：增时线每条 +1（四分），减时线每条 ÷2；附点倍率在 model 层记 dots */
function tokenDuration(parts: NoteTokenParts): number {
  let duration = 1
  duration *= Math.pow(2, parts.augmentLines)
  duration /= Math.pow(2, parts.shortenLines)
  return duration
}

/** 基础单声部小节状态机 */
class VoiceParser {
  measures: JianpuMeasure[] = []
  current: JianpuMeasure = { items: [] }
  pendingLyrics: string[] = []
  lyricCursor = 0

  finishMeasure(barline: JianpuBarline): void {
    this.current.barline = barline
    this.measures.push(this.current)
    this.current = { items: [] }
  }

  addToken(token: string, line: number, errors: JianpuParseError[]): void {
    // 独立增时线 token（'-' / '--'）：延长前一个音符/休止符（B3 增时线写在音符右边）
    if (/^-+$/.test(token)) {
      const last = this.current.items[this.current.items.length - 1]
      if (last === undefined) {
        errors.push({ line, message: '增时线「-」前面没有音符' })
        return
      }
      last.duration += token.length
      return
    }
    const parts = tokenizeNote(token)
    if (parts === null) {
      errors.push({ line, message: `无法识别的音符「${token}」` })
      return
    }
    const duration = tokenDuration(parts)
    if (parts.pitch === null) {
      const rest: JianpuRest = { kind: 'rest', duration, dots: parts.dots }
      this.current.items.push(rest)
      return
    }
    const note: JianpuNote = {
      kind: 'note',
      pitch: parts.pitch,
      octave: parts.octave,
      duration,
      dots: parts.dots,
    }
    if (parts.accidental !== undefined) note.accidental = parts.accidental
    if (parts.articulation.length > 0) note.articulation = parts.articulation
    // 歌词逐字对齐音符（B12：一字一音；休止符跳过不占字）
    const lyric = this.pendingLyrics[this.lyricCursor]
    if (lyric !== undefined) {
      note.lyric = lyric
      this.lyricCursor += 1
    }
    this.current.items.push(note)
  }
}

/** 小节线 token → barline 种类 */
function barlineOf(token: string): JianpuBarline | null {
  switch (token) {
    case '|':
      return 'single'
    case '|]':
      return 'end'
    case '||':
      return 'double'
    case '|:':
      return 'repeat-start'
    case ':|':
      return 'repeat-end'
    case ':||:':
      return 'repeat-both'
    default:
      return null
  }
}

/**
 * 解析入口。头部与音符行按顺序出现；`L:` 行为歌词（对齐其后所有音符）。
 * 多声部暂不支持（V1 单声部；模型 voices 数组保留扩展位）。
 */
export function parseJianpuText(source: string): JianpuParseResult {
  const errors: JianpuParseError[] = []
  const lines = source.split(/\r?\n/)
  let keySignature = '1=C'
  let timeSignature = '4/4'
  let tempo: number | undefined
  const parser = new VoiceParser()

  for (const [lineNo, rawLine] of lines.entries()) {
    const line = rawLine.trim()
    if (line === '' || line.startsWith('%')) continue // 空行与 % 注释

    // 歌词行
    if (line.startsWith('L:')) {
      parser.pendingLyrics = line
        .slice(2)
        .trim()
        .split(/\s+/)
        .filter((s) => s !== '')
      parser.lyricCursor = 0
      continue
    }

    // 头部行：1=X 4/4 tempo=NN（只在首个音符 token 前有效）
    const headerTokens = line.split(/\s+/)
    const isHeader = headerTokens.every(
      (token) =>
        /^1?[=][A-Ga-g][b#]?$/.test(token) || /^\d\/\d$/.test(token) || /^tempo=\d+$/.test(token),
    )
    if (isHeader && parser.current.items.length === 0 && parser.measures.length === 0) {
      for (const token of headerTokens) {
        if (token.includes('=')) {
          const [left, right] = token.split('=')
          if (left === 'tempo') {
            const parsed = Number(right)
            if (Number.isFinite(parsed) && parsed > 0) {
              tempo = parsed
            } else {
              errors.push({ line: lineNo + 1, message: `速度「${token}」无效` })
            }
          } else if (left !== undefined && right !== undefined) {
            keySignature = `${left}=${right.toUpperCase()}`
          }
        } else {
          timeSignature = token
        }
      }
      continue
    }

    // 音符行：按小节线切分
    const tokens = line.split(/\s+/).filter((s) => s !== '')
    for (const token of tokens) {
      const barline = barlineOf(token)
      if (barline !== null) {
        parser.finishMeasure(barline)
        continue
      }
      parser.addToken(token, lineNo + 1, errors)
    }
  }

  // 收尾：剩余未入小节的音符补一个小节
  if (parser.current.items.length > 0) {
    parser.finishMeasure('single')
  }

  if (errors.length > 0) {
    return { ok: false, errors }
  }

  const voice: JianpuVoice = { measures: parser.measures }
  const model: JianpuScoreModel = {
    keySignature,
    timeSignature,
    voices: [voice],
  }
  if (tempo !== undefined) model.tempo = tempo
  return { ok: true, model }
}
