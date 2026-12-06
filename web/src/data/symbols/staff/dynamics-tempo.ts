/**
 * 五线谱符号图鉴 · 力度与速度（staff-symbols-pedagogy.md §2.9–2.11 照录）。
 *
 * 速度 BPM 区间以英文 Wikipedia Tempo 条目为主、Dolmetsch 第 5 课注明分歧
 * （报告 §一.5）；力度表双源一致（EN Dynamics + Dolmetsch 第 21 课）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki } from '../sources'

const WIKI_DYNAMICS = enWiki('Dynamics (music)', 'Dynamic markings 全表照译')
const DOL_21 = dolmetsch(
  21,
  'Table of Dynamic Markings 交叉（fp/sfz/sfp/fz/rfz/più/meno/subito 扩展条目）',
)

export const dynamicsTempoEntries: readonly SymbolEntry[] = [
  {
    id: 'dynamic-piano-forte',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: 'p 到 f：力度主阶梯',
    nameEn: 'Dynamics: p / mp / mf / f',
    aliases: ['piano', 'forte', '力度记号'],
    category: 'dynamics-and-tempo',
    glyphSmufl: 'dynamicPiano',
    summary:
      '英文 Wikipedia Dynamic markings 表（照译）：piano = quiet（弱）、forte = loud（强）；pp/p、ff 分别注「very quiet / very loud」；两级之外还有 ppp（pianississimo，极弱）与 fff（fortississimo，「as loud and strong as possible」，最多可写四个 f）。',
    playingEffect:
      '力度记号没有绝对分贝标准（EN 与 D 均只给相对层级）——「p」永远相对本曲的 f 而言。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 420,
        notes: [
          { id: 'dynamic-p', keys: ['c/5'], duration: 'q', annotation: 'p' },
          { id: 'dynamic-mp', keys: ['e/5'], duration: 'q', annotation: 'mp' },
          { id: 'dynamic-mf', keys: ['g/5'], duration: 'q', annotation: 'mf' },
          { id: 'dynamic-f', keys: ['c/4'], duration: 'q', annotation: 'f' },
        ],
      },
    },
    sources: [WIKI_DYNAMICS, DOL_21],
  },
  {
    id: 'dynamic-extremes',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: 'ppp 与 fff：力度两级',
    nameEn: 'ppp / fff',
    category: 'dynamics-and-tempo',
    glyphSmufl: 'dynamicPPP',
    summary:
      'ppp（pianississimo，极弱）与 fff（fortississimo，极强）是阶梯两端；英文 Wikipedia 表注明 fff 意为「尽可能响亮有力」，并注明最多可写四个 f（ffff）。',
    sources: [WIKI_DYNAMICS],
  },
  {
    id: 'dynamic-sfz',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: '特强记号（sf / sfz / fz）',
    nameEn: 'Sforzando',
    aliases: ['sf', 'sfz', 'fz', 'sforzando'],
    category: 'dynamics-and-tempo',
    glyphSmufl: 'dynamicZ',
    summary:
      '「sfz 或 sf，即 sforzando，意为『突然非常响』，且只作用于给定的那一拍」（英文 Wikipedia Dynamics 条目原文照译）。Dolmetsch 第 21 课另列 fz（forzando: sudden accent）。',
    playingEffect: '单个音上的突强，与其后的音量无关。',
    sources: [WIKI_DYNAMICS, DOL_21],
  },
  {
    id: 'dynamic-rfz',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: '突强（一段落上）rfz',
    nameEn: 'Rinforzando',
    aliases: ['rf', 'rfz', 'rinforzando'],
    category: 'dynamics-and-tempo',
    summary:
      '「rinforzando 意为『加强』，指只作用于一个乐句的音量突增」（英文 Wikipedia Dynamics 条目照译；Dolmetsch 同表交叉）。',
    sources: [WIKI_DYNAMICS, DOL_21],
  },
  {
    id: 'dynamic-fp',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: '强后即弱（fp / sfp）',
    nameEn: 'Forte-piano',
    aliases: ['fp', 'sfp'],
    category: 'dynamics-and-tempo',
    summary: '「forte 立即转 piano」（Dolmetsch 第 21 课 fp 词条照译；sfp 同）。',
    sources: [DOL_21],
  },
  {
    id: 'dynamic-piu-meno',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: 'più / meno（更多 / 更少）',
    nameEn: 'più / meno',
    category: 'dynamics-and-tempo',
    summary:
      '「più p（più piano）意为『更弱』」（英文 Wikipedia Dynamics 条目照译）；meno 为「较少」。Dolmetsch 第 21 课另列 subito（suddenly，突然地，如 sub. p）。',
    sources: [WIKI_DYNAMICS, DOL_21],
  },
  {
    id: 'crescendo-diminuendo',
    kind: 'dynamic',
    staff: 'grand',
    nameZh: '渐强与渐弱（hairpin）',
    nameEn: 'Crescendo / Decrescendo / Diminuendo',
    aliases: ['cresc.', 'decresc.', 'dim.', '渐强', '渐弱'],
    category: 'dynamics-and-tempo',
    glyphSmufl: 'dynamicCrescendoHairpin',
    summary:
      '「三个意大利语词用于表示音量的渐变：crescendo（增大）、decrescendo（减小）、diminuendo（减小）。Decrescendo 与 diminuendo 含义大致相同」（英文 Wikipedia Dynamics 条目 Changes 节照译）。渐变常用张口/合口线条（hairpin）记写。',
    playingEffect: '渐变要拉开过程：起点处保持原力度，把变化压进线条的整个长度里。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 420,
        notes: [
          { id: 'crescendo-1', keys: ['c/5'], duration: 'q', annotation: 'cresc.' },
          { id: 'crescendo-2', keys: ['e/5'], duration: 'q' },
          { id: 'crescendo-3', keys: ['g/5'], duration: 'q' },
          { id: 'diminuendo-1', keys: ['c/4'], duration: 'q', annotation: 'dim.' },
          { id: 'diminuendo-2', keys: ['a/4'], duration: 'q' },
        ],
      },
    },
    sources: [WIKI_DYNAMICS, DOL_21],
  },
  {
    id: 'metronome-mark',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '节拍机记号（♩= 数字）',
    nameEn: 'Metronome mark',
    aliases: ['MM', 'Maelzel 节拍器'],
    category: 'dynamics-and-tempo',
    summary:
      "「Maelzel's metronome……MM=120——MM 是 Maelzel's Metronome 的缩写」（Dolmetsch 第 5 课 Metronome Marks 节照译）；「节拍机记号应当像其它速度标记一样只作参考」。英文 Wikipedia Tempo 条目补充：贝多芬的节拍器记号按其致出版商的信只适用于开头数小节。",
    playingEffect:
      '♩=90 表示以四分音符为一拍每分钟 90 次；若单位是附点音符（如 ♩.=60）则按该音符计拍。',
    sources: [dolmetsch(5, 'Metronome Marks 节原文照译'), enWiki('Tempo', '节拍器记号史交叉')],
  },
  {
    id: 'tempo-slow',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '慢速术语：Grave / Largo / Adagio / Lento',
    nameEn: 'Slow tempo terms',
    aliases: ['庄板', '广板', '柔板', '缓板'],
    category: 'dynamics-and-tempo',
    summary:
      '英文 Wikipedia Tempo 条目 BPM 区间（照录）：Grave 24–40、Largo 40–66、Larghetto 44–66、Adagio 44–76、Lento 40–60；Dolmetsch 第 5 课另列三套节拍器读数（19 世纪 Mälzel / 1950 年代机械 / 现代电子），各家区间并不一致。',
    playingEffect:
      '网站必须注明「各家参考区间不一，区间仅供定位」（报告 §2.10「两表差异说明」原文要求）。',
    sources: [
      enWiki('Tempo', 'BPM 区间表'),
      dolmetsch(5, 'Table of Tempo Markings（三年代节拍器对照，差异如实标注）'),
    ],
  },
  {
    id: 'tempo-medium',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '中速术语：Andante / Moderato / Allegretto',
    nameEn: 'Medium tempo terms',
    aliases: ['行板', '中板', '小快板'],
    category: 'dynamics-and-tempo',
    summary:
      '英文 Wikipedia 区间：Andante 56–108、Moderato 108–120、Allegretto 112–120（并注明 19 世纪中叶前用法不同）；Andantino 语义两可——「比 andante 略快或略慢」，Dolmetsch 第 5 课与 EN 均注明。',
    sources: [enWiki('Tempo', 'BPM 区间表'), dolmetsch(5, 'Andantino 语义两可注明')],
  },
  {
    id: 'tempo-fast',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '快速术语：Allegro / Vivace / Presto / Prestissimo',
    nameEn: 'Fast tempo terms',
    aliases: ['快板', '活板', '急板', '最急板'],
    category: 'dynamics-and-tempo',
    summary:
      '英文 Wikipedia 区间：Allegro 120–156、Vivace 156–176、Presto 168–200、Prestissimo 200 及以上；Dolmetsch 第 5 课区间更宽（Allegro 84–144 等），两表差异如实并列。',
    sources: [enWiki('Tempo', 'BPM 区间表'), dolmetsch(5, 'Table of Tempo Markings 对照')],
  },
  {
    id: 'tempo-change-terms',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '变速术语：accel. / rit. / a tempo / rubato',
    nameEn: 'Tempo change terms',
    aliases: ['accelerando', 'ritardando', 'rallentando', 'ritenuto', 'a tempo', 'rubato'],
    category: 'dynamics-and-tempo',
    summary:
      'Dolmetsch 第 5 课照译：accelerando（accel.）getting steadily faster；stringendo getting faster；ritardando（rit.）与 rallentando（rall.）getting gradually slower——两者定义相同（惯感 rall. 更缓和是教学惯例，来源未区分处如实标注）；ritenuto 为「立即转入较慢的稳定速度」（区别于渐进）；a tempo 回到先前速度；tempo primo 回到最初速度；rubato 为节奏形状相关的弹性处理——「整体速度不变，但一或数小节内部的节奏划分更自由」。',
    playingEffect: '变速术语要成对使用：rit. 之后必有 a tempo 收回。',
    sources: [
      dolmetsch(5, 'changing the tempo 节全套术语照译'),
      enWiki('Tempo', "ritenuto/rubato/l'istesso 交叉"),
    ],
  },
  {
    id: 'expression-terms',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '表情术语词典（dolce、cantabile、con brio……）',
    nameEn: 'Expression terms',
    aliases: ['表情记号', '意大利语术语'],
    category: 'dynamics-and-tempo',
    summary:
      'Dolmetsch 第 21 课 Table of General Musical Markings 收录 130+ 条意大利语术语（本站精选照录）：dolce 甜美地、cantabile 如歌地、espressivo 有表现力地、con brio 有活力地、con fuoco 火热地、grazioso 优雅地、maestoso 庄严地、scherzando 嬉戏地、pesante 沉重地、tranquillo 安静地、sempre 始终……修饰词：assai（very）、molto（much）、poco（little）、poco a poco（逐渐）、non troppo（不过分）、subito（突然）、senza（without）。',
    playingEffect:
      '法文 Au mouvement/Lent/Modéré/Vif/Vite/Rapide；德文 Langsam/Mäßig/Rasch/Schnell/Lebhaft——法德语术语同样常见于谱面（英文 Wikipedia Tempo 条目原文）。',
    sources: [
      dolmetsch(21, 'Table of General Musical Markings（130+ 条术语表实读）'),
      enWiki('Tempo', 'French/German tempo markings 节'),
    ],
  },
  {
    id: 'tempo-extreme-slow',
    kind: 'tempo',
    staff: 'grand',
    nameZh: '最慢端术语：Grave / Larghissimo',
    nameEn: 'Grave / Larghissimo',
    aliases: ['庄板', '最缓板'],
    category: 'dynamics-and-tempo',
    summary:
      'Grave 40 bpm 或以下（1950 年代节拍器作 44，EN 表 24–40）；Larghissimo 40 bpm 或以下（EN：24 bpm 及以下）——比 Largo 更慢的极端慢速区（Dolmetsch 第 5 课 Table of Tempo Markings 与 EN Tempo 条目双源）。',
    playingEffect: '各家参考区间不一，区间仅供定位（报告 §2.10「两表差异说明」）。',
    sources: [
      dolmetsch(5, 'Table of Tempo Markings（Grave/Larghissimo 行）'),
      enWiki('Tempo', 'BPM 区间表'),
    ],
  },
  {
    id: 'tempo-larghetto',
    kind: 'tempo',
    staff: 'grand',
    nameZh: 'Larghetto（小广板）',
    nameEn: 'Larghetto',
    aliases: ['小广板'],
    category: 'dynamics-and-tempo',
    summary:
      'Larghetto 60–66 bpm（Dolmetsch 第 5 课；EN 表 44–66）——词形是 Largo 的指小词（-etto），意为「比广板略快」。',
    sources: [
      dolmetsch(5, 'Table of Tempo Markings（Larghetto 行）'),
      enWiki('Tempo', 'BPM 区间表'),
    ],
  },
  {
    id: 'tempo-andantino',
    kind: 'tempo',
    staff: 'grand',
    nameZh: 'Andantino（小行板）',
    nameEn: 'Andantino',
    aliases: ['小行板'],
    category: 'dynamics-and-tempo',
    summary:
      'Andantino 语义两可：「比 andante 略快或略慢」——Dolmetsch 第 5 课与英文 Wikipedia Tempo 条目均注明此歧义（-ino 指小词本应更慢，历史上实际用法两向都有）。',
    playingEffect: '遇到 Andantino 先查该作曲家其他作品的速度语境，不能只按词典推断方向。',
    sources: [dolmetsch(5, 'Andantino 语义两可注明'), enWiki('Tempo', 'Andantino 条目交叉')],
  },
  {
    id: 'tempo-ritenuto-allargando',
    kind: 'tempo',
    staff: 'grand',
    nameZh: 'ritenuto 与 allargando',
    nameEn: 'Ritenuto / Allargando',
    aliases: ['突慢', '渐宽'],
    category: 'dynamics-and-tempo',
    summary:
      'ritenuto：「holding back tempo - sometimes suddenly taking a slower tempo」「take the new section at a slower steady pace than the preceding section」——区别于 ritardando 的渐进；allargando：「getting slower, and maybe also louder」（渐慢且可能渐强，Dolmetsch 第 5 课照译）。',
    playingEffect: 'ritenuto 是「立即」转慢并保持；allargando 常用于曲末收束，慢下来同时撑开。',
    sources: [
      dolmetsch(5, 'changing the tempo 节（ritenuto/allargando 词条）'),
      enWiki('Tempo', 'Additional terms 节'),
    ],
  },
  {
    id: 'tempo-piu-meno-mosso',
    kind: 'tempo',
    staff: 'grand',
    nameZh: 'più mosso / meno mosso',
    nameEn: 'Più mosso / Meno mosso',
    aliases: ['更快地', '稍慢地'],
    category: 'dynamics-and-tempo',
    summary:
      '「più mosso take the new section at a faster steady pace……meno mosso……slower steady pace」（Dolmetsch 第 5 课照译）——mosso 意为「移动」，più/meno 修饰后指乐段整体加快或放慢，与渐变的 accel./rit. 不同：mosso 是「稳定的新速度」。',
    playingEffect: 'più/meno mosso 落地即保持稳定速度行进，不是逐步渐变。',
    sources: [dolmetsch(5, 'mosso/più mosso/meno mosso 词条照译')],
  },
  {
    id: 'tempo-listesso',
    kind: 'tempo',
    staff: 'grand',
    nameZh: "l'istesso tempo（同速）",
    nameEn: "L'istesso tempo",
    aliases: ['同速', '等速'],
    category: 'dynamics-and-tempo',
    summary:
      "「the same tempo but where the meter changes, for example from 2/2 to 6/4」（Dolmetsch 第 5 课照译；英文 Wikipedia Tempo 条目 L'istesso 词条含 4/4→2/2 例子）——拍号变化后「实际音乐速度不变」的指示：单位拍的绝对时值随新拍号折算。",
    playingEffect:
      "换拍见到 l'istesso tempo：按新旧拍号的音符单位折算（如 2/2 的二分 = 4/4 的二分），音乐继续不停不抢。",
    sources: [
      dolmetsch(5, "l'istesso tempo 词条照译"),
      enWiki('Tempo', "L'istesso 词条（4/4→2/2 例子）"),
    ],
  },
]
