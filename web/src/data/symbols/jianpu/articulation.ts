/**
 * 简谱符号图鉴 · 演奏法与装饰音（jianpu-symbols-pedagogy.md §2.4 一、二节照录；
 * jianpu-rendering.md §四 B7/B8 规则交叉）。
 */
import type { SymbolEntry } from '../../../types/notation'
import { chaoxing, cnJianpuSite } from '../sources'

const CX17 = chaoxing('93496261', '1.7 认识常见简谱符号')
const CX11 = chaoxing('93495950', '1.1 认识简谱')
const ZUOQU = cnJianpuSite(
  '作曲大师《简谱中常用的音乐记号》',
  'https://www.zuoqu.com/jianpuzhishixuexi/1097.html',
)
const YIDOC = cnJianpuSite(
  '易档网《简谱中常用的音乐记号》',
  'https://www.yidocs.com/doc/2c9984532.html',
  'D.S. 用法、顿音圆点异写、波音折线数、上下滑音箭头写法等独有补充',
)

export const jianpuArticulationEntries: readonly SymbolEntry[] = [
  {
    id: 'jianpu-dunyin',
    kind: 'articulation',
    staff: 'numbered',
    nameZh: '顿音（简谱断音）',
    nameEn: 'Jianpu staccato',
    aliases: ['跳音', '断音', '▼', '▽'],
    category: 'jianpu-articulation',
    summary:
      '「表示这个音要唱(奏)得短促、跳跃」（超星 1.7 原文照录）。记号用 ▽ 或 ▼ 标记在音符上面——「为了避免代表断音的圆点和高音点相混，在简谱中断音用▽或▼来表示」（超星 1.1 原文照录）。',
    playingEffect:
      '本站渲染约定：断音用 ▼ 实心倒三角（B8）——**圆点只留给八度点与附点**（jianpu-rendering.md §四 B8；ARCHITECTURE.md §3.2 渲染约定同）。',
    variantNotes:
      "异写（如实标注）：易档网另说「可在音符符头的地方加 '.' 或 '倒▲'」——圆点写法与超星「避免混淆」的立场冲突，本站采用 ▽/▼ 写法并列出争议出处。",
    sources: [CX17, CX11, YIDOC],
  },
  {
    id: 'jianpu-baochi',
    kind: 'articulation',
    staff: 'numbered',
    nameZh: '保持音',
    nameEn: 'Jianpu tenuto',
    aliases: ['保持音记号', '-'],
    category: 'jianpu-articulation',
    summary:
      '「要保持足够的时值和一定的音量」（超星 1.7 原文照录）；记号是短横线「-」，标记在音符上面（B 站专栏 cv22686520 原文：「用 - 标记在音符的上面，表示这个音在唱（奏）时要保持足够的时值和一定的音量」）。',
    playingEffect:
      '与增时线的区别（jianpu-rendering.md B8）：增时线写在音符右侧、改变时值；保持音写在上方、只改奏法。',
    sources: [CX17],
  },
  {
    id: 'jianpu-zhongyin',
    kind: 'articulation',
    staff: 'numbered',
    nameZh: '重音记号',
    nameEn: 'Jianpu accent',
    aliases: ['重音', '>'],
    category: 'jianpu-articulation',
    summary:
      '「表示这个音要唱(奏)得坚强有力」（超星 1.7 原文照录）；记号 > 或 sf。「当 > 与 ▼ 两个记号同时出现时，表示更强」（超星原文如此；倍重音独立条目本次未查到图例细节——jianpu-symbols-pedagogy.md §2.4 如实标注）。',
    sources: [CX17],
  },
  {
    id: 'jianpu-yanzhang',
    kind: 'articulation',
    staff: 'numbered',
    nameZh: '延长号（自由延长）',
    nameEn: 'Jianpu fermata',
    aliases: ['延长记号', '自由延长'],
    category: 'jianpu-articulation',
    summary:
      '「可根据感情和风格的需要，自由延长音符或休止符的时值」（超星 1.7 原文照录）。「∞ 是无限延长号，如果放在复纵线上则表示终止」（作曲大师原文照录）。',
    sources: [CX17, ZUOQU],
  },
  {
    id: 'jianpu-huanqi',
    kind: 'articulation',
    staff: 'numbered',
    nameZh: '换气记号',
    nameEn: 'Jianpu breath mark',
    aliases: ['换气', 'v'],
    category: 'jianpu-articulation',
    summary:
      '唱奏中换气的提示，记号 v（作曲大师、易档网、超星 1.7 三源一致）；B 站专栏 cv18214541 补充：「写作 ∨……简谱里只表示换气不表示上弓」。',
    sources: [CX17, ZUOQU, YIDOC],
  },
  {
    id: 'jianpu-yan-yin-xian',
    kind: 'other',
    staff: 'numbered',
    nameZh: '延音线与圆滑线',
    nameEn: 'Jianpu tie & slur',
    aliases: ['连线', '延音线', '圆滑线'],
    category: 'jianpu-articulation',
    summary:
      '同一条弧线两种含义（超星 1.7 原文照录）：「延音线：如果是同一个音，则按照拍节弹奏完成即可，不用再弹奏；连接两个以上不同的音，也称圆滑线，要求唱（奏）得连贯、圆滑」。',
    playingEffect: '歌谱中圆滑线通常代表「多音对一字」（jianpu-rendering.md B6；歌谱通行规则）。',
    sources: [CX17],
  },
  {
    id: 'jianpu-yiyin',
    kind: 'ornament',
    staff: 'numbered',
    nameZh: '简谱倚音',
    nameEn: 'Jianpu grace note',
    aliases: ['前倚音', '后倚音', '短倚音'],
    category: 'jianpu-ornament',
    summary:
      '「指一个或数个依附于主要音符的音，倚音时值短暂。有前倚音、后倚音之分」（超星 1.7 原文照录）；「短倚音用小的十六分音符或八分音符标记，写在主要音的左上方或右上方，并用连线与被装饰的主要音相连」（超星 1.1）。',
    playingEffect: '装饰音时值很短、不占小节总时值（借主音时值）——jianpu-rendering.md B7。',
    sources: [CX17, CX11],
  },
  {
    id: 'jianpu-chanyin',
    kind: 'ornament',
    staff: 'numbered',
    nameZh: '简谱颤音',
    nameEn: 'Jianpu trill',
    aliases: ['颤音', 'tr'],
    category: 'jianpu-ornament',
    summary:
      '「由主要音和它相邻的音快速均匀地交替演奏」（超星 1.7 原文照录）；记号 tr 或 tr~~~~~（作曲大师）。',
    sources: [CX17, ZUOQU],
  },
  {
    id: 'jianpu-boyin',
    kind: 'ornament',
    staff: 'numbered',
    nameZh: '简谱波音',
    nameEn: 'Jianpu mordent',
    aliases: ['上波音', '下波音', '顺波音', '逆波音'],
    category: 'jianpu-ornament',
    summary:
      "「由主要音和它上方或下方相邻的音快速一次或两次交替而成。波音唱(奏)时一般占主要音的时间」（超星 1.7 原文照录）。易档网写法补充：「上波音应该叫顺波音，用 '~~' 来表示，短的用两折，长的用三折；下波音应叫逆波音，是在 '~~' 中间加一个小的斜杠」。",
    sources: [CX17, YIDOC],
  },
  {
    id: 'jianpu-huayin',
    kind: 'ornament',
    staff: 'numbered',
    nameZh: '简谱滑音',
    nameEn: 'Jianpu glissando',
    aliases: ['上滑音', '下滑音'],
    category: 'jianpu-ornament',
    summary:
      '「主要音向上或向下滑向某个音」（超星 1.7 原文照录）；记号是带箭头的弧线（斜向上/斜向下箭头风格，jianpu-rendering.md B7）。',
    playingEffect:
      '「滑音除声乐能演唱这一技巧外，一切弦乐器都可演奏，但钢琴等键盘乐器是无法演奏这一技巧的」（超星 1.7 / 作曲大师两源一致）——对钢琴教学站这是简谱→钢琴的关键提示。',
    sources: [CX17, ZUOQU],
  },
  {
    id: 'jianpu-huiyin',
    kind: 'ornament',
    staff: 'numbered',
    nameZh: '简谱回音',
    nameEn: 'Jianpu turn',
    aliases: ['回音', '∽'],
    category: 'jianpu-ornament',
    summary:
      '记号 ∽（作曲大师、易档网收录）；简谱中回音罕见（jianpu-rendering.md B7 标注 C 级——「主音与其上下邻音按固定次序装饰；记号『∞』横放 S 形」）。',
    variantNotes:
      '简谱回音的图例细节主要来源正文未覆盖（图片形式未能提取）——本条仅收录记号名与 ∽ 形写法，演奏细节标注「待核」（jianpu-symbols-pedagogy.md §2.4 二节注）。',
    sources: [ZUOQU, YIDOC],
  },
]
