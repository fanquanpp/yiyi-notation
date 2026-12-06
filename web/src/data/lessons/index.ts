/**
 * 教程章节数据聚合（内容组独占）。
 */
import type { TutorialEntry } from './staff-tutorial'
export type { LessonChapter, LessonSection, TutorialEntry } from './staff-tutorial'
import { staffTutorial } from './staff-tutorial'
import { jianpuTutorial } from './jianpu-tutorial'

/** 两条教学主线（教程页按此列表渲染） */
export const allTutorials: readonly TutorialEntry[] = [staffTutorial, jianpuTutorial]

/** 按 id 取教程主线 */
export function tutorialById(id: string): TutorialEntry | undefined {
  return allTutorials.find((tutorial) => tutorial.id === id)
}
