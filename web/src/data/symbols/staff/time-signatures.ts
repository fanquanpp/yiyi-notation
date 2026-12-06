/**
 * 五线谱符号图鉴 · 节拍与拍号（staff-symbols-pedagogy.md §2.5 照录）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../sources'

export const timeSignaturesEntries: readonly SymbolEntry[] = [
  {
    id: 'time-signature',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '拍号',
    nameEn: 'Time signature',
    aliases: ['拍子记号'],
    category: 'time-signatures',
    summary:
      '「上面的数字告诉我们每小节有几拍，下面的数字告诉我们哪个音符代表一拍」（Dolmetsch 第 4 课 Time Signature and Meter 原文照译；英文 Wikipedia Time signature 交叉：「spoken as four–four time」）。中文 Wikipedia 拍号条目同规则并引人民音乐出版社《音乐理论基础》。',
    playingEffect:
      '读法：4/4 读「四四拍」（以四分音符为一拍、每小节四拍）；6/8 读「八六拍」（以附点四分为一大拍、每小节两拍）。强弱规律：4/4 = 强-弱-次强-弱；3/4 = 强-弱-弱；6/8 为复拍子，按两大拍感受——每大拍内部三个八分音符呈「强-弱-次(中)强」（Dolmetsch Pattern of Beats 表：6 拍 = Strong-Medium-Weak-Strong-Medium-Weak，第二拍为 Medium 次强而非弱）。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        timeSignature: '4/4',
        width: 320,
        notes: [
          { id: 'time-signature-strong', keys: ['c/5'], duration: 'q', annotation: '强' },
          { id: 'time-signature-weak1', keys: ['g/4'], duration: 'q', annotation: '弱' },
          { id: 'time-signature-medium', keys: ['e/5'], duration: 'q', annotation: '次强' },
          { id: 'time-signature-weak2', keys: ['a/4'], duration: 'q', annotation: '弱' },
        ],
      },
    },
    sources: [
      dolmetsch(4, 'Time Signature and Meter 节；第 15 课 How We Say Time Signatures'),
      enWiki('Time signature', '读法与 simple/compound 分类交叉'),
      zhWiki('拍号', '中文定义（引李重光 1962《音乐理论基础》）'),
    ],
  },
  {
    id: 'common-time',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: 'C 与 cut C（四四拍 / 二二拍）',
    nameEn: 'Common time / Alla breve',
    aliases: ['common time', 'cut time', 'alla breve', '半圆 C'],
    category: 'time-signatures',
    glyphSmufl: 'timeSigCommon',
    summary:
      '词源（Dolmetsch 第 4 课 Common Time & Alla Breve 节 + 英文 Wikipedia Time signature 条目）：中世纪有量记谱中三拍子 tempus perfectum 用圆圈表示；四拍子（tempus imperfectum）用半圆 C 表示；二拍子（2/2）用带竖线的半圆。今天 C = common time（四拍），cut C = alla breve / cut time（两拍，进行曲常用）；爵士舞曲中 cut time 意为加倍演奏速度。',
    playingEffect:
      'cut C 按 2 拍指挥与感受，每拍 = 二分音符；同一小节音数不变，但律动从「四个走步」变「两个大步」。',
    example: {
      system: 'vex',
      spec: {
        clef: 'treble',
        keySignature: 'C',
        timeSignature: 'C|',
        width: 320,
        notes: [
          { id: 'common-time-half1', keys: ['c/5'], duration: 'h', annotation: '一拍（二分）' },
          { id: 'common-time-half2', keys: ['g/4'], duration: 'h', annotation: '二拍' },
        ],
      },
    },
    sources: [
      dolmetsch(4, 'Common Time & Alla Breve 节原文照译'),
      enWiki('Time signature', 'C 与 cut C 词源交叉'),
    ],
  },
  {
    id: 'simple-compound-meter',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '单拍子与复拍子',
    nameEn: 'Simple / Compound time',
    aliases: ['单拍子', '复拍子'],
    category: 'time-signatures',
    summary:
      '「单拍子：一拍是四分音符、一拍内部再分两份；复拍子：一拍实际是附点四分音符……内部按三个八分音符分组」（Dolmetsch 第 15 课 Simple & Compound Time 节照译）。2/4、3/4、4/4 为简单拍子；6/8、9/8、12/8 为复合拍子。中文 Wikipedia 拍号条目另有「拍数目分类法与拍性质分类法」双体系与相通拍概念（引李重光 1962）。',
    playingEffect:
      '复拍子读谱按「附点拍」分组：6/8 的内部结构是 2 不是 3，12/8 是 4 不是 6（Dolmetsch 第 15 课 Grouping Notes and Rests 节原文）。',
    sources: [
      dolmetsch(15, 'Simple & Compound Time 节；Grouping Notes and Rests 节'),
      enWiki('Time signature', '「upper number is 2, 3, or 4……compound……grouped into threes」交叉'),
      zhWiki('拍号', '拍数目/拍性质双分类与相通拍'),
    ],
  },
  {
    id: 'asymmetrical-meter',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '混合拍子 / 不对称拍子',
    nameEn: 'Complex / Irregular meter',
    aliases: ['混合拍子', '5/4', '7/8', 'additive meter'],
    category: 'time-signatures',
    summary:
      '「每小节数目为奇数（5、7、9、11……）的拍子很常见……5 可以拆成 2+3 或 3+2」（Dolmetsch 第 15 课 Uneven/Asymmetrical Time 节照译）；9 若按 4+3+2 分组则是不对称拍子。爵士与民间风格古典乐常用这类拍子（同课原文）。',
    playingEffect:
      '把奇数拍拆成 2+3 或 3+2 的小组合再循环；换拍处在小节开头标新拍号，直到下一次变更（Dolmetsch 第 4 课 Changing Time Signatures 节）。',
    sources: [
      dolmetsch(15, 'Uneven/Asymmetrical Time 节'),
      enWiki('Time signature', 'complex, mixed, additive meters 交叉'),
      zhWiki('拍号', '变换拍子需在双纵线后注明'),
    ],
  },
  {
    id: 'changing-time-signature',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '变换拍子',
    nameEn: 'Changing time signatures',
    aliases: ['变拍', '换拍号'],
    category: 'time-signatures',
    summary:
      "「if the composer wants to change the time signature during the piece, this takes place at the beginning of the bar where the change is required, and the change remains in force until……a further change」（Dolmetsch 第 4 课 Changing Time Signatures 节照译）——换拍标在需要变更的那一小节开头，持续生效直到下一次变更；换拍本身不改变四分音符时值（除非另有术语，如 l'istesso tempo）。中文 Wikipedia 拍号条目：变换拍子需在双纵线后注明。",
    playingEffect:
      "换拍处读谱三步：① 在小节开头找新拍号；② 按新拍号重新数拍（分母变了单位拍就变）；③ 若标 l'istesso tempo 则按拍号折算保持实际速度。",
    sources: [
      dolmetsch(4, 'Changing Time Signatures 节原文照译'),
      zhWiki('拍号', '变换拍子需在双纵线后注明'),
    ],
  },
  {
    id: 'beat-stress-pattern',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '强弱规律',
    nameEn: 'Beat stress (Strong/Weak/Medium)',
    aliases: ['强拍', '弱拍', '次强拍', 'Pattern of Beats'],
    category: 'time-signatures',
    summary:
      "「A march, for example, imitates the 'left-right' pattern……the meter comprises two beats; the first strong and the second weak. By convention, the first beat in a bar is usually the strongest」（Dolmetsch 第 4 课照译）。Pattern of Beats 表：4 拍 = Strong-Weak-Medium-Weak；6 拍 = Strong-Medium-Weak-Strong-Medium-Weak（第二拍为 Medium 次强而非弱）。中文 Wikipedia 拍号条目：单拍子只有强弱两级，复拍子含次强拍。",
    playingEffect:
      '六拍系复拍子（6/8、6/4）按两大拍感受：每大拍内部「强-弱-次(中)强」；4/4 的第三拍是次强不是强——把次强弹成强拍是初学者最常见的律动错误。',
    sources: [
      dolmetsch(4, 'Pattern of Beats 表照译'),
      zhWiki('拍号', '单拍子强弱、复拍子含次强拍'),
    ],
  },
  {
    id: 'anacrusis',
    kind: 'time-signature',
    staff: 'grand',
    nameZh: '弱起小节',
    nameEn: 'Anacrusis (Pickup bar)',
    aliases: ['弱起', '不完全小节', 'pickup'],
    category: 'time-signatures',
    summary:
      '「从弱拍开始的开头称为 anacrusis……好的做法是：开头的不完全小节与曲末被截短的末小节互相平衡」（Dolmetsch 第 4 课 Incomplete Bars 节照译）。',
    playingEffect:
      '弱起小节不占第一小节编号；末小节与弱起合起来才是一个完整小节。唱奏时数「缺的那几拍」再进正拍。',
    sources: [dolmetsch(4, 'Incomplete Bars 节原文照译'), zhWiki('拍号', '中文译名')],
  },
]
