/**
 * JianpuPlayerPanel —— 简谱播放器面板（owner：体验组）。
 *
 * 契约依据：
 * - §7：体验组独占本文件；§8.3：播放只调 lib/audio.ts 的 getPiano/scheduleNotes，
 *   不直接摸 AudioContext、不自己写调度循环；
 * - §0.1：纯展示教学——面板只做「按谱重放谱面」，无测验/打分/练习语义；
 * - §10.3：播放控制键盘可达（按钮原生 <button>，≥24px 点击目标）；
 *   §10.4：reduced-motion 下游标为直接跳格（无平滑滑动过渡）。
 *
 * 交互设计：
 * - 「播放/停止」纯文字按钮（禁令 7：无背景无描边无圆角）；
 * - 播放中：把简谱 model 按遍历序号折算成 { midi, timeSec, durationSec } 时间轴，
 *   交给 scheduleNotes 调度；onCursor 回调驱动本面板自己的拍点游标（data-cursor 行内高亮），
 *   并转发给调用方（供外层谱面 highlight 联动，见 ScoreCursor 的分工说明）；
 * - 音源加载失败的错误以文字提示呈现（无弹窗、无动画图标）。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { JianpuScoreModel } from '@/types/notation'
import { scheduleNotes, unlockAudio, getAudioContext } from '@/lib/audio'
import type { SchedulerHandle } from '@/types/notation'
import {
  enumerateJianpuItems,
  itemDuration,
  beatDuration,
  parseTimeSignature,
} from '@/notation/model'
import { jianpuToMidi } from '@/lib/theory'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './JianpuPlayerPanel.module.css'

export interface JianpuPlayerPanelProps {
  /** 要播放的简谱模型（与谱面组件同源数据） */
  score: JianpuScoreModel
  /** 覆盖 score.tempo（缺四分音符拍速时兜底 90） */
  tempo?: number
  /** 游标推进回调：参数为当前音符的 model 遍历序号（-1 表示未开始/已结束） */
  onCursor?: (idx: number) => void
}

/** 无速度标记时的兜底 BPM（教学谱常规中速） */
const FALLBACK_BPM = 90

/** 由 model 折算播放时间轴：遍历序号 → (midi | undefined, 起始秒, 时长秒)。 */
function buildTimeline(
  score: JianpuScoreModel,
  bpm: number,
): Array<{ idx: number; midi: number | undefined; timeSec: number; durationSec: number }> {
  const ts = parseTimeSignature(score.timeSignature) ?? { beats: 4, beatValue: 4 }
  const beatSec = 60 / bpm
  // 一拍的时值单位（4/4 时 = 1，即四分音符）
  const beatUnits = beatDuration(ts.beatValue)
  const items = enumerateJianpuItems(score)
  let cursorSec = 0
  const timeline: Array<{
    idx: number
    midi: number | undefined
    timeSec: number
    durationSec: number
  }> = []
  for (const entry of items) {
    const duration = itemDuration(entry.item)
    const durationSec = (duration / beatUnits) * beatSec
    const midi =
      entry.item.kind === 'note'
        ? jianpuToMidi(entry.item.pitch, entry.item.octave, entry.item.accidental)
        : undefined
    timeline.push({
      idx: entry.idx,
      midi,
      timeSec: cursorSec,
      durationSec: Math.max(durationSec, 0.05),
    })
    cursorSec += durationSec
    // 小节线重置拍位不是必需（时间轴连续推进即可），此处不额外处理
  }
  return timeline
}

/** 简谱播放器面板：纯文字控制 + 拍点游标行。 */
export function JianpuPlayerPanel(props: JianpuPlayerPanelProps): React.JSX.Element {
  const { score, tempo, onCursor } = props
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [cursorIdx, setCursorIdx] = useState(-1)
  const [error, setError] = useState<string | null>(null)
  const handleRef = useRef<SchedulerHandle | undefined>(undefined)
  // 解构出的回调保持稳定引用（供 useCallback 依赖与调度回调调用）
  const cursorCallback = onCursor

  const bpm = tempo ?? score.tempo ?? FALLBACK_BPM
  const timeline = useMemo(() => buildTimeline(score, bpm), [score, bpm])

  // 卸载 / 数据更换时停止播放
  useEffect(() => {
    return () => {
      handleRef.current?.stop()
      handleRef.current = undefined
    }
  }, [score, bpm])

  const stop = useCallback((): void => {
    handleRef.current?.stop()
    handleRef.current = undefined
    setPlaying(false)
    setCursorIdx(-1)
    cursorCallback?.(-1)
  }, [cursorCallback])

  const play = useCallback((): void => {
    // 重复点击播放前先清旧句柄
    handleRef.current?.stop()
    setError(null)
    void (async () => {
      try {
        // 手势内解锁（audio-playback.md 4.1；scheduleNotes 内部会取音源）
        await unlockAudio()
        const ctx = getAudioContext()
        const audible = timeline.filter((entry) => entry.midi !== undefined)
        const idxByTime = new Map<number, number>()
        for (const entry of timeline) {
          idxByTime.set(entry.timeSec, entry.idx)
        }
        handleRef.current = scheduleNotes(
          audible.map((entry) => ({
            midi: entry.midi ?? 0,
            timeSec: entry.timeSec,
            durationSec: entry.durationSec,
          })),
          ctx,
          (scheduleIdx) => {
            // onCursor 的参数是 audible 数组下标；换算回 model 遍历序号
            const entry = audible[scheduleIdx]
            const modelIdx = entry !== undefined ? entry.idx : -1
            setCursorIdx(modelIdx)
            cursorCallback?.(modelIdx)
          },
        )
        setPlaying(true)
        // 全部音符播完后自动回到初始态（时长 = 最后音符结束 + 收尾 0.6s）
        const total = timeline.length > 0 ? (timeline[timeline.length - 1]?.timeSec ?? 0) : 0
        const lastDur = timeline.length > 0 ? (timeline[timeline.length - 1]?.durationSec ?? 0) : 0
        window.setTimeout(
          () => {
            if (handleRef.current !== undefined) {
              stop()
            }
          },
          (total + lastDur + 0.6) * 1000,
        )
      } catch {
        setError('音频不可用：当前环境不支持 Web Audio 或音源加载失败。')
        setPlaying(false)
      }
    })()
  }, [timeline, cursorCallback, stop])

  // 卸载时不再回调
  useEffect(() => {
    return () => {
      handleRef.current?.stop()
    }
  }, [])

  const currentLabel = cursorIdx >= 0 ? `第 ${cursorIdx + 1} 个音` : '待播放'

  return (
    <div className={styles.panel}>
      <div className={styles.controls}>
        {playing ? (
          <button type="button" className={styles.button} onClick={stop}>
            停止
          </button>
        ) : (
          <button type="button" className={styles.button} onClick={play}>
            播放全谱
          </button>
        )}
        <span className={styles.status} aria-live="polite">
          {playing ? `播放中 · ${bpm} 拍/分 · ${currentLabel}` : `就绪 · ${bpm} 拍/分`}
        </span>
      </div>
      {/* 拍点游标：reduced-motion 下直接跳格（无滑动过渡，由 CSS media query 保证） */}
      <div className={styles.cursorRow} data-reduced={reduced ? 'on' : 'off'}>
        <span className={styles.cursorLabel}>游标</span>
        <span
          className={styles.cursorPosition}
          data-active={playing && cursorIdx >= 0 ? 'on' : 'off'}
        >
          {playing && cursorIdx >= 0 ? `${cursorIdx + 1} / ${timeline.length}` : '—'}
        </span>
      </div>
      {error !== null ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default JianpuPlayerPanel
