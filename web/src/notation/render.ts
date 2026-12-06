/**
 * 简谱 SVG 渲染器（纯 TS，禁止 import React）。
 *
 * 输出契约（ARCHITECTURE.md §3.2）：
 * - 每个语义记号一个 `<g data-symbol="<kind>" data-idx="<遍历序号>">`；
 *   data-idx 与 model 遍历序号一一对应，供 onSymbolClick(idx) / highlight: Set<number> 使用；
 * - 断音用 ▼ 实心倒三角（B8）；圆点只用于八度点（B2）与附点（B3）；
 * - 减时线横贯组内音符（含间隔成员），拍界/小节线/换行断开（B4，layout 层已分组）；
 * - 装饰记号避让：高音点最上、断音 ▼ 次之、连音数字再次（自上而下多行避让）。
 *
 * 本模块只产出 SVG 字符串与节点坐标表（无 DOM 副作用），由 JianpuScore 组件挂载。
 */

import type { JianpuNote, JianpuRest } from '@/types/notation'
import {
  type JianpuBeamGroup,
  type JianpuLayoutResult,
  type JianpuMeasureLayout,
  layoutScore,
  jianpuNoteToMidi,
} from './layout'
import { isJianpuNote } from './model'

/** 渲染配置（相对布局参数 + 主题适配色） */
export interface JianpuRenderOptions {
  /** 音符数字高度基准，px，缺省 24 */
  noteHeight?: number
  /** 中音 1 的绝对 MIDI 音高（B13 配置项，缺省 60） */
  baseMidi?: number
  /** 行最大宽度，px，缺省 720 */
  lineWidth?: number
  /** 普通记号颜色（缺省 currentColor，跟随 CSS 主题） */
  color?: string
  /** 强调色（高亮/点击态由 CSS 承担，渲染层只落 class） */
}

/** 单个语义记号的几何信息（供组件做点击命中与游标定位） */
export interface JianpuSymbolBox {
  idx: number
  symbol: string
  x: number
  y: number
  /** 命中区域（px，中心对齐 symbol 坐标） */
  width: number
  height: number
  midi?: number
}

/** 渲染产物：SVG 字符串 + 记号几何表 + 画布尺寸 */
export interface JianpuRenderResult {
  svg: string
  symbols: JianpuSymbolBox[]
  width: number
  height: number
}

/** 断音符号 ▼（简谱特有：避免与高音点混淆，调研 B8 三源一致） */
const STACCATO_TRIANGLE = '▼'
/** 保持音「-」、重音「>」、换气「∨」为文本记号（B8/B10） */
const ARTICULATION_GLYPHS: Record<'staccato' | 'tenuto' | 'accent' | 'breath', string> = {
  staccato: STACCATO_TRIANGLE,
  tenuto: '-',
  accent: '>',
  breath: '∨',
}

/** 数字 1-7 的唱名（教学/无障碍标签用） */
const SOLFEGE: Record<number, string> = {
  1: 'do',
  2: 're',
  3: 'mi',
  4: 'fa',
  5: 'sol',
  6: 'la',
  7: 'si',
}

/**
 * 生成全谱 SVG。
 * 结构：外层 <svg> → 谱头（调号/拍号/速度）→ 逐行（g.jianpu-line）→
 * 逐小节（g.jianpu-measure）→ 逐记号（g[data-symbol][data-idx]）。
 */
