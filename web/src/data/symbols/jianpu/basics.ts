/**
 * 简谱符号图鉴 · 音高与时值基础（jianpu-symbols-pedagogy.md §2.2–2.3、§2.4 五节照录；
 * jianpu-rendering.md §四 B1/B2/B3/B11 规则条目交叉）。
 *
 * 出处：超星 MOOC（5 个节点均实读）、作曲大师、易档网、小鸭子儿童乐园三源交叉；
 * B 类规则另引搜狐 / 简书 / B 站专栏（jianpu-rendering.md §六 来源清单）。
 */
import type { JianpuMeasure, SymbolEntry } from '../../../types/notation'
import { chaoxing, cnJianpuSite } from '../sources'

const CX11 = chaoxing('93495950', '1.1 认识简谱')
const CX13 = chaoxing('93490538', '1.3 认识节奏和节拍')
const CX14 = chaoxing('93495785', '1.4 认识音和音符')
const ZUOQU = cnJianpuSite(
  '作曲大师《简谱中常用的音乐记号》',
  'https://www.zuoqu.com/jianpuzhishixuexi/1097.html',
)
const YIDOC = cnJianpuSite(
  '易档网《简谱中常用的音乐记号》',
  'https://www.yidocs.com/doc/2c9984532.html',
)

/** 小星星前四小节的简谱模型（单声部 4/4，用于 example 示例） */
function twinkleLine(): JianpuMeasure[] {
  return [
    {
      items: [
        { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 0 },
        { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 0 },
        { kind: 'note', pitch: 5, octave: 0, duration: 1, dots: 0 },
        { kind: 'note', pitch: 5, octave: 0, duration: 1, dots: 0 },
      ],
      barline: 'single',
    },
    {
      items: [
        { kind: 'note', pitch: 6, octave: 0, duration: 1, dots: 0 },
        { kind: 'note', pitch: 6, octave: 0, duration: 1, dots: 0 },
        { kind: 'note', pitch: 5, octave: 0, duration: 2, dots: 0 },
      ],
      barline: 'single',
    },
  ]
}

