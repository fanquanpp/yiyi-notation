/**
 * 简谱符号图鉴 · 力度、反复与段落（jianpu-symbols-pedagogy.md §2.4 三、四节照录；
 * jianpu-rendering.md §四 B9/B10 交叉）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { chaoxing, cnJianpuSite } from '../sources'

const ZUOQU = cnJianpuSite(
  '作曲大师《简谱中常用的音乐记号》',
  'https://www.zuoqu.com/jianpuzhishixuexi/1097.html',
)
const YIDOC = cnJianpuSite(
  '易档网《简谱中常用的音乐记号》',
  'https://www.yidocs.com/doc/2c9984532.html',
)
const CX11 = chaoxing('93495950', '1.1 认识简谱')

export const jianpuStructureEntries: readonly SymbolEntry[] = [
  {
    id: 'jianpu-dynamics',
    kind: 'dynamic',
    staff: 'numbered',
    nameZh: '简谱力度记号',
    nameEn: 'Jianpu dynamics',
    aliases: ['f', 'p', 'mf', 'mp', '渐强', '渐弱'],
    category: 'jianpu-basics',
    summary:
      '力度记号沿用国际通用写法（作曲大师、易档网一致）：f 强；p 弱；mf 中强；mp 中弱；渐强；渐弱；重音记号 <。「五线谱中所用的装饰音记号、省略记号、力度记号、速度记号基本上都适用于简谱」（超星 1.1 原文照录）。',
    playingEffect:
      '强弱阶梯 ppp-pp-p-mp-mf-f-ff-fff（jianpu-rendering.md B9，应届毕业生网 GBK 页面已解码全文）。',
    sources: [ZUOQU, YIDOC, CX11],
  },
  {
    id: 'jianpu-tempo-term',
    kind: 'tempo',
    staff: 'numbered',
    nameZh: '简谱速度记法',
    nameEn: 'Jianpu tempo',
    aliases: ['中速', '♩=88', '进行曲速度'],
    category: 'jianpu-basics',
    summary:
      '速度记法 ♩= 数字（如 ♩=88）或中文术语（jianpu-rendering.md B9）；简谱歌谱的速度与表情术语通常用中文（「中速」「深情地」「进行曲速度」）——中文歌曲出版习惯中文优先，意大利语术语「基本上都适用于简谱」（超星 1.1）。',
    playingEffect: '排版规则：「速度标记和表情术语记在第一行乐谱开始处的上面」（超星 1.1 原文）。',
    variantNotes:
      'BPM 数字范围表（慢速/中速/稍快/快速的具体区间）未找到已读来源——标注「待补」，不凭常识补写（jianpu-symbols-pedagogy.md §六.3）。',
    sources: [CX11],
  },
  {
    id: 'jianpu-repeat-sign',
    kind: 'repeat',
    staff: 'numbered',
    nameZh: '简谱反复记号',
    nameEn: 'Jianpu repeat sign',
    aliases: ['反复记号', '||:  :||'],
    category: 'jianpu-repeats',
    summary:
      '「记号内的曲调反复唱（奏）。如果从头反复，前面的可省略」（作曲大师原文照录）——即只有右侧记号时默认从头反复（jianpu-rendering.md B10，简书两文交叉）。',
    sources: [ZUOQU, YIDOC],
  },
  {
    id: 'jianpu-volta',
    kind: 'repeat',
    staff: 'numbered',
    nameZh: '简谱反复跳越（房子）',
    nameEn: 'Jianpu volta',
    aliases: ['一房子', '二房子', '反复跳跃记号'],
    category: 'jianpu-repeats',
    summary:
      '「记在曲调的结尾，表示这段曲调的两次结束不相同：实际唱（奏）A B C A B D」（作曲大师原文照录）。易档网补充房子进法：「正常唱的时候进第一个小房子，反复第一次进入第二个小房子，以此类推」。',
    sources: [ZUOQU, YIDOC],
  },
  {
    id: 'jianpu-dc-ds',
    kind: 'repeat',
    staff: 'numbered',
    nameZh: '简谱 D.C. / D.S. / Fine',
    nameEn: 'Jianpu D.C. / D.S. / Fine',
    aliases: ['D.C.', 'D.S.', 'Fine', '从头反复'],
    category: 'jianpu-repeats',
    summary:
      "「D.C. 记在乐曲的复纵线下，表示从头反复，然后到记在 Fine 处结束」（作曲大师原文照录）；「Fine 是结束」。「D.S. 一般常与 'S 和 %' 的结合体一起用，表示乐曲弹到 D.S. 后，再从 'S 和 %' 开始反复，到 'Fine' 或 '曲终' 的字样结束」（易档网原文）。jianpu-ly 把 DC/DS/Segno/ToCoda/Fine 全部作为一等输入项，证明这些记号在简谱中通用（jianpu-rendering.md B10，A 级出处）。",
    sources: [ZUOQU, YIDOC],
  },
  {
    id: 'jianpu-barline-types',
    kind: 'repeat',
    staff: 'numbered',
    nameZh: '简谱小节线与终止线',
    nameEn: 'Jianpu barlines',
    aliases: ['小节线', '终止线', '双纵线'],
    category: 'jianpu-repeats',
    summary:
      '「用竖线将每一小节划分开线叫小节线」（作曲大师原文）。终止线「用两条竖线，其中一条细线，一条粗线……细的一条在前，粗的一条在后」（B 站专栏 cv22686520 原文照录，简书交叉）。多声部排版：「各声部的小节线一定要上下对齐」（超星 1.1 原文）。',
    sources: [ZUOQU, CX11],
  },
  {
    id: 'jianpu-sanban',
    kind: 'repeat',
    staff: 'numbered',
    nameZh: '散板（自由节拍）',
    nameEn: 'Free meter (Sanban)',
    aliases: ['散板', '自由节拍'],
    category: 'jianpu-repeats',
    summary:
      '散板：强拍位置与单位拍时值不固定（李重光乐理笔记「散拍子：拍子的强音位置和单位拍的时值都不是十分明显，也不固定」——五线谱通用）；简谱中记「散」字。jpFun 未声明拍号即按散板处理（grammar.md 原文，A 级出处）。',
    variantNotes:
      '记号写法有分歧：「散」字 vs「サ」草字记号——本站并列展示（jianpu-rendering.md B10 不一致汇总）。出处等级 B→C，建议出版物核实。',
    sources: [
      cnJianpuSite(
        'jpFun grammar.md',
        'https://raw.githubusercontent.com/madderscientist/jpFun/main/packages/jpfun/grammar.md',
        '「未设拍号、散板或分母 ≤ 4 按 1 QN」原文（A 级实现规格）',
      ),
    ],
  },
  {
    id: 'jianpu-chord-notation',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱和弦记写',
    nameEn: 'Jianpu chords',
    aliases: ['和弦叠置', '上下叠置'],
    category: 'jianpu-basics',
    summary:
      '「记写和弦时，音符下面的短横线，仅在最低音下记出」（超星 1.1 原文照录；搜狐《教你快速认识简谱中的调号》同文交叉）。和弦（同时发声的音）上下叠置：竖排数字（高音在上），共用一条减时线（jianpu-rendering.md B12）。',
    playingEffect:
      '多声部：上声部在上、下声部在下，纵向对齐同一时刻；「多声部的小节线多半是分开的，各声部单独记写……不论分开或不分开，各声部的小节线一定要上下对齐」（超星 1.1）。',
    sources: [CX11],
  },
  {
    id: 'jianpu-notation-layout',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱书写规范',
    nameEn: 'Jianpu layout rules',
    aliases: ['排版规则'],
    category: 'jianpu-basics',
    summary:
      '超星 1.1 排版七规则（原文照录）：① 拍号和调号一起记在乐曲名称左下方，先调号后拍号，曲名右下方写词曲作者；② 速度标记和表情术语记在第一行乐谱开始处的上面；③ 多声部小节线要上下对齐；④ 音符空间距离：一拍之内音符少的写松一些、多的写紧一些，少于四分音符的各种音符低音点记在短横线下面；⑤ 音值组合法基本上与五线谱相同，复拍子不用代表整小节的一个音符、而用连线按单拍子分组连结；⑥ 记写和弦时减时线仅在最低音下记出；⑦ 前奏、过门、尾声用小音符标记，有的也用括弧括起来。',
    sources: [CX11],
  },
  {
    id: 'jianpu-syncopation',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '切分音（定义待核）',
    nameEn: 'Jianpu syncopation',
    aliases: ['切分节奏', '切分音'],
    category: 'jianpu-basics',
    summary:
      '作曲大师、易档网、小鸭子三个来源均列有「切分音」条目，但其图例为图片、文字定义本次调研未能读到（jianpu-symbols-pedagogy.md §2.3 如实标注：「原图为图片，文字定义本次未能读到，图鉴需补权威定义」）。一般乐理共识为：把弱拍或强拍弱位延续到强拍/强位，使重音移位——此句为通行乐理表述，非本站已核实的简谱出版物原文。',
    playingEffect:
      '简谱里切分节奏通常写作「X X X」组合（如 5 3 5 连成 1.5+0.5 拍的切分形态）；具体写法待核，本条暂不给谱例。',
    variantNotes:
      '待核说明：本条目只确认「三个来源都收录了切分音」这一事实；定义与图例在补到权威教材原文前，以「待核」标注呈现，不凭常识补写。',
    sources: [ZUOQU, YIDOC],
  },
  {
    id: 'jianpu-pending-arpeggio-tremolo',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '琶音与震音（图例待补）',
    nameEn: 'Arpeggio / Tremolo (pending)',
    aliases: ['琶音', '震音'],
    category: 'jianpu-basics',
    summary:
      '调研结论（jianpu-symbols-pedagogy.md §2.4）：「本次三个主要来源正文均未覆盖图例（原图为图片），图鉴需另找权威教材补充」——即主要来源没有可引用的简谱琶音/震音图例与定义，本站按「凡未核实内容一律不给出处、不凭常识补写」的纪律留此待补占位条目，不设谱例。下列出处即为调研所核实的「已收录但图例缺失」的来源页。',
    variantNotes: '待补：找到权威简谱教材的琶音/震音图例与定义原文后，拆分为独立条目并补谱例。',
    sources: [ZUOQU, YIDOC],
  },
]
