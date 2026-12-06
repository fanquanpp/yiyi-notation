/**
 * 简谱引擎单测：model（遍历序号/时值）与 parse（DSL → model）。
 * 覆盖契约要点：data-idx 遍历序号、B3 附点/增减时线、B8 发音记号、B10 小节线。
 */

import { describe, expect, it } from 'vitest'
import {
  dottedMultiplier,
  enumerateJianpuItems,
  itemDuration,
  measureDuration,
  parseTimeSignature,
} from '../model'
import { accidentalApplies } from '../layout'
import { parseJianpuText } from '../parse/text'
import type { JianpuNote } from '@/types/notation'

describe('model: 遍历序号（data-idx）', () => {
  it('按 声部 → 小节 → 条目 顺序连续编号', () => {
    const model = {
      keySignature: '1=C',
      timeSignature: '4/4',
      voices: [
        {
          measures: [
            {
              items: [
                { kind: 'note' as const, pitch: 1, octave: 0, duration: 1, dots: 0 },
                { kind: 'rest' as const, duration: 1, dots: 0 },
              ],
            },
            { items: [{ kind: 'note' as const, pitch: 2, octave: 0, duration: 1, dots: 0 }] },
          ],
        },
        {
          measures: [
            { items: [{ kind: 'note' as const, pitch: 3, octave: 0, duration: 1, dots: 0 }] },
          ],
        },
      ],
    }
    const items = enumerateJianpuItems(model)
    expect(items.map((entry) => entry.idx)).toEqual([0, 1, 2, 3])
    expect(items[2]?.measureIndex).toBe(1)
    expect(items[3]?.voiceIndex).toBe(1)
  })
})

describe('model: 时值（四分 = 1 有理数）', () => {
  it('附点倍率：1 附点 ×1.5，2 附点 ×1.75（B3）', () => {
    expect(dottedMultiplier(0)).toBe(1)
    expect(dottedMultiplier(1)).toBeCloseTo(1.5)
    expect(dottedMultiplier(2)).toBeCloseTo(1.75)
  })

  it('附点四分音符 = 1.5 拍', () => {
    const note: JianpuNote = { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 1 }
    expect(itemDuration(note)).toBeCloseTo(1.5)
  })

  it('小节总时值 = 4 拍（4/4）', () => {
    const measure = {
      items: [
        { kind: 'note' as const, pitch: 1, octave: 0, duration: 1, dots: 0 },
        { kind: 'note' as const, pitch: 2, octave: 0, duration: 1, dots: 0 },
        { kind: 'rest' as const, duration: 1, dots: 0 },
        { kind: 'note' as const, pitch: 3, octave: 0, duration: 1, dots: 0 },
      ],
    }
    expect(measureDuration(measure)).toBe(4)
  })

  it('拍号解析：4/4 与 6/8；非法返回 undefined', () => {
    expect(parseTimeSignature('4/4')).toEqual({ beats: 4, beatValue: 4 })
    expect(parseTimeSignature('6/8')).toEqual({ beats: 6, beatValue: 8 })
    expect(parseTimeSignature('abc')).toBeUndefined()
  })
})

