/**
 * 五线谱谱例组件（OSMD 封装，owner：引擎组）。
 *
 * 契约（ARCHITECTURE.md §3.4）：StaffExampleProps { xml, measures?, onNoteClick?, play? }。
 * - 内部 `osmd.load(xml)` → `render()`（staff-rendering.md 4.1 官方最小示例）；
 * - 点击定位：`GetNearestNote`（staff-rendering.md 4.2 官方点击定位代码），
 *   回调 StaffNoteInfo { pitchName, midi, measureNumber, timestampSec }；
 *   timestampSec = iterator 时间提取式 RealValue × 4 × 60 / bpm（恒 BPM 假设，官方 wiki 教程）；
 * - 键盘可达（质量门禁 §10.3）：渲染后给每个音符头（SVG .vf-notehead）补
 *   tabindex=0 + role=button + aria-label，Tab 逐音符定位；Enter/Space 走与点击
 *   完全相同的坐标 → GetNearestNote → onNoteClick 路径（复核问题 13）；
 * - play=true：提取音符时间轴（本组件内 iterator 式遍历）→ lib/audio.ts
 *   scheduleNotes 走带；游标走 OSMD 内建 cursor（show/next 与音频时钟按拍推进由
 *   scheduleNotes 的 onCursor 驱动，禁止自绘发光层）；
 *   reduced-motion 时不启动走带（复核问题 16：JS 驱动动画缺口）。
 */

import { useEffect, useRef, useState } from 'react'
import { OpenSheetMusicDisplay, PointF2D } from 'opensheetmusicdisplay'
import type { SchedulerHandle, StaffExampleProps } from '@/types/notation'
import { getAudioContext, scheduleNotes, unlockAudio } from '@/lib/audio'
import { readReducedMotion } from '@/hooks/useReducedMotion'
import styles from './StaffExample.module.css'

/** OSMD 点击容差（OSMD 单位，官方 demo 常用值） */
const CLICK_MAX_DIST = new PointF2D(5.0, 5.0)

/** 时间轴条目（组件内部：播放与点击回调共用） */
interface TimelineEntry {
  midi: number
  timeSec: number
  durationSec: number
  measureIndex: number
}

/**
 * 提取音符时间轴（官方 wiki「Extracting note timing」iterator 式遍历）。
 * 提取失败返回空数组（play 路径静默降级为无声走带，不阻断渲染）。
 */
function extractTimeline(osmd: OpenSheetMusicDisplay): TimelineEntry[] {
  const timeline: TimelineEntry[] = []
  try {
    osmd.cursor.reset()
    const iterator = osmd.cursor.Iterator
    if (iterator === undefined) return timeline
    while (!iterator.EndReached) {
      const voices = iterator.CurrentVoiceEntries
      const measureIndex = iterator.CurrentMeasureIndex
      const measure = osmd.Sheet.SourceMeasures[measureIndex]
      const bpm = measure?.TempoInBPM ?? 90
      for (const voice of voices) {
        for (const note of voice.Notes) {
          if (note === null || note.isRest()) continue
          // halfTone + 12 为发声口径（OSMD wiki 官方播放教程注明 issue #224）
          const midi = note.halfTone + 12
          const timeSec = (iterator.CurrentSourceTimestamp.RealValue * 4 * 60) / bpm
          const lengthReal = note.Length?.RealValue ?? 0
          timeline.push({
            midi,
            timeSec,
            durationSec: (lengthReal * 4 * 60) / bpm,
            measureIndex,
          })
        }
      }
      iterator.moveToNext()
    }
  } catch {
    return timeline
  }
  osmd.cursor.reset()
  return timeline
}