export function renderJianpuScore(
  score: Parameters<typeof layoutScore>[0],
  renderOptions?: JianpuRenderOptions,
): JianpuRenderResult {
  const noteHeight = renderOptions?.noteHeight ?? 24
  const layout: JianpuLayoutResult = layoutScore(score, {
    noteHeight,
    baseMidi: renderOptions?.baseMidi ?? 60,
    lineWidth: renderOptions?.lineWidth ?? 720,
  })

  const symbols: JianpuSymbolBox[] = []
  const svgParts: string[] = []

  // 版面常量（以 noteHeight 为标尺的比例）
  const headerHeight = noteHeight * 1.6
  const linePadding = noteHeight * 0.5
  // 行高容纳：高音点(1) + 数字(1) + 减时线(≤1) + 低音点(1) + 歌词(1) ≈ 4.6 倍
  const lineHeight = noteHeight * 4.6
  const canvasWidth = Math.max(...layout.lines.map((line) => line.width), 320)

  svgParts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(canvasWidth)} ${round(
      headerHeight + layout.lines.length * lineHeight,
    )}" role="img" aria-label="简谱谱面">`,
  )

  // —— 谱头：调号 + 拍号 + 速度（B1：先调号后拍号；速度记在第一行乐谱开始处上面）——
  svgParts.push(
    `<g class="jianpu-header" data-symbol="header" data-idx="-1">` +
      `<text x="0" y="${round(noteHeight * 1.1)}" class="jianpu-header-text">` +
      `${escapeText(layout.keySignature)} ${escapeText(layout.timeSignature)}` +
      (layout.tempo !== undefined ? ` ${escapeText(String(layout.tempo))}=♩` : '') +
      `</text></g>`,
  )
  symbols.push({
    idx: -1,
    symbol: 'header',
    x: 0,
    y: noteHeight,
    width: noteHeight * 8,
    height: noteHeight,
  })

  // 全局 idx 回填表：渲染时由 slot.idx 取得
  for (const [lineIdx, line] of layout.lines.entries()) {
    const lineTop = headerHeight + lineIdx * lineHeight
    svgParts.push(`<g class="jianpu-line" transform="translate(0, ${round(lineTop)})">`)
    let measureX = 0
    for (const measureLayout of line.measures) {
      svgParts.push(`<g class="jianpu-measure" transform="translate(${round(measureX)}, 0)">`)
      renderMeasure(measureLayout, layout.beamGroups, noteHeight, svgParts, symbols)
      renderBarline(measureLayout.barline, measureLayout.width, noteHeight, svgParts)
      svgParts.push('</g>')
      measureX += measureLayout.width
    }
    svgParts.push('</g>')
    void linePadding
  }

  svgParts.push('</svg>')

  return {
    svg: svgParts.join(''),
    symbols,
    width: round(canvasWidth),
    height: round(headerHeight + layout.lines.length * lineHeight),
  }
}

/** 渲染一个声部小节：数字、变音记号、八度点、附点、减时线、发音记号、连音数字 */
function renderMeasure(
  measure: JianpuMeasureLayout,
  allGroups: JianpuBeamGroup[],
  noteHeight: number,
  out: string[],
  symbols: JianpuSymbolBox[],
): void {
  const digitTop = noteHeight * 1.6 // 数字基线（预留给高音点与发音记号）
  const measureGroups = allGroups.filter((group) =>
    group.idxs.some((idx) => measure.slots.some((slot) => slot.idx === idx)),
  )

  // —— 减时线（先画线，记号盖在线上方）——
  for (const group of measureGroups) {
    const memberSlots = measure.slots.filter((slot) => group.idxs.includes(slot.idx))
    const first = memberSlots[0]
    const last = memberSlots[memberSlots.length - 1]
    if (!first || !last || first === last) continue
    // 减时线画在数字基线下方（jianpu-rendering.md B3/排版参数：「减时线：紧贴数字下沿」）。
    // 第一层线紧贴数字字形下沿（基线 + 0.18 字高），多条逐层下移。
    const y = digitTop + noteHeight * (1 + 0.18) + (group.level - 1) * noteHeight * 0.16
    const beamLevelText = group.level === 1 ? '八分' : group.level === 2 ? '十六分' : '三十二分'
    out.push(
      `<g data-symbol="beam" data-idx="${first.idx}" class="jianpu-beam" ` +
        `role="img" aria-label="减时线（${beamLevelText}音符）">` +
        `<line x1="${round(first.x)}" y1="${round(y)}" x2="${round(last.x)}" y2="${round(y)}" ` +
        `stroke="currentColor" stroke-width="${round(noteHeight * 0.085)}"/>` +
        `</g>`,
    )
    symbols.push({
      idx: first.idx,
      symbol: 'beam',
      x: (first.x + last.x) / 2,
      y,
      width: last.x - first.x,
      height: noteHeight * 0.16,
    })
  }

  // —— 逐条目记号 ——
  for (const slot of measure.slots) {
    const item = slot.item
    if (isJianpuNote(item)) {
      renderNote(item, slot.idx, slot.x, digitTop, noteHeight, out, symbols)
    } else {
      renderRest(item, slot.idx, slot.x, digitTop, noteHeight, out, symbols)
    }
  }
}

