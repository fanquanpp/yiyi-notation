/**
 * 五线谱符号图鉴 · 连线、发音法与装饰音（staff-symbols-pedagogy.md §2.6–2.8 照录）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const articulationEntries: readonly SymbolEntry[] = [
  {
    id: 'tie',
    kind: 'other',
    staff: 'grand',
    nameZh: '延音线（连音线）',
    nameEn: 'Tie',
    aliases: ['连音线', 'tie'],
    category: 'articulation',
    summary:
      '「延音线是两个同音高音符上方或下方的弧线，表示把它们奏成一个等于两者之和的音」（英文 Wikipedia Tie (music) 条目原文照译）；「休止符永不加延音线」。Dolmetsch 第 2 课补充：延音线两端同高、连接符头且不触符头。',
    playingEffect:
      '与圆滑线的区分（报告 §四.3 可直接照用）：同音高 = 延音线（时值相加）；异音高 = 圆滑线（legato 演奏）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'tie-first', keys: ['c/5'], duration: 'h', annotation: '两拍' },
          { id: 'tie-second', keys: ['c/5'], duration: 'h', annotation: '同音相连 = 4 拍一个长音' },
        ],
      },
    },
    sources: [
      enWiki('Tie (music)', '定义、与 slur 对比、「Rests are never tied」原文'),
      dolmetsch(2, 'Ties 节'),
    ],
  },
  {
    id: 'slur',
    kind: 'other',
    staff: 'grand',
    nameZh: '圆滑线',
    nameEn: 'Slur',
    aliases: ['连线', 'legato 弧线'],
    category: 'articulation',
    summary:
      '「圆滑线连接的是不同音高的音符，这些音需要被独立地、但无缝地奏出（legato）」（英文 Wikipedia Tie (music) 条目对比节照译）；键盘上即「平滑、轻触地弹」。slur 去除首音后，其余各音不再重新起音（attack）。更大弧度的同类线叫乐句线（phrase mark），Dolmetsch 第 21 课提醒演奏者要能区分两者。',
    playingEffect:
      '钢琴奏法：连线内音符连贯，第一个音下键重量给出、其余音贴键衔接，直到线尾轻轻收起。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'slur-1', keys: ['c/5'], duration: '8' },
          { id: 'slur-2', keys: ['d/5'], duration: '8' },
          { id: 'slur-3', keys: ['e/5'], duration: '8' },
          { id: 'slur-4', keys: ['f/5'], duration: '8' },
        ],
      },
    },
    variantNotes:
      'tie 与 slur 在图上都是弧线：判别方法是看两端音高是否相同（英文 Wikipedia Tie (music) 条目明确给出这一判据）。',
    sources: [
      enWiki('Tie (music)', 'slur 对比定义'),
      dolmetsch(21, 'Slur & Phrase 节'),
      zhWiki('音符时值', '中文译名'),
    ],
  },
  {
    id: 'staccato',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '断奏（顿音）',
    nameEn: 'Staccato',
    aliases: ['跳音', '顿音', 'staccato dot'],
    category: 'articulation',
    glyphSmufl: 'articStaccatoAbove',
    summary:
      '「缩短时值的音符，与其后的音符之间以静默分隔」（英文 Wikipedia Staccato 条目照译）；Dolmetsch 第 21 课量化：「Staccato means no more than sustaining the note, so marked, for only half its written length」（只奏标注时值的一半）。记号为符头上/下的小圆点。',
    playingEffect: '触键后立即离键，留出净空。与 mezzo staccato（3/4 时值，横线+点）相对。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'staccato-c5',
            keys: ['c/5'],
            duration: 'q',
            articulation: ['a.'],
            annotation: '断奏',
          },
          {
            id: 'staccato-e5',
            keys: ['e/5'],
            duration: 'q',
            articulation: ['a.'],
            annotation: '断奏',
          },
          {
            id: 'staccato-g5',
            keys: ['g/5'],
            duration: 'q',
            articulation: ['a.'],
            annotation: '断奏',
          },
        ],
      },
    },
    sources: [enWiki('Staccato', '定义照译'), dolmetsch(21, 'Tenuto & Staccato 节（半时值量化）')],
  },
  {
    id: 'staccatissimo',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '短断奏',
    nameEn: 'Staccatissimo',
    aliases: ['大断奏', '楔形断奏'],
    category: 'articulation',
    glyphSmufl: 'articStaccatissimoAbove',
    summary:
      '「更强调的断奏使用楔形标记」（英文 Wikipedia Staccato 条目，20 世纪记法）；Dolmetsch 第 21 课量化：「hold the note for one quarter of its time value」（只奏四分之一时值）。',
    playingEffect: '比圆点断奏更短促尖锐；键盘上近于「点一下就走」。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'staccatissimo-c5',
            keys: ['c/5'],
            duration: 'q',
            articulation: ['av'],
            annotation: '楔形短断奏',
          },
          {
            id: 'staccatissimo-e5',
            keys: ['e/5'],
            duration: 'q',
            articulation: ['av'],
            annotation: '楔形短断奏',
          },
          {
            id: 'staccatissimo-dot',
            keys: ['g/5'],
            duration: 'q',
            articulation: ['a.'],
            annotation: '圆点断奏对比',
          },
        ],
      },
    },
    sources: [enWiki('Staccato', 'staccatissimo 楔形定义'), dolmetsch(21, '四分之一时值量化')],
  },
  {
    id: 'tenuto',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '保持音',
    nameEn: 'Tenuto',
    aliases: ['持续音', 'ten.'],
    category: 'articulation',
    glyphSmufl: 'articTenutoAbove',
    summary:
      'Dolmetsch 第 21 课：tenuto「可以意味着把该音保持其全部时值（或更长，带轻微 rubato），也可以意味着奏得稍强」。三种记法：文字 ten.、横线、（与断音点连用）。英文 Wikipedia Tenuto 条目补充：该记号最早可溯 Notker of St. Gall（约 840–912）；与 staccato dot 连用时意为 non legato（非连奏）。',
    playingEffect: '横线音符要「弹满」：下键深、离键慢，音与音之间几乎无缝但不粘连。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'tenuto-c5',
            keys: ['c/5'],
            duration: 'q',
            articulation: ['a-'],
            annotation: '保持音',
          },
          {
            id: 'tenuto-e5',
            keys: ['e/5'],
            duration: 'q',
            articulation: ['a-'],
            annotation: '保持音',
          },
          {
            id: 'tenuto-stacc',
            keys: ['g/5'],
            duration: 'q',
            articulation: ['a-', 'a.'],
            annotation: '横线+点 = non legato',
          },
        ],
      },
    },
    sources: [
      dolmetsch(21, 'Tenuto & Staccato 节原文照译'),
      enWiki('Tenuto', '历史溯源与 non legato 义'),
    ],
  },
  {
    id: 'accent',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '重音记号',
    nameEn: 'Accent',
    aliases: ['重音', '>'],
    category: 'articulation',
    glyphSmufl: 'articAccentAbove',
    summary:
      '「对一个拍施加的应力或特殊强调」（Dolmetsch 第 21 课 Variety of Accents 表照译）；normal accent（> ）在中等力度下任何动态可用。',
    playingEffect: '被标记的音以更快的下键速度获得突出，不必整体加大音量。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'accent-c5',
            keys: ['c/5'],
            duration: 'q',
            articulation: ['a>'],
            annotation: '重音',
          },
          { id: 'accent-normal', keys: ['e/5'], duration: 'q', annotation: '普通音对照' },
          {
            id: 'accent-g5',
            keys: ['g/5'],
            duration: 'q',
            articulation: ['a>'],
            annotation: '重音',
          },
        ],
      },
    },
    sources: [dolmetsch(21, 'Variety of Accents 表'), enWiki('Articulation (music)', '交叉')],
  },
  {
    id: 'marcato',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '强音记号（楔形重音）',
    nameEn: 'Marcato',
    aliases: ['marcato', '∧'],
    category: 'articulation',
    glyphSmufl: 'articMarcatoAbove',
    summary:
      'strong accent（Dolmetsch 第 21 课表中 marcato 与 normal accent 分列）；楔形 ∧ 是「最强」的一档，带锤击感（英文 Wikipedia Articulation (music) 条目交叉）。',
    playingEffect: '比 > 更极端：音头猛烈、时值仍按记谱保持。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'marcato-c5',
            keys: ['c/5'],
            duration: 'q',
            articulation: ['a^'],
            annotation: '楔形强音',
          },
          {
            id: 'marcato-e5',
            keys: ['e/5'],
            duration: 'q',
            articulation: ['a^'],
            annotation: '楔形强音',
          },
          {
            id: 'marcato-g5',
            keys: ['g/5'],
            duration: 'q',
            articulation: ['a>'],
            annotation: '普通重音对比',
          },
        ],
      },
    },
    sources: [
      dolmetsch(21, 'Variety of Accents 表（marcato 最强档）'),
      enWiki('Articulation (music)', '交叉'),
    ],
  },
  {
    id: 'portato',
    kind: 'articulation',
    staff: 'grand',
    nameZh: '次连音（连断奏）',
    nameEn: 'Portato',
    aliases: ['articulated legato', '半断奏', 'mezzo staccato'],
    category: 'articulation',
    summary:
      '「Portato 或 articulated legato：记写为弧线框住一串各带断音点的音符」（英文 Wikipedia 与 Dolmetsch 第 21 课 Slurs & Staccato 节一致照译）；Dolmetsch 量化为每音奏约 3/4 时值。两音一连的 portato = 第一音保持、第二音略提。',
    playingEffect: '既连贯又微断：像「字字清楚的一句连贯话」。',
    sources: [
      dolmetsch(21, 'Slurs & Staccato 节；Tenuto & Staccato（3/4 时值）'),
      enWiki('Articulation (music)', 'portato 定义交叉'),
    ],
  },
  {
    id: 'grace-note',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '装饰音（小音符）',
    nameEn: 'Grace note',
    aliases: ['小音符', '装饰音'],
    category: 'ornaments',
    summary:
      '「通常印成小尺寸，以表明它在旋律与和声上是非本质的」（英文 Wikipedia Grace note 条目照译）；「不计入小节时值总和」（中文 Wikipedia 音符时值条目同载）。装饰音依附主音，时值从主音中借。',
    playingEffect: '轻巧带过，重音落在主音上。',
    sources: [
      enWiki('Grace note', '定义照译'),
      dolmetsch(23, 'Grace Notes 节'),
      zhWiki('音符时值', '「不计入小节时值总和」'),
    ],
  },
  {
    id: 'appoggiatura',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '长倚音（倚音）',
    nameEn: 'Appoggiatura',
    aliases: ['倚音', '长倚音'],
    category: 'ornaments',
    summary:
      '「旋律中加入的非和弦音，解决到和弦内的正常音……把它放在强拍上既强调了倚音本身，也推迟了本应出现的和弦音」（英文 Wikipedia Appoggiatura 条目照译）。Dolmetsch 第 23 课引 C.P.E. Bach《Versuch》(1753) 规则：写在拍上、占主音时值的一半（主音不带附点时）或三分之二（主音带附点时）；记谱为不带斜线的小音符加小连线。',
    playingEffect: '古典奏法：倚音占拍、有重量，落在主音前拍上；浪漫派以后长倚音渐少。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'appoggiatura-grace',
            keys: ['d/5'],
            duration: '8',
            annotation: '小音符（不带斜线）',
          },
          { id: 'appoggiatura-main', keys: ['c/5'], duration: 'q', annotation: '主音（解决）' },
        ],
      },
    },
    sources: [
      enWiki('Appoggiatura', '定义照译'),
      dolmetsch(23, 'Appoggiaturas 节（C.P.E. Bach 1753 规则原文引用）'),
    ],
  },
  {
    id: 'acciaccatura',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '短倚音（碎音）',
    nameEn: 'Acciaccatura',
    aliases: ['碎音', '短倚音'],
    category: 'ornaments',
    summary:
      '18 世纪原义是「施加在琶音和弦任意主音上的装饰：与该音同时按下、随即放开」（德语 Zusammenschlag）；19 世纪演变为「长倚音的更短变体」（英文 Wikipedia Ornament (music) 条目 Acciaccatura 节照译）。记谱为符干加斜线的小八分音符；古典时期「通常在拍前奏出、重音落在主音」。',
    playingEffect: '现代主流：极短、拍前带过，重音在主音（报告 §2.8 教学建议原文）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'acciaccatura-grace', keys: ['d/5'], duration: '8', annotation: '小八分音符' },
          { id: 'acciaccatura-main', keys: ['c/5'], duration: 'q', annotation: '主音带重音' },
        ],
      },
    },
    sources: [
      enWiki('Ornament (music)', 'Acciaccatura 节定义照译'),
      dolmetsch(23, 'played on the beat together with……原文交叉'),
      enWiki('Grace note', '斜线小音符记法交叉'),
    ],
  },
  {
    id: 'trill',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '颤音',
    nameEn: 'Trill',
    aliases: ['tr', '颤音记号'],
    category: 'ornaments',
    glyphSmufl: 'ornamentTrill',
    summary:
      '「两个相邻音——通常相距半音或全音——的快速交替」（英文 Wikipedia Trill (music) 条目照译）。历史差异（同条目 + Dolmetsch 第 23 课警示）：18 世纪末以前颤音一律从上方音起（巴洛克），「从本音开始颤只在 18 世纪末以后的音乐里普遍正确」；可带装饰升降号；终止式颤音常以回音收尾；巴洛克亦用 + 号。',
    playingEffect:
      '巴洛克式：上音起、落回本音；浪漫派：本音起。图鉴建议配「巴洛克式 / 现代式」两行演奏对照（报告 §四.7）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'trill-c5', keys: ['c/5'], duration: 'h', ornament: ['tr'], annotation: 'tr' },
          { id: 'trill-upper', keys: ['d/5'], duration: '8', annotation: '上方音（巴洛克起音）' },
          { id: 'trill-main', keys: ['c/5'], duration: '8', annotation: '本音' },
        ],
      },
    },
    sources: [
      enWiki('Trill (music)', '定义与「起上音」历史'),
      dolmetsch(23, 'Trills 节警示原文'),
      enWiki('Ornament (music)', '交叉'),
    ],
  },
  {
    id: 'turn',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '回音',
    nameEn: 'Turn (Gruppetto)',
    aliases: ['回音', 'gruppetto', 'Doppelschlag', '倒回音'],
    category: 'ornaments',
    glyphSmufl: 'ornamentTurn',
    summary:
      '「由本音上方音、本音、下方音、本音四个音构成的短型音组」（英文 Wikipedia Ornament (music) 条目 Turn 节照译）；标记为横置 S 形；倒回音（inverted turn）= 下-本-上-本。带升降号时作用于上方音/下方音。Dolmetsch：「C.P.E. Bach 用了十二页讨论回音」。',
    playingEffect: '四音环绕要均匀快速，落在主音收束。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'turn-c5',
            keys: ['c/5'],
            duration: 'q',
            ornament: ['turn'],
            annotation: '回音记号',
          },
          { id: 'turn-d5', keys: ['d/5'], duration: '16', annotation: '上' },
          { id: 'turn-c52', keys: ['c/5'], duration: '16', annotation: '本' },
          { id: 'turn-b4', keys: ['b/4'], duration: '16', annotation: '下' },
          { id: 'turn-c53', keys: ['c/5'], duration: '16', annotation: '本' },
        ],
      },
    },
    sources: [enWiki('Ornament (music)', 'Turn 节定义照译'), dolmetsch(23, 'Turns 节')],
  },
  {
    id: 'mordent',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '波音（上波音 / 下波音）',
    nameEn: 'Mordent',
    aliases: ['波音', '上波音', '下波音', 'Schneller', 'Pralltriller'],
    category: 'ornaments',
    glyphSmufl: 'ornamentShortTrill',
    summary:
      '「本音与上方音（上波音）或下方音（下波音）之间的快速单次交替，随后回到本音」（英文 Wikipedia Mordent 条目照译）。上波音记号是短粗波浪线（Schneller/pralltriller），下波音记号中间带竖线；词源 mordere「咬」。C.P.E. Bach：Pralltriller 仅用于下行二度之后（「joins the preceding note to the decorated one」）。',
    playingEffect: '一次交替即收，占主音时值（中文 Wikipedia 装饰音条目同载）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          {
            id: 'mordent-c5',
            keys: ['c/5'],
            duration: 'q',
            ornament: ['mordent'],
            annotation: '下波音（带竖线）',
          },
          { id: 'mordent-low', keys: ['b/4'], duration: '16', annotation: '下方邻音' },
          { id: 'mordent-back', keys: ['c/5'], duration: '16', annotation: '回本音' },
        ],
      },
    },
    sources: [
      enWiki('Mordent', '定义、词源与 Pralltriller 限制'),
      dolmetsch(23, 'Mordents、Pralltriller 节'),
      zhWiki('装饰音', '「震音/涟音/逆涟音」中文对应'),
    ],
  },
  {
    id: 'glissando',
    kind: 'ornament',
    staff: 'grand',
    nameZh: '滑音 / 刮奏',
    nameEn: 'Glissando',
    aliases: ['刮奏', '滑奏', 'portamento'],
    category: 'ornaments',
    summary:
      '「从一个音高滑向另一个音高……在某些语境下等同于 portamento（连续无缝滑行）；另一些语境下指跨音的离散阶梯式滑行——比如在钢琴上」（英文 Wikipedia Glissando 条目照译）。记谱为两音间斜线或波浪线。钢琴上的滑音是离散台阶式的刮奏（简谱侧则注明「钢琴等键盘乐器无法演奏连续滑音」——简谱调研报告 §2.4，两源一致）。',
    playingEffect: '钢琴刮奏：指腹沿白键（或黑键）连续扫过，两端音按记谱对准。',
    sources: [
      enWiki('Glissando', '两种语境定义照译'),
      enWiki('Ornament (music)', '交叉'),
      dolmetsch(21, 'Table of General Musical Markings 术语表'),
    ],
  },
  {
    id: 'arpeggio-sign',
    kind: 'other',
    staff: 'grand',
    nameZh: '琶音记号',
    nameEn: 'Arpeggio',
    aliases: ['琶音', '分解和弦', '竖波浪线'],
    category: 'ornaments',
    glyphSmufl: 'arpeggiato',
    summary:
      '「和弦的各音依次奏出而非同时」（Dolmetsch 第 21 课术语表 arpeggio 词条照译）；钢琴谱记为和弦左侧的竖波浪线。SMuFL 字形族名为 arpeggiato（基础 U+E63C，方向变体 arpeggiatoUp/Down）。分解和弦详见 Dolmetsch 第 16 课 Broken & Spread Chords。',
    playingEffect: '自下而上（或按记号方向）快速滚出，整体仍在拍点上收齐。',
    sources: [
      dolmetsch(21, 'Table of General Musical Markings（arpeggio 词条）'),
      dolmetsch(16, 'Broken & Spread Chords 节'),
      zhWiki('装饰音', '中文译名'),
    ],
  },
]
