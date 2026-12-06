/**
 * 依依相音 · 全站契约类型（owner：引擎组）
 *
 * 本文件是 docs/ARCHITECTURE.md §3 冻结签名的落地实现（M0 里程碑交付物）。
 * 其它三组（内容 / 界面 / 体验）只允许 import，不得改写本文件。
 *
 * 约定：
 * - 图鉴条目 id：kebab-case 英文（如 `g-clef`、`staccato`）；简谱专属条目加 `jianpu-` 前缀。
 * - 简谱一切时值以「四分音符 = 1」为单位的有理数表示（八分 = 0.5，附点四分 = 1.5），
 *   避免浮点误差在渲染层扩散。
 */

/** 图鉴条目 id：kebab-case 英文，见 ARCHITECTURE.md §6 */
export type SymbolId = string

/** 单条出处。图鉴条目 sources 至少 1 条；未经核实的事实不得在此字段之外杜撰出处。 */
export interface SymbolSource {
  /** 来源名，如「英文 Wikipedia: Clef (CC BY-SA 4.0)」 */
  title: string
  url: string
  /** 引用说明，如「定义照译；Dolmetsch 第 21 课交叉」 */
  note?: string
}

/** 符号分类（区分大类的粗键；图鉴页内的细分类用 SymbolEntry.category） */
export type SymbolKind =
  | 'clef'
  | 'staff'
  | 'note-value'
  | 'rest'
  | 'accidental'
  | 'key-signature'
  | 'time-signature'
  | 'articulation'
  | 'ornament'
  | 'dynamic'
  | 'tempo'
  | 'repeat'
  | 'pedal'
  | 'jianpu-specific'
  | 'other'

/** 谱例数据：五线谱手工谱例（VexFlow）/ 简谱模型 / 双轨对照 三选一 */
export type SymbolExample =
  | { system: 'vex'; spec: VexExampleSpec } // staff: 'grand' 用
  | { system: 'jianpu'; spec: JianpuScoreModel } // staff: 'numbered' 用
  | { system: 'both'; vex: VexExampleSpec; jianpu: JianpuScoreModel } // 对照条目

/** 图鉴条目（内容组数据模块用 `satisfies` 收口） */
export interface SymbolEntry {
  readonly id: SymbolId
  readonly kind: SymbolKind
  /** 'numbered' = 简谱专属；'grand' = 五线谱（大谱表为主）；'both' = 对照条目 */
  readonly staff: 'numbered' | 'grand' | 'both'
  readonly nameZh: string
  readonly nameEn?: string
  readonly aliases?: string[]
  /** 图鉴分类键（ARCHITECTURE.md §6 固定键集合） */
  readonly category: string
  /** SMuFL 字形名，如 'gClef'/'accidentalSharp'/'articStaccatoAbove'（tie/slur 无独立字形） */
  readonly glyphSmufl?: string
  /** 定义（逐条标注出处等级） */
  readonly summary: string
  /** 演奏效果 */
  readonly playingEffect?: string
  /** 谱例数据 */
  readonly example?: SymbolExample
  /** 「异写」争议标注（如简谱断音 ▽▼ vs 圆点、休止符延长两种写法） */
  readonly variantNotes?: string
  /** ≥1 条；未经核实的条目不得出此字段之外杜撰出处 */
  readonly sources: SymbolSource[]
}

// ---------------------------------------------------------------------------
// §3.2 简谱数据模型（jianpu-rendering.md §三 数据结构照用）
// ---------------------------------------------------------------------------

/** 简谱音符 */
export interface JianpuNote {
  kind: 'note'
  /** 相对音级 1-7 */
  pitch: number
  /** 相对中音的八度偏移：-2..+2（高低音点个数） */
  octave: number
  /** 临时变音记号：升 / 降 / 还原 */
  accidental?: '#' | 'b' | 'n'
  /** 四分 = 1；八分 = 0.5；附点四分 = 1.5 */
  duration: number
  /** 附点个数 */
  dots: number
  /** 连音符：n=3 表三连音；groupIdx 为同组连音的组号 */
  tuplet?: { n: number; groupIdx: number }
  /** 发音记号（B8：断音渲染用 ▼ 实心倒三角；圆点只留给八度点与附点） */
  articulation?: ('staccato' | 'tenuto' | 'accent' | 'breath')[]
  /** 挂在该音上的歌词字 */
  lyric?: string
}

/** 简谱休止符（0） */
export interface JianpuRest {
  kind: 'rest'
  duration: number
  dots: number
}

/** 小节线种类（B10：终止线一细一粗；反复记号 ||: :||） */
export type JianpuBarline =
  'single' | 'double' | 'end' | 'repeat-start' | 'repeat-end' | 'repeat-both'

