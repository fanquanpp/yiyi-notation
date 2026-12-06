/**
 * 曲例导读 ·《南京夜无电波讯号》（MusicXML 实测：C 大调 4/4、84 小节、♩=120）。
 *
 * 实测依据（本会话 ElementTree 逐小节核对 web/资料参考/南京夜无电波讯号.musicxml）：
 * - 调号：fifths=0（major）→ C 大调，无变化；divisions=480 恒定。
 * - 速度：words「♩ = 120」第 1 小节；MIDI tempo 120.0 BPM 双证。
 * - 记号位置实测：dynamics mf 在 m4；staccato 首现 m28（C5 八分音符）。
 * - m1–m8 音符序列逐音核对（见各段 narration）。
 * - PDF metadata Title 是「未命名乐谱」——展示以页面文本曲名为准（local-survey.md §3.4）。
 */
import { enWiki } from '../symbols/sources'
import type { PieceEntry } from './index'

export const nanjingEntry: PieceEntry = {
  id: 'nanjing',
  title: '南京夜无电波讯号',
  originalArtist: '花水r　本家',
  engraver: '唐朝那些事儿　制谱',
  format: 'musicxml',
  scoreFile: 'scores/南京夜无电波讯号.musicxml',
  midiFile: 'scores/南京-无电波讯号.mid',
  keyName: 'C 大调',
  timeSignature: '4/4',
  tempo: 120,
  totalMeasures: 84,
  pdfPages: 4,
  summary:
    '《南京夜无电波讯号》为 C 大调、4/4、84 小节、♩=120 的规整曲例（MusicXML 与 MIDI 速度双证）。右手声部 931 个音符、左手 1331 个，时值分布为八分（1622）、十六分（479）、四分（187）——没有 32 分音符与三连音标注，节奏型高度规整，是「识谱入门→节奏型」教学的首选曲目。左手为柱式和弦 + 附点低音的固定律动。',
  teachingPoints: [
    'C 大调零升降：调号 fifths=0，全部音符按基本音级读——第一首适合「只认位置、不管变音记号」的入门曲。',
    'm1 右手 A4-C5-D5-G5-E5(四分)-D5-C5：八分为主、第 5 个音拉长成四分，是「八分-四分」节奏型的标准样板（逐音实测）。',
    'AABA 前句：m1–m4 逐音核对显示 m3、m4 是 m1、m2 的近似重复（m4 尾音由 D5-C5 改为 E5-C5 落点）——读谱时先认出重复结构，一半小节就不用逐个读了。',
    '左手柱式和弦：m1 为 F2+F3 附点八分低音 + A3+C4+E4 柱式和弦的循环（F→G→E→A 进行）——练习「左右手各读各的声部」。',
    '力度记号 mf 实测在第 4 小节；断音记号 staccato 实测首现于第 28 小节（C5 八分音符）——本曲记号稀少，把注意力留给节奏。',
  ],
  segments: [
    {
      id: 'nanjing-opening',
      title: '规整八分主题（第 1–4 小节）',
      measures: [1, 4],
      narration:
        '右手 m1：A4/8 → C5/8 → D5/8 → G5/8 → E5/4 → D5/8 → C5/8（共 4.5+ 拍结构规整）；m2：D5/8 → G5/8 → E5/4 → D5/8 → C5/8 → C5/4；m3、m4 与 m1、m2 近似重复（A4 起 / D5 起），典型 AABA 前句。左手 m1：F2+F3（附点八分）→ F3/16 → A3+C4+E4 柱式和弦 → F2+F3 → F2+F3 → F3 → A3+C4+E4（四分）。实测 mf 力度记号在 m4。',
      relatedSymbolIds: ['time-signature', 'beam', 'dynamic-piano-forte'],
    },
    {
      id: 'nanjing-aaba',
      title: '乐句重复与柱式和弦（第 5–8 小节）',
      measures: [5, 8],
      narration:
        '逐音实测：m5–m6 与 m1–m2 完全相同（A4 起）；m7–m8 出现变化——m7 为 D5-E5-D5-C5-E5(4)-D5-C5，m8 尾拍落 G5-C5。重复结构中「哪里一样、哪里不一样」正是读谱训练点：先找相同骨架，再核对差异音。',
      relatedSymbolIds: ['note-value-staircase', 'slur'],
    },
    {
      id: 'nanjing-staccato',
      title: '断音记号（第 27–30 小节）',
      measures: [27, 30],
      narration:
        '实测 staccato 首现于第 28 小节：C5 八分音符带断音点（序列 G4/8 → B4/8 → A4/8 → C5/8 → B4/16 → D5/16 → C5[stac]/8 → E5/8 → …）。本曲唯一一处断音标注，用于把「断奏」图鉴条目与真实谱面对照。',
      relatedSymbolIds: ['staccato', 'beam'],
    },
  ],
  sources: [
    {
      title: '《南京夜无电波讯号》MusicXML 实测（web/资料参考/南京夜无电波讯号.musicxml）',
      url: 'https://github.com/',
      note: 'fifths=0、84 小节、4/4、♩=120（words）；m1–m8 音符序列、mf m4、staccato m28 为本会话逐音/逐小节核对结果',
    },
    {
      title: '《南京夜无电波讯号》PDF（pypdf 文本层实测）',
      url: 'https://github.com/',
      note: '署名「花水r　本家」「唐朝那些事儿　制谱」原样保留；PDF metadata Title 是「未命名乐谱」，展示以页面文本曲名为准',
    },
    {
      title: '《南京-无电波讯号》MIDI（本地素材实测）',
      url: 'https://github.com/',
      note: 'format 1、3 轨、192 ticks/quarter、tempo 120.0 BPM——与 MusicXML words 速度吻合',
    },
    enWiki('Key signature', 'C 大调（fifths=0）语义参考'),
  ],
}
