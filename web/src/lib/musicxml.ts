/**
 * MusicXML 解析（fast-xml-parser 5.12.1，owner：引擎组）。
 *
 * 契约（ARCHITECTURE.md §3.6）：
 * - sliceMeasures(xml, from, to)：按小节号切片段（含端点），供 StaffExample 渲染片段；
 * - extractNoteTimeline(xml)：音符时间轴提取。
 *   时间轴换算规则（audio-playback.md 4.5）：时长秒 = duration/divisions × (60/bpm)；
 *   附点 ×1.5、双附点 ×1.75；tie 合并同音高相邻音符；<sound tempo>/<metronome> 更新 BPM。
 *
 * 素材实测背景（local-survey.md 3.3）：两份曲例均为 score-partwise、divisions=480 恒定、
 * 双声部（P1/P2）、速度为 words 文本「♩ = 90/120」——words 速度不可靠解析，缺省 90/实测值优先。
 */

import { XMLParser } from 'fast-xml-parser'
import type { MusicXmlNoteEvent } from '@/types/notation'

/** fast-xml-parser 配置：保留 XML 属性（@_number 等），不启用任何外部实体特性 */
const PARSER_OPTIONS = {
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  preserveOrder: false,
  trimValues: false,
} as const

/** 素材无 metronome/sound tempo 时的缺省 BPM（local-survey 实测两曲 90/120，取保守 90） */
const DEFAULT_BPM = 90

/** MusicXML step 字母 → 半音数（C=0 … B=11） */
const STEP_SEMITONES: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
}

/** alter（升/降半音数）安全读取 */
function readAlter(alter: unknown): number {
  if (typeof alter === 'number') return alter
  if (typeof alter === 'string' && alter !== '') {
    const parsed = Number(alter)
    if (Number.isFinite(parsed)) return parsed
  }
  return 0
}

/** step/octave/alter → MIDI（octave 为 MusicXML 的八度记法，C4 = MIDI 60） */
function toMidi(step: string, octave: number, alter: number): number {
  const semitone = STEP_SEMITONES[step.toUpperCase()] ?? 0
  return (octave + 1) * 12 + semitone + alter
}

/** 解析器输入可能是单一对象或数组，统一为数组视图 */
function asArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined) return []
  return Array.isArray(value) ? value : [value]
}

// -- fast-xml-parser 产物类型（局部结构视图） --------------------------------

interface MeasureNode {
  '@_number'?: string
  attributes?: AttributesNode | AttributesNode[]
  note?: NoteNode[] | NoteNode
  backup?: { duration?: number | string }[] | { duration?: number | string }
  forward?: { duration?: number | string }[] | { duration?: number | string }
  sound?: { '@_tempo'?: number | string }[] | { '@_tempo'?: number | string }
  direction?: DirectionNode[] | DirectionNode
}
interface AttributesNode {
  divisions?: number | string
}
interface NoteNode {
  pitch?: { step?: string; octave?: number | string; alter?: number | string }
  rest?: Record<string, never> | string
  duration?: number | string
  dot?: Record<string, never> | Record<string, never>[]
  tie?: { '@_type'?: string }[] | { '@_type'?: string }
  chord?: Record<string, never> | string
}
interface DirectionNode {
  /** MusicXML 标签是 direction-type（连字符），fast-xml-parser 原样保留键名 */
  'direction-type'?:
    | {
        metronome?: { 'per-minute'?: number | string } | { 'per-minute'?: number | string }[]
      }
    | {
        metronome?: { 'per-minute'?: number | string } | { 'per-minute'?: number | string }[]
      }[]
}

interface ParsedScore {
  partSpans: { open: string; body: string; measures: { number: number; text: string }[] }[]
  header: string
}

/**
 * 解析顶层结构（score-partwise）。解析不可信 XML 前先拒绝 DOCTYPE/ENTITY，
 * 不启用外部实体（安全约束：fast-xml-parser 默认不处理 DTD，这里再加显式前置校验）。
 */