describe('parse: 文本 DSL → model', () => {
  it('头部（调号/拍号/速度）+ 音符 + 小节线', () => {
    const result = parseJianpuText('1=C 4/4 tempo=90\n1 2 3 4 | 5 - 6 0 |')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.model.keySignature).toBe('1=C')
    expect(result.model.timeSignature).toBe('4/4')
    expect(result.model.tempo).toBe(90)
    expect(result.model.voices[0]?.measures).toHaveLength(2)
    const first = result.model.voices[0]?.measures[0]?.items[0]
    expect(first?.kind).toBe('note')
  })

  it("八度点：5' 高八度、5, 低八度（B2）", () => {
    const result = parseJianpuText("1=C 4/4\n5' 5, |")
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const items = result.model.voices[0]?.measures[0]?.items ?? []
    expect(items[0]).toMatchObject({ kind: 'note', pitch: 5, octave: 1 })
    expect(items[1]).toMatchObject({ kind: 'note', pitch: 5, octave: -1 })
  })

  it('变音记号：#4 b7 n3（B5，写在音符前的三种简谱记号）', () => {
    const result = parseJianpuText('1=C 4/4\n#4 b7 n3 |')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const items = result.model.voices[0]?.measures[0]?.items ?? []
    expect(items[0]).toMatchObject({ accidental: '#' })
    expect(items[1]).toMatchObject({ accidental: 'b' })
    expect(items[2]).toMatchObject({ accidental: 'n' })
  })

  it('增时线/减时线/附点：5- 二分、5/ 八分、5. 附点（B3）', () => {
    const result = parseJianpuText('1=C 4/4\n5- 5/ 5. 5// |')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const items = result.model.voices[0]?.measures[0]?.items ?? []
    expect(items[0]).toMatchObject({ duration: 2, dots: 0 })
    expect(items[1]).toMatchObject({ duration: 0.5 })
    expect(items[2]).toMatchObject({ duration: 1, dots: 1 })
    expect(items[3]).toMatchObject({ duration: 0.25 })
  })

  it('发音记号：5! 顿音、5^ 保持音、5> 重音、5~ 换气（B8）', () => {
    const result = parseJianpuText('1=C 4/4\n5! 5^ 5> 5~ |')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const items = result.model.voices[0]?.measures[0]?.items ?? []
    expect(items[0]).toMatchObject({ articulation: ['staccato'] })
    expect(items[1]).toMatchObject({ articulation: ['tenuto'] })
    expect(items[2]).toMatchObject({ articulation: ['accent'] })
    expect(items[3]).toMatchObject({ articulation: ['breath'] })
  })

  it('歌词逐字对齐音符（B12：一字一音，休止跳过）', () => {
    const result = parseJianpuText('1=C 4/4\nL: 星 星 高\n1 2 0 3 |')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const items = result.model.voices[0]?.measures[0]?.items ?? []
    expect(items[0]).toMatchObject({ kind: 'note', lyric: '星' })
    expect(items[1]).toMatchObject({ kind: 'note', lyric: '星' })
    expect(items[2]).toMatchObject({ kind: 'rest' })
    expect(items[3]).toMatchObject({ kind: 'note', lyric: '高' })
  })

  it('小节线种类：终止线/双线/反复（B10）', () => {
    const result = parseJianpuText('1=C 4/4\n1 2 :| 3 4 || 5 6 |]')
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const measures = result.model.voices[0]?.measures ?? []
    expect(measures[0]?.barline).toBe('repeat-end')
    expect(measures[1]?.barline).toBe('double')
    expect(measures[2]?.barline).toBe('end')
  })

  it('非法音符报错并收集位置', () => {
    const result = parseJianpuText('1=C 4/4\n9 x 1 |')
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.errors.length).toBeGreaterThanOrEqual(2)
    expect(result.errors[0]?.line).toBe(2)
  })
})

describe('B5: accidentalApplies 四条件判定', () => {
  const mkNote = (pitch: number, octave = 0, accidental?: '#' | 'b' | 'n'): JianpuNote => ({
    kind: 'note',
    pitch,
    octave,
    accidental,
    duration: 1,
    dots: 0,
  })
  const ctx = (voiceIndex = 0, measureIndex = 0, order = 1) => ({ voiceIndex, measureIndex, order })

  it('同小节、记号之后、同数字同八度 → 生效', () => {
    const source = { note: mkNote(4, 0, '#'), voiceIndex: 0, measureIndex: 0, order: 0 }
    expect(accidentalApplies(mkNote(4), source, ctx(0, 0, 1))).toBe(true)
  })

  it('跨小节 → 失效', () => {
    const source = { note: mkNote(4, 0, '#'), voiceIndex: 0, measureIndex: 0, order: 0 }
    expect(accidentalApplies(mkNote(4), source, ctx(0, 1, 5))).toBe(false)
  })

  it('记号在目标音之后 → 不生效（时序条件）', () => {
    const source = { note: mkNote(4, 0, '#'), voiceIndex: 0, measureIndex: 0, order: 2 }
    expect(accidentalApplies(mkNote(4), source, ctx(0, 0, 1))).toBe(false)
  })

  it('跨声部 → 不生效', () => {
    const source = { note: mkNote(4, 0, '#'), voiceIndex: 0, measureIndex: 0, order: 0 }
    expect(accidentalApplies(mkNote(4), source, ctx(1, 0, 1))).toBe(false)
  })

  it('不同数字或不同八度 → 不生效', () => {
    const source = { note: mkNote(4, 0, '#'), voiceIndex: 0, measureIndex: 0, order: 0 }
    expect(accidentalApplies(mkNote(5), source, ctx(0, 0, 1))).toBe(false)
    expect(accidentalApplies(mkNote(4, 1), source, ctx(0, 0, 1))).toBe(false)
  })

  it('记号本身无变音记号 → 恒不生效', () => {
    const source = { note: mkNote(4, 0), voiceIndex: 0, measureIndex: 0, order: 0 }
    expect(accidentalApplies(mkNote(4), source, ctx(0, 0, 1))).toBe(false)
  })
})
