/**
 * 简谱排版器（纯 TS，禁止 import React）。
 *
 * 实现规格：docs/research/jianpu-rendering.md §四 B1–B13，要点：
 * - B4 共同减时线：同拍内相邻短时值音的减时线连成一横（含间隔）；
 *   拍边界 / 小节线 / 换行 / 拍号变更处断开（jpFun grammar.md 自动连梁规则）。
 * - B8 断音用 ▼ 实心倒三角，圆点只留给八度点与附点。
 * - B2 音符带减时线时，低音点写在减时线下方。
 * - B5 临时变音记号按「小节内、同数字、同八度点、记号之后」四条件判定生效。
 * - 全部间距以「音符数字高度」为基准标尺（缺省 24px），相对比例给出。
 *
 * 排版产物：供 render.ts 逐节点画 SVG 的中间布局描述（不直接产出 DOM）。
 */

import type { JianpuMeasure, JianpuNote, JianpuRest, JianpuScoreModel } from '@/types/notation'
import { beatDuration, dottedMultiplier, itemDuration, parseTimeSignature } from './model'

/** 排版配置（全部以 noteHeight 为基准的相对比例或 px） */
export interface JianpuLayoutOptions {
  /** 音符数字高度（基准标尺），px，缺省 24 */
  noteHeight?: number
  /** 中音 1 的绝对音高（MIDI 号），缺省 60（中央 C）——B13 各来源不一致，不写死 */
  baseMidi?: number
  /** 一行最大宽度，px，缺省 720；超宽小节换行 */
  lineWidth?: number
}

/** 减时线层级：无减时线 = 0，一条 = 1（八分），两条 = 2（十六分）…… */
export type BeamLevel = 0 | 1 | 2 | 3

/** 减时线组内成员（同一横线覆盖的连续音符，中间允许夹短于本层的音） */
export interface JianpuBeamGroup {
  /** 减时线层级（组内最长音的层数，横线画在这一层） */
  level: BeamLevel
  /** 组内成员的全局遍历序号（data-idx；layoutScore 回填后有效） */
  idxs: number[]
  /** 组内成员槽位引用（模块内部排版用；渲染层只需 idxs 与槽位表） */
  members?: JianpuSlot[]
}

/** 单个条目的布局槽位 */
export interface JianpuSlot {
  /** 全局遍历序号（data-idx） */
  idx: number
  item: JianpuNote | JianpuRest
  /** 槽位中心 x（相对小节原点，px） */
  x: number
  /** 槽位宽度（px） */
  width: number
  /** 减时线层数（0 = 四分及以上，1 = 八分……） */
  beamLevel: BeamLevel
  /** 所属减时线组（四分及以上为 null） */
  beamGroup: JianpuBeamGroup | null
  /** 小节内起始拍位置（拍为单位，用于拍内分组与拍边界判定） */
  beatPosition: number
}

/** 单小节布局结果 */
export interface JianpuMeasureLayout {
  /** 声部序号 */
  voiceIndex: number
  /** 小节序号 */
  measureIndex: number
  /** 小节宽度（px，含小节线） */
  width: number
  slots: JianpuSlot[]
  /** 本小节的减时线组（跨小节永不连） */
  beamGroups: JianpuBeamGroup[]
  /** 小节线种类（来自 model 的 barline，缺省 'single'） */
  barline: NonNullable<JianpuMeasure['barline']>
}

/** 单行布局结果（一行 = 若干小节） */
export interface JianpuLineLayout {
  measures: JianpuMeasureLayout[]
  /** 行宽（px） */
  width: number
  /** 行内是否换过行 */
  startsNewLine: boolean
}

/** 全谱排版结果 */
export interface JianpuLayoutResult {
  /** 谱头信息 */
  keySignature: string
  timeSignature: string
  tempo?: number
  lines: JianpuLineLayout[]
  /** 全部减时线组（按行聚合后展平，渲染层逐行取用） */
  beamGroups: JianpuBeamGroup[]
  options: Required<JianpuLayoutOptions>
}

/** 缺省排版参数 */
const DEFAULTS: Required<JianpuLayoutOptions> = {
  noteHeight: 24,
  baseMidi: 60,
  lineWidth: 720,
}

/** 时值 → 减时线层级（有理数四分 = 1）：1 → 0，0.5 → 1，0.25 → 2，0.125 → 3 */
function durationToBeamLevel(duration: number): BeamLevel {
  // duration 为基础值（不含附点倍率），用对数折算到 0..3
  const halves = Math.round(-Math.log2(duration))
  if (halves <= 0) return 0
  if (halves >= 3) return 3
  return halves as BeamLevel
}

/** 附点四分（1.5）这类「基础值四分」的音不连减时线：只看基础值 */
function baseDuration(item: JianpuNote | JianpuRest): number {
  return item.duration
}

