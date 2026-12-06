/**
 * 简谱数据模型工具层（纯 TS，禁止 import React）。
 *
 * 本文件不定义新的乐谱结构（结构冻结在 src/types/notation.ts），
 * 只提供「遍历序号 ↔ 语义记号」的映射与音值计算工具：
 * - 遍历序号（data-idx）：按「声部顺序 → 小节顺序 → 小节内条目顺序」对
 *   全谱的音符/休止符做全局连续编号，与渲染层 <g data-idx> 一一对应；
 * - 时值有理数：四分音符 = 1，八分 = 0.5，附点四分 = 1.5。
 */

import type { JianpuMeasure, JianpuNote, JianpuRest, JianpuScoreModel } from '@/types/notation'

/** 带遍历序号的条目（音符或休止符） */
export interface JianpuIndexedItem {
  /** 全局遍历序号（data-idx，与渲染层一致） */
  idx: number
  /** 声部序号（voices 数组下标，从 0 起） */
  voiceIndex: number
  /** 小节序号（measures 数组下标，从 0 起） */
  measureIndex: number
  /** 小节内条目下标（从 0 起） */
  itemIndex: number
  item: JianpuNote | JianpuRest
}

/** 条目类型收窄守卫 */
export function isJianpuNote(item: JianpuNote | JianpuRest): item is JianpuNote {
  return item.kind === 'note'
}

/**
 * 全谱遍历：产出每个音符/休止符的全局序号映射。
 * 排序规则 = 渲染层 data-idx 的生成顺序，两者必须使用同一实现。
 */
export function enumerateJianpuItems(score: JianpuScoreModel): JianpuIndexedItem[] {
  const result: JianpuIndexedItem[] = []
  let idx = 0
  for (const [voiceIndex, voice] of score.voices.entries()) {
    for (const [measureIndex, measure] of voice.measures.entries()) {
      for (const [itemIndex, item] of measure.items.entries()) {
        result.push({ idx, voiceIndex, measureIndex, itemIndex, item })
        idx += 1
      }
    }
  }
  return result
}

/** 按遍历序号取回条目（越界返回 undefined，供 onSymbolClick 高亮校验用） */
export function getJianpuItemByIdx(
  score: JianpuScoreModel,
  idx: number,
): JianpuIndexedItem | undefined {
  return enumerateJianpuItems(score).find((entry) => entry.idx === idx)
}

/** 附点带来的时值倍率：1 附点 ×1.5，2 附点 ×1.75（B3：延长原有值的一半 / 四分之三） */
export function dottedMultiplier(dots: number): number {
  if (dots <= 0) return 1
  // 1/2 + 1/4 + 1/8 + … 的几何级数和
  let factor = 1
  let add = 0.5
  for (let i = 0; i < dots; i += 1) {
    factor += add
    add /= 2
  }
  return factor
}

/** 音符/休止符的最终时值（四分音符 = 1 的有理数） */
export function itemDuration(item: JianpuNote | JianpuRest): number {
  return item.duration * dottedMultiplier(item.dots)
}

/**
 * 小节总时值（用于校验拍号一致性；教学图鉴用，不承担完整性硬校验）。
 */
export function measureDuration(measure: JianpuMeasure): number {
  return measure.items.reduce(
    (sum: number, item: JianpuNote | JianpuRest) => sum + itemDuration(item),
    0,
  )
}

/** 解析拍号字符串 '4/4' → { beats: 4, beatValue: 4 }；非法返回 undefined */
export function parseTimeSignature(timeSignature: string):
  | {
      beats: number
      beatValue: number
    }
  | undefined {
  // 纯字符串正则匹配（不涉及任何系统命令执行）
  const match = timeSignature.trim().match(/^(\d+)\s*\/\s*(\d+)$/)
  if (match === null) return undefined
  const beats = Number(match[1])
  const beatValue = Number(match[2])
  if (!Number.isInteger(beats) || !Number.isInteger(beatValue) || beats <= 0 || beatValue <= 0) {
    return undefined
  }
  return { beats, beatValue }
}

/** 一拍的时值（拍号分母：4 → 1，8 → 0.5） */
export function beatDuration(beatValue: number): number {
  return 4 / beatValue
}

/** 空小节工厂（parse / 测试共用） */
export function emptyMeasure(): JianpuMeasure {
  return { items: [] }
}
