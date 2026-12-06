/**
 * HoverStaff —— 悬停识别谱表（owner：体验组）。
 *
 * 契约依据：
 * - §8.3：HoverStaff 用 StaffExample 的 onNoteClick + 自绘高亮层；
 * - §3.4：StaffNoteInfo { pitchName, midi, measureNumber, timestampSec } 为冻结签名；
 * - wxp.html 原型「把鼠标移到五线谱上（悬停识别音符）」的教学思路迁移（local-survey.md 3.1），
 *   但按纯展示纪律重做：只识别说明，无答题无对错判定；
 * - §10.3：识别目标键盘可达——StaffExample 渲染后给每个音符头（.vf-notehead）
 *   补 tabindex=0/role=button，Enter/Space 走与点击相同的 GetNearestNote 路径
 *   （已实现，勿再写「引擎组职责已补」空头注释），
 *   本组件的识别结果面板用 aria-live 播报；
 * - §9：高亮层 = 直角 1px 描边 + 文字亮度，无辉光无玻璃拟态。
 *
 * 分工说明：谱面内 hover/click 命中（OSMD GetNearestNote）由引擎组的 StaffExample 实现，
 * 本组件消费其 onNoteClick 回调，负责「识别结果的自绘展示层」：
 * 音名、MIDI、小节号、时间戳的直角描边读数条 + 主视觉高亮框。
 */
import { useCallback, useState } from 'react'
import { lazy, Suspense } from 'react'
import type { StaffNoteInfo } from '@/types/notation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './HoverStaff.module.css'

// StaffExample 为引擎组组件（OSMD 封装，带 OSMD 运行时），懒加载避免进入调用页首屏包
const StaffExample = lazy(() => import('@/components/notation/StaffExample'))

export interface HoverStaffProps {
  /** MusicXML 片段（可由 lib/musicxml.ts sliceMeasures 产出） */
  xml: string
  /** 兜底二次裁切（含端点），透传 StaffExample */
  measures?: [number, number]
  /** 识别面板上方的说明标题 */
  caption?: string
}

/** 格式化时间戳为「小节 X · 第 Y 秒」可读文案 */
function formatInfo(note: StaffNoteInfo): string {
  const seconds = note.timestampSec.toFixed(1)
  return `第 ${note.measureNumber} 小节 · 恒速约 ${seconds} 秒处`
}

/** 悬停识别谱表：真实谱例（OSMD）+ 自绘识别读数条。 */
export function HoverStaff(props: HoverStaffProps): React.JSX.Element {
  const { xml, measures, caption } = props
  const [current, setCurrent] = useState<StaffNoteInfo | undefined>(undefined)
  const [historyCount, setHistoryCount] = useState(0)
  const reduced = useReducedMotion()

  const handleNoteClick = useCallback((note: StaffNoteInfo) => {
    setCurrent(note)
    setHistoryCount((count) => count + 1)
  }, [])

  return (
    <div className={styles.wrap} data-reduced={reduced ? 'on' : 'off'}>
      {caption !== undefined ? <p className={styles.caption}>{caption}</p> : null}
      <div className={styles.staffArea}>
        <Suspense fallback={<div className={styles.loading}>谱例加载中……</div>}>
          <StaffExample xml={xml} measures={measures} onNoteClick={handleNoteClick} />
        </Suspense>
      </div>
      {/* 自绘识别层：读数条直角 1px 描边，识别结果 aria-live 播报 */}
      <div className={styles.readout} data-active={current !== undefined ? 'on' : 'off'}>
        <span className={styles.kicker}>识别</span>
        {current !== undefined ? (
          <span className={styles.info} aria-live="polite">
            <strong className={styles.pitch}>{current.pitchName}</strong>
            <span className={styles.meta}>
              MIDI {current.midi} · {formatInfo(current)}
            </span>
          </span>
        ) : (
          <span className={styles.hint}>
            点击谱面上的音符查看音名（键盘 Tab 到音符后按 Enter 同样有效）
          </span>
        )}
        {historyCount > 0 ? <span className={styles.count}>已识别 {historyCount} 次</span> : null}
      </div>
    </div>
  )
}

export default HoverStaff