/** 渲染一个音符：数字 + 变音记号 + 八度点 + 附点 + 发音记号 + 连音数字 + 歌词 */
function renderNote(
  note: JianpuNote,
  idx: number,
  x: number,
  digitTop: number,
  noteHeight: number,
  out: string[],
  symbols: JianpuSymbolBox[],
): void {
  const midi = jianpuNoteToMidi(note, 60)
  const midiWithBase = midi // baseMidi 已在 layout 传入缺省 60；此处直接使用
  void midiWithBase

  // 主记号 <g data-symbol="note" data-idx>
  out.push(
    `<g data-symbol="note" data-idx="${idx}" class="jianpu-note" ` +
      // focusable=true：旧 WebKit/EdgeHTML 的 SVG tabindex 兜底（现代浏览器忽略）
      `tabindex="0" focusable="true" role="button" aria-label="${escapeText(noteLabel(note))}">` +
      `<text x="${round(x)}" y="${round(digitTop + noteHeight)}" ` +
      `text-anchor="middle" class="jianpu-digit">${escapeText(String(note.pitch))}</text>` +
      `</g>`,
  )
  symbols.push({
    idx,
    symbol: 'note',
    x,
    y: digitTop + noteHeight / 2,
    width: noteHeight * 1.2,
    height: noteHeight,
    midi,
  })

  // 变音记号（B5：写在音符左上方）
  if (note.accidental !== undefined) {
    const accidentalGlyph = note.accidental === '#' ? '♯' : note.accidental === 'b' ? '♭' : '♮'
    const ax = x - noteHeight * 0.75
    const ay = digitTop + noteHeight * 0.45
    const accidentalName =
      note.accidental === '#' ? '升记号' : note.accidental === 'b' ? '降记号' : '还原记号'
    out.push(
      `<g data-symbol="accidental" data-idx="${idx}" class="jianpu-accidental" ` +
        `role="img" aria-label="${accidentalName}">` +
        `<text x="${round(ax)}" y="${round(ay)}" text-anchor="middle" ` +
        `class="jianpu-accidental-glyph">${accidentalGlyph}</text></g>`,
    )
    symbols.push({
      idx,
      symbol: 'accidental',
      x: ax,
      y: ay,
      width: noteHeight * 0.6,
      height: noteHeight * 0.7,
    })
  }

  // 八度点（B2：高音点在数字上方，低音点在减时线/数字下方）
  if (note.octave > 0) {
    for (let i = 0; i < note.octave; i += 1) {
      const dy = digitTop - noteHeight * 0.28 - i * noteHeight * 0.24
      out.push(
        `<g data-symbol="octave-up" data-idx="${idx}" class="jianpu-octave" ` +
          `role="img" aria-label="高音点${note.octave > 1 ? `（高 ${note.octave} 个八度）` : ''}">` +
          `<circle cx="${round(x)}" cy="${round(dy)}" r="${round(noteHeight * 0.07)}" ` +
          `fill="currentColor"/></g>`,
      )
    }
    symbols.push({
      idx,
      symbol: 'octave-up',
      x,
      y: digitTop - noteHeight * 0.3,
      width: noteHeight * 0.5,
      height: noteHeight * 0.5,
    })
  } else if (note.octave < 0) {
    // 低音点在减时线下方（B2：带减时线时低音点写在减时线下面）
    const underlineY = digitTop + noteHeight + noteHeight * 0.3
    for (let i = 0; i > note.octave; i -= 1) {
      const dy = underlineY + (-i - 1) * noteHeight * 0.24
      out.push(
        `<g data-symbol="octave-down" data-idx="${idx}" class="jianpu-octave" ` +
          `role="img" aria-label="低音点${note.octave < -1 ? `（低 ${-note.octave} 个八度）` : ''}">` +
          `<circle cx="${round(x)}" cy="${round(dy)}" r="${round(noteHeight * 0.07)}" ` +
          `fill="currentColor"/></g>`,
      )
    }
    symbols.push({
      idx,
      symbol: 'octave-down',
      x,
      y: underlineY,
      width: noteHeight * 0.5,
      height: noteHeight * 0.5,
    })
  }

  // 附点（B3：记在音符右边的小圆点；圆点只用于附点与八度点）
  if (note.dots > 0) {
    for (let i = 0; i < note.dots; i += 1) {
      const dx = x + noteHeight * 0.55 + i * noteHeight * 0.28
      const dy = digitTop + noteHeight * 0.86
      const dotLabel = note.dots === 1 ? '附点' : `附点 × ${note.dots}`
      out.push(
        `<g data-symbol="dot" data-idx="${idx}" class="jianpu-dot" ` +
          `role="img" aria-label="${dotLabel}">` +
          `<circle cx="${round(dx)}" cy="${round(dy)}" r="${round(noteHeight * 0.075)}" ` +
          `fill="currentColor"/></g>`,
      )
    }
    symbols.push({
      idx,
      symbol: 'dot',
      x: x + noteHeight * 0.6,
      y: digitTop + noteHeight * 0.86,
      width: noteHeight * 0.6,
      height: noteHeight * 0.4,
    })
  }

  // 发音记号（B8：断音 ▼ 在数字上方；保持音 '-'、重音 '>'、换气 '∨'）
  if (note.articulation !== undefined && note.articulation.length > 0) {
    note.articulation.forEach((artic, articIdx) => {
      const glyph = ARTICULATION_GLYPHS[artic] ?? ''
      if (glyph === '') return
      // 多个发音记号自上而下错行避让
      const ay = digitTop - noteHeight * (0.55 + articIdx * 0.32)
      const articulationName =
        artic === 'staccato'
          ? '断音记号'
          : artic === 'tenuto'
            ? '保持音记号'
            : artic === 'accent'
              ? '重音记号'
              : '换气记号'
      out.push(
        `<g data-symbol="articulation" data-idx="${idx}" ` +
          `role="img" aria-label="${articulationName}" ` +
          `class="jianpu-articulation jianpu-artic-${artic}">` +
          `<text x="${round(x)}" y="${round(ay)}" text-anchor="middle" ` +
          `class="jianpu-artic-glyph">${glyph}</text></g>`,
      )
      symbols.push({
        idx,
        symbol: `articulation-${artic}`,
        x,
        y: ay,
        width: noteHeight * 0.8,
        height: noteHeight * 0.4,
      })
    })
  }

  // 连音符数字（B6：开口小括弧 + 数字记在音符上方）
  if (note.tuplet !== undefined) {
    const ty = digitTop - noteHeight * 0.5
    out.push(
      `<g data-symbol="tuplet" data-idx="${idx}" class="jianpu-tuplet" ` +
        `role="img" aria-label="${note.tuplet.n} 连音记号">` +
        `<text x="${round(x - noteHeight * 0.9)}" y="${round(ty)}" ` +
        `text-anchor="middle" class="jianpu-tuplet-bracket">(${escapeText(String(note.tuplet.n))}</text>` +
        `</g>`,
    )
    symbols.push({
      idx,
      symbol: 'tuplet',
      x: x - noteHeight * 0.9,
      y: ty,
      width: noteHeight * 0.8,
      height: noteHeight * 0.5,
    })
  }

  // 歌词（B12：一字一音，字对齐音符下方）
  if (note.lyric !== undefined && note.lyric !== '') {
    const ly = digitTop + noteHeight * 2.1
    out.push(
      `<g data-symbol="lyric" data-idx="${idx}" class="jianpu-lyric" ` +
        `role="img" aria-label="歌词：${escapeText(note.lyric)}">` +
        `<text x="${round(x)}" y="${round(ly)}" text-anchor="middle" ` +
        `class="jianpu-lyric-text">${escapeText(note.lyric)}</text></g>`,
    )
    symbols.push({
      idx,
      symbol: 'lyric',
      x,
      y: ly,
      width: noteHeight * 1.4,
      height: noteHeight * 0.9,
    })
  }
}

