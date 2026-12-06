/**
 * 五线谱符号图鉴 · 变音记号与调号（staff-symbols-pedagogy.md §2.3 照录）。
 *
 * 临时记号作用范围规则三源一致（EN Accidental + Dolmetsch 第 9 课 + 中文 Wikipedia
 * 变音记号条目），可直接作权威文案（报告 §四.1）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const accidentalsAndKeysEntries: readonly SymbolEntry[] = [
  {
    id: 'accidental-sharp',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '升号',
    nameEn: 'Sharp',
    aliases: ['♯', '升记号'],
    category: 'accidentals-and-keys',
    glyphSmufl: 'accidentalSharp',
    summary: '「升号把一个音的音高升高半音」（英文 Wikipedia Accidental (music) 条目原文照译）。',
    playingEffect:
      '同一小节内：升号作用于其后同音高（同八度）的同名音，直到小节线或被其它变音记号取消；经延音线连到下一小节时继续有效；不同八度需重标（三源一致规则，见报告 §四.1）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'accidental-sharp-f4',
            keys: ['f/4'],
            duration: 'q',
            accidental: '#',
            annotation: '升 F',
          },
          {
            id: 'accidental-sharp-again',
            keys: ['f/4'],
            duration: 'q',
            annotation: '小节内仍生效',
          },
          {
            id: 'accidental-sharp-octave',
            keys: ['f/5'],
            duration: 'q',
            annotation: '高八度需重标',
          },
        ],
      },
    },
    sources: [
      enWiki('Accidental (music)', '定义与作用范围原文'),
      dolmetsch(9, 'Using Accidentals 节交叉'),
      zhWiki('变音记号', '中文术语与范围规则'),
    ],
  },
  {
    id: 'accidental-flat',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '降号',
    nameEn: 'Flat',
    aliases: ['♭', '降记号'],
    category: 'accidentals-and-keys',
    glyphSmufl: 'accidentalFlat',
    summary:
      '「降号把一个音的音高降低半音」（英文 Wikipedia Accidental (music) 条目原文照译）。符号源自圣咏时代「另一种 B 音」的圆 b——这也是调号体系的起源之一。',
    playingEffect: '作用范围与升号相同（同小节、同音高、记号之后；延音线跨小节延续）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'accidental-flat-b4',
            keys: ['b/4'],
            duration: 'q',
            accidental: 'b',
            annotation: '降 B',
          },
          { id: 'accidental-flat-again', keys: ['b/4'], duration: 'q', annotation: '小节内仍生效' },
          {
            id: 'accidental-flat-e5',
            keys: ['e/5'],
            duration: 'q',
            accidental: 'b',
            annotation: '降 E',
          },
        ],
      },
    },
    sources: [
      enWiki('Accidental (music)', '定义照译；圆 b 源流见 Clef 条目 History 节'),
      zhWiki('变音记号', '中文术语'),
    ],
  },
  {
    id: 'accidental-natural',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '还原号',
    nameEn: 'Natural',
    aliases: ['♮', '还原记号'],
    category: 'accidentals-and-keys',
    glyphSmufl: 'accidentalNatural',
    summary:
      '把带升降的音还原为基本音级；从重升/重降还原到升/降时写作 ♮♯、♮♭（中文 Wikipedia 变音记号条目；英文 Wikipedia Accidental 条目交叉）。',
    playingEffect: '小节内出现还原号之后，同音高的同名音恢复基本音级，直到小节线。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'accidental-natural-fsharp',
            keys: ['f/4'],
            duration: 'q',
            accidental: '#',
            annotation: '先升',
          },
          {
            id: 'accidental-natural-f',
            keys: ['f/4'],
            duration: 'q',
            accidental: 'n',
            annotation: '再还原',
          },
          {
            id: 'accidental-natural-after',
            keys: ['f/4'],
            duration: 'q',
            annotation: '已恢复基本音级',
          },
        ],
      },
    },
    sources: [
      zhWiki('变音记号', '还原号定义与重升降还原写法'),
      enWiki('Accidental (music)', 'natural 定义交叉'),
    ],
  },
  {
    id: 'accidental-double-sharp',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '重升号 / 重降号',
    nameEn: 'Double sharp / Double flat',
    aliases: ['重升', '重降', 'x', 'bb'],
    category: 'accidentals-and-keys',
    glyphSmufl: 'accidentalDoubleSharp',
    summary:
      '「把未加变音记号的音改变两个半音」（英文 Wikipedia Accidental (music) 条目照译）。中文 Wikipedia：小调音阶为保留字母名时使用——升号调中 F、C 等音需重升（举肖邦升 c 小调夜曲、柴可夫斯基第一钢琴协奏曲为例）。',
    playingEffect: '读谱时把重升视作「先升再升」：F 重升实际弹 G。下一小节恢复前需按规范重标。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'accidental-double-sharp-f',
            keys: ['f/4'],
            duration: 'q',
            accidental: '##',
            annotation: '重升 F = G',
          },
          {
            id: 'accidental-double-flat-b',
            keys: ['b/4'],
            duration: 'q',
            accidental: 'bb',
            annotation: '重降 B = A',
          },
          {
            id: 'accidental-double-after',
            keys: ['a/4'],
            duration: 'q',
            annotation: '重降 B 等音对照',
          },
        ],
      },
    },
    sources: [
      enWiki('Accidental (music)', 'double sharp/flat 定义'),
      dolmetsch(10, 'Double Sharps & Flats 节'),
      zhWiki('变音记号', '重升重降中文定义与作品举例'),
    ],
  },
  {
    id: 'courtesy-accidental',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '辅助变音记号（提示记号）',
    nameEn: 'Courtesy / Cautionary accidental',
    aliases: ['提示变音记号', '保险变音记号', '括号升降号'],
    category: 'accidentals-and-keys',
    glyphSmufl: 'accidentalNatural',
    summary:
      '跨小节或帮助阅读时附加的变音记号（英文 Wikipedia Accidental 条目 courtesy accidental 节）；中文 Wikipedia：「辅助变音记号（或叫提示变音记号、保险变音记号）……可以在左右加上括号」。',
    playingEffect: '括号里的升降号不改变规则，只是提醒演奏者前一小节的变音仍然「应验」在预期位置。',
    sources: [
      enWiki('Accidental (music)', 'courtesy accidental 节'),
      zhWiki('变音记号', '中文别名照录'),
    ],
  },
  {
    id: 'key-signature',
    kind: 'key-signature',
    staff: 'grand',
    nameZh: '调号',
    nameEn: 'Key signature',
    aliases: ['升号调', '降号调'],
    category: 'accidentals-and-keys',
    summary:
      '「调号对每一个八度中的全部相关音都生效」（英文 Wikipedia Key signature 条目原文照译），写在每行谱表谱号之后；现代调号体系成型于 18 世纪后半（Dolmetsch 第 9 课）。',
    playingEffect:
      '识别规则（Dolmetsch 第 9 课原文，报告 §四.6）：升号调大调主音 = 最后一个升号上方小二度；降号调大调主音 = 倒数第二个降号（一个降号 = F 大调特例）；无升降 = C 大调。关系小调向下小三度。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'D',
        timeSignature: '4/4',
        width: 320,
        notes: [
          { id: 'key-signature-d4', keys: ['d/4'], duration: 'q', annotation: 'D 大调：2 升' },
          {
            id: 'key-signature-fsharp',
            keys: ['f/4'],
            duration: 'q',
            annotation: 'F 已按调号升高',
          },
          {
            id: 'key-signature-csharp',
            keys: ['c/5'],
            duration: 'q',
            annotation: 'C 已按调号升高',
          },
          { id: 'key-signature-a4', keys: ['a/4'], duration: 'q' },
        ],
      },
    },
    variantNotes:
      '巴洛克时代的调号与现代记法不同：顺序不一致、甚至逐八度重复标注（英文 Wikipedia Key signature 条目）。小调调号常比现代记法少写一个降号（第六级），第六、七级以临时记号补足（musica ficta 传统，Dolmetsch 第 9 课）。',
    sources: [
      enWiki('Key signature', '定义与巴洛克异写'),
      dolmetsch(9, 'The Key Signature 节与调号识别规则'),
      zhWiki('调号', '中文译名'),
    ],
  },
  {
    id: 'circle-of-fifths',
    kind: 'key-signature',
    staff: 'grand',
    nameZh: '五度圈',
    nameEn: 'Circle of fifths',
    aliases: ['五度循环', 'Heinichen 圈'],
    category: 'accidentals-and-keys',
    summary:
      '「顺时针方向依次放当前大调的第五级音（C → G……），每个调的调号比前一个多一个升号；降号方向按四度逆时针排列」（Dolmetsch 第 9 课 The Circle of Fifths 节照译）。升号顺序 F♯ C♯ G♯ D♯ A♯ E♯ B♯；降号顺序 B♭ E♭ A♭ D♭ G♭ C♭ F♭；「调号最右边的那个升号或降号本身唯一确定调性」。',
    playingEffect:
      '记忆抓手：升号口诀「FA CGDAEB」逐个加入；调号里最后一个升号上方小二度就是大调主音。',
    sources: [
      dolmetsch(9, 'The Circle of Fifths 与 Order of Sharps & Flats 节'),
      enWiki('Circle of fifths', "定义交叉（又称 Heinichen's circle）"),
    ],
  },
  {
    id: 'relative-parallel-minor',
    kind: 'key-signature',
    staff: 'grand',
    nameZh: '关系大小调 / 同主音大小调',
    nameEn: 'Relative / Parallel major & minor',
    aliases: ['关系调', '同主音调'],
    category: 'accidentals-and-keys',
    summary:
      '「每一个大调都有一个与之调号相同的关系小调」（Dolmetsch 第 10 课 Relative & Parallel 节照译），全套 15 个调号对照表该课已列；同主音大小调（parallel）则是主音相同、调号差 3 个升降号的一对。',
    playingEffect:
      '找关系小调：从大调主音向下小三度（如 C 大调 → a 小调）；同主音小调直接改调号（C 大调 → c 小调，3 个降号）。',
    sources: [
      dolmetsch(10, 'Relative & Parallel 节（含 rule of 7 / rule of 12 推导）'),
      zhWiki('调号', '中文译名'),
    ],
  },
  {
    id: 'enharmonic',
    kind: 'accidental',
    staff: 'grand',
    nameZh: '等音',
    nameEn: 'Enharmonic',
    aliases: ['等音变换', 'enharmonic'],
    category: 'accidentals-and-keys',
    summary:
      '「降 E 与升 D 等音，升 A 与降 B 等音」；「只有在现代十二平均律之下，这对等音才具有相同音高」（Dolmetsch 第 9 课 Enharmonics 节原文照译）。记谱上仍按调性与进行方向选择写法——升降记号不是可以随手互换的「同义写法」。',
    playingEffect: '读谱照谱面写法弹，等音只是键盘上同一个键；理解调性走向时要按写法分析。',
    sources: [dolmetsch(9, 'Enharmonics 节原文照译'), zhWiki('变音记号', '重升重降等音举例交叉')],
  },
  {
    id: 'pitch-names-octaves',
    kind: 'other',
    staff: 'grand',
    nameZh: '音名与八度记法（A–G · SPN · Helmholtz · 小字组）',
    nameEn: 'Pitch names & octave designations',
    aliases: ['A-G 音名', '科学音高记法', 'SPN', 'Helmholtz', '小字一组'],
    category: 'accidentals-and-keys',
    summary:
      '「上行音列用罗马字母前七个字母命名：A B C D E F G」（Dolmetsch 第 1 课 Naming the Notes 照译；德式另 reserves B for B-flat、uses H for B-natural）。八度标记三体系并列：① 科学音高记法（SPN）——「音名 + 八度数字，中央 C 恒为 C4」（英文 Wikipedia Scientific pitch notation 照译）；② Helmholtz 记法——大小写字母加下/上撇号，中央 C = c′，「欧洲音乐家广泛使用，New Grove 词典即用此法」（英文 Wikipedia Helmholtz pitch notation）；③ 中文/日文体系基于德语——「中央 C 是 c¹，高八度是 c²……」称「小字一组 c¹」等（中文 Wikipedia 音名条目照录）。半音/全音：「相邻两键音高差为半音……两个半音为一个全音」，B–C、E–F 之间无黑键故为半音（Dolmetsch 第 7 课）；带变音记号的音为「变化音级」（中文变音记号条目）。',
    playingEffect:
      '本站谱例与教程统一用 SPN（C4 = 中央 C）：读五线谱时先认谱号锚点，再对照八度体系换算——看到「小字一组」要能折到 C4，看到 Helmholtz c′ 也要能折到 C4。',
    sources: [
      dolmetsch(1, 'Naming the Notes / Notes B & H / Helmholtz Pitch Notation 节照译'),
      enWiki('Scientific pitch notation', '定义与中央 C = C4 照译'),
      enWiki('Helmholtz pitch notation', '记法与 New Grove 使用说明'),
      zhWiki('音名', 'c¹/c² 中文小字组体系原文'),
      dolmetsch(7, 'The Tone and Semitone 节'),
    ],
  },
]
