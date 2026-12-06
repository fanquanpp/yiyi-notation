/**
 * 简谱渲染器单测：B4 共同减时线分组、渲染契约（data-symbol/data-idx）、B8 断音 ▼。
 */

import { describe, expect, it } from 'vitest'
import { layoutScore } from '../layout'
import { renderJianpuScore } from '../render'
import { parseJianpuText } from '../parse/text'
import type { JianpuScoreModel } from '@/types/notation'

/** 解析 + 断言成功的辅助 */
function parseOk(source: string): JianpuScoreModel {
  const result = parseJianpuText(source)
  if (!result.ok) throw new Error(`parse failed: ${JSON.stringify(result.errors)}`)
  return result.model
}

describe('layout: 共同减时线分组（B4）', () => {
  it('同一拍内的两个八分音连成一横', () => {
    const model = parseOk('1=C 4/4\n5/ 5/ 5 5 |')
    const layout = layoutScore(model, { noteHeight: 24 })
    const groups = layout.beamGroups.filter((g) => g.level === 1)
    // 第二小节无短值音；第一小节 5/ 5/ 为同拍一层组
    expect(groups.some((g) => g.idxs.length === 2)).toBe(true)
  })

  it('拍边界断开：4/4 的 4 个八分音两两分组（2 拍 × 各一组）', () => {
    const model = parseOk('1=C 4/4\n5/ 5/ 5/ 5/ |')
    const layout = layoutScore(model, { noteHeight: 24 })
    const level1 = layout.beamGroups.filter((g) => g.level === 1 && g.idxs.length === 2)
    expect(level1.length).toBe(2)
  })

  it('小节边界断开：两组八分音分属不同小节不相连', () => {
    const model = parseOk('1=C 4/4\n5/ 5/ | 5/ 5/ |')
    const layout = layoutScore(model, { noteHeight: 24 })
    const level1 = layout.beamGroups.filter((g) => g.level === 1)
    expect(level1.length).toBe(2)
  })

  it('前八后十六：单层组覆盖三音 + 内层组覆盖后两音（B4 二级结构）', () => {
    const model = parseOk('1=C 4/4\n5/ 5// 5// 5 |')
    const layout = layoutScore(model, { noteHeight: 24 })
    const level1 = layout.beamGroups.filter((g) => g.level === 1)
    const level2 = layout.beamGroups.filter((g) => g.level === 2)
    expect(level1.some((g) => g.idxs.length === 3)).toBe(true)
    expect(level2.some((g) => g.idxs.length === 2)).toBe(true)
  })

  it('四分音符不参与减时线（level 0）', () => {
    const model = parseOk('1=C 4/4\n1 2 3 4 |')
    const layout = layoutScore(model, { noteHeight: 24 })
    expect(layout.beamGroups.filter((g) => g.level >= 1)).toHaveLength(0)
  })
})

describe('render: 契约输出（data-symbol / data-idx）', () => {
  it('每个音符/休止符输出 <g data-symbol="note|rest" data-idx>', () => {
    const model = parseOk('1=C 4/4\n1 0 2 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="note" data-idx="0"')
    expect(result.svg).toContain('data-symbol="rest" data-idx="1"')
    expect(result.svg).toContain('data-symbol="note" data-idx="2"')
  })

  it('附点输出 data-symbol="dot"；圆点只用于附点与八度点（B8）', () => {
    const model = parseOk('1=C 4/4\n5. 6 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="dot"')
  })

  it('断音输出 ▼ 实心倒三角（data-symbol="articulation"），不用圆点（B8）', () => {
    const model = parseOk('1=C 4/4\n5! |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('▼')
    // 顿音不得用圆点呈现：articulation 组内不应有 circle 元素
    const articulationGroups = result.svg.match(/<g data-symbol="articulation"[\s\S]*?<\/g>/g) ?? []
    expect(articulationGroups.length).toBeGreaterThan(0)
    expect(articulationGroups.every((g) => !g.includes('<circle'))).toBe(true)
  })

  it('变音记号输出 data-symbol="accidental"（B5 左上方）', () => {
    const model = parseOk('1=C 4/4\n#4 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="accidental"')
  })

  it('八度点输出 data-symbol="octave-up/octave-down"（B2）', () => {
    const model = parseOk("1=C 4/4\n5' 5, |")
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="octave-up"')
    expect(result.svg).toContain('data-symbol="octave-down"')
  })

  it('减时线输出 data-symbol="beam"（B4 连横）', () => {
    const model = parseOk('1=C 4/4\n5/ 5/ |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="beam"')
  })

  it('减时线画在数字下方（B3/排版参数：紧贴数字下沿，不得压在数字上）', () => {
    const model = parseOk('1=C 4/4\n5// 5// |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    // 数字基线 y = digitTop + noteHeight = 38.4 + 24 = 62.4；
    // 减时线首层 y = 基线 + 0.18 × noteHeight = 66.72（数字字形下方）。
    const beamGroups = result.svg.match(/<g data-symbol="beam"[\s\S]*?<\/g>/g) ?? []
    const beams = beamGroups
      .flatMap((g) => [...g.matchAll(/y1="([\d.]+)"/g)])
      .map((m) => Number(m[1]))
      .filter((y) => Number.isFinite(y))
    expect(beams.length).toBe(2) // 16 分音符：两层减时线
    const digitBaseline = 38.4 + 24
    for (const y of beams) {
      expect(y).toBeGreaterThan(digitBaseline) // 必须在数字基线之下
    }
    // 第二层在首层下方 0.16 × noteHeight
    expect(beams[1]).toBeDefined()
    expect(beams[0]).toBeDefined()
    expect(beams[1]).toBeCloseTo((beams[0] ?? 0) + 24 * 0.16, 1)
  })

  it('终止线输出（B10 细前粗后由 CSS/宽度承担，结构先就位）', () => {
    const model = parseOk('1=C 4/4\n1 2 |]')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('data-symbol="barline"')
  })

  it('可交互音符带 tabindex=0 与 aria-label（键盘可达门禁 §10.3）', () => {
    const model = parseOk('1=C 4/4\n1 2 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('tabindex="0"')
    expect(result.svg).toContain('aria-label="中音do"')
  })

  it('中音 1 缺省对应 MIDI 60（B13 配置项缺省值）', () => {
    const model = parseOk('1=C 4/4\n1 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    const noteSymbol = result.symbols.find((s) => s.symbol === 'note' && s.idx === 0)
    expect(noteSymbol?.midi).toBe(60)
  })

  it('XML 转义：歌词中的特殊字符安全输出', () => {
    const model = parseOk('1=C 4/4\nL: <a&>\n1 |')
    const result = renderJianpuScore(model, { noteHeight: 24 })
    expect(result.svg).toContain('&lt;a&amp;&gt;')
    expect(result.svg).not.toContain('<a&>')
  })
})