/** 渲染休止符（B3：0；延长写法之一是多写 0，模型层用 duration 表达） */
function renderRest(
  rest: JianpuRest,
  idx: number,
  x: number,
  digitTop: number,
  noteHeight: number,
  out: string[],
  symbols: JianpuSymbolBox[],
): void {
  out.push(
    `<g data-symbol="rest" data-idx="${idx}" class="jianpu-rest" ` +
      `tabindex="0" focusable="true" role="button" aria-label="休止符">` +
      `<text x="${round(x)}" y="${round(digitTop + noteHeight)}" text-anchor="middle" ` +
      `class="jianpu-digit">0</text></g>`,
  )
  symbols.push({
    idx,
    symbol: 'rest',
    x,
    y: digitTop + noteHeight / 2,
    width: noteHeight * 1.2,
    height: noteHeight,
  })

  // 附点休止符（B3：附点规则与附点音符相同）
  if (rest.dots > 0) {
    for (let i = 0; i < rest.dots; i += 1) {
      const dx = x + noteHeight * 0.55 + i * noteHeight * 0.28
      const dy = digitTop + noteHeight * 0.86
      out.push(
        `<g data-symbol="dot" data-idx="${idx}" class="jianpu-dot" ` +
          `role="img" aria-label="附点">` +
          `<circle cx="${round(dx)}" cy="${round(dy)}" r="${round(noteHeight * 0.075)}" ` +
          `fill="currentColor"/></g>`,
      )
    }
  }
}

