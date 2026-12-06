/**
 * 五线谱识谱教程 · 章节数据（内容组独占，ARCHITECTURE.md §7）。
 *
 * 章节顺序依据 staff-symbols-pedagogy.md §3.5 识谱渐进路径（多源一致的
 * 教学顺序建议）+ §二 各分类条目；纯展示教学，零测验零打分。
 * 事实性陈述均已标注来源；「待核」事项如实标注。
 */
import type { SymbolSource } from '../../types/notation'
import { dolmetsch, enWiki, zhWiki } from '../symbols/sources'

export interface LessonSection {
  readonly id: string
  readonly title: string
  /** 讲解正文（简体中文；纯展示，不含测验/练习） */
  readonly body: string
  /** 关联图鉴条目 id（联动跳转） */
  readonly relatedSymbolIds: readonly string[]
  /** 关联曲例片段（界面组渲染谱例） */
  readonly relatedPieceSegmentId?: string
}

export interface LessonChapter {
  readonly id: string
  readonly title: string
  readonly summary: string
  readonly sections: readonly LessonSection[]
}

export interface TutorialEntry {
  readonly id: string
  readonly title: string
  readonly subtitle: string
  readonly chapters: readonly LessonChapter[]
  readonly sources: readonly SymbolSource[]
}

export const staffTutorial: TutorialEntry = {
  id: 'staff-tutorial',
  title: '五线谱识谱教程',
  subtitle: '从「看见线与间」到「读出键盘位置」的完整路径',
  chapters: [
    {
      id: 'staff-ch1-grand-staff',
      title: '一、大谱表与中央 C',
      summary: '把钢琴谱表当成一个整体读：两行谱表、一个花括线、一个居中的锚点。',
      sections: [
        {
          id: 'staff-s1-1',
          title: '谱表是一个坐标图',
          body: '五线谱是一组「横线（通常五条）+ 线与线之间的间」，每个线、每个间各代表一个不同的音高；线与间自下而上编号。英文 Wikipedia 给了一个非常好用的心智模型：谱表相当于「音高对时间的数学坐标图」——横轴是时间（从左到右），纵轴是音高（越高越右上的线间音越高）。钢琴谱用大谱表：两行谱表以花括线相连，上谱表右手、下谱表左手。',
          relatedSymbolIds: ['staff', 'grand-staff'],
        },
        {
          id: 'staff-s1-2',
          title: '中央 C 为什么「middle」',
          body: '中央 C 位于大谱表正中间：写在上谱表的下加一线，或下谱表的上加一线——两处是同一个音。多数钢琴演奏者以为「middle」指钢琴键盘中点，Dolmetsch 第 1 课明确指出这「只是一件乐器制造上的巧合」：名称实际来自中世纪 gamut（gamma-ut）体系——该 c 恰好是三组六声音阶的交汇处。记住事实即可：中央 C = C4（科学音高记法 SPN 的定义：middle C is always C4）。',
          relatedSymbolIds: ['grand-staff', 'ledger-line'],
        },
      ],
    },
    {
      id: 'staff-ch2-clefs',
      title: '二、谱号：先定锚点再读谱',
      summary: '高音谱号、低音谱号与位置记忆法（landmark notes）。',
      sections: [
        {
          id: 'staff-s2-1',
          title: '谱号是「定位字母」',
          body: '谱号的作用是把某个音名固定到某条线上：G 谱号把 G4 固定在第二线、F 谱号把 F3 固定在第四线、C 谱号把中央 C（C4）固定在所指的线。谱号的本义是定位字母（litterae clavis）：历史上谱表参考线曾直接标注音名，后来字母风格化成今天的字形。英文 Wikipedia 记载历史上有过 9 种不同谱号位置（另 2 种等价）——谱号与声部并不是一一对应的。',
          relatedSymbolIds: ['g-clef', 'f-clef', 'c-clef'],
        },
        {
          id: 'staff-s2-2',
          title: '线间口诀与地标音',
          body: '英文口诀（英文 Wikipedia Clef 条目原文照录）：高音谱表线 E-G-B-D-F「Every Good Boy Does Fine」、间 F-A-C-E「FACE」；低音谱表线 G-B-D-F-A「Good Boys Do Fine Always」、间 A-C-E-G「All Cows Eat Grass」。中文口诀未能在可达来源中找到权威公开文本——本站不编造出处。更现代的主流做法是地标音（landmark notes）：先记牢 G4（第二线）、F3（第四线）、C4（大谱表居中）三个锚点，其余音按二度关系逐级推读。',
          relatedSymbolIds: ['g-clef', 'f-clef', 'staff'],
        },
        {
          id: 'staff-s2-3',
          title: '加线音的对称读法',
          body: '加线「略长于符头、与谱表线平行、间距与谱内线间等距」（英文 Wikipedia Ledger line 条目）。读法：从谱表最外的线/间逐级外推，每条加线或加线间推一个二度。大谱表的对称性让加线更好读：中央 C 居中，向上一级级数上去（下加一线 C4、上加一线是上谱表的 A5 等），向下一级级对称。',
          relatedSymbolIds: ['ledger-line', 'grand-staff'],
        },
      ],
    },
    {
      id: 'staff-ch3-duration',
      title: '三、时值与节拍',
      summary: '时值阶梯、拍号读法、强弱规律与音值组合法。',
      sections: [
        {
          id: 'staff-s3-1',
          title: '时值阶梯：两两对半',
          body: '全音符 4 拍 → 二分音符 2 拍 → 四分音符 1 拍 → 八分 1/2 拍 → 十六分 1/4 拍 → 三十二分 1/8 拍（以四分音符为一拍时）。相邻两级永远是对半关系；符杠数量对应符尾数量。附点延长原时值的一半：附点四分 = 1.5 拍，复附点 = 1.75 倍。休止符与音符一一对应各有专形；整小节休止永远写全休止符形、实际时值随拍号（唯一例外 4/2 用二全休止符）。',
          relatedSymbolIds: ['note-value-staircase', 'dot', 'rest-family', 'beam'],
        },
        {
          id: 'staff-s3-2',
          title: '拍号与强弱',
          body: '拍号读法：上面的数字 = 每小节拍数，下面的数字 = 以什么音符为一拍；4/4 读「四四拍」。强弱规律（Dolmetsch Pattern of Beats 表）：4/4 = 强-弱-次强-弱；3/4 = 强-弱-弱；6/8 = 强-弱-弱-强-弱-弱（复拍子按附点拍分组：6/8 的内部结构是 2 不是 3）。C 与 cut C：C = 四拍，cut C = 二拍（alla breve，进行曲常用）。',
          relatedSymbolIds: ['time-signature', 'common-time', 'simple-compound-meter'],
        },
        {
          id: 'staff-s3-3',
          title: '音值组合法',
          body: '单拍子：2/4、3/4 拍内把八分音符整拍连杠；4/4 分成两组、第二拍与第三拍之间断开。复拍子按附点拍分组（12/8 是 4 组不是 6 组）。休止符组合规则同样有讲究：附点四分休止 = 四分休止 + 八分休止，顺序不可反（Dolmetsch 第 15 课 Grouping Notes and Rests 节）。读谱时认出「一组一组」的节奏单元，比逐音数时值快得多。',
          relatedSymbolIds: ['beam', 'tuplet', 'simple-compound-meter'],
        },
      ],
    },
    {
      id: 'staff-ch4-keys',
      title: '四、调号与临时记号',
      summary: '先认调号再读谱：五度圈、升降号顺序、临时记号作用范围。',
      sections: [
        {
          id: 'staff-s4-1',
          title: '调号与五度圈',
          body: '调号写在谱号之后、对每一个八度中全部相关音生效。识别规则（Dolmetsch 第 9 课）：升号调大调主音 = 最后一个升号上方小二度；降号调大调主音 = 倒数第二个降号（一个降号 = F 大调特例）；无升降 = C 大调。升号顺序 F♯ C♯ G♯ D♯ A♯ E♯ B♯；降号顺序 B♭ E♭ A♭ D♭ G♭ C♭ F♭。例如《笨鸥》调号两个升号（F♯、C♯）→ 最后一个升号 C♯ 上方小二度 = D，即 D 大调。',
          relatedSymbolIds: ['key-signature', 'circle-of-fifths', 'relative-parallel-minor'],
        },
        {
          id: 'staff-s4-2',
          title: '临时记号作用范围（三源一致）',
          body: '变音记号作用于其后同小节、同音高（同八度）的同名音；跨小节经延音线连接时继续有效；不同八度需重标；调号则对全部八度生效（英文 Wikipedia Accidental 条目 + Dolmetsch 第 9 课 + 中文 Wikipedia 变音记号条目三源一致，可作权威文案）。辅助（提示）变音记号可加括号，帮助阅读而不改变规则。',
          relatedSymbolIds: [
            'accidental-sharp',
            'accidental-flat',
            'accidental-natural',
            'courtesy-accidental',
            'accidental-double-sharp',
          ],
        },
      ],
    },
    {
      id: 'staff-ch5-apply',
      title: '五、符号图鉴与真实谱例',
      summary: '把图鉴逐类展开，再用《南京夜无电波讯号》与《笨鸥》两首真实谱例实战。',
      sections: [
        {
          id: 'staff-s5-1',
          title: '从入门曲例读起',
          body: '建议先读《南京夜无电波讯号》（C 大调零升降、节奏规整）：右手 m1 是「八分为主、第 5 音拉长成四分」的标准节奏型；m3、m4 与 m1、m2 近似重复（AABA 前句）——先认出重复结构，再核对差异音。断音记号在 m28 才首次出现，把注意力留给节奏本身。',
          relatedSymbolIds: ['staccato', 'beam'],
          relatedPieceSegmentId: 'nanjing-opening',
        },
        {
          id: 'staff-s5-2',
          title: '进阶：和声与密集时值',
          body: '《笨鸥》是「从旋律到和声」的进阶教材：m1 四个十六分的 D 大调上行主题（D4-E4-F♯4-G4），m3 出现双音、m4 落三音和弦；断音 m8、琶音 m18、保持音 m26、力度 mp m10（全部为 MusicXML 实测位置）。注意：全曲 105 小节调号始终只有第 1 小节的两个升号，没有任何调号变化——网络上流传的「第 87 小节转调到降 E 大调」说法与 MusicXML 不符，本站不采用。',
          relatedSymbolIds: ['arpeggio-sign', 'tenuto', 'staccato', 'key-signature'],
          relatedPieceSegmentId: 'benou-opening',
        },
        {
          id: 'staff-s5-3',
          title: '读谱路线总结',
          body: '每拿到一段新谱：① 认谱号定锚点；② 认调号定升降；③ 认拍号定强弱骨架；④ 按符杠分组读节奏；⑤ 找重复结构减少阅读量；⑥ 最后按图鉴逐个识别谱面记号。反复结构按「反复记号对 → 1 房 → 反复 → 2 房 → D.C./D.S. → al Fine/al Coda → Coda」的顺序走谱（本站图鉴「反复与结构」分类）。',
          relatedSymbolIds: ['repeat-sign', 'volta-bracket', 'da-capo', 'dal-segno', 'coda-sign'],
        },
      ],
    },
  ],
  sources: [
    enWiki('Clef', 'mnemonics（EGBDF/FACE、GBDFA/ACEG）与谱号史照译'),
    enWiki('Staff (music)', 'grand staff 与中央 C 位置照译'),
    enWiki('Ledger line', '加线规则照译'),
    enWiki('Scientific pitch notation', '「middle C is always C4」照译'),
    dolmetsch(1, 'Why Middle C? 节（middle 词源）'),
    dolmetsch(9, '调号识别规则'),
    dolmetsch(15, '音值组合法'),
    zhWiki('视唱法', '固定/首调唱名法中文定义'),
    {
      title: '《南京夜无电波讯号》《笨鸥》MusicXML 实测',
      url: 'https://github.com/',
      note: '教学点中的小节号、音符序列、记号位置均为本会话逐音核对结果（详见曲例条目 sources）',
    },
  ],
}