/** 简谱小节 */
export interface JianpuMeasure {
  items: (JianpuNote | JianpuRest)[]
  barline?: JianpuBarline
}

/** 声部（多声部上下叠置，纵向对齐同一时刻） */
export interface JianpuVoice {
  measures: JianpuMeasure[]
}

/** 简谱乐谱模型 */
export interface JianpuScoreModel {
  /** '1=C' | '1=bB' | '6=m' …（正式谱用字母+降号：1=bB） */
  keySignature: string
  /** '4/4' */
  timeSignature: string
  /** ♩= 数字 */
  tempo?: number
  voices: JianpuVoice[]
}

// ---------------------------------------------------------------------------
// §3.3 五线谱谱例规格（VexFlow 手工精排）
// ---------------------------------------------------------------------------

/** 单个音符/和弦/休止符规格 */
export interface VexNoteSpec {
  /** 图鉴联动 id（kebab-case），Registry 注册 + data-id 落到 SVG 节点 */
  id: string
  /** VexFlow keys：['c/4']；和弦多元素 ['c/4','e/4','g/4'] */
  keys: string[]
  /** 'w'|'h'|'q'|'8'|'16'|'32'；休止加 'r'（'qr'） */
  duration: string
  dots?: number
  accidental?: 'n' | '#' | 'b' | '##' | 'bb'
  /** VexFlow articulation codes：'a.'（staccato）|'a-'（tenuto）|'a>'|'a^' */
  articulation?: string[]
  /** VexFlow ornament codes：'tr' 等 */
  ornament?: string[]
  /** 文字标注（力度/术语） */
  annotation?: string
}

/** 手工谱例规格 */
export interface VexExampleSpec {
  /** grand = 大谱表（StaveConnector 花括线） */
  clef?: 'treble' | 'bass' | 'grand'
  /** tonal 格式：'C'|'G'|'F'|'Bb'… */
  keySignature?: string
  /** '4/4' | 'C' | 'C|' */
  timeSignature?: string
  notes: VexNoteSpec[]
  /** 缺省 420 */
  width?: number
}

// ---------------------------------------------------------------------------
// §3.4 组件 Props（三个谱面组件，owner：引擎组）
// ---------------------------------------------------------------------------

/** 五线谱音符点击信息（OSMD GetNearestNote 定位结果） */
export interface StaffNoteInfo {
  /** 'C4'（SPN） */
  pitchName: string
  midi: number
  measureNumber: number
  /** 官方 iterator 时间提取式：RealValue * 4 * 60 / bpm（恒 BPM 假设） */
  timestampSec: number
}

/** 简谱谱面组件 Props */
export interface JianpuScoreProps {
  score: JianpuScoreModel
  /** idx = model 遍历序号 */
  onSymbolClick?(idx: number): void
  /** 高亮的 model 遍历序号集合 */
  highlight?: Set<number>
  /** 覆盖 score.tempo */
  tempo?: number
  /** true 时点击发声（走 lib/audio.ts） */
  playable?: boolean
}

/** 五线谱谱例组件 Props（OSMD 封装，渲染真实 MusicXML 片段） */
export interface StaffExampleProps {
  /** MusicXML 片段（可由 lib/musicxml.ts sliceMeasures 产出） */
  xml: string
  /** 兜底二次裁切（含端点） */
  measures?: [number, number]
  /** 内部走 GetNearestNote */
  onNoteClick?(note: StaffNoteInfo): void
  /** true 时显示走带游标并按谱播放（smplr + lookahead） */
  play?: boolean
}

/** 五线谱手工谱例组件 Props（VexFlow 封装） */
export interface VexExampleProps {
  spec: VexExampleSpec
  highlightIds?: string[]
  /** id = VexNoteSpec.id */
  onSymbolClick?(id: string): void
}

// ---------------------------------------------------------------------------
// §3.5 lib/audio.ts 对外 API 类型（实现见 src/lib/audio.ts）
// ---------------------------------------------------------------------------

/** 钢琴音源抽象（smplr SplendidGrandPiano 的最小面） */
export interface PianoLike {
  start(note: { midi: number; time?: number; duration?: number; velocity?: number }): void
  ready: Promise<void>
}

/** 播放调度句柄 */
export interface SchedulerHandle {
  stop(): void
}

// ---------------------------------------------------------------------------
// §3.6 lib/musicxml.ts 对外 API 返回的音符时间轴条目
// ---------------------------------------------------------------------------

/** MusicXML 音符时间轴条目（时长秒 = duration/divisions × (60/bpm)；tie 合并） */
export interface MusicXmlNoteEvent {
  midi: number
  measure: number
  timeSec: number
  durationSec: number
}
