/**
 * 乐理计算封装（tonal 6.19.1，纯 TS，禁止 import React）。
 *
 * 提供全站统一的音高换算面：
 * - SPN（科学音调记谱法 'C4'）↔ MIDI ↔ 频率；
 * - 简谱首调（pitch 1-7 + 八度偏移 + 调号 1=X）→ 绝对音高；
 * - 调号信息（五度圈升降号数量，供 OSMD/VexFlow 传参换算）。
 *
 * B13 约定：中音 1 的绝对音高是配置项，缺省 do = MIDI 60（中央 C）。
 */

import { Key, Midi, Note as TonalNote } from 'tonal'
import type { JianpuScoreModel } from '@/types/notation'

/** 简谱调号解析结果 */
export interface JianpuKeyInfo {
  /** 首调基准音级的唱名数字（'1=C' → 1，'6=m' → 6） */
  degree: number
  /** 调主音名（tonal 格式：'C' | 'Bb' | 'F#'） */
  tonic: string
}

/** 中音 1 的缺省 MIDI（B13：各来源不一致，引擎不写死，此值仅为缺省配置） */
export const DEFAULT_BASE_MIDI = 60

/**
 * 解析简谱调号字符串：'1=C'、'1=bB'（降号在字母前，正式谱面写法）、
 * '1=F#'（升号允许前缀或后缀两种写法）、'6=m'（小调写法）。
 * 返回 undefined 表示无法识别。
 */
export function parseJianpuKey(keySignature: string): JianpuKeyInfo | undefined {
  // 降号习惯写法在字母前（1=bB）；升号通常在字母后（1=F#）。两种顺序都接受。
  const match = keySignature.trim().match(/^([1-6])\s*=\s*([b#]?)([A-Ga-g])([b#]?)$/)
  if (
    match !== null &&
    match[1] !== undefined &&
    match[2] !== undefined &&
    match[3] !== undefined &&
    match[4] !== undefined
  ) {
    const prefix = match[2]
    const letter = match[3].toUpperCase()
    const suffix = match[4]
    // 前后缀互斥（1=bB 与 1=F# 各取其一；同时出现视为非法）
    const accidentalChar = prefix !== '' ? prefix : suffix
    if (prefix !== '' && suffix !== '') return undefined
    const tonic = accidentalChar === '' ? letter : `${letter}${accidentalChar === 'b' ? 'b' : '#'}`
    return { degree: Number(match[1]), tonic }
  }
  // 小调写法 '6=m'：m 后可跟主音字母（jianpu-ly 风格 '6=F#'）
  const minorMatch = keySignature.trim().match(/^([1-6])\s*=\s*m([A-Ga-g]?)([b#]?)$/)
  if (
    minorMatch !== null &&
    minorMatch[1] !== undefined &&
    minorMatch[2] !== undefined &&
    minorMatch[3] !== undefined
  ) {
    const letter = minorMatch[2] === '' ? '' : minorMatch[2].toUpperCase()
    const accidental = minorMatch[3]
    const tonic =
      letter === '' ? '' : accidental === '' ? letter : `${letter}${accidental === 'b' ? 'b' : '#'}`
    return { degree: Number(minorMatch[1]), tonic }
  }
  return undefined
}

/** 大调音阶（相对 do）的半音偏移：1..7 */
const MAJOR_SCALE_SEMITONES = [0, 2, 4, 5, 7, 9, 11] as const

/**
 * 简谱音符 → 绝对 MIDI 号。
 * - `baseMidi`：中音 1（不带点）的 MIDI，缺省 60（B13 配置项）；
 * - `accidental`：'#' 加半音、'b' 减半音、'n' 还原（与调号共同决定，调号影响由数据层先算好）。
 */
export function jianpuToMidi(
  pitch: number,
  octave: number,
  accidental: '#' | 'b' | 'n' | undefined,
  baseMidi: number = DEFAULT_BASE_MIDI,
): number {
  const degree = (((Math.round(pitch) - 1) % 7) + 7) % 7
  const semitone = MAJOR_SCALE_SEMITONES[degree] ?? 0
  let midi = baseMidi + semitone + octave * 12
  if (accidental === '#') midi += 1
  if (accidental === 'b') midi -= 1
  return midi
}

/** MIDI → SPN 音名（'C4'）；60 → 'C4' */
export function midiToSpn(midi: number): string {
  return Midi.midiToNoteName(midi)
}

/** SPN → MIDI；'C4' → 60；非法返回 undefined */
export function spnToMidi(spn: string): number | undefined {
  const result = Midi.toMidi(spn)
  return result === null ? undefined : result
}

/** MIDI → 频率（Hz）；A4 = 440 */
export function midiToFreq(midi: number): number {
  return TonalNote.freq(midiToSpn(midi)) ?? 440 * Math.pow(2, (midi - 69) / 12)
}

/**
 * 简谱调号 → 五度圈升降号数量（供 VexFlow/OSMD 的 keySignature 传参换算）。
 * '1=C' → 0；'1=G' → +1；'1=F' → -1；'1=bB' → -2。
 */
export function keyToFifths(keySignature: string): number | undefined {
  const info = parseJianpuKey(keySignature)
  if (info === undefined || info.tonic === '') return undefined
  const major = Key.majorKey(info.tonic)
  if (major === undefined || major === null) return undefined
  return major.alteration
}

/**
 * 简谱模型 → 一条旋律线的 MIDI 序列（休止符为 null 占位，保持节奏槽位对齐）。
 * 供「点击发声」「按谱播放」取音高；拍内时值由调用方按 model 遍历序号计算。
 */
export function jianpuModelToMidiSequence(
  score: JianpuScoreModel,
  baseMidi: number = DEFAULT_BASE_MIDI,
): (number | undefined)[] {
  const sequence: (number | undefined)[] = []
  for (const voice of score.voices) {
    for (const measure of voice.measures) {
      for (const item of measure.items) {
        if (item.kind === 'note') {
          sequence.push(jianpuToMidi(item.pitch, item.octave, item.accidental, baseMidi))
        } else {
          sequence.push(undefined)
        }
      }
    }
  }
  return sequence
}

/**
 * 调号字符串（tonal 格式 'C'/'Bb'/'F#'）→ VexFlow keySignature 字符串（'C'/'Bb'/'F#'）。
 * 两者格式一致，此处显式转换以便未来格式分叉时单点修改。
 */
export function toVexFlowKeySignature(key: string): string {
  return key
}

/** 拍号字符串 → VexFlow timeSignature（'4/4' 原样；'C'/'C|' 原样透传） */
export function toVexFlowTimeSignature(timeSignature: string): string {
  return timeSignature
}
