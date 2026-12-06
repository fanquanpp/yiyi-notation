/**
 * 简谱谱面组件（owner：引擎组）——纯静态展示。
 *
 * 渲染走 src/notation/render.ts（纯 TS SVG 生成），本组件只做挂载；
 * 无点击、无播放、无发声——教学讲解以图文为主，谱面即图片。
 */

import { useMemo } from 'react'
import type { JianpuScoreProps } from '@/types/notation'
import { renderJianpuScore } from '@/notation/render'
import styles from './JianpuScore.module.css'

export function JianpuScore(props: JianpuScoreProps): React.JSX.Element {
  const { score, tempo } = props

  // 渲染 SVG（纯字符串，无副作用；model 变化时重算）
  const rendered = useMemo(() => {
    try {
      return renderJianpuScore(score, {})
    } catch {
      return null
    }
  }, [score])

  // tempo prop 覆盖 score.tempo 的展示
  const effectiveTempo = tempo ?? score.tempo

  if (rendered === null) {
    return (
      <div className={styles.frame} role="alert">
        谱面数据无法渲染。
      </div>
    )
  }

  return (
    <div
      className={styles.frame}
      data-tempo={effectiveTempo}
      dangerouslySetInnerHTML={{ __html: rendered.svg }}
    />
  )
}

export default JianpuScore
