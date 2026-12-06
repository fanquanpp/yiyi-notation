/**
 * 曲例导读 ·《笨鸥》（MusicXML 实测：D 大调 4/4、105 小节、♩=90）。
 *
 * 实测依据（本会话 ElementTree 逐小节核对 web/资料参考/笨鸥.musicxml）：
 * - 调号：两声部均仅第 1 小节 fifths=2（major），全曲无调号变化 → D 大调。
 *   **严禁引用 shuzi.html「第 87 小节转调到降 E 大调」**（local-survey.md §3.2 已证伪）。
 * - 拍号：仅第 1 小节 4/4，无变化；divisions=480 恒定。
 * - 速度：words「♩ = 90」第 1 小节；MIDI tempo 90.0 BPM 双证。
 * - 记号位置实测：staccato 首现 m8（G3[eighth]）、tenuto 首现 m26（G5[16th]）、
 *   arpeggiate 首现 m18（G4/B4/F#5 琶音和弦）、dynamics mp 在 m10。
 * - 声部：P1（右手）与 P2（左手）两行大谱表。
 */
import { dolmetsch, enWiki } from '../symbols/sources'
import type { PieceEntry } from './index'

export const benouEntry: PieceEntry = {
  id: 'benou',
  title: '笨鸥',
  originalArtist: '純白　本家',
  engraver: '唐朝那些事儿　制谱',
  format: 'musicxml',
  scoreFile: 'scores/笨鸥.musicxml',
  midiFile: 'scores/笨鸥.mid',
  keyName: 'D 大调',
  timeSignature: '4/4',
  tempo: 90,
  totalMeasures: 105,
  pdfPages: 6,
  summary:
    '《笨鸥》为钢琴大谱表双手曲例：D 大调、4/4、105 小节、♩=90（MusicXML words 记号与 MIDI tempo 双证）。右手声部 1873 个音符、左手 2018 个，时值分布以十六分（1831）与八分（1672）为主，另有 32 分音符 84 个——是三首曲例中音符密度最高、最适合练习「单音→双音→和弦」进阶读谱的一首。',
  teachingPoints: [
    '调号锚点：D 大调（两个升号 F♯、C♯），全曲 105 小节调号自始至终只有第 1 小节的 fifths=2，没有任何调号变化（MusicXML 实测）——读谱时 F 与 C 全按调号升。',
    '开头旋律是清晰的 D 大调上行主题：第 1 小节 D4→E4→F♯4→G4 四个十六分音符，第 2 小节落到附点八分 A4 再级进下行——适合先「唱出音级」再上键盘。',
    '第 3 小节起出现双音（B4+F♯4），第 4 小节出现三音和弦（F♯4+B4+D5 二分音符）——从旋律到和声的过渡就发生在这两小节。',
    '记号实测位置：断音（staccato）最早出现在第 8 小节；琶音记号（arpeggiate）在第 18 小节的 G4+B4+F♯5 和弦上；保持音（tenuto）在第 26 小节；力度记号 mp 在第 10 小节——可用图鉴对应条目逐个认识。',
    '为什么适合进阶：16 分音符密集 + 32 分音符装饰 + 附点与延音线混用（全曲 tied 260 处、dot 95 处），是「把时值阶梯读熟」之后最好的应用题。',
  ],
  segments: [
    {
      id: 'benou-opening',
      title: '主题与调号（第 1–4 小节）',
      measures: [1, 4],
      narration:
        'D 大调上行主题：m1 为 D4-E4-F♯4-G4 四个十六分音符；m2 附点八分 A4 后接 G4（延音线连到八分 G4）再级进下行并插入四分休止；m3 出现 A♯4 临时记号与 B4+F♯4 双音；m4 落在 F♯4+B4+D5 三音和弦（各二分音符）上。左手 m1 整小节休止（全休止符形），m2 起以 D3、A3、C♯4 分解进入。',
      relatedSymbolIds: ['key-signature', 'dot', 'tie', 'rest-family', 'grand-staff'],
    },
    {
      id: 'benou-articulation',
      title: '断音与双音进行（第 5–8 小节）',
      measures: [5, 8],
      narration:
        'm5 是四音附点二分和弦（D4+F♯4+G♯4+B4，G♯ 为临时记号）加四分休止；m6–m8 左右手进入八分/十六分交替的流动织体。实测 staccato 首现于 m8 的 G3 八分音符（左手）——断音记号在本曲由左手先引入。',
      relatedSymbolIds: ['staccato', 'accidental-sharp', 'beam', 'note-value-staircase'],
    },
    {
      id: 'benou-arpeggio',
      title: '力度记号 mp 与织体展开（第 9–12 小节）',
      measures: [9, 12],
      narration:
        '实测 dynamics mp 记号位于第 10 小节——这是全曲唯一一处 MusicXML dynamics 标注，作为进入展开前的力度锚点。本段左右手均为八分音符为主的分解进行。',
      relatedSymbolIds: ['dynamic-piano-forte'],
    },
    {
      id: 'benou-arpeggio-chord',
      title: '琶音记号（第 17–20 小节）',
      measures: [17, 20],
      narration:
        '实测 arpeggiate 记号位于第 18 小节首拍：G4、B4、F♯5 构成的和弦自下而上滚奏（后续八分音符 E5、F♯5 延续旋律）。这是全曲唯一一处琶音标注——把「琶音记号」图鉴条目与谱面直接对照。',
      relatedSymbolIds: ['arpeggio-sign'],
    },
    {
      id: 'benou-tenuto',
      title: '保持音与和弦块（第 25–28 小节）',
      measures: [25, 28],
      narration:
        '实测 tenuto 首现于第 26 小节十六分音符 G5 上（D5-F♯5-A5-F♯5-A5 序列中），该段右手为四分/八分/十六分混合节奏；注意保持音记号「-」写在音符上方，与增时线的位置区别。',
      relatedSymbolIds: ['tenuto', 'note-anatomy', 'beam'],
    },
  ],
  sources: [
    {
      title: '《笨鸥》MusicXML 实测（web/资料参考/笨鸥.musicxml）',
      url: 'https://github.com/',
      note: '调号 fifths=2 无变化、105 小节、4/4、♩=90（words）；staccato m8 / tenuto m26 / arpeggiate m18 / dynamics mp m10 均为本会话逐小节核对结果',
    },
    {
      title: '《笨鸥》PDF（MuseScore Studio 4.5.2 导出，pypdf 文本层实测）',
      url: 'https://github.com/',
      note: '署名「純白　本家」「唐朝那些事儿　制谱」原样保留；6 页',
    },
    {
      title: '《笨鸥》MIDI（本地素材实测）',
      url: 'https://github.com/',
      note: 'format 1、3 轨、192 ticks/quarter、tempo 90.0 BPM——与 MusicXML words 速度吻合',
    },
    enWiki('Key signature', 'D 大调调号语义（fifths=2）参考'),
    dolmetsch(9, '调号识别规则参考（最后一升号上方小二度 = D）'),
  ],
}
