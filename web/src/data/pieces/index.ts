/**
 * 曲例导读数据模型与聚合（内容组独占，ARCHITECTURE.md §7）。
 *
 * 事实纪律（ARCHITECTURE.md §0.2）：所有「第几小节有什么」的陈述均以
 * web/资料参考 内 MusicXML 实测为准（本会话用 ElementTree 逐小节核对）；
 * 告死鸟仅有 PDF，只写 PDF 文本层可证事实（♩=77、cresc./dim.）。
 * 严禁引用 shuzi.html「笨鸥第 87 小节转调到降 E 大调」——实测《笨鸥》全曲
 * 调号自始至终只有第 1 小节 fifths=2（D 大调），无任何调号变化。
 */
import type { SymbolSource } from '../../types/notation'
import { benouEntry } from './benou'
import { gaosiniaoEntry } from './gaosiniao'
import { nanjingEntry } from './nanjing'

/** 曲例分段：每段 ≤ 16 小节（工程约束），小节号 1 基、含端点，供 sliceMeasures 裁切 */
export interface PieceSegment {
  readonly id: string
  readonly title: string
  /** 裁切范围（含端点，1 基）；与所选谱面文件（MusicXML）核实过的小节号 */
  readonly measures: readonly [number, number]
  /** 分段讲解（事实性陈述均已对照 MusicXML 实测） */
  readonly narration: string
  /** 关联图鉴条目 id（联动 SymbolEntry，便于「讲到哪、图鉴跳到哪」） */
  readonly relatedSymbolIds?: readonly string[]
}

/** 曲例条目 */
export interface PieceEntry {
  readonly id: string
  readonly title: string
  /** 原曲作者（PDF 署名原样保留，local-survey.md §四） */
  readonly originalArtist: string
  /** 制谱者（三份 PDF 统一署名，原样保留） */
  readonly engraver: string
  /** 谱面素材可用性：'musicxml'（含 .mid）/ 'pdf-only' */
  readonly format: 'musicxml' | 'pdf-only'
  /** public/scores/ 下的谱面文件名（存在性见本目录各文件的实测注记） */
  readonly scoreFile?: string
  readonly midiFile?: string
  /** 调号（MusicXML 实测 fifths 推出的大调名） */
  readonly keyName: string
  readonly timeSignature: '4/4'
  /** ♩= 数字（笨鸥/南京来自 MusicXML words 记号 + MIDI tempo 双证；告死鸟来自 PDF 文本层） */
  readonly tempo: number
  /** 总小节数（MusicXML 实测；告死鸟无 MusicXML，标 undefined 则不写数） */
  readonly totalMeasures?: number
  /** PDF 页数（pypdf 文本层实测；告死鸟 5 页） */
  readonly pdfPages: number
  /** 导读总述 */
  readonly summary: string
  /** 全曲读谱要点（只写实测可证内容） */
  readonly teachingPoints: readonly string[]
  readonly segments: readonly PieceSegment[]
  readonly sources: readonly SymbolSource[]
}

/** 独立试听素材（无对应谱面） */
export interface AudioOnlyEntry {
  readonly id: string
  readonly title: string
  readonly audioFile: string
  /** 时长秒（ffprobe 实测 236.533333）与码率 */
  readonly durationSec: number
  readonly bitrateKbps: number
  readonly summary: string
  readonly sources: readonly SymbolSource[]
}

/** 三首曲例（导读页主列表） */
export const allPieces: readonly PieceEntry[] = [benouEntry, nanjingEntry, gaosiniaoEntry]

/** 独立音频试听素材（上山岗.mp3） */
export const audioOnlyEntries: readonly AudioOnlyEntry[] = [
  {
    id: 'shanshangang',
    title: '上山岗',
    audioFile: 'audio/上山岗.mp3',
    durationSec: 236.5,
    bitrateKbps: 192,
    summary:
      '独立试听曲例（ffprobe 实测：时长 236.5 秒、192kbps）。ID3 标签仅有编码器信息（TSSE: Lavf59.16.100），未含任何署名性元数据；曲名与本站三份乐谱曲目均不对应，故作为独立听辨素材使用，不与任何谱面绑定，页面上不标注来源人物。',
    sources: [
      {
        title: '本地素材实测（ffprobe + ID3 读取）',
        url: 'https://github.com/',
        note: '时长与码率来自 ffprobe 输出；ID3 无署名，页面不得虚构作者（ARCHITECTURE.md §7）',
      },
    ],
  },
]

/** 按 id 取曲例 */
export function pieceById(id: string): PieceEntry | undefined {
  return allPieces.find((piece) => piece.id === id)
}
