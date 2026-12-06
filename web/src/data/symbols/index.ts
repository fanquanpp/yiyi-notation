/**
 * 图鉴数据聚合与分类索引（内容组独占文件，ARCHITECTURE.md §7）。
 *
 * 依赖方向：本文件只 import 同级数据模块与类型，不 import 任何组件或库代码；
 * 页面（pages→components→data）从这里取「全部条目」与「按分类索引」。
 */
import type { SymbolEntry, SymbolKind } from '../../types/notation'
import { accidentalsAndKeysEntries } from './staff/accidentals-and-keys'
import { articulationEntries } from './staff/articulation'
import { clefsEntries } from './staff/clefs'
import { dynamicsTempoEntries } from './staff/dynamics-tempo'
import { notesAndRestsEntries } from './staff/notes-and-rests'
import { structureEntries } from './staff/structure'
import { timeSignaturesEntries } from './staff/time-signatures'
import { jianpuArticulationEntries } from './jianpu/articulation'
import { jianpuBasicsEntries } from './jianpu/basics'
import { jianpuStructureEntries } from './jianpu/structure'

/** 全站图鉴条目总集（五线谱在前、简谱在后，与图鉴页栏目顺序一致） */
export const allSymbolEntries: readonly SymbolEntry[] = [
  ...clefsEntries,
  ...notesAndRestsEntries,
  ...accidentalsAndKeysEntries,
  ...timeSignaturesEntries,
  ...articulationEntries,
  ...dynamicsTempoEntries,
  ...structureEntries,
  ...jianpuBasicsEntries,
  ...jianpuArticulationEntries,
  ...jianpuStructureEntries,
]

/** 图鉴分类键（ARCHITECTURE.md §6 固定键集合）→ 中文名 */
export const symbolCategories: Readonly<
  Record<string, { readonly nameZh: string; readonly scope: 'staff' | 'jianpu' }>
> = {
  clefs: { nameZh: '谱表与谱号', scope: 'staff' },
  'notes-and-rests': { nameZh: '音符与休止符', scope: 'staff' },
  'accidentals-and-keys': { nameZh: '变音记号与调号', scope: 'staff' },
  'time-signatures': { nameZh: '节拍与拍号', scope: 'staff' },
  articulation: { nameZh: '发音法与连线', scope: 'staff' },
  ornaments: { nameZh: '装饰音', scope: 'staff' },
  'dynamics-and-tempo': { nameZh: '力度与速度', scope: 'staff' },
  'repeats-and-structure': { nameZh: '反复与结构', scope: 'staff' },
  'piano-specific': { nameZh: '钢琴专属记号', scope: 'staff' },
  'jianpu-basics': { nameZh: '简谱基础', scope: 'jianpu' },
  'jianpu-articulation': { nameZh: '简谱演奏法记号', scope: 'jianpu' },
  'jianpu-ornament': { nameZh: '简谱装饰音', scope: 'jianpu' },
  'jianpu-repeats': { nameZh: '简谱反复与段落', scope: 'jianpu' },
}

/** 按分类键取条目（保持声明顺序，稳定可测） */
export function entriesByCategory(category: string): readonly SymbolEntry[] {
  return allSymbolEntries.filter((entry) => entry.category === category)
}

/** 按 SymbolKind 取条目（图鉴页侧栏/搜索过滤用） */
export function entriesByKind(kind: SymbolKind): readonly SymbolEntry[] {
  return allSymbolEntries.filter((entry) => entry.kind === kind)
}

/** 按 id 查条目（图鉴弹层联动用；找不到返回 undefined） */
export function entryById(id: string): SymbolEntry | undefined {
  return allSymbolEntries.find((entry) => entry.id === id)
}

/** 全部分类键（按 symbolCategories 的声明顺序） */
export const categoryKeys: readonly string[] = Object.keys(symbolCategories)