export const jianpuBasicsEntries: readonly SymbolEntry[] = [
  {
    id: 'jianpu-numbers',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱数字（相对音级）',
    nameEn: 'Numbered notation',
    aliases: ['数字谱', '1–7 唱名'],
    category: 'jianpu-basics',
    summary:
      '「在简谱体系中，音的相对高度用七个阿拉伯数字来表示。这几个音的相互关系，除 3 与 4、7 与 ī 为半音外，其他全为全音」（超星 1.1 原文照录）。数字 1–7 对应唱名 do re mi fa sol la si；0 为休止符。',
    playingEffect: '3–4、7–ī（高音 1）之间是半音——这是首调体系里判断音程关系的第一条。',
    example: {
      system: 'jianpu',
      spec: {
        keySignature: '1=C',
        timeSignature: '4/4',
        voices: [{ measures: twinkleLine() }],
      },
    },
    sources: [CX11, chaoxing('93495785', '1.4 认识音和音符')],
  },
  {
    id: 'jianpu-key-signature',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱调号（1=X）',
    nameEn: 'Jianpu key signature',
    aliases: ['1=C', '1=F', '1=bB'],
    category: 'jianpu-basics',
    summary:
      '「要准确地表示音的绝对高度，还要应用调号标记。调号标记是用 1=F、1=G……等来表示的」（超星 1.1 原文照录）。「在简谱体系中不存在谱号问题。它的音高是通过音符和调号来表示的」。排版规则：「先记调号后记拍号」，两者一起记在乐曲名称左下方（超星 1.1）。',
    playingEffect:
      '1=D 时 1（do）= 五线谱 D：2=E、3=F♯、4=G、5=A、6=B、7=C♯——即 local-survey.md 3.2 核实的 D 大调换算（与笨鸥.musicxml fifths=2 一致）。',
    variantNotes:
      '降 B 调的写法：正式谱面用「1=bB」（字母+降号）；网络上亦有「1=降B」写法（jianpu-rendering.md B1，C 级来源）。小调调号「6=m」是渲染工具（jianpu-ly）的输入语法约定，属非通行写法——不是传统乐理教科书的事实，读谱时不应按此写法理解出版物；中文出版物更常见仍写 1=bB 等视调式而定。本站不采用「6=m」作为教学写法。',
    sources: [CX11],
  },
  {
    id: 'jianpu-octave-dots',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '高音点与低音点（八度点）',
    nameEn: 'Octave dots',
    aliases: ['高音点', '低音点', '倍高音', '倍低音'],
    category: 'jianpu-basics',
    summary:
      '「在音符的上面加一小圆点，即表示高八度演唱，加两个圆点表示高两个八度；反之，在下面加一个圆点，即表示低八度演唱，加两个圆点表示低两个八度」（超星 1.1 原文照录）。「音符上下都不带圆点的一般叫中音区音符」（超星 1.4）。',
    playingEffect:
      '1=C 语境下，中音 1 的绝对高度由调号决定；渲染引擎把「中音 1 对应的绝对音高」做成配置项，默认 do = MIDI 60（jianpu-rendering.md B13——各来源说法不一，引擎不写死）。',
    variantNotes:
      '「中音 1 是否等于中央 C」各来源说法不一（jianpu-rendering.md B13 列两种说法）：多数称 1=C 时中音 1 = c1（中央 C）所在八度；出版实践中歌曲简谱常整体上移一个八度避让高音点。本站如实并列。',
    sources: [CX11, CX14],
  },
  {
    id: 'jianpu-duration-lines',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '增时线与减时线',
    nameEn: 'Duration lines',
    aliases: ['增时线', '减时线', '下划横线'],
    category: 'jianpu-basics',
    summary:
      '「增时线：记录在音符后面的短横线，表示延长音的时值；减时线：记录在音符下面的短横线，表示减少音的时值」（作曲大师原文照录）。四分音符无增时线：5- 二分、5--- 全音符（三条增时线）；下加一横 = 八分、两横 = 十六分、三横 = 三十二分（jianpu-rendering.md B3，两源交叉）。',
    playingEffect: '以四分音符为 1 拍：5- = 2 拍，5--- = 4 拍；下加一横的 5 = 半拍。',
    example: {
      system: 'jianpu',
      spec: {
        keySignature: '1=C',
        timeSignature: '4/4',
        voices: [
          {
            measures: [
              {
                items: [
                  { kind: 'note', pitch: 5, octave: 0, duration: 2, dots: 0 },
                  { kind: 'note', pitch: 5, octave: 0, duration: 1, dots: 0 },
                  { kind: 'note', pitch: 6, octave: 0, duration: 0.5, dots: 0 },
                  { kind: 'note', pitch: 6, octave: 0, duration: 0.5, dots: 0 },
                ],
                barline: 'single',
              },
            ],
          },
        ],
      },
    },
    variantNotes:
      '「现行中国简谱减时线在下方，与舍维（Chevé）体系（短线在上方）不同」——超星 1.1 明确记载这一历史差异（日本传入后发生的变化）。',
    sources: [ZUOQU, CX11, CX14],
  },
  {
    id: 'jianpu-dot',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱附点',
    nameEn: 'Jianpu dot',
    aliases: ['附点'],
    category: 'jianpu-basics',
    summary:
      '「附点：记录在音符后面的小圆点，表示延长原音符时值的一半」（作曲大师原文照录）；双附点延长 3/4（jianpu-rendering.md B3 交叉）。',
    playingEffect: '1· = 1.5 拍；5·(下加一横) = 3/4 拍。',
    example: {
      system: 'jianpu',
      spec: {
        keySignature: '1=C',
        timeSignature: '4/4',
        voices: [
          {
            measures: [
              {
                items: [
                  { kind: 'note', pitch: 1, octave: 0, duration: 1.5, dots: 1 },
                  { kind: 'note', pitch: 2, octave: 0, duration: 0.5, dots: 0 },
                  { kind: 'note', pitch: 3, octave: 0, duration: 1, dots: 0 },
                  { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 0 },
                ],
                barline: 'single',
              },
            ],
          },
        ],
      },
    },
    variantNotes:
      '「附点只到四分音符为止；再长的音符（二分、全音符）继续用增加增时线表示」——超星 1.1 明确；即附点二分音符写作 1- -（增时线）而非 1-·。部分教材有出入，图鉴标注异写（jianpu-symbols-pedagogy.md §2.3 表注）。',
    sources: [ZUOQU, CX11],
  },
  {
    id: 'jianpu-rest',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱休止符（0）',
    nameEn: 'Jianpu rest',
    aliases: ['休止符', '0'],
    category: 'jianpu-basics',
    summary:
      '「休止符 0：每增加一个 0，就增加一个四分休止符时的时值」（超星 1.4 原文照录）。休止符也用减时线缩时（八分休止 = 0 下加一横）。长达数小节的休止可用长休止号，上面的数字表示休止小节数（超星 1.1）。',
    playingEffect: '0 = 四分休止；00 = 二分休止（两个四分）；0 下加一横 = 八分休止。',
    example: {
      system: 'jianpu',
      spec: {
        keySignature: '1=C',
        timeSignature: '4/4',
        voices: [
          {
            measures: [
              {
                items: [
                  { kind: 'note', pitch: 1, octave: 0, duration: 1, dots: 0 },
                  { kind: 'rest', duration: 1, dots: 0 },
                  { kind: 'rest', duration: 2, dots: 0 },
                ],
                barline: 'single',
              },
            ],
          },
        ],
      },
    },
    variantNotes:
      '延长休止的两种行业写法（jianpu-rendering.md B3）：① 用增时线（0-）；② 不用增时线、直接多写 0（00）。两种都支持，图鉴并列说明并注明出处差异（B 站专栏 cv9633577 vs 搜狐同文交叉）。',
    sources: [CX11, CX14, YIDOC],
  },
  {
    id: 'jianpu-beam-grouping',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '共同减时线（拍内连横）',
    nameEn: 'Shared duration beams',
    aliases: ['合并减时线', '连横线'],
    category: 'jianpu-basics',
    summary:
      '把同一节奏单位（通常一拍）内相邻短值音的减时线连成一横，横线跨度覆盖组内所有音符（含间隔）——结构与五线谱 beam 相同（jianpu-rendering.md B4）。断开规则：「拍边界、小节线、拍号变更、换行、时间间隙……自动截断连接」（jpFun grammar.md 原文，A 级出处）。爱扒谱工作台把「合并减时线 / 断开减时线」列为独立操作，证明这是行业通用规则。',
    playingEffect:
      '「前八后十六」（八分 + 两个十六分）：第一条横线贯穿三音、第二条横线只覆盖后两音——与五线谱符杠的二级结构一致。',
    sources: [
      CX11,
      cnJianpuSite(
        '爱扒谱在线简谱工作台',
        'https://aibapu.cn/notation',
        '合并/断开减时线操作 UI 文案（行业通用性佐证）',
      ),
    ],
  },
  {
    id: 'jianpu-tuplet',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱连音符',
    nameEn: 'Jianpu tuplet',
    aliases: ['三连音', '五连音'],
    category: 'jianpu-basics',
    summary:
      '「连音记号记在音符的上面，用开口的括弧加上表示连音的数目字来标记」（超星 1.1 原文照录）。三连音 = 三音占两音的时值（jianpu-rendering.md B6）。',
    playingEffect: '开口小括弧 + 数字记在音符上方，如「(3 5 6 5」的三连音组。',
    sources: [CX11],
  },
  {
    id: 'jianpu-time-signature',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱拍号',
    nameEn: 'Jianpu time signature',
    aliases: ['2/4', '3/4', '4/4'],
    category: 'jianpu-basics',
    summary:
      '「拍号的上方数字表示每小节的拍数，下方数字表示每拍的时值，例如 2/4 表示以 4 分音符为 1 拍，每小节有 2 拍」（超星 1.3 原文照录）。4/4 强弱：「每小节第一拍是强拍，第三拍是次强拍，第二、第四拍是弱拍」（超星 1.3）。',
    playingEffect:
      '「拍号中时值的实际时间，应视乐曲所标速度而定，因此不能视为 3/4 比 3/2 快」——超星 1.3 原文提醒，拍号不直接决定快慢。',
    sources: [CX13],
  },
  {
    id: 'jianpu-accidental',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '简谱变音记号（# b 还原）',
    nameEn: 'Jianpu accidentals',
    aliases: ['升号', '降号', '还原记号'],
    category: 'jianpu-basics',
    summary:
      '「简谱中变音记号只用升（#）、降（b）和还原三种，重升（×）、重降（bb）是不用的」（超星 1.1 原文照录）；「一般写在音符的左上部分」（超星 1.4）。有效范围四条件（jianpu-rendering.md B5）：小节内、同数字、同八度点、记号之后。',
    playingEffect:
      '重升降在简谱中不用——需要时用等音改记（搜狐《教你快速认识简谱中的调号》原文同载）。',
    variantNotes:
      '两节点自相矛盾处如实标注：超星 1.4 收录了重升（x）、重降（bb）的写法（「基本音升高一个全音叫重升音」），但 1.1 明确「简谱不用」——本站按 1.1 处理并注明理论存在、实际罕用（jianpu-symbols-pedagogy.md §2.4 五节注）。',
    sources: [CX11, CX14],
  },
  {
    id: 'jianpu-movable-do',
    kind: 'jianpu-specific',
    staff: 'numbered',
    nameZh: '首调唱名法（简谱的根基）',
    nameEn: 'Movable do',
    aliases: ['首调', '可动唱名'],
    category: 'jianpu-basics',
    summary:
      '简谱以首调唱名法为基础：数字记的是「调内的音级」而非固定音高——1 永远唱 do，但 1 的绝对高度由调号 1=X 决定。「简谱中的移调非常简单，只要把调号改动一下便可以了。例如 C 大调的乐曲要移高大二度时，只要把 1=C 改成 1=D 便完成了」（超星 1.1 原文照录）。「较长的确定的转调，不用临时变音记号，而用转调后的调号来标明」（同节点；jianpu-rendering.md B1 交叉）。',
    playingEffect:
      '与五线谱互译：先读调号定 1=X，再把五线谱各音按首调音级映射为数字、按八度差加点（jianpu-rendering.md B13）。',
    variantNotes:
      '出处等级声明：首调/固定调的完整论述在本次调研中缺少已读正文支撑（百度百科仅搜索摘要），本条以超星 1.1 的移调与调号规则为据，唱名法体系描述按 jianpu-rendering.md B13 处理。',
    sources: [CX11],
  },
]
