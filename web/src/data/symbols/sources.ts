/**
 * 图鉴出处的统一构造器。
 *
 * 约束（ARCHITECTURE.md §0.2 / §10.5）：
 * - 每条图鉴条目 sources ≥ 1 条，未核实的事实不得杜撰出处（写「待核」或删减）。
 * - 引用 Wikipedia 的条目在 /about 页统一署名 CC BY-SA 4.0（页面侧职责），
 *   此处按来源名标注许可，便于界面组直接展示。
 * - Dolmetsch Online 未见明确开源许可，只作事实引用与出处标注，不整段复制
 *   （staff-symbols-pedagogy.md §五）。
 */
import type { SymbolSource } from '../../types/notation'

/** 英文 Wikipedia 条目（CC BY-SA 4.0） */
export function enWiki(page: string, note?: string): SymbolSource {
  return {
    title: `英文 Wikipedia: ${page} (CC BY-SA 4.0)`,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page)}`,
    ...(note === undefined ? {} : { note }),
  }
}

/** 中文 Wikipedia 条目（CC BY-SA 4.0） */
export function zhWiki(page: string, note?: string): SymbolSource {
  return {
    title: `中文 Wikipedia: ${page} (CC BY-SA 4.0)`,
    url: `https://zh.wikipedia.org/wiki/${encodeURIComponent(page)}`,
    ...(note === undefined ? {} : { note }),
  }
}

/** Dolmetsch Online 乐理课程（Brian Blood 主持；第 1–26 课） */
export function dolmetsch(lesson: number, note?: string): SymbolSource {
  return {
    title: `Dolmetsch Online: Music Theory 第 ${lesson} 课`,
    url: `https://www.dolmetsch.com/musictheory${lesson}.htm`,
    ...(note === undefined ? {} : { note }),
  }
}

/** 超星 MOOC「电子琴必备乐理知识」节点（courseId=93490535） */
export function chaoxing(knowledgeId: string, nodeName: string): SymbolSource {
  return {
    title: `超星 MOOC「电子琴必备乐理知识」${nodeName}`,
    url: `https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?courseId=93490535&knowledgeId=${knowledgeId}`,
  }
}

/** 简谱国内来源页（作曲大师 / 易档网 / 小鸭子儿童乐园，三源交叉的骨架条目） */
export function cnJianpuSite(site: string, url: string, note?: string): SymbolSource {
  return {
    title: `${site}`,
    url,
    ...(note === undefined ? {} : { note }),
  }
}
