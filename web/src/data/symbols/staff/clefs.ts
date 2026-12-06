/**
 * 五线谱符号图鉴 · 谱表与谱号（staff-symbols-pedagogy.md §2.1 照录）。
 *
 * 出处等级：定义以英文 Wikipedia 为准（【EN】），教学解释以 Dolmetsch 为准（【D】），
 * 中文译名以中文 Wikipedia 为准（【ZH】）——见该报告 §一.2。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const clefsEntries: readonly SymbolEntry[] = [
  {
    id: 'staff',
    kind: 'staff',
    staff: 'grand',
    nameZh: '谱表（五线谱）',
    nameEn: 'Staff / Stave',
    aliases: ['五线四间', 'stave'],
    category: 'clefs',
    glyphSmufl: 'staff5Lines',
    summary:
      '「一组横线（通常五条），线与线之间的间各自代表一个不同的音高」——五线四间自下而上编号（lines and spaces are numbered from bottom to top）。英文 Wikipedia 同时给出一个可迁移的心智模型：谱表相当于「音高对时间的数学坐标图」（pitch with respect to time）。',
    playingEffect: '谱表本身不是符号而是坐标系：先认谱号（定锚点），再按线间逐级推读音高。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        timeSignature: '4/4',
        width: 420,
        notes: [
          { id: 'staff-c4', keys: ['c/4'], duration: 'q' },
          { id: 'staff-e4', keys: ['e/4'], duration: 'q' },
          { id: 'staff-g4', keys: ['g/4'], duration: 'q' },
          { id: 'staff-b4', keys: ['b/4'], duration: 'q' },
          { id: 'staff-c5', keys: ['c/5'], duration: 'q' },
          { id: 'staff-d5', keys: ['d/5'], duration: 'q' },
          { id: 'staff-e5', keys: ['e/5'], duration: 'q' },
          { id: 'staff-f5', keys: ['f/5'], duration: 'q' },
        ],
      },
    },
    variantNotes: 'staff（美式）与 stave（英式）同义；grand staff 见大谱表条目。',
    sources: [
      enWiki('Staff (music)', '定义与自下而上编号规则照译；grand staff 节亦出此页'),
      dolmetsch(1, '第 1 课谱表讲解交叉'),
      zhWiki('音符时值', '中文术语「五线四间」'),
    ],
  },
  {
    id: 'g-clef',
    kind: 'clef',
    staff: 'grand',
    nameZh: '高音谱号（G 谱号）',
    nameEn: 'G-clef (Treble clef)',
    aliases: ['高音谱表', 'treble clef'],
    category: 'clefs',
    glyphSmufl: 'gClef',
    summary:
      'G 谱号「把中央 C 上方的那个 G 固定下来」；通常置于第二线（即 G4）。谱号的本义是「定位字母」：历史上谱表参考线曾直接标注音名 litterae clavis（key-letters，格雷高利圣咏记谱），后经风格化演变为今形。中文 Wikipedia：「高音谱号（G 谱号）……开始画高音谱表时穿过的第一条线」。',
    playingEffect:
      '认谱锚点：第二线 = G4。线间口诀（英文 Wikipedia Clef 条目原文）：线 E-G-B-D-F「Every Good Boy Does Fine」，间 F-A-C-E「FACE」。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'g-clef-g4', keys: ['g/4'], duration: 'w', annotation: '第二线 = G4' },
          { id: 'g-clef-egbdf', keys: ['e/5'], duration: 'q' },
          { id: 'g-clef-face', keys: ['f/4'], duration: 'q' },
          { id: 'g-clef-anchor2', keys: ['b/4'], duration: 'q' },
          { id: 'g-clef-anchor3', keys: ['d/5'], duration: 'q' },
          { id: 'g-clef-anchor4', keys: ['a/4'], duration: 'q' },
          { id: 'g-clef-anchor5', keys: ['c/5'], duration: 'q' },
        ],
      },
    },
    variantNotes:
      '常见误解：以为谱号是「高音」本身而非定位字母。历史上有过 9 种不同谱号位置（另 2 种等价），谱号与声部并非一一对应（英文 Wikipedia Clef 条目）。',
    sources: [
      enWiki('Clef', '定义、mnemonics（EGBDF/FACE）与历史节均已抓取正文'),
      dolmetsch(14, '谱号总结课交叉'),
      zhWiki('谱号', '中文译名与起笔位置描述照录'),
    ],
  },
  {
    id: 'f-clef',
    kind: 'clef',
    staff: 'grand',
    nameZh: '低音谱号（F 谱号）',
    nameEn: 'F-clef (Bass clef)',
    aliases: ['低音谱表', 'bass clef'],
    category: 'clefs',
    glyphSmufl: 'fClef',
    summary:
      'F 谱号「把中央 C 下方的那个 F 固定下来」；通常置于第四线（即 F3）。中文 Wikipedia：「低音谱号（F 谱号）……两点夹住的那条线」。',
    playingEffect:
      '认谱锚点：第四线 = F3。英文口诀（英文 Wikipedia Clef 条目原文）：线 G-B-D-F-A「Good Boys Do Fine Always」，间 A-C-E-G「All Cows Eat Grass」。',
    example: {
      system: 'vex',
      spec: {
        clef: 'bass',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'f-clef-f3', keys: ['f/3'], duration: 'w', annotation: '第四线 = F3' },
          { id: 'f-clef-gbdfa-1', keys: ['g/3'], duration: 'q' },
          { id: 'f-clef-gbdfa-2', keys: ['b/3'], duration: 'q' },
          { id: 'f-clef-gbdfa-3', keys: ['d/3'], duration: 'q' },
          { id: 'f-clef-aceg-1', keys: ['a/3'], duration: 'q' },
          { id: 'f-clef-aceg-2', keys: ['c/4'], duration: 'q' },
        ],
      },
    },
    sources: [
      enWiki('Clef', '定义与 bass 口诀（GBDFA/ACEG）照译'),
      dolmetsch(14, '谱号总结课交叉'),
      zhWiki('谱号', '中文译名与「两点夹线」描述照录'),
    ],
  },
  {
    id: 'c-clef',
    kind: 'clef',
    staff: 'grand',
    nameZh: '中音谱号（C 谱号）',
    nameEn: 'C-clef (Alto / Tenor clef)',
    aliases: ['中音谱表', '次中音谱号', 'alto clef', 'tenor clef'],
    category: 'clefs',
    glyphSmufl: 'cClef',
    summary:
      'C 谱号「把中央 C 固定下来」：第三线为中音谱号（alto），第四线为次中音谱号（tenor）。Dolmetsch 第 14 课原文：tenor clef 即 C4 clef，「middle C is placed on the second line from the top」。历史上 C 谱号还有女高音（一线）、女中音（二线）、男中音（五线）等位置。',
    playingEffect:
      '中音谱表常见于中提琴；次中音谱表常见于大提琴、长号的高音区。认谱锚点：第三线（或第四线）= C4。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'c-clef-c4', keys: ['c/4'], duration: 'w', annotation: 'C 谱号定位中央 C' },
          { id: 'c-clef-alto', keys: ['a/4'], duration: 'q' },
          { id: 'c-clef-alto2', keys: ['e/4'], duration: 'q' },
          { id: 'c-clef-tenor', keys: ['g/4'], duration: 'q' },
          { id: 'c-clef-tenor2', keys: ['d/4'], duration: 'q' },
        ],
      },
    },
    variantNotes:
      '谱例组件暂用高音谱表示意定位（VexExampleSpec.clef 目前仅 treble/bass/grand）；C 谱号本身的第三/四线位置以文字标注说明。渲染件升级后可换真实 C 谱表。',
    sources: [
      enWiki('Clef', 'C 谱号定义与 9 种历史位置均已抓取正文'),
      dolmetsch(14, 'tenor clef「第二线自上数」原文'),
      zhWiki('谱号', '中文译名'),
    ],
  },
  {
    id: 'grand-staff',
    kind: 'staff',
    staff: 'grand',
    nameZh: '大谱表（花括线）',
    nameEn: 'Grand staff / Great stave',
    aliases: ['大谱表', '钢琴谱表', 'brace', '花括线'],
    category: 'clefs',
    glyphSmufl: 'brace',
    summary:
      '「当两行谱表以花括线（brace）相连时，构成 grand staff（美式）或 great stave（英式）」。钢琴上谱右手、下谱左手；中央 C 位于两谱表之间——可写在上谱表的下加一线，也可写在下谱表的上加一线，两处是同一个音（英文 Wikipedia Staff (music) 条目 grand staff 节原文）。管风琴谱为三行谱（双手 + 脚键盘）。',
    playingEffect:
      '钢琴读谱的第一步：把上下两行谱表当成一个整体读——左手锚点 F3、右手锚点 G4，中央 C 居中对称。',
    example: {
      system: 'vex',
      spec: {
        clef: 'grand',
        keySignature: 'C',
        timeSignature: '4/4',
        width: 420,
        notes: [
          { id: 'grand-staff-c4-treble', keys: ['c/4'], duration: 'w', annotation: '中央 C' },
          { id: 'grand-staff-g4', keys: ['g/4'], duration: 'w' },
          { id: 'grand-staff-f3', keys: ['f/3'], duration: 'w' },
          { id: 'grand-staff-c4-bass', keys: ['c/4'], duration: 'w', annotation: '同一音' },
        ],
      },
    },
    sources: [
      enWiki('Staff (music)', 'Grand staff 节定义照译；管风琴三行谱亦出此页'),
      dolmetsch(1, 'Why Middle C? 节交叉'),
      zhWiki('谱号', '钢琴键盘谱表中文描述'),
    ],
  },
  {
    id: 'ledger-line',
    kind: 'staff',
    staff: 'grand',
    nameZh: '加线（附加线）',
    nameEn: 'Ledger line',
    aliases: ['加线', '下加一线', '上加一线'],
    category: 'clefs',
    glyphSmufl: 'legerLine',
    summary:
      '「用于记写谱表线间范围之外的音高：一条略长于符头的线，与谱表线平行地画出」（英文 Wikipedia Ledger line 条目定义照译）；加线间距与谱内线间等距。键盘音乐自 16 世纪初开始大量使用加线。',
    playingEffect:
      '读法：从谱表最外的线/间逐级外推，每条加线或加线间推一个二度。大谱表上中央 C 的对称位置（下谱表上加一线 = 上谱表下加一线）是钢琴加线读谱的核心地标。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'ledger-line-b3', keys: ['b/3'], duration: 'q' },
          { id: 'ledger-line-a3', keys: ['a/3'], duration: 'q' },
          { id: 'ledger-line-g3', keys: ['g/3'], duration: 'q' },
          { id: 'ledger-line-c6', keys: ['c/6'], duration: 'q' },
          { id: 'ledger-line-d6', keys: ['d/6'], duration: 'q' },
          { id: 'ledger-line-a5', keys: ['a/5'], duration: 'q' },
        ],
      },
    },
    sources: [
      enWiki('Ledger line', '定义、长度与间距规则、键盘乐史均已抓取正文'),
      dolmetsch(1, '第 1 课 leger lines 讲解'),
    ],
  },
  {
    id: 'octave-clef',
    kind: 'clef',
    staff: 'grand',
    nameZh: '八度谱号（带 8 或 15 的谱号）',
    nameEn: 'Octave clef (8va / 15ma clef)',
    aliases: ['8va 谱号', '15ma 谱号', 'vocal tenor clef'],
    category: 'clefs',
    summary:
      '「数字 8 置于谱号上方（或下方）表示按谱面音高移低（或移高）一个八度演奏；15 表示两个八度」（Dolmetsch 第 14 课 Octave Clefs 节照译；英文 Wikipedia Clef 条目 Octave clefs 节交叉）。声乐男高音传统记法 = G 谱号下加 8（vocal tenor clef）；吉他谱也常用 G 谱号下加 8（实际音高比记谱低八度）。',
    playingEffect:
      '读到带 8 的谱号先「整体移八度」再读线间：8 在谱号下方 = 低八度（男高音/吉他），8 在上方 = 高八度（短笛、木琴高音区等）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        width: 300,
        notes: [
          { id: 'octave-clef-g4', keys: ['g/4'], duration: 'w', annotation: '记谱 G4' },
          {
            id: 'octave-clef-sounds',
            keys: ['g/3'],
            duration: 'w',
            annotation: '实发 G3（8 在下）',
          },
        ],
      },
    },
    variantNotes:
      '8 与 15 的区分：15 = quindicesima（两个八度）；现代出版物也见 8vb/8va 文字记法替代带数字谱号。',
    sources: [
      dolmetsch(14, 'Octave Clefs 节照译'),
      enWiki('Clef', 'Octave clefs 节（吉他、男高音声部传统）交叉'),
    ],
  },
  {
    id: 'clef-change',
    kind: 'clef',
    staff: 'grand',
    nameZh: '谱中更换谱号',
    nameEn: 'Clef change (mid-staff clef)',
    aliases: ['换谱号', '谱号更换'],
    category: 'clefs',
    summary:
      '乐曲中途可以更换谱号：新谱号写在需要更换的小节内，作用范围「到下一个谱号出现或者行尾」（中文 Wikipedia 谱号条目照录）；行首通常还会重标一次以提醒。英文 Wikipedia Clef 条目亦描述谱中换谱号用于避开过多加线。',
    playingEffect:
      '换谱号后的第一个音按新谱号读；换回时同理。换谱号的目的通常是减少加线——大提琴高音区从低音谱号换次中音/高音谱号即典型用法。',
    sources: [
      zhWiki('谱号', '「到下一个谱号出现或者行尾」作用范围原文'),
      enWiki('Clef', '谱中换谱号与避加线的动机'),
    ],
  },
  {
    id: 'percussion-clef',
    kind: 'clef',
    staff: 'grand',
    nameZh: '打击谱号（无音高谱号）',
    nameEn: 'Percussion / Neutral / Indefinite pitch clef',
    aliases: ['打击乐谱号', '中立谱号', '节奏谱号'],
    category: 'clefs',
    summary:
      '「indefinite pitch clef, neutral clef, rhythm clef, percussion clef」——两条粗竖线（或一条粗一细）标记该谱表只记节奏不记音高，线间位置不定（Dolmetsch 第 14 课 Indefinite Pitch Clef 节；中文 Wikipedia 谱号条目「打击乐谱号」）。',
    playingEffect:
      '无音高谱号下的音符只表示时值与相对位置（鼓件摆放），不对应确定音高；军鼓谱、鼓组谱均用此谱号。',
    sources: [dolmetsch(14, 'Indefinite Pitch Clef 节照译'), zhWiki('谱号', '打击乐谱号译名')],
  },
  {
    id: 'historical-c-clefs',
    kind: 'clef',
    staff: 'grand',
    nameZh: '历史 C 谱号位置（女高音/女中音/男中音）',
    nameEn: 'Historical C-clef positions',
    aliases: ['soprano clef', 'mezzo-soprano clef', 'baritone clef'],
    category: 'clefs',
    summary:
      'C 谱号历史上共有 9 种位置（另 2 种等价，英文 Wikipedia Clef 条目）：女高音谱号 = C 谱号在第一线、女中音谱号 = 第二线、男中音谱号 = 第五线；加上常见的中音（第三线）与次中音（第四线）构成 C 谱号族。这些位置在现代出版中已罕见，但历史声乐谱与旧版键盘谱仍会遇到。',
    playingEffect:
      '读旧谱先确认 C 谱号在哪条线（C4 锚点），再按线间逐级推读——与中音/次中音谱号读法相同，只是锚点线不同。',
    variantNotes:
      '英文 Wikipedia Clef 条目注明历史上还有 15 种位置组合（9 种不同谱号 + 冗余等价），谱号与声部并非一一对应。',
    sources: [
      enWiki('Clef', '9 种历史位置 + 2 等价（正文已抓取）'),
      dolmetsch(14, '谱号总结课交叉'),
    ],
  },
  {
    id: 'clef-history',
    kind: 'clef',
    staff: 'grand',
    nameZh: '谱号的历史（key-letters 起源）',
    nameEn: 'History of clefs',
    aliases: ['定位字母', 'litterae clavis'],
    category: 'clefs',
    summary:
      '「谱表的参考线最初直接标注音名——litterae clavis（key-letters，格雷高利圣咏记谱法），字母经风格化演变为今天的谱号」（英文 Wikipedia Clef 条目 History 节照译）。早期最常用 F、c、f、C 等字母谱号；圆 b（降 B）与方 b（还原 B）则是调号的起源。',
    playingEffect:
      '理解「谱号 = 定位字母」是读谱的第一性原理：任何谱号（包括历史上的 C 谱号位置）都只做一件事——把某个字母固定到某条线上。',
    sources: [enWiki('Clef', 'History 节（litterae clavis、早期字母谱号、方圆 b 与调号起源）')],
  },
  {
    id: 'organ-three-staves',
    kind: 'staff',
    staff: 'grand',
    nameZh: '三行谱表（管风琴）',
    nameEn: 'Three-stave systems (Organ)',
    aliases: ['管风琴谱', '脚键盘谱表'],
    category: 'clefs',
    summary:
      '「a grand staff normally comprises three staves, one for each hand on the manuals and one for the feet on the pedalboard」——严格说管风琴的「grand staff」是三行谱表：双手各一行谱、脚键盘一行谱（英文 Wikipedia Staff (music) 条目照译）；合唱 + 钢琴伴奏谱亦常为三行（中文谱号条目：SATB + 伴奏）。',
    playingEffect:
      '管风琴读谱按行分配：上两行 = 左右手（手键盘），最下行 = 脚键盘（通常低八度记谱、用脚尖演奏）。',
    sources: [
      enWiki('Staff (music)', '三行谱表（manuals + pedalboard）照译'),
      dolmetsch(26, 'Keyboards 节交叉'),
    ],
  },
]
