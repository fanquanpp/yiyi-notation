/**
 * 五线谱符号图鉴 · 反复结构与钢琴专属记号（staff-symbols-pedagogy.md §2.12–2.13 照录）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const structureEntries: readonly SymbolEntry[] = [
  {
    id: 'barline',
    kind: 'other',
    staff: 'grand',
    nameZh: '小节线与双纵线',
    nameEn: 'Bar line / Double bar',
    aliases: ['小节线', '双纵线', '终止线'],
    category: 'repeats-and-structure',
    glyphSmufl: 'barlineSingle',
    summary:
      'Dolmetsch 第 3 课照译：「single bar line」单小节线；「thin double bar line (double bar)」两细线用于分段；「final double bar line」一细一粗用于曲终。键盘谱的小节线从上谱表顶线贯穿到下谱表底线。',
    playingEffect: '分段双纵线 = 换气与换段的位置；终止线 = 全曲结束。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        timeSignature: '4/4',
        width: 320,
        notes: [
          { id: 'barline-m1', keys: ['c/5'], duration: 'w' },
          { id: 'barline-m2', keys: ['g/4'], duration: 'w' },
        ],
      },
    },
    sources: [
      dolmetsch(3, 'Bars/Measures and Bar lines 节原文照译'),
      zhWiki('音符时值', '中文译名'),
    ],
  },
  {
    id: 'repeat-sign',
    kind: 'repeat',
    staff: 'grand',
    nameZh: '反复记号',
    nameEn: 'Repeat sign',
    aliases: ['反复记号', 'repeat', 'volta'],
    category: 'repeats-and-structure',
    glyphSmufl: 'repeatLeft',
    summary:
      '「一对线，一粗一细，配两个（有时四个）点：点在细线左侧为 end repeat（反复到此为止往回），在右侧为 begin repeat（从这开始反复）」（Dolmetsch 第 24 课 Repeated Sections 节照译）；乐曲开头无需 begin repeat（默认从头反复）。Unicode 码位 U+1D106 / U+1D107（英文 Wikipedia Repeat sign 条目原文）。',
    playingEffect: '读到 end repeat 的两点即折返回最近一个 begin repeat（或曲首）再奏一遍。',
    sources: [
      dolmetsch(24, 'Repeated Sections 节原文照译'),
      enWiki('Repeat sign', '定义与 Unicode 码表照录'),
    ],
  },
  {
    id: 'volta-bracket',
    kind: 'repeat',
    staff: 'grand',
    nameZh: '反复跳越（1 房 / 2 房）',
    nameEn: 'Volta bracket',
    aliases: ['一房子', '二房子', 'first-time bars', 'volta'],
    category: 'repeats-and-structure',
    summary:
      '「当反复要求不同的结尾时，小节上方标注数字括线：1. 表示第一次弹，2. 表示第二次弹」（英文 Wikipedia Repeat sign 条目 Different endings 节照译），即「first-time bars 与 second-time bars，也称 volta brackets」。',
    playingEffect: '读谱路线：进 1 房 → 遇反复号折回 → 第二遍跳过 1 房直接进 2 房。',
    sources: [enWiki('Repeat sign', 'Different endings 节原文照译'), dolmetsch(24, '反复结构交叉')],
  },
  {
    id: 'da-capo',
    kind: 'repeat',
    staff: 'grand',
    nameZh: 'D.C.（从头反复）',
    nameEn: 'Da capo',
    aliases: ['D.C.', 'da capo', '从头反复'],
    category: 'repeats-and-structure',
    glyphSmufl: 'daCapo',
    summary:
      '「da capo 意为『从头开始』（字面义『从头部』）」（英文 Wikipedia Da capo 条目照译）。Dolmetsch 第 24 课表：D.C. al Fine = 回到开头演奏到 Fine 处结束；D.C. al Coda = 回到开头，到 coda 记号处跳至 Coda 段。',
    playingEffect: '读谱顺序（报告 §四.5）：D.C. → al Fine/al Coda → 到 Fine 停或跳 Coda。',
    sources: [enWiki('Da capo', '词义照译'), dolmetsch(24, 'Da Capo 表原文照译')],
  },
  {
    id: 'dal-segno',
    kind: 'repeat',
    staff: 'grand',
    nameZh: 'D.S. 与 Segno 记号',
    nameEn: 'Dal segno',
    aliases: ['D.S.', 'segno', '𝄋'],
    category: 'repeats-and-structure',
    glyphSmufl: 'segno',
    summary:
      '「dal segno 意为『从记号处开始』，记号是印在谱面上的一个符号」（英文 Wikipedia Dal segno 条目照译）。三变体：D.S.、D.S. al coda、D.S. al fine；Sibelius 5 手册引文（该条目 Variants 节实读）：「D.S. al Fine = go back to the 𝄋 sign and play……until you come to the bar marked Fine, then stop」。',
    playingEffect:
      '遇到 D.S. 先记住 Segno（𝄋）的位置再折返；al Coda 时到 To Coda 指令处跳到 Coda 段。',
    sources: [enWiki('Dal segno', 'Variants 节全文已读'), dolmetsch(24, 'Da Capo 表交叉')],
  },
  {
    id: 'coda-sign',
    kind: 'repeat',
    staff: 'grand',
    nameZh: 'Coda 记号与 To Coda',
    nameEn: 'Coda',
    aliases: ['尾声记号', 'to coda'],
    category: 'repeats-and-structure',
    glyphSmufl: 'coda',
    summary:
      'coda（意大利语「尾巴」）义为「把乐曲（或乐章）带向结束的段落」（英文 Wikipedia Coda (music) 条目照译）；coda sign 形如「带十字准线的圆圈」（Dolmetsch 第 24 课原文描述）。To Coda：「从 al Coda 或 to Coda 指令处，跳到标有 coda sign 的段落，跳过其间的所有小节」（Dolmetsch 第 24 课照译）。',
    playingEffect: 'coda sign 是「跳转目的地」，To Coda 是「跳转指令」——两者必须成对出现。',
    sources: [
      enWiki('Coda (music)', '词义照译'),
      dolmetsch(24, 'coda sign 描述与 To Coda 原文照译'),
    ],
  },
  {
    id: 'simile-mark',
    kind: 'repeat',
    staff: 'grand',
    nameZh: '重复小节记号（simile）',
    nameEn: 'Simile / Repeat bars',
    aliases: ['重复小节', 'bis'],
    category: 'repeats-and-structure',
    summary:
      '「当个别小节要重复时……在小节内画两 点加一条斜线。与斜线记号一起，这些也被称为 simile marks」（Dolmetsch 第 24 课 Repeated Bars 节照译）；大组重复的斜线加点记号（simile marks）置于第 2 与第 4 线之间；短乐句重复用 bis。',
    playingEffect: '斜线加点 = 把上一小节原样再奏一遍。',
    sources: [dolmetsch(24, 'Repeated Bars 节与 Simile marks 原文照译')],
  },
  {
    id: 'rehearsal-mark',
    kind: 'other',
    staff: 'grand',
    nameZh: '排练记号（字母 / 小节编号）',
    nameEn: 'Rehearsal letters',
    aliases: ['排练字母', '小节编号'],
    category: 'repeats-and-structure',
    summary:
      '「从 19 世纪起，总谱中出现用于标记段落开头的排练字母……『go from letter B』」（Dolmetsch 第 3 课 Bars/Measure Numbers and Letters 节照译）；小节编号规则：每 5/10 小节标注或每行首标注。',
    playingEffect: '排练号是合奏中对齐位置的坐标——「从 B 开始」即是它。',
    sources: [dolmetsch(3, 'Bars/Measure Numbers and Letters 节照译')],
  },
  {
    id: 'fermata',
    kind: 'other',
    staff: 'grand',
    nameZh: '延长记号（自由延长）',
    nameEn: 'Fermata',
    aliases: ['延长号', 'fermata', '自由延长'],
    category: 'repeats-and-structure',
    glyphSmufl: 'fermataAbove',
    summary:
      '「表示该音应超出其谱面时值被延长的记号。延长多少由演奏者或指挥决定，常见做法是延长一倍」（英文 Wikipedia Fermata 条目照译）。置于小节线上 = 停顿（grand pause）；置于双纵线处可为华彩的起止提示。Dolmetsch 第 5 课补充三种用法（延音 / 延休止 / 插入静默）；巴赫众赞歌中的 fermata 曾被讨论仅为乐句提示（Ton Koopman 访谈，EN 条目引）。',
    playingEffect: '自由延长的长度看语境：句尾渐收、华彩前蓄势。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'fermata-note',
            keys: ['c/5'],
            duration: 'h',
            articulation: ['a@a'],
            annotation: '延长',
          },
          {
            id: 'fermata-rest',
            keys: ['c/4'],
            duration: 'qr',
            articulation: ['a@a'],
            annotation: '休止亦可延长',
          },
        ],
      },
    },
    sources: [
      enWiki('Fermata', '定义照译（含 twice as long 常规）'),
      dolmetsch(5, 'Fermata, Fetura & Caesura 节'),
    ],
  },
  {
    id: 'breath-mark',
    kind: 'other',
    staff: 'grand',
    nameZh: '换气记号 / 停顿记号',
    nameEn: 'Breath mark / Caesura',
    aliases: ['换气', '气口', 'caesura'],
    category: 'repeats-and-structure',
    glyphSmufl: 'breathMarkComma',
    summary:
      '换气记号（v / 逗号形）提示唱奏中换气；停顿记号（caesura，//）为无时限的间断。英文 Wikipedia 导航含 Caesura 条目；Dolmetsch 第 5 课 Caesura 小节存在但正文在抓取文本中截断——完整符号描述「待核」（报告 §七.4 如实标注）。',
    playingEffect: '键盘演奏中换气号常提示一个「呼吸性」的短间断。',
    variantNotes:
      'caesura（//）与 breath mark（v）的区别、完整符号描述——来源文本截断，标注「待核」。',
    sources: [
      enWiki('Musical notation', '导航含 Caesura/Cue note 条目（正文未抓取，按报告 §七处理）'),
      dolmetsch(5, 'Caesura 节（正文截断，部分）'),
    ],
  },
  {
    id: 'pedal-line',
    kind: 'pedal',
    staff: 'grand',
    nameZh: '延音踏板记号（Ped. 与星号 / 踏板线）',
    nameEn: 'Sustain pedal marking',
    aliases: ['Ped.', '踏板线', '延音踏板'],
    category: 'piano-specific',
    glyphSmufl: 'keyboardPedalPed',
    summary:
      '「一种常见记号是大谱表下方、随踏板起落的水平踏板线；另一种（更老的）记法用 Ped. 指示踩下、星号指示抬起」（英文 Wikipedia Sustain pedal 条目原文照译）。',
    playingEffect: 'Ped. → 星号之间保持延音踏板；踏板线分段即换踏板的位置。',
    sources: [enWiki('Sustain pedal', '两种记法原文照译')],
  },
  {
    id: 'half-pedaling',
    kind: 'pedal',
    staff: 'grand',
    nameZh: '半踏板 / 左踏板 / 持续音踏板',
    nameEn: 'Half pedaling / Una corda / Sostenuto',
    category: 'piano-specific',
    glyphSmufl: 'keyboardPedalHalf',
    summary:
      '「只把延音踏板踩下一部分，让制音器恰好轻触琴弦——这称为 half pedaling」（英文 Wikipedia Sustain pedal 条目 Half pedaling 节照译）。左踏板 una corda「主要改变音色而非仅仅音量」；中踏板 sostenuto 只延音「按下时已经按住的音」（英文 Wikipedia Piano pedals 条目，三踏板结构）。',
    playingEffect: 'senza sordini（「无制音器」）为全踏板提示语（Dolmetsch 第 21 课术语表）。',
    sources: [
      enWiki('Sustain pedal', 'Half pedaling 节原文照译'),
      enWiki('Piano pedals', '三踏板结构照译'),
      dolmetsch(21, 'senza sordini 词条'),
    ],
  },
  {
    id: 'fingering',
    kind: 'other',
    staff: 'grand',
    nameZh: '指法与左右手记号',
    nameEn: 'Fingering / L.H. / R.H.',
    aliases: ['指法', '1–5', 'm.d.', 'm.s.', 'L.H.', 'R.H.'],
    category: 'piano-specific',
    summary:
      '钢琴指法以拇指 = 1 至小指 = 5（教学通例）；左右手记号有法式 m.d.（mano destra）/ m.s.（mano sinistra）与英式 L.H. / R.H. 等缩写。注意出处等级：英文 Wikipedia 记谱导航含 Fingering 条目，但正文本次未抓取；Dolmetsch 第 28 课为管乐器指法、不覆盖钢琴——**此条按教学通例处理并标注「待核」**（报告 §七.2 如实声明，不得杜撰权威出处）。',
    playingEffect: '换指记号提示同一琴键上的手指替换；数字直接标在音符上方/下方。',
    variantNotes: '指法记号权威正文未抓取（EN 导航仅确认条目存在）——按教学通例呈现，标注「待核」。',
    sources: [enWiki('Musical notation', '导航含 Fingering 条目（正文未抓取，出处等级受限）')],
  },
  {
    id: 'ottava-mark',
    kind: 'other',
    staff: 'grand',
    nameZh: '八度记号（8va / 8vb / 15ma）',
    nameEn: 'Ottava',
    aliases: ['8va', '8vb', '15ma', 'loco'],
    category: 'piano-specific',
    glyphSmufl: 'ottavaAlta',
    summary:
      '8va = 高八度演奏；8va bassa / 8vb = 低八度；15ma = 高两（十五）度（Dolmetsch 第 14 课 octave markers 原文：8 一组、15 两组）。Dolmetsch 第 14 课未明示 loco 词条，英文 Wikipedia 记谱导航含 8va/15ma——恢复原位的 loco 记号按通行用法提及，出处等级受限。',
    playingEffect: '8va 线内的音按标高八度弹，实际记谱位置不动；线尾（或 loco 处）回到原位。',
    variantNotes:
      '「col 8（col ottava，同八度重复）」未见独立权威正文，标注「待核」（报告 §七.3）。',
    sources: [
      dolmetsch(14, 'Octave Clefs 节 octave markers（8 与 15）原文'),
      enWiki('Musical notation', '导航含 8va/15ma 条目'),
    ],
  },
  {
    id: 'tremolo-mark',
    kind: 'other',
    staff: 'grand',
    nameZh: '震音',
    nameEn: 'Tremolo',
    aliases: ['震音', '斜线震音'],
    category: 'piano-specific',
    glyphSmufl: 'tremolo1',
    summary:
      '「单个音尽可能快地反复称为 tremolo」（Dolmetsch 第 24 课 Repeated Notes 节照译）；斜线数 = 符尾数（一条斜线 = 八分重复，两条 = 十六分重复……）。另有音程交替震音（alternation）与大组重复的 simile marks。',
    playingEffect: '键盘上把同一音（或两音间）快速轮替；斜线数决定轮替密度。',
    sources: [dolmetsch(24, 'Repeated Notes、Repeated Groups 节原文照译')],
  },
  {
    id: 'cross-staff-beaming',
    kind: 'other',
    staff: 'grand',
    nameZh: '跨谱表符杠与声部符干',
    nameEn: 'Cross-staff beaming',
    aliases: ['跨谱表', '符干方向'],
    category: 'piano-specific',
    summary:
      '键盘谱常规技术：符杠跨大谱表上下两行连接两手的音；符干方向区分声部与手位（Dolmetsch 第 26 课 Keyboards 节：Blue Skies 例「内声部和弦的符尾翻到下方，以区别于上方的旋律」）。',
    playingEffect: '读键盘谱时先按符干方向分声部，再按两手分配。',
    sources: [
      dolmetsch(26, 'Keyboards 节原文照译（含符干方向示例）'),
      enWiki('Musical notation', '导航 Note value beam 条目存在'),
    ],
  },
  {
    id: 'ossia',
    kind: 'other',
    staff: 'grand',
    nameZh: '可选奏（ossia）',
    nameEn: 'Ossia',
    category: 'piano-specific',
    summary:
      '「ossia 记号并不总表示难度变化；李斯特的钢琴独奏作品中典型的充满替代段落」（英文 Wikipedia Ossia 条目照译，含 Grove 词典引文）；ossia 以小谱行给出另一选择。',
    playingEffect: '主谱表与 ossia 小谱行二选一，按演奏能力与风格决定。',
    sources: [enWiki('Ossia', '定义照译（含 Grove 引文）')],
  },
  {
    id: 'cadenza',
    kind: 'other',
    staff: 'grand',
    nameZh: '华彩乐段（cadenza）',
    nameEn: 'Cadenza',
    category: 'repeats-and-structure',
    summary:
      '「独奏者即兴或写定的装饰性段落，通常以『自由』的节奏风格演奏……即兴华彩在记谱上以全部声部中的延长记号（fermata）提示」（英文 Wikipedia Cadenza 条目照译）；常位于终止四六和弦或属音上。',
    playingEffect: '谱面 fermata + 自由节奏 = 华彩区间；踏板与分句可自行安排。',
    sources: [enWiki('Cadenza', '定义照译')],
  },
]
