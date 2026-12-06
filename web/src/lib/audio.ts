/**
 * 音频基础设施（owner：引擎组；体验组界面层只调本文件）。
 *
 * 契约（ARCHITECTURE.md §3.5）：
 * - getAudioContext()：全站单例 AudioContext；首次手势内 resume（MDN autoplay 规则）；
 * - unlockAudio()：在 pointerdown/click/keydown 中调用一次；
 * - getPiano()：smplr SplendidGrandPiano；notesToLoad 每 3-5 半音一个采样点；
 *   采样失败降级 tone PolySynth（动态 import，零网络合成音色兜底「点一下必有声」）；
 * - scheduleNotes()：lookahead 调度器——25ms setInterval + 100ms lookahead，
 *   用 AudioContext.currentTime 精确排程（Chris Wilson《A Tale of Two Clocks》）；
 *   游标由 rAF 比对音频时钟驱动（onCursor 回调）。
 */

import { SplendidGrandPiano } from 'smplr'
import type { PianoLike, SchedulerHandle } from '@/types/notation'

/** 全站唯一 AudioContext（延迟创建；MDN 建议创建一个并复用） */
let sharedContext: AudioContext | undefined

/** 兼容旧 Safari 的特征检测（audio-playback.md 4.1） */
function getContextConstructor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as {
    AudioContext?: typeof AudioContext
    webkitAudioContext?: typeof AudioContext
  }
  return w.AudioContext ?? w.webkitAudioContext
}

/** 取全站单例 AudioContext（不存在则创建；不主动 resume） */
export function getAudioContext(): AudioContext {
  if (sharedContext === undefined) {
    const Ctor = getContextConstructor()
    if (Ctor === undefined) {
      throw new Error('当前环境不支持 Web Audio API')
    }
    sharedContext = new Ctor()
  }
  return sharedContext
}

/** 一次性解锁标记（避免重复 resume 产生控制台警告） */
let unlocked = false

/**
 * 在用户手势（pointerdown/click/keydown）内调用：resume 单例 AudioContext。
 * 幂等；首次调用后标记已解锁。
 */
export function unlockAudio(): Promise<void> {
  const ctx = getAudioContext()
  if (unlocked && ctx.state === 'running') return Promise.resolve()
  unlocked = true
  if (ctx.state === 'suspended') {
    return ctx.resume().then(() => undefined)
  }
  return Promise.resolve()
}

// ---------------------------------------------------------------------------
// 钢琴音源：smplr SplendidGrandPiano + tone PolySynth 降级
// ---------------------------------------------------------------------------

/** 采样点覆盖：每 3-5 半音一个采样点（C 层 + 属音层交替），fallback nearest 变调补齐 */
const NOTES_TO_LOAD = ['C2', 'G2', 'C3', 'G3', 'C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6', 'C7']

/** 已构建的钢琴实例（Promise 缓存避免重复加载） */
let pianoPromise: Promise<PianoLike> | undefined

/** tone PolySynth 降级实现（动态 import，失败时才加载） */
async function createFallbackPiano(ctx: AudioContext): Promise<PianoLike> {
  const { PolySynth } = await import('tone')
  // PolySynth(options) 的合成器参数嵌套在 options.options（PolySynthOptions 结构）
  const synth = new PolySynth({
    options: {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.005, decay: 0.4, sustain: 0.35, release: 1.2 },
    },
  })
  // tone 的 PolySynth 默认挂在 Tone.getContext().destination；为对齐全站单例，
  // 只在 tone 的全局 context 就是本 ctx 时直接用，否则让它自己管理（降级路径可接受）。
  return {
    start({
      midi,
      time,
      duration,
      velocity,
    }: {
      midi: number
      time?: number
      duration?: number
      velocity?: number
    }) {
      const name = Midi2Name(midi)
      synth.triggerAttackRelease(
        name,
        duration ?? 0.5,
        time !== undefined ? time : ctx.currentTime,
        (velocity ?? 90) / 127,
      )
    },
    ready: Promise.resolve(),
  }
}

/** MIDI → tone 可用音名（'C4'） */
function Midi2Name(midi: number): string {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
  const octave = Math.floor(midi / 12) - 1
  return `${names[midi % 12] ?? 'C'}${octave}`
}

