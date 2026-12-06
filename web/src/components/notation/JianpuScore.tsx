/**
 * 简谱谱面组件（owner：引擎组）。
 *
 * 契约（ARCHITECTURE.md §3.4）：JianpuScoreProps { score, onSymbolClick?, highlight?, tempo?, playable? }。
 * - 渲染走 src/notation/render.ts（纯 TS SVG 生成），本组件只做挂载与交互；
 * - 每个语义记号 <g data-symbol data-idx>：点击回调 onSymbolClick(idx)；
 *   键盘可达：音符/休止符 <g> 带 tabindex=0 + role=button + Enter/Space 触发（质量门禁 §10.3）；
 * - playable=true 时点击音符发声（走 lib/audio.ts 手势解锁 + smplr）；
 * - 高亮：highlight 集合内的 data-idx 加 .is-highlight 类（强调只靠描边/亮度，无发光）。
 */

import { useEffect, useMemo, useRef } from 'react'
import type { JianpuScoreModel, JianpuScoreProps } from '@/types/notation'
import { renderJianpuScore } from '@/notation/render'
import { enumerateJianpuItems, isJianpuNote } from '@/notation/model'
import { getPiano, unlockAudio } from '@/lib/audio'
import styles from './JianpuScore.module.css'

/** 高亮态 CSS 类名（样式强调 = 边框描边/文字亮度，禁发光） */
const HIGHLIGHT_CLASS = 'is-highlight'

export function JianpuScore(props: JianpuScoreProps): React.JSX.Element {
  const { score, highlight, tempo, playable } = props
  // 回调不解构（契约签名为方法语法，解构触发 unbound-method）；统一经 props.onSymbolClick 调用
  const containerRef = useRef<HTMLDivElement>(null)

  // 渲染 SVG（纯字符串，无副作用；model 变化时重算）
  const rendered = useMemo(() => {
    try {
      return renderJianpuScore(score, {})
    } catch {
      return null
    }
  }, [score])

  // tempo prop 覆盖 score.tempo 的展示（渲染层 tempo 取 score.tempo，
  // 覆盖值通过 data-tempo 属性透传给调用方/播放器）
  const effectiveTempo = tempo ?? score.tempo

  // 高亮集合变化：直接改 DOM 类（避免重渲整份 SVG）
  useEffect(() => {
    const container = containerRef.current
    if (container === null) return
    container.querySelectorAll<SVGGElement>('g[data-idx]').forEach((node) => {
      const idxText = node.getAttribute('data-idx')
      if (idxText === null) return
      const idx = Number(idxText)
      const on = highlight !== undefined && highlight.has(idx)
      node.classList.toggle(HIGHLIGHT_CLASS, on)
    })
  }, [highlight, rendered])

  // 点击处理：命中带 data-idx 的记号 → 回调；playable 时发声
  const handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const target = (event.target as Element).closest<SVGGElement>('g[data-idx]')
    if (target === null) return
    const idxText = target.getAttribute('data-idx')
    if (idxText === null) return
    const idx = Number(idxText)
    props.onSymbolClick?.(idx)
    if (playable === true) void playAt(score, idx).catch(() => undefined)
  }

  // 键盘可达：Enter/Space 触发（目标 g 已带 tabindex/role）
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const target = (event.target as Element).closest<SVGGElement>('g[data-idx]')
    if (target === null) return
    event.preventDefault()
    const idxText = target.getAttribute('data-idx')
    if (idxText === null) return
    const idx = Number(idxText)
    props.onSymbolClick?.(idx)
    if (playable === true) void playAt(score, idx).catch(() => undefined)
  }

  if (rendered === null) {
    return (
      <div className={styles.frame} role="alert">
        谱面数据无法渲染。
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={styles.frame}
      data-tempo={effectiveTempo}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      dangerouslySetInnerHTML={{ __html: rendered.svg }}
    />
  )
}

/** 点击发声：idx → 音符 → MIDI（playable 路径；手势内先解锁） */
async function playAt(score: JianpuScoreModel, idx: number): Promise<void> {
  await unlockAudio()
  const items = enumerateJianpuItems(score)
  const found = items.find((entry: { idx: number }) => entry.idx === idx)
  if (found === undefined || !isJianpuNote(found.item)) return
  const piano = await getPiano()
  const midiNote = found.item
  // 中音 1 = MIDI 60（B13 缺省配置；独立配置项后续接教学页设置）
  const scaleSemitones = [0, 2, 4, 5, 7, 9, 11]
  const degree = (((midiNote.pitch - 1) % 7) + 7) % 7
  const midi =
    60 +
    (scaleSemitones[degree] ?? 0) +
    midiNote.octave * 12 +
    (midiNote.accidental === '#' ? 1 : midiNote.accidental === 'b' ? -1 : 0)
  piano.start({ midi, duration: 0.6, velocity: 80 })
}

export default JianpuScore