/**
 * B4：对一个声部的一个小节做拍内减时线分组。
 * 规则（jpFun grammar.md 自动连梁 + 爱扒谱「合并减时线」操作）：
 * - 只有 beamLevel ≥ 1 的条目参与分组；
 * - 同一拍内连续的短值音连成一横（成员之间允许夹更短值的音）；
 * - 拍边界断开；小节边界天然断开（本函数按小节调用）；
 * - 二级结构（前八后十六）：对每个层级 L = 1..maxLevel，找出拍内
 *   「beamLevel ≥ L 的连续区间」，长度 ≥ 2 的区间各成一组（B4：上层横线覆盖全组、
 *   下层横线只覆盖更短值的音，与五线谱 beam 二级结构一致）。
 *
 * 注意：组内 idxs 先以槽位引用登记，全局序号由 layoutScore 回填后写入。
 */
function groupBeamsInMeasure(slots: JianpuSlot[], beatLen: number): JianpuBeamGroup[] {
  // 引用型组：先记槽位引用，回填序号后再转 idxs
  type RefGroup = { level: BeamLevel; members: JianpuSlot[] }
  const groups: RefGroup[] = []
  // 按拍聚合
  const byBeat = new Map<number, JianpuSlot[]>()
  for (const slot of slots) {
    if (slot.beamLevel < 1) continue
    const beatIdx = Math.floor(slot.beatPosition / beatLen + 1e-9)
    const list = byBeat.get(beatIdx)
    if (list) {
      list.push(slot)
    } else {
      byBeat.set(beatIdx, [slot])
    }
  }
  const maxLevel = Math.max(...slots.map((s) => s.beamLevel), 0) as BeamLevel
  for (const beatSlots of byBeat.values()) {
    // 逐层扫描连续区间
    for (let level = 1; level <= maxLevel; level += 1) {
      let run: JianpuSlot[] = []
      const flush = (): void => {
        if (run.length >= 2) {
          groups.push({ level: level as BeamLevel, members: [...run] })
        }
        run = []
      }
      for (const slot of beatSlots) {
        if (slot.beamLevel >= level) {
          run.push(slot)
        } else {
          flush()
        }
      }
      flush()
    }
  }
  // 标记成员归属（渲染层画线时按组取成员的 x 范围）
  for (const group of groups) {
    for (const slot of group.members) {
      if (slot.beamLevel === group.level) {
        slot.beamGroup = { level: group.level, idxs: [] }
      }
    }
  }
  // 收敛为最终组（成员槽位引用 → idxs 占位；layoutScore 回填）
  return groups.map((group) => ({
    level: group.level,
    idxs: group.members.map(() => -1),
    members: group.members,
  }))
}

/**
 * 排版一个声部的一个小节：产出槽位（x/宽度/层数）与减时线组。
 *
 * 小节内宽度分配：四分音符为基准槽宽 noteHeight × 1.4；
 * 一拍内音符多的写紧一些（B12 出版惯例：一拍内音符少写松、多写紧）。
 */
export function layoutMeasure(
  measure: JianpuMeasure,
  voiceIndex: number,
  measureIndex: number,
  beatLen: number,
  options: Required<JianpuLayoutOptions>,
): JianpuMeasureLayout {
  const slotBase = options.noteHeight * 1.4
  const slots: JianpuSlot[] = []
  let beatPosition = 0
  for (const [i, item] of measure.items.entries()) {
    void i
    const dur = itemDuration(item)
    const base = baseDuration(item)
    const beamLevel = durationToBeamLevel(base)
    // 槽宽：一拍内的音按拍宽均分后收紧；长音给足空间
    const width =
      base < 1
        ? Math.max(slotBase * 0.5, slotBase * beatLen * base * 0.9)
        : slotBase * Math.min(2, base)
    slots.push({
      idx: -1, // 由调用方统一回填全局序号
      item,
      x: 0,
      width,
      beamLevel,
      beamGroup: null,
      beatPosition,
    })
    beatPosition += dur
  }
  const groups = groupBeamsInMeasure(slots, beatLen)
  // x 分配：从左到右累加，音间留 0.35 倍基准空隙
  let x = options.noteHeight * 0.6
  for (const slot of slots) {
    slot.x = x + slot.width / 2
    x += slot.width + options.noteHeight * 0.35
  }
  const width = x + options.noteHeight * 0.4
  return {
    voiceIndex,
    measureIndex,
    width,
    slots,
    beamGroups: groups,
    barline: measure.barline ?? 'single',
  }
}

/**
 * 全谱排版入口。
 * - 逐小节排版后按 lineWidth 断行（换行 = 减时线断开的边界之一）；
 * - 全局序号回填（与 model.enumerateJianpuItems 同序：声部 → 小节 → 条目）。
 */
