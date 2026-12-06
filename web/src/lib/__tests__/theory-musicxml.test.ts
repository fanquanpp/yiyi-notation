/**
 * lib 层单测：theory（音高换算）+ musicxml（切片与时间轴，用真实素材片段）。
 */

import { describe, expect, it } from 'vitest'
import {
  DEFAULT_BASE_MIDI,
  jianpuModelToMidiSequence,
  jianpuToMidi,
  keyToFifths,
  midiToSpn,
  parseJianpuKey,
  spnToMidi,
} from '../theory'
import { extractNoteTimeline, sliceMeasures } from '../musicxml'
import type { JianpuScoreModel } from '@/types/notation'

describe('theory: 简谱调号解析', () => {
  it('1=C / 1=bB / 1=F# / 6=m 均可解析', () => {
    expect(parseJianpuKey('1=C')).toEqual({ degree: 1, tonic: 'C' })
    expect(parseJianpuKey('1=bB')).toEqual({ degree: 1, tonic: 'Bb' })
    expect(parseJianpuKey('1=F#')).toEqual({ degree: 1, tonic: 'F#' })
    expect(parseJianpuKey('6=m')).toEqual({ degree: 6, tonic: '' })
  })

  it('五度圈：1=C → 0 升降，1=G → +1，1=F → -1，1=bB → -2', () => {
    expect(keyToFifths('1=C')).toBe(0)
    expect(keyToFifths('1=G')).toBe(1)
    expect(keyToFifths('1=F')).toBe(-1)
    expect(keyToFifths('1=bB')).toBe(-2)
  })
})

describe('theory: 音高换算（B13 中音 1 = MIDI 60 缺省）', () => {
  it('中音 1 → 60；高音 1 → 72；低音 1 → 48', () => {
    expect(jianpuToMidi(1, 0, undefined)).toBe(60)
    expect(jianpuToMidi(1, 1, undefined)).toBe(72)
    expect(jianpuToMidi(1, -1, undefined)).toBe(48)
  })

  it('3 = E（64）；升 4 = 66；高音降 7 = 82', () => {
    // fa = 60 + 5 = 65，升号 +1 → 66
    expect(jianpuToMidi(3, 0, undefined)).toBe(64)
    expect(jianpuToMidi(4, 0, '#')).toBe(66)
    // 高音 do = 72，si = 72+11 = 83，降号 -1 → 82
    expect(jianpuToMidi(7, 1, 'b')).toBe(82)
  })

  it('自定义 baseMidi（B13 配置项）：base=62 时中音 1 → 62', () => {
    expect(jianpuToMidi(1, 0, undefined, 62)).toBe(62)
  })

  it('MIDI 与 SPN 互转：60 与 C4', () => {
    expect(midiToSpn(60)).toBe('C4')
    expect(spnToMidi('C4')).toBe(60)
    expect(spnToMidi('bad')).toBeUndefined()
  })

  it('模型 → MIDI 序列（休止符为 undefined 占位）', () => {
    const model: JianpuScoreModel = {
      keySignature: '1=C',
      timeSignature: '4/4',
      voices: [
        {
          measures: [
            {
              items: [
                { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 0 },
                { kind: 'rest', duration: 1, dots: 0 },
              ],
            },
          ],
        },
      ],
    }
    expect(jianpuModelToMidiSequence(model, DEFAULT_BASE_MIDI)).toEqual([60, undefined])
  })
})

describe('musicxml: sliceMeasures（真实素材片段）', () => {
  // 取自 web/资料参考/南京夜无电波讯号.musicxml 开头的最小合法骨架（本地实测结构一致：
  // score-partwise、divisions=480、双 part）
  const SAMPLE = `<?xml version='1.0' encoding='utf-8'?>
<score-partwise version="3.1">
  <part-list>
    <score-part id="P1"><part-name>Piano</part-name></score-part>
  </part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time></attributes>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note>
    </measure>
    <measure number="2">
      <note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note>
    </measure>
    <measure number="3">
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note>
    </measure>
  </part>
</score-partwise>`

  it('切片 [2,3] 只保留第 2、3 小节且仍为合法 score-partwise', () => {
    const sliced = sliceMeasures(SAMPLE, 2, 3)
    expect(sliced).toContain('<measure number="2">')
    expect(sliced).toContain('<measure number="3">')
    expect(sliced).not.toContain('<measure number="1">')
    expect(sliced.trim().endsWith('</score-partwise>')).toBe(true)
  })

  it('切片 [1,1] 保留 attributes（divisions/key/time）', () => {
    const sliced = sliceMeasures(SAMPLE, 1, 1)
    expect(sliced).toContain('<divisions>4</divisions>')
  })

  it('含 DOCTYPE 的输入被拒绝（解析不可信 XML 安全约束）', () => {
    const evil = `<!DOCTYPE score-partwise [<!ENTITY x "y">]>${SAMPLE}`
    expect(() => sliceMeasures(evil, 1, 1)).toThrow('DOCTYPE')
  })

  it('越界区间抛错', () => {
    expect(() => sliceMeasures(SAMPLE, 5, 9)).toThrow('没有小节')
    expect(() => sliceMeasures(SAMPLE, 3, 1)).toThrow('非法')
  })
})

describe('musicxml: extractNoteTimeline（时间轴换算）', () => {
  const SAMPLE = `<?xml version='1.0' encoding='utf-8'?>
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>P</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>2</divisions></attributes>
      <direction><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>120</per-minute></metronome></direction-type></direction>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>2</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>3</duration><type>eighth</type><dot/></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>1</duration><type>eighth</type></note>
    </measure>
  </part>
</score-partwise>`

  it('duration/divisions × (60/bpm)：♩@120 → 0.5s；duration=3（divisions=2）= 附点四分 → 0.75s', () => {
    const events = extractNoteTimeline(SAMPLE)
    expect(events).toHaveLength(3)
    expect(events[0]).toMatchObject({ midi: 60, measure: 1, timeSec: 0, durationSec: 0.5 })
    expect(events[1]).toMatchObject({ midi: 64, timeSec: 0.5, durationSec: 0.75 })
    expect(events[2]).toMatchObject({ midi: 67, timeSec: 1.25 })
  })

  it('tie 合并：同音高相邻音符时长并入前一事件', () => {
    const tied = `<?xml version='1.0' encoding='utf-8'?>
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>P</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>2</divisions></attributes>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>2</duration><type>half</type><tie type="start"/></note>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>2</duration><type>half</type><tie type="stop"/></note>
    </measure>
  </part>
</score-partwise>`
    const events = extractNoteTimeline(tied)
    expect(events).toHaveLength(1)
    // divisions=2、duration=2 → 每个 1 四分音符；无 metronome/sound → 缺省 90bpm
    // → 每个 0.667s，tie 合并后 ≈ 1.333s
    expect(events[0]?.durationSec).toBeCloseTo(1.333, 2)
  })

  it('休止符推进时间不产出事件；chord 音同时发声（缺省 90bpm）', () => {
    const sample = `<?xml version='1.0' encoding='utf-8'?>
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>P</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>1</divisions></attributes>
      <note><rest/><duration>1</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>
      <note><chord/><pitch><step>E</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>
    </measure>
  </part>
</score-partwise>`
    const events = extractNoteTimeline(sample)
    expect(events).toHaveLength(2)
    // 一拍休止后发声：1 quarter @ 90bpm = 0.667s
    expect(events[0]).toMatchObject({ midi: 60, timeSec: 0.6666666666666666 })
    expect(events[1]).toMatchObject({ midi: 64, timeSec: 0.6666666666666666 })
  })
})