function parseScoreRaw(xml: string): ParsedScore {
  if (/<\s*!DOCTYPE/i.test(xml) || /<\s*!ENTITY/i.test(xml)) {
    throw new Error('MusicXML 含 DOCTYPE/ENTITY 声明，已拒绝解析')
  }
  const parser = new XMLParser(PARSER_OPTIONS)
  const doc = parser.parse(xml) as {
    'score-partwise'?: { part?: unknown }
  }
  const partwise = doc['score-partwise']
  if (partwise === undefined) {
    throw new Error('仅支持 score-partwise 结构的 MusicXML')
  }
  void partwise // 结构校验已通过；切片走原始文本路径（无损）
  return buildPartSpans(xml)
}

/**
 * 在原始文本上建立 part → measure 边界表（无损，不依赖序列化）。
 * 仅接受不带 DOCTYPE/ENTITY 的普通 MusicXML（parseScoreRaw 已前置拒绝）。
 */
function buildPartSpans(xml: string): ParsedScore {
  const measureSpans: { number: number; start: number; openEnd: number; close: number }[] = []
  for (const match of xml.matchAll(/<measure\b[^>]*\bnumber="(\d+)"[^>]*>/g)) {
    const num = Number(match[1])
    if (Number.isInteger(num) && match.index !== undefined) {
      const closeIdx = xml.indexOf('</measure>', match.index + match[0].length)
      if (closeIdx > 0) {
        measureSpans.push({
          number: num,
          start: match.index,
          openEnd: match.index + match[0].length,
          close: closeIdx + '</measure>'.length,
        })
      }
    }
  }
  const headerEnd = xml.indexOf('<part ')
  if (measureSpans.length === 0 || headerEnd < 0) {
    throw new Error('MusicXML 中没有可识别的带编号小节或 part 容器')
  }
  const header = xml.slice(0, headerEnd)

  const partSpans: ParsedScore['partSpans'] = []
  const partRegex = /<part\b[^>]*>/g
  const partOpens = [...xml.matchAll(partRegex)]
  for (const [i, open] of partOpens.entries()) {
    const start = open.index ?? 0
    const closeIdx = xml.indexOf('</part>', start)
    if (closeIdx < 0) break
    // 下一个 part 的开标签（或文档末尾）作为本 part 的边界上限
    const nextOpen = partOpens[i + 1]?.index ?? xml.length
    const end = Math.min(closeIdx + '</part>'.length, nextOpen)
    const inner = measureSpans.filter((m) => m.start > start && m.start < end)
    partSpans.push({
      open: open[0],
      body: '',
      measures: inner.map((m) => ({
        number: m.number,
        text: xml.slice(m.start, m.close),
      })),
    })
  }
  return { partSpans, header }
}

/**
 * 按小节号切片段（含端点）：返回可独立交给 OSMD 渲染的合法 MusicXML 字符串。
 * 实现走原始文本裁剪（attributes 原样保留、无需重建），并前置拒绝 DOCTYPE/ENTITY。
 */
export function sliceMeasures(xml: string, from: number, to: number): string {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from) {
    throw new Error(`切片区间非法：from=${String(from)}, to=${String(to)}`)
  }
  const { partSpans, header } = parseScoreRaw(xml)
  const partsOut: string[] = []
  for (const part of partSpans) {
    const kept = part.measures.filter((m) => m.number >= from && m.number <= to)
    if (kept.length === 0) continue
    partsOut.push(`  ${part.open}\n    ${kept.map((m) => m.text).join('\n    ')}\n  </part>`)
  }
  if (partsOut.length === 0) {
    throw new Error(`切片区间 [${String(from)}, ${String(to)}] 内没有小节`)
  }
  return `${header}${partsOut.join('\n')}\n</score-partwise>`
}

/**
 * 提取音符时间轴（恒 BPM 假设内的 <sound tempo>/<metronome> 更新点按累计处理）。
 * - duration/divisions × (60/bpm) = 时长秒（audio-playback.md 4.5）；
 * - 附点 ×1.5、双附点 ×1.75（dot 计数）；
 * - tie type="stop" 的音符并入前一个同音高音符（延音线合并）；
 * - <chord/> 音与前一音同时发声（时间不推进）；
 * - backup/forward 处理多声部时间回退。
 */
