/**
 * 五线谱符号图鉴 · 音符、时值与休止符（staff-symbols-pedagogy.md §2.4 照录）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const notesAndRestsEntries: readonly SymbolEntry[] = [
  {
    id: 'note-anatomy',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '音符的三件套：符头、符干、符尾',
    nameEn: 'Notehead, stem, flag',
    aliases: ['符头', '符干', '符尾', '符钩'],
    category: 'notes-and-rests',
    glyphSmufl: 'noteheadBlack',
    summary:
      '「每个音符由三个明确的部分构成：符头（notehead）、符干（stem），以及短时值音符才有的符尾/符钩（hook or flag）」（Dolmetsch 第 2 课 The Anatomy of a Note Sign 原文照译）。符尾永远画在符干右侧；符头的位置（线或间）表示相对音高。',
    playingEffect:
      '符干方向规则：中线以上符干朝下、以下朝上（中文 Wikipedia 音符时值条目；钢琴谱中以此区分声部与手位）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 320,
        notes: [
          { id: 'note-anatomy-whole', keys: ['c/4'], duration: 'w', annotation: '全音符：无符干' },
          {
            id: 'note-anatomy-half',
            keys: ['e/4'],
            duration: 'h',
            annotation: '二分：空心符头+符干',
          },
          {
            id: 'note-anatomy-quarter',
            keys: ['g/4'],
            duration: 'q',
            annotation: '四分：实心符头+符干',
          },
          { id: 'note-anatomy-eighth', keys: ['b/4'], duration: '8', annotation: '八分：加符尾' },
          {
            id: 'note-anatomy-16th',
            keys: ['d/5'],
            duration: '16',
            annotation: '十六分：两条符尾',
          },
        ],
      },
    },
    sources: [
      dolmetsch(2, 'The Anatomy of a Note Sign 节原文照译'),
      zhWiki('音符时值', '符干方向与符尾位置规则'),
    ],
  },
  {
    id: 'note-value-staircase',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '时值阶梯：相邻时值两两对半',
    nameEn: 'Note value hierarchy',
    aliases: ['全音符', '二分音符', '四分音符', '八分音符', '十六分音符'],
    category: 'notes-and-rests',
    glyphSmufl: 'noteheadWhole',
    summary:
      '时值阶梯（Dolmetsch 第 2 课多语言对照表，中文译名照中文 Wikipedia 音符时值条目）：二全音符 breve(2 拍) → 全音符 semibreve(1) → 二分音符 minim(1/2) → 四分音符 crotchet(1/4) → 八分音符 quaver(1/8) → 十六分音符 semiquaver(1/16) → 三十二分音符 demisemiquaver(1/32) → 六十四分音符(1/64) → 一百二十八分音符(1/128)，每一级都是前者的二分之一。',
    playingEffect:
      '以四分音符为 1 拍时：全音符 4 拍、二分 2 拍、四分 1 拍、八分半拍、十六分四分之一拍。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 420,
        notes: [
          { id: 'note-value-whole', keys: ['c/5'], duration: 'w', annotation: '4 拍' },
          { id: 'note-value-half', keys: ['b/4'], duration: 'h', dots: 0, annotation: '2 拍' },
          { id: 'note-value-quarter', keys: ['a/4'], duration: 'q', annotation: '1 拍' },
          { id: 'note-value-eighth', keys: ['g/4'], duration: '8', annotation: '1/2 拍' },
          { id: 'note-value-16th', keys: ['f/4'], duration: '16', annotation: '1/4 拍' },
          { id: 'note-value-32nd', keys: ['e/4'], duration: '32', annotation: '1/8 拍' },
        ],
      },
    },
    sources: [
      dolmetsch(2, 'Chart of Note and Rest Signs 多语言对照表'),
      enWiki('Note value', '时值定义交叉'),
      zhWiki('音符时值', '中文译名与相对时值表（含 256 分音符）'),
    ],
  },
  {
    id: 'beam',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '符杠（主符杠 / 次符杠）',
    nameEn: 'Beam',
    aliases: ['符杠', 'beam', '连杠'],
    category: 'notes-and-rests',
    glyphSmufl: undefined,
    summary:
      '「带符尾的音符成组出现时，常以一至多条横线相连，称为 beam。符杠的数量对应符尾的数量」（Dolmetsch 第 2 课 Beams and Beaming 原文照译）。主干符杠（primary beam）不可断，次级符杠（secondary beam）可按节奏分组断开；部分连接的叫分数符杠（fractional beam）。',
    playingEffect:
      '读谱时先数符杠层数定级（一条 = 八分、两条 = 十六分），再看次级符杠断在哪、断口即节奏分组的呼吸口。',
    sources: [
      dolmetsch(2, 'Beams and Beaming 节原文照译'),
      zhWiki('音符时值', '「符尾以连线方式表现」的中文描述'),
    ],
  },
  {
    id: 'dot',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '附点',
    nameEn: 'Dotted note',
    aliases: ['附点音符', '复附点', 'augmentation dot'],
    category: 'notes-and-rests',
    glyphSmufl: 'augmentationDot',
    summary:
      '「一个写在符头右侧紧邻处的小点，把音符时值延长一半」（英文 Wikipedia Dotted note 条目 + Dolmetsch 第 2 课 Dotting 节，两源一致）；第二个附点再加原值的 1/4（复附点 = 1.75 倍），三附点 = 1.875 倍——Dolmetsch 注明三附点「在瓦格纳与布鲁克纳的音乐里相当常见」。位于线上的符头，附点写在上一间。',
    playingEffect: '附点四分音符 = 1.5 拍；附点八分音符 = 3/4 拍。附点休止符同规则。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 320,
        notes: [
          { id: 'dot-quarter', keys: ['c/5'], duration: 'q', dots: 1, annotation: '1.5 拍' },
          { id: 'dot-eighth', keys: ['a/4'], duration: '8', dots: 1, annotation: '3/4 拍' },
          { id: 'dot-double', keys: ['f/4'], duration: 'q', dots: 2, annotation: '1.75 拍' },
          {
            id: 'dot-rest-example',
            keys: ['d/4'],
            duration: 'qr',
            dots: 0,
            annotation: '休止符对比',
          },
        ],
      },
    },
    sources: [
      enWiki(
        'Dotted note',
        '「dot increases the duration of the original note by half of its value」原文',
      ),
      dolmetsch(2, 'Dotting 节；复附点与三附点倍率'),
      zhWiki('音符时值', '中文译名'),
    ],
  },
  {
    id: 'rest-family',
    kind: 'rest',
    staff: 'grand',
    nameZh: '休止符家族',
    nameEn: 'Rests',
    aliases: ['全休止符', '二分休止符', '四分休止符', '八分休止符'],
    category: 'notes-and-rests',
    glyphSmufl: 'restQuarter',
    summary:
      '各时值休止符与音符一一对应、各有专形（Dolmetsch 第 2 课 Rest 表 + 中文 Wikipedia 休止符条目）：全休止符倒挂在第四线下、二分休止符坐在第三线上、四分及更短的休止符为斜折形（折角层数对应时值等级）。附点休止符规则与附点音符相同。',
    playingEffect:
      '整小节休止：任何拍号下整小节休止都写全休止符形，实际时值随拍号（如 2/4 中 = 2 拍）；唯一例外是 4/2 用二全休止符（Dolmetsch 第 4 课 The Whole Bar Rest 原文）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 420,
        notes: [
          { id: 'rest-whole', keys: ['b/4'], duration: 'wr', annotation: '全休止' },
          { id: 'rest-half', keys: ['b/4'], duration: 'hr', annotation: '二分休止' },
          { id: 'rest-quarter', keys: ['b/4'], duration: 'qr', annotation: '四分休止' },
          { id: 'rest-8th', keys: ['b/4'], duration: '8r', annotation: '八分休止' },
          { id: 'rest-16th', keys: ['b/4'], duration: '16r', annotation: '十六分休止' },
          { id: 'rest-note-compare', keys: ['c/5'], duration: 'q', annotation: '音符对照' },
        ],
      },
    },
    sources: [
      dolmetsch(2, 'Rest 表；第 4 课整小节休止规则'),
      enWiki('Rest (music)', '休止符定义与整小节休止交叉'),
      zhWiki('休止符', '中文命名'),
    ],
  },
  {
    id: 'multi-measure-rest',
    kind: 'rest',
    staff: 'grand',
    nameZh: '多小节休止',
    nameEn: 'Multiple bar rest',
    aliases: ['长休止', 'H-bar'],
    category: 'notes-and-rests',
    glyphSmufl: 'restHBar',
    summary:
      '「连续多小节休止时可以合并：画一条粗横线（H-bar），其上标注休止小节数」（Dolmetsch 第 4 课原文：may be "collected together"…a multiple bar rest lasting 21 bars）。SMuFL 字形族名为 restHBar（注意不叫 multiMeasureRest）。',
    playingEffect: '合奏/伴奏谱常见；读到「横线上数字 n」即静默 n 小节，注意数好进入点。',
    sources: [
      dolmetsch(4, 'The Whole Bar Rest 节含多小节休止'),
      enWiki('Rest (music)', '多小节休止交叉'),
    ],
  },
  {
    id: 'tuplet',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '连音符（三连音等）',
    nameEn: 'Tuplet',
    aliases: ['三连音', 'triplet', '二连音', '五连音'],
    category: 'notes-and-rests',
    glyphSmufl: 'tuplet3',
    summary:
      '「把一拍分成拍号通常不允许的等分数的任何节奏，例如三连音、二连音」（英文 Wikipedia Tuplet 条目定义照译）；用数字（或两组数字表分数）标注，配括线，旧记谱用弧线。三连音 = 3 in the time of 2；复拍子里的对位二连音 = 2 in the time of 3。',
    playingEffect:
      '三连音读法：把原来两份的时值匀成三份。Dolmetsch 第 15 课另载附点二连音的记谱争议（Stone/Roemer 派 vs Read/Ross 派——「technically correct……a note can only be shortened, never lengthened」，但通行记法不如此）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 320,
        notes: [
          { id: 'tuplet-3-1', keys: ['c/5'], duration: '8' },
          { id: 'tuplet-3-2', keys: ['d/5'], duration: '8' },
          { id: 'tuplet-3-3', keys: ['e/5'], duration: '8' },
          { id: 'tuplet-normal-1', keys: ['f/4'], duration: '8' },
          { id: 'tuplet-normal-2', keys: ['g/4'], duration: '8' },
        ],
      },
    },
    sources: [
      enWiki('Tuplet', '定义与标注方式照译'),
      dolmetsch(15, 'Triplets、Duplets、Other-lets 节'),
      zhWiki('音符时值', '「连音」中文译名'),
    ],
  },
  {
    id: 'syncopation',
    kind: 'note-value',
    staff: 'grand',
    nameZh: '切分音',
    nameEn: 'Syncopation',
    aliases: ['切分'],
    category: 'notes-and-rests',
    summary:
      '「当想要的节奏不合拍号所示的小节骨架时，就说节奏『离拍』（off the beat）或被切分」（Dolmetsch 第 20 课 Syncopation 节原文照译）；切分效果常用延音线（tie）记写，另一类以强拍上的休止制造。',
    playingEffect:
      '读谱提示：看到跨拍延音线连出的长音落在弱拍上，即切分；唱奏时稳住内心强拍再让音延过去。',
    sources: [dolmetsch(20, 'Syncopation 节原文照译'), zhWiki('音符时值', '中文译名')],
  },
]
