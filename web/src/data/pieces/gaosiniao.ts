/**
 * 曲例导读 ·《告死鸟》（仅 PDF——无 MusicXML/MIDI）。
 *
 * 事实纪律：本条目只写 PDF 文本层可证事实（pypdf 实测）：♩=77、多处
 * cresc./(cresc.)/dim.、5 页、署名。任何「第几小节有什么」的陈述一律
 * 不写（PDF 符号字形在文本层编码不可定位，local-survey.md §六.1 如实记录），
 * 待 MusicXML 转写核实后补齐——涉及未核实的「待核」处均已标注。
 */
import { enWiki } from '../symbols/sources'
import type { PieceEntry } from './index'

export const gaosiniaoEntry: PieceEntry = {
  id: 'gaosiniao',
  title: '告死鸟',
  originalArtist: 'ilem　本家',
  engraver: '唐朝那些事儿　制谱',
  format: 'pdf-only',
  // 无 MusicXML：不设 scoreFile / midiFile（谱面交互渲染待转写后再加）
  keyName: '待核（PDF 文本层无调号信息）',
  timeSignature: '4/4',
  tempo: 77,
  // 无 MusicXML 实测：总小节数不写（不凭 PDF 目检杜撰）
  pdfPages: 5,
  summary:
    '《告死鸟》为本站三首曲例中唯一仅存 PDF 的一首（MuseScore Studio 4.5.2 导出，5 页）：速度 ♩=77、谱面带多处 cresc./(cresc.)/dim. 力度层次（pypdf 文本层实测）。因没有 MusicXML/MIDI，本条目只收录文本层可证事实；「第几小节有什么」的陈述一律待转写核实后补齐——这也是本站「事实以谱面文件实测为准」纪律的示范条目。',
  teachingPoints: [
    '♩=77 属于中偏慢速度：比《南京夜无电波讯号》的 ♩=120 慢约三分之一，读谱节奏更从容。',
    '力度层次是本曲教学重点：cresc.（渐强）与 dim.（渐弱）术语在文本层多处出现——对照「渐强与渐弱（hairpin）」图鉴条目阅读。',
    '提示：PDF 与 MusicXML 是两次独立导出、内容可能有差异（local-survey.md §3.2 教训）——本站等该曲有 MusicXML 后才启用谱面交互与逐小节导读。',
    '「待核」事项：调号、总小节数、记号位置——均不凭目检印象补写。',
  ],
  segments: [
    {
      id: 'gaosiniao-overview',
      title: '谱面概览（仅 PDF 文本层事实）',
      measures: [1, 1],
      narration:
        '首页文本层：曲名「告死鸟」、作者「ilem　本家」、制谱「唐朝那些事儿　制谱」、速度 ♩=77。乐曲内部结构（小节划分、调号、具体记号位置）待 MusicXML 转写后补齐；裁切范围暂设 [1,1] 占位，界面组渲染本段前应检查 scoreFile 是否存在。',
      relatedSymbolIds: ['crescendo-diminuendo', 'metronome-mark'],
    },
  ],
  sources: [
    {
      title: '《告死鸟》PDF（MuseScore Studio 4.5.2 导出，pypdf 文本层实测）',
      url: 'https://github.com/',
      note: 'Title「告死鸟」、5 页、♩=77、cresc./(cresc.)/dim. 文本可证；署名原样保留',
    },
    {
      title: '「待核」声明',
      url: 'https://github.com/',
      note: '调号/小节数/记号位置无 MusicXML 可证——本站不凭 PDF 目检补写（local-survey.md §六.1 纪律）',
    },
    enWiki('Tempo', '♩=77 的速度语义参考'),
  ],
}