/** 渲染小节线（B10：单竖线 / 双竖线 / 终止线一细一粗 / 反复记号 ||: :||） */
function renderBarline(
  barline: NonNullable<JianpuMeasureLayout['barline']>,
  measureWidth: number,
  noteHeight: number,
  out: string[],
): void {
  const top = noteHeight * 0.9
  const bottom = noteHeight * 2.6
  const bx = measureWidth - noteHeight * 0.3
  const staffHeight = bottom - top

  const lineAt = (lx: number, strokeWidth: number) =>
    `<line x1="${round(lx)}" y1="${round(top)}" x2="${round(lx)}" y2="${round(bottom)}" ` +
    `stroke="currentColor" stroke-width="${round(strokeWidth)}"/>`

  switch (barline) {
    case 'single':
      out.push(`<g data-symbol="barline" data-idx="-1" class="jianpu-barline">${lineAt(bx, 1)}</g>`)
      break
    case 'double':
      out.push(
        `<g data-symbol="barline" data-idx="-1" class="jianpu-barline">` +
          `${lineAt(bx - 3, 1)}${lineAt(bx + 1, 1)}</g>`,
      )
      break
    case 'end':
      // 终止线：细前粗后（B10）
      out.push(
        `<g data-symbol="barline" data-idx="-1" class="jianpu-barline">` +
          `${lineAt(bx - 3, 1)}${lineAt(bx + 1.5, noteHeight * 0.14)}</g>`,
      )
      break
    case 'repeat-start':
      out.push(
        `<g data-symbol="repeat" data-idx="-1" class="jianpu-barline">` +
          `${lineAt(noteHeight * 0.2, noteHeight * 0.14)}${lineAt(noteHeight * 0.55, 1)}` +
          `${repeatDots(noteHeight * 0.85, top + staffHeight * 0.3, top + staffHeight * 0.7, noteHeight)}</g>`,
      )
      break
    case 'repeat-end':
      out.push(
        `<g data-symbol="repeat" data-idx="-1" class="jianpu-barline">` +
          `${repeatDots(bx - noteHeight * 0.55, top + staffHeight * 0.3, top + staffHeight * 0.7, noteHeight)}` +
          `${lineAt(bx - noteHeight * 0.2, 1)}${lineAt(bx + noteHeight * 0.15, noteHeight * 0.14)}</g>`,
      )
      break
    case 'repeat-both':
      out.push(
        `<g data-symbol="repeat" data-idx="-1" class="jianpu-barline">` +
          `${lineAt(noteHeight * 0.2, noteHeight * 0.14)}${lineAt(noteHeight * 0.55, 1)}` +
          `${repeatDots(noteHeight * 0.85, top + staffHeight * 0.3, top + staffHeight * 0.7, noteHeight)}` +
          `${repeatDots(bx - noteHeight * 0.85, top + staffHeight * 0.3, top + staffHeight * 0.7, noteHeight)}` +
          `${lineAt(bx - noteHeight * 0.2, 1)}${lineAt(bx + noteHeight * 0.15, noteHeight * 0.14)}</g>`,
      )
      break
  }
}

/** 反复记号的双点（‖: :‖ 中的两个圆点） */
function repeatDots(x: number, y1: number, y2: number, noteHeight: number): string {
  return (
    `<circle cx="${round(x)}" cy="${round(y1)}" r="${round(noteHeight * 0.08)}" fill="currentColor"/>` +
    `<circle cx="${round(x)}" cy="${round(y2)}" r="${round(noteHeight * 0.08)}" fill="currentColor"/>`
  )
}

/** 音符的无障碍标签（唱名 + 八度 + 变音） */
function noteLabel(note: JianpuNote): string {
  const name = SOLFEGE[note.pitch] ?? String(note.pitch)
  const octaveText =
    note.octave > 0
      ? `高${note.octave}个八度`
      : note.octave < 0
        ? `低${-note.octave}个八度`
        : '中音'
  const accidentalText =
    note.accidental === '#'
      ? '升'
      : note.accidental === 'b'
        ? '降'
        : note.accidental === 'n'
          ? '还原'
          : ''
  return `${accidentalText}${octaveText}${name}`
}

/** XML 文本转义（数字/歌词/术语都来自数据文件，仍按不可信文本处理） */
function escapeText(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/** 数值取整到 0.01px，控制 SVG 体积 */
function round(value: number): number {
  return Math.round(value * 100) / 100
}