export function StaffExample(props: StaffExampleProps): React.JSX.Element {
  const { xml, measures, play } = props
  // 回调不解构（契约签名为方法语法，解构触发 unbound-method）；统一经 props.onNoteClick 调用
  const containerRef = useRef<HTMLDivElement>(null)
  const osmdRef = useRef<OpenSheetMusicDisplay | undefined>(undefined)
  const schedulerRef = useRef<SchedulerHandle | undefined>(undefined)
  const [error, setError] = useState<string | undefined>(undefined)

  // 「坐标 → StaffNoteInfo」：点击与键盘 Enter/Space 共用（staff-rendering.md 4.2 官方代码路径）
  const activateAt = (clientX: number, clientY: number): void => {
    const osmd = osmdRef.current
    const sheet = osmd?.GraphicSheet
    if (osmd === undefined || sheet === undefined || props.onNoteClick === undefined) return
    const svgPoint = sheet.domToSvg(new PointF2D(clientX, clientY))
    const osmdPoint = sheet.svgToOsmd(svgPoint)
    const graphicalNote = sheet.GetNearestNote(osmdPoint, CLICK_MAX_DIST)
    if (graphicalNote === undefined) return
    const sourceNote = graphicalNote.sourceNote
    if (sourceNote === undefined || sourceNote.isRest()) return
    const staffEntry = graphicalNote.parentVoiceEntry?.parentStaffEntry
    const measureNumber = staffEntry?.parentMeasure?.MeasureNumber ?? 0
    const measureIdx = measureNumber > 0 ? measureNumber - 1 : 0
    const bpm = osmd.Sheet.SourceMeasures[measureIdx]?.TempoInBPM ?? 90
    const realValue = staffEntry?.getAbsoluteTimestamp?.().RealValue ?? 0
    props.onNoteClick({
      pitchName: sourceNote.Pitch?.ToString() ?? '',
      midi: sourceNote.halfTone + 12,
      measureNumber,
      timestampSec: (realValue * 4 * 60) / bpm,
    })
  }

  // 主效果：load + render（xml 或 measures 变化时重渲）
  useEffect(() => {
    const container = containerRef.current
    if (container === null) return
    let disposed = false
    const osmd = new OpenSheetMusicDisplay(container, {
      backend: 'svg',
      drawTitle: false,
      drawSubtitle: false,
      drawComposer: false,
      drawLyricist: false,
      autoResize: false,
    })
    osmdRef.current = osmd

    const run = async (): Promise<void> => {
      try {
        await osmd.load(xml)
        if (disposed) return
        // measures 为调用方兜底二次裁切参数（含端点）；XML 层切片由 lib/musicxml.ts
        // sliceMeasures 负责，本组件原样渲染传入的 xml。
        void measures
        osmd.render()
        setError(undefined)
        // 键盘可达：给每个音符头 SVG 节点补 tabindex/role/aria-label（复核问题 13）。
        // 音符头中心即点击定位坐标源，键盘 Enter 走同一条 GetNearestNote 路径。
        if (!disposed) {
          const noteheads = container.querySelectorAll<SVGElement>('.vf-notehead')
          noteheads.forEach((node, i) => {
            node.setAttribute('tabindex', '0')
            node.setAttribute('role', 'button')
            node.setAttribute('aria-label', `谱例音符 ${i + 1}（Enter 查看音名）`)
          })
        }
      } catch (e) {
        if (!disposed) setError(e instanceof Error ? e.message : String(e))
      }
    }
    void run()

    return () => {
      disposed = true
      osmdRef.current = undefined
      schedulerRef.current?.stop()
      schedulerRef.current = undefined
      container.replaceChildren()
    }
  }, [xml, measures])

  // 点击/键盘定位（GetNearestNote，staff-rendering.md 4.2 官方代码路径）
  useEffect(() => {
    const container = containerRef.current
    if (container === null || props.onNoteClick === undefined) return
    const onClick = (event: MouseEvent): void => {
      activateAt(event.clientX, event.clientY)
    }
    // 键盘：Enter/Space 在聚焦的音符头（.vf-notehead 带 tabindex）上触发，
    // 坐标取自该节点包围盒中心 —— 与点击路径完全一致。
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      const target = event.target as Element
      const notehead = target.closest?.('.vf-notehead')
      if (notehead === null || !(notehead instanceof SVGGraphicsElement)) return
      event.preventDefault()
      const box = notehead.getBoundingClientRect()
      activateAt(box.left + box.width / 2, box.top + box.height / 2)
    }
    container.addEventListener('click', onClick)
    container.addEventListener('keydown', onKeyDown)
    return () => {
      container.removeEventListener('click', onClick)
      container.removeEventListener('keydown', onKeyDown)
    }
    // activateAt 闭包随 render 重建；props 变化即重挂（与原实现口径一致）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props, xml, measures])

  // 播放：时间轴 → scheduleNotes；onCursor 驱动 OSMD 内建 cursor 逐音符前进。
  // reduced-motion：游标走带属 JS 驱动动画（复核问题 16），reduce 时不启动。
  useEffect(() => {
    if (play !== true) return
    if (readReducedMotion()) return
    const osmd = osmdRef.current
    if (osmd === undefined) return
    let cancelled = false
    const start = async (): Promise<void> => {
      await unlockAudio()
      const timeline = extractTimeline(osmd)
      if (cancelled || timeline.length === 0) return
      osmd.cursor.reset()
      osmd.cursor.show()
      const notes = timeline.map((entry) => ({
        midi: entry.midi,
        timeSec: entry.timeSec,
        durationSec: entry.durationSec,
      }))
      let lastIdx = -1
      schedulerRef.current = scheduleNotes(notes, getAudioContext(), (idx) => {
        // 游标推进：按 idx 差值步进 OSMD cursor（避免与音频时钟漂移）
        for (let step = Math.max(0, idx - lastIdx); step > 0; step -= 1) {
          osmd.cursor.next()
        }
        lastIdx = idx
      })
    }
    void start()
    return () => {
      cancelled = true
      schedulerRef.current?.stop()
      schedulerRef.current = undefined
      osmd.cursor.hide()
      osmd.cursor.reset()
    }
  }, [play, xml, measures])

  if (error !== undefined) {
    return (
      <div className={styles.frame} role="alert">
        谱例渲染失败：{error}
      </div>
    )
  }
  return (
    <div
      ref={containerRef}
      className={styles.frame}
      role="group"
      aria-label="五线谱谱例：点击或 Tab 到音符后按 Enter 查看音名"
    />
  )
}

export default StaffExample