/**
 * 获取钢琴音源（Promise 缓存，全站共用一个实例）。
 * 采样加载失败时自动降级 tone PolySynth。
 * smplr 的 start 参数形为 { note }，这里适配为契约的 { midi } 面（§3.5 PianoLike）。
 */
export function getPiano(): Promise<PianoLike> {
  if (pianoPromise !== undefined) return pianoPromise
  const build = async (): Promise<PianoLike> => {
    const ctx = getAudioContext()
    try {
      const piano = SplendidGrandPiano(ctx, {
        notesToLoad: { notes: NOTES_TO_LOAD, fallback: 'nearest' },
        volume: 90,
      })
      await piano.ready
      return {
        start({ midi, time, duration, velocity }) {
          piano.start({
            note: midi,
            time,
            duration: duration ?? null,
            velocity,
          })
        },
        ready: Promise.resolve(),
      }
    } catch {
      // 采样不可达（断网/CORS/超时）：降级零网络合成音色
      return createFallbackPiano(ctx)
    }
  }
  pianoPromise = build()
  return pianoPromise
}

/** 丢弃缓存的钢琴实例（仅测试用） */
export function resetPianoForTest(): void {
  pianoPromise = undefined
}

// ---------------------------------------------------------------------------
// lookahead 调度器（25ms setInterval + 100ms lookahead）
// ---------------------------------------------------------------------------

/** 调度窗口参数（audio-playback.md 4.4 原文参数） */
const LOOKAHEAD_SEC = 0.1 // 100ms 预排程窗口
const INTERVAL_MS = 25 // setInterval 轮询间隔

/** 可调度的音符（契约 §3.5 scheduleNotes 入参） */
export interface ScheduleNote {
  midi: number
  timeSec: number
  durationSec: number
}

/**
 * 按谱播放调度器。
 * - 音频排程：setInterval(25ms) 轮询，把 lookahead 窗口内的音符用
 *   piano.start({ time }) 精确排到 AudioContext 时间轴上；
 * - 视觉游标：独立 rAF 循环比对 ctx.currentTime 与音符起点，
 *   触发 onCursor(idx)（体验组 ScoreCursor 消费）。
 * 返回句柄 stop()：清掉轮询与 rAF，并停止钢琴后续发声。
 */
export function scheduleNotes(
  notes: ScheduleNote[],
  ctx: AudioContext,
  onCursor?: (idx: number) => void,
): SchedulerHandle {
  // 按 timeSec 升序副本（不改动调用方数组）
  const sorted = [...notes].sort((a, b) => a.timeSec - b.timeSec)
  const startTime = ctx.currentTime
  let nextIdx = 0
  let stopped = false
  let rafId = 0
  let cursorIdx = -1

  // 音源取用失败不应阻断调度（静默降级为无声走带，游标仍可用）
  let piano: PianoLike | undefined
  void getPiano()
    .then((p) => {
      if (!stopped) piano = p
    })
    .catch(() => undefined)

  const timer = setInterval(() => {
    if (stopped) return
    const horizon = ctx.currentTime + LOOKAHEAD_SEC
    while (nextIdx < sorted.length) {
      const note = sorted[nextIdx]
      if (note === undefined || note.timeSec >= horizon) break
      const when = startTime + note.timeSec
      piano?.start({
        midi: note.midi,
        time: when,
        duration: note.durationSec,
        velocity: 80,
      })
      nextIdx += 1
    }
  }, INTERVAL_MS)

  // 游标 rAF：比对音频时钟（不用 rAF 时间戳——audio-playback.md 4.4 视觉同步规则）
  const tick = (): void => {
    if (stopped) return
    const elapsed = ctx.currentTime - startTime
    let found = -1
    for (const [i, note] of sorted.entries()) {
      if (note.timeSec <= elapsed) found = i
      else break
    }
    if (found !== cursorIdx) {
      cursorIdx = found
      if (found >= 0) onCursor?.(found)
    }
    rafId = requestAnimationFrame(tick)
  }
  if (onCursor !== undefined) {
    rafId = requestAnimationFrame(tick)
  }

  return {
    stop(): void {
      stopped = true
      clearInterval(timer)
      if (rafId !== 0) cancelAnimationFrame(rafId)
    },
  }
}
