/**
 * ScoreCursor —— 谱面游标联动组件（owner：体验组）。
 *
 * 契约依据：
 * - §8.3：ScoreCursor 消费 scheduleNotes 的 onCursor 回调；播放与游标只调 lib/audio.ts；
 * - §3.4：JianpuScoreProps.highlight: Set<number> 是引擎组件的高亮入口——
 *   本组件不直接操作引擎组件的 DOM，而是把「游标位置 → 高亮集合」交给调用方，
 *   或在受控模式下自行持有状态并渲染只读读数条；
 * - §10.4：reduced-motion 下游标无平滑动画（直接跳格）；
 *   §9：高亮强调 = 文字亮度/描边，无辉光无涟漪。
 *
 * 两种用法（由调用方选择）：
 * 1. 受控：调用方把 scheduleNotes 的 onCursor 转发给本组件 currentIdx，
 *    并把本组件吐出的 highlight Set 传给 JianpuScore；
 * 2. 自走：调用方只传 cursorSource（一个返回 Promise 或回调的播放控制器）时,
 *    本组件自己订阅。首版实现取最简形态：受控 props + 可选外部 label。
 */
import { useMemo } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './ScoreCursor.module.css'

export interface ScoreCursorProps {
  /** 当前游标指向的 model 遍历序号（-1 = 无游标） */
  currentIdx: number
  /** 游标高亮的窗口大小：同时高亮游标所在音与下一个音（默认 1 = 只高亮当前） */
  window?: number
  /** 游标是否处于活跃（播放中）状态 */
  active?: boolean
  /** 展示用的谱面名（如「《南京夜无电波讯号》第 1–8 小节」），无则不显示 */
  label?: string
}

/**
 * 谱面游标联动条：显示当前音序号 + 吐出高亮集合。
 * 纯受控组件（无内部调度逻辑），调度与发声全在 JianpuPlayerPanel / 调用方。
 */
export function ScoreCursor(props: ScoreCursorProps): React.JSX.Element {
  const { currentIdx, window: windowSize = 1, active = false, label } = props
  const reduced = useReducedMotion()

  // 高亮集合 = [currentIdx, currentIdx + windowSize) 的连续序号
  const highlight = useMemo(() => {
    const set = new Set<number>()
    if (currentIdx < 0) return set
    for (let i = 0; i < windowSize; i++) {
      set.add(currentIdx + i)
    }
    return set
  }, [currentIdx, windowSize])

  return (
    <div
      className={styles.cursor}
      data-active={active && currentIdx >= 0 ? 'on' : 'off'}
      data-reduced={reduced ? 'on' : 'off'}
    >
      <span className={styles.kicker}>游标</span>
      <span className={styles.position}>
        {currentIdx >= 0 ? `第 ${currentIdx + 1} 个记号` : '未开始'}
      </span>
      {label !== undefined ? <span className={styles.label}>{label}</span> : null}
      {/* 高亮集合通过 data 属性暴露给同页调试与 e2e 断言（运行时传给 JianpuScore.highlight） */}
      <span className={styles.highlightMirror} data-testid="cursor-highlight" aria-hidden="true">
        {Array.from(highlight).join(',')}
      </span>
    </div>
  )
}

export default ScoreCursor