export function layoutScore(
  score: JianpuScoreModel,
  layoutOptions?: JianpuLayoutOptions,
): JianpuLayoutResult {
  const options: Required<JianpuLayoutOptions> = {
    ...DEFAULTS,
    ...layoutOptions,
  }
  const ts = parseTimeSignature(score.timeSignature)
  const beatValue = ts ? ts.beatValue : 4
  const beatLen = beatDuration(beatValue)

  const allGroups: JianpuBeamGroup[] = []
  const lines: JianpuLineLayout[] = []
  let currentLine: JianpuMeasureLayout[] = []
  let currentWidth = 0
  let idx = 0
  let lineStarted = false

  for (const [voiceIndex, voice] of score.voices.entries()) {
    for (const [measureIndex, measure] of voice.measures.entries()) {
      const layout = layoutMeasure(measure, voiceIndex, measureIndex, beatLen, options)
      // 回填全局序号（与 model 层遍历顺序一致）+ 同步减时线组 idxs
      const slotIdxByRef = new Map<JianpuSlot, number>()
      for (const slot of layout.slots) {
        slot.idx = idx
        slotIdxByRef.set(slot, idx)
        idx += 1
      }
      for (const group of layout.beamGroups) {
        group.idxs = (group.members ?? []).map((member) => slotIdxByRef.get(member) ?? -1)
        allGroups.push(group)
      }
      // 断行判定：超宽即换行（首小节独占一行也允许）
      if (currentWidth > 0 && currentWidth + layout.width > options.lineWidth) {
        lines.push({
          measures: currentLine,
          width: currentWidth,
          startsNewLine: lineStarted,
        })
        currentLine = []
        currentWidth = 0
        lineStarted = true
      }
      currentLine.push(layout)
      currentWidth += layout.width
    }
  }
  if (currentLine.length > 0) {
    lines.push({
      measures: currentLine,
      width: currentWidth,
      startsNewLine: lineStarted,
    })
  }

  return {
    keySignature: score.keySignature,
    timeSignature: score.timeSignature,
    tempo: score.tempo,
    lines,
    beamGroups: allGroups,
    options,
  }
}

/**
 * B5：判定临时变音记号是否对某个音生效。
 * 四条件：同一声部同一小节内、同数字（pitch）、同八度点（octave）、记号出现在该音之前。
 * 简谱不使用重升/重降（调研 B5：搜狐原文），故模型只含 '#' | 'b' | 'n'。
 *
 * 小节/时序/声部信息不在 JianpuNote 本体上，由调用方以「变音记号事件表」形式传入：
 * - measureIndex：记号所在小节号（与目标音同一小节才可能生效，跨小节失效）；
 * - order：记号在声部遍历序中的位置（记号必须先于目标音出现）；
 * - voiceIndex：声部序号（变音记号不跨声部生效）。
 * 延音线（同音高连音）场景按音乐惯例不适用本判定——延音线上的音继承音高，无需记号。
 */
export interface AccidentalEvent {
  note: JianpuNote
  voiceIndex: number
  measureIndex: number
  /** 声部内遍历序（小节内 items 序号的全局展开），时序判定用 */
  order: number
}

export function accidentalApplies(
  target: JianpuNote,
  source: AccidentalEvent,
  targetContext: { voiceIndex: number; measureIndex: number; order: number },
): boolean {
  if (source.note.accidental === undefined) return false
  // ① 同一声部 ② 同一小节 ③ 记号先于目标音 ④ 同数字同八度点
  return (
    targetContext.voiceIndex === source.voiceIndex &&
    targetContext.measureIndex === source.measureIndex &&
    targetContext.order > source.order &&
    target.pitch === source.note.pitch &&
    target.octave === source.note.octave
  )
}

/**
 * 简谱音符 → MIDI 号（可播放）。
 * 首调：pitch 1..7 → do re mi fa sol la si；octave 为八度偏移；
 * baseMidi 缺省 60 = 中音 1 = 中央 C（B13 配置项）。
 * 附点/时值不影响音高。
 */
export function jianpuNoteToMidi(note: JianpuNote, baseMidi: number): number {
  // 大调音阶半音关系：do re mi fa sol la si → 0 2 4 5 7 9 11
  const scaleSemitones = [0, 2, 4, 5, 7, 9, 11]
  const degree = (((note.pitch - 1) % 7) + 7) % 7
  const semitone = scaleSemitones[degree] ?? 0
  let midi = baseMidi + semitone + note.octave * 12
  if (note.accidental === '#') midi += 1
  if (note.accidental === 'b') midi -= 1
  return midi
}

/** 音符/休止符是否参与发声（休止符不发声，播放时表现为静默间隔） */
export function isPlayable(item: JianpuNote | JianpuRest): item is JianpuNote {
  return item.kind === 'note'
}

/** 导出小工具：附点倍率对外复用（render 层画附点个数即可，不需要重算） */
export { dottedMultiplier }