export function extractNoteTimeline(xml: string): MusicXmlNoteEvent[] {
  // 前置拒绝 DOCTYPE/ENTITY（与 parseScoreRaw 相同的安全约束）
  if (/<\s*!DOCTYPE/i.test(xml) || /<\s*!ENTITY/i.test(xml)) {
    throw new Error('MusicXML 含 DOCTYPE/ENTITY 声明，已拒绝解析')
  }
  const parser = new XMLParser(PARSER_OPTIONS)
  const doc = parser.parse(xml) as {
    'score-partwise'?: {
      part?: { measure?: MeasureNode[] | MeasureNode }[] | { measure?: MeasureNode[] | MeasureNode }
    }
  }
  const partwise = doc['score-partwise']
  if (partwise === undefined) {
    throw new Error('仅支持 score-partwise 结构的 MusicXML')
  }
  const parts = asArray(partwise.part)
  const events: MusicXmlNoteEvent[] = []
  let bpm = DEFAULT_BPM
  let divisions = 1

  for (const part of parts) {
    let cursorQuarter = 0 // 该 part 当前时间（四分音符为单位）
    // 上一个非 chord 音的起点（chord 音与其同刻发声）
    let lastStartQuarter = 0
    // tie 合并簿记：上一条事件（同音高、tie start 未闭合）
    let openTie: { event: MusicXmlNoteEvent; midi: number } | undefined
    for (const measure of asArray(part.measure)) {
      for (const attrs of asArray(measure.attributes)) {
        const d = Number(attrs.divisions)
        if (Number.isFinite(d) && d > 0) divisions = d
      }
      for (const sound of asArray(measure.sound)) {
        const t = Number(sound['@_tempo'])
        if (Number.isFinite(t) && t > 0) bpm = t
      }
      for (const direction of asArray(measure.direction)) {
        for (const dt of asArray(direction['direction-type'])) {
          for (const metro of asArray(dt.metronome)) {
            const perMin = Number(metro['per-minute'])
            if (Number.isFinite(perMin) && perMin > 0) bpm = perMin
          }
        }
      }

      const rawNumber = measure['@_number']
      const measureNo = Number.isInteger(Number(rawNumber)) ? Number(rawNumber) : 0

      for (const note of asArray(measure.note)) {
        const isChord = note.chord !== undefined
        const durRaw = Number(note.duration ?? 0)
        // MusicXML 语义：<duration> 已包含附点/连音的实际演奏时值（恒量 tick 数），
        // 附点音的 duration 就是 1.5 倍 tick —— 无需再乘 dotFactor。
        const durQuarters = Number.isFinite(durRaw) ? durRaw / divisions : 0

        if (note.rest !== undefined) {
          // 休止：推进时间，不产出事件
          if (!isChord) cursorQuarter += durQuarters
          continue
        }

        const step = note.pitch?.step ?? 'C'
        const octave = Number(note.pitch?.octave ?? 4)
        const alter = readAlter(note.pitch?.alter)
        const midi = toMidi(step, octave, alter)
        const durationSec = (durQuarters * 60) / bpm

        const tieStop = asArray(note.tie).some((t) => t['@_type'] === 'stop')
        const tieStart = asArray(note.tie).some((t) => t['@_type'] === 'start')

        if (tieStop && openTie !== undefined && openTie.midi === midi) {
          // 延音线合并：延长前一个同音高事件
          openTie.event.durationSec += durationSec
          if (!tieStart) openTie = undefined
        } else {
          // chord 音与主音同刻发声（MusicXML 中 chord 标签在主音之后）
          const startQuarter = isChord ? lastStartQuarter : cursorQuarter
          const timeSec = (startQuarter * 60) / bpm
          const event: MusicXmlNoteEvent = { midi, measure: measureNo, timeSec, durationSec }
          events.push(event)
          openTie = tieStart ? { event, midi } : undefined
        }

        if (!isChord) {
          lastStartQuarter = cursorQuarter
          cursorQuarter += durQuarters
        }
      }

      // backup/forward（素材 P2 分解和弦使用 backup 回退时间）
      for (const backup of asArray(measure.backup)) {
        const d = Number(backup.duration ?? 0)
        if (Number.isFinite(d)) cursorQuarter -= d / divisions
      }
      for (const forward of asArray(measure.forward)) {
        const d = Number(forward.duration ?? 0)
        if (Number.isFinite(d)) cursorQuarter += d / divisions
      }
    }
  }
  return events
}
