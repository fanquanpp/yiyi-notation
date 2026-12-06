/**
 * 简谱识谱教程 · 章节数据（内容组独占）。
 *
 * 章节顺序直接采用超星课程的自然顺序（jianpu-symbols-pedagogy.md §三.1：
 * 认识简谱 → 音和音符 → 节奏节拍 → 调式 → 常见简谱符号），每节均有已读
 * 来源背书；历史栏目三条互证（青岛新闻网 + 中州期刊 + 华图）。
 * 纯展示教学：零测验、零打分、零答题。
 */
import { chaoxing, cnJianpuSite } from '../symbols/sources'
import type { TutorialEntry } from './staff-tutorial'

const CX11 = chaoxing('93495950', '1.1 认识简谱')
const CX13 = chaoxing('93490538', '1.3 认识节奏和节拍')
const CX14 = chaoxing('93495785', '1.4 认识音和音符')
const CX16 = chaoxing('93496266', '1.6 认识调式')
const CX17 = chaoxing('93496261', '1.7 认识常见简谱符号')
const QINGDAO = cnJianpuSite(
  '青岛新闻网转载《简谱的来历》（2001-05-21）',
  'https://www.qingdaonews.com/content/2001-05/21/content_220817.htm',
)
const ZHOUQI = cnJianpuSite(
  '中州期刊联盟转载《人民音乐》刘斌《学堂乐歌与视唱练耳的萌发》',
  'https://www.zzqklm.com/w/yl/4454.html',
)

export const jianpuTutorial: TutorialEntry = {
  id: 'jianpu-tutorial',
  title: '简谱识谱教程',
  subtitle: '从「七个数字」到「唱出旋律」的完整路径',
  chapters: [
    {
      id: 'jianpu-ch1-history',
      title: '一、简谱是什么、从哪来',
      summary: '一条已核实的历史主线：欧洲雏形 → 加-帕-谢体系 → 经日本传入中国。',
      sections: [
        {
          id: 'jianpu-s1-1',
          title: '历史主线（三条来源互证）',
          body: '数字简谱雏形初见于 16 世纪的欧洲；17 世纪法国方济各会教士苏艾蒂（J·J·Souhaitty）加以改进用于教唱；18 世纪中叶卢梭再加改进并编入《音乐辞典》；19 世纪经加兰（P·Galin）、帕里斯（A·Paris）、谢韦（E·J·M·Chevé）三人改进推广，西方称「加-帕-谢氏记谱法」（Galin-Paris-Chevé）。19 世纪末经日本传入中国，1904 年沈心工《学校唱歌集》是中国最早自编的简谱歌集；30 年代救亡歌咏运动使其广泛流传。（青岛新闻网 + 中州期刊 + 华图三条来源互证，时间线可信。）',
          relatedSymbolIds: ['jianpu-numbers'],
        },
        {
          id: 'jianpu-s1-2',
          title: '为什么在中国流行',
          body: '两个互相印证的结构性原因：其一，「简谱的记法与中国的工尺谱相当接近……中国是把简谱吸收最好、最发扬光大的国家」（青岛新闻网原文）；其二，学堂乐歌时期简谱歌集附「乐理撮要」，采用简谱五线谱对照讲解，便于初学（中州期刊转载）。值得注意的是减时线位置的历史差异：现行中国简谱减时线在音符下方，而按舍维体系短线加在音符上方——日本传入后发生了变化（超星 1.1 原文记载）。李叔同《昨非录》（1906）「吾国近出之唱歌集，与各学校音乐教授，大半用简谱，似未合宜」——简谱/五线谱之争早已有之。',
          relatedSymbolIds: ['jianpu-duration-lines'],
        },
        {
          id: 'jianpu-s1-3',
          title: '简谱的适用场景与局限',
          body: '「由于它简单明了、通俗易懂，在记谱、读谱上有很大的方便，因此在我国广泛流传」；但「记合奏合唱，它就不像五线谱在视觉上那么清楚，而记钢琴谱几乎是不可能的」（超星 1.1 原文）。这正是本站「简谱与钢琴五线谱」双谱定位的论据：声乐/合唱/民乐/群众场景简谱占优，钢琴多声部必须回到五线谱。',
          relatedSymbolIds: ['jianpu-numbers'],
        },
      ],
    },
    {
      id: 'jianpu-ch2-pitch',
      title: '二、音高：数字、八度点与调号',
      summary: '相对音级 1–7、3–4 与 7–ī 的半音、高低音点、调号 1=X。',
      sections: [
        {
          id: 'jianpu-s2-1',
          title: '七个数字与半音位置',
          body: '「在简谱体系中，音的相对高度用七个阿拉伯数字来表示。这几个音的相互关系，除 3 与 4、7 与 ī 为半音外，其他全为全音」（超星 1.1 原文照录）。数字 1–7 对应唱名 do re mi fa sol la si；0 为休止符。键盘对应：「音符上下都不带圆点的一般叫中音区音符。先将中央 1（C）牢记在心」（超星 1.4）——注意这是 1=C 的语境。',
          relatedSymbolIds: ['jianpu-numbers'],
        },
        {
          id: 'jianpu-s2-2',
          title: '高音点与低音点',
          body: '「在音符的上面加一小圆点，即表示高八度演唱，加两个圆点表示高两个八度；反之，在下面加一个圆点，即表示低八度演唱，加两个圆点表示低两个八度」（超星 1.1 原文照录）。排版细节：音符带减时线时，低音点写在减时线下面、高音点仍在数字上方。「中音 1 的绝对高度」各来源说法不一——本站渲染引擎做成配置项（默认 do = MIDI 60），教学页如实标注两种说法。',
          relatedSymbolIds: ['jianpu-octave-dots'],
        },
        {
          id: 'jianpu-s2-3',
          title: '调号 1=X 与移调',
          body: '「要准确地表示音的绝对高度，还要应用调号标记。调号标记是用 1=F、1=G……等来表示的」（超星 1.1）。1=D 时 2=E、3=F♯、4=G、5=A、6=B、7=C♯（与 D 大调谱实测一致）。移调「非常简单，只要把调号改动一下便可以了。例如 C 大调的乐曲要移高大二度时，只要把 1=C 改成 1=D 便完成了」；「较长的确定的转调，不用临时变音记号，而用转调后的调号来标明」（均超星 1.1 原文）。正式谱面降 B 调写 1=bB。',
          relatedSymbolIds: ['jianpu-key-signature', 'jianpu-movable-do', 'jianpu-accidental'],
        },
      ],
    },
    {
      id: 'jianpu-ch3-duration',
      title: '三、时值：增时线、减时线、附点与休止符',
      summary: '四分音符 = 1 拍的时值体系；共同减时线的连横规则。',
      sections: [
        {
          id: 'jianpu-s3-1',
          title: '增时线与减时线',
          body: '「增时线：记录在音符后面的短横线，表示延长音的时值；减时线：记录在音符下面的短横线，表示减少音的时值」（作曲大师原文照录）。以四分音符为 1 拍：5 = 1 拍、5- = 2 拍、5--- = 4 拍；下加一横 = 半拍、两横 = 1/4 拍。附点「表示延长原音符时值的一半」；注意超星明确「附点只到四分音符为止」，附点二分音符写作 1- -（部分教材有出入，图鉴标注异写）。',
          relatedSymbolIds: ['jianpu-duration-lines', 'jianpu-dot'],
        },
        {
          id: 'jianpu-s3-2',
          title: '休止符 0 与两种延长写法',
          body: '「每增加一个 0，就增加一个四分休止符时的时值」（超星 1.4）；休止符也用减时线缩时（0 下加一横 = 八分休止）。延长休止有两种行业写法：① 用增时线（0-）；② 不用增时线、直接多写 0（00）——两种都合法，图鉴并列说明。长达数小节的休止可用长休止号，上面的数字表示休止小节数。',
          relatedSymbolIds: ['jianpu-rest'],
        },
        {
          id: 'jianpu-s3-3',
          title: '共同减时线（拍内连横）',
          body: '同一拍内相邻短值音的减时线连成一横，横线跨度覆盖组内所有音符（含间隔）——结构与五线谱符杠相同。「前八后十六」：第一条横线贯穿三音、第二条横线只覆盖后两音。断开规则：拍边界、小节线、拍号变更、换行处断开（jpFun grammar.md 原文，A 级出处）；爱扒谱工作台把「合并/断开减时线」列为独立操作——这是行业通用规则。',
          relatedSymbolIds: ['jianpu-beam-grouping'],
        },
      ],
    },
    {
      id: 'jianpu-ch4-rhythm',
      title: '四、节奏与节拍',
      summary: '击拍法、拍号读法、单拍子复拍子强弱规律。',
      sections: [
        {
          id: 'jianpu-s4-1',
          title: '击拍法入门',
          body: '节奏与节拍之辨：节奏是长短组织的「型」，节拍是强弱循环的「格」。击拍法（超星 1.3）：「手往下拍是半拍，手掌拿起有半拍，一上一下是一拍」，与口念节奏（节奏符号用 X 表示、念 da）一起练习——这是节奏教学的通行起点。',
          relatedSymbolIds: ['jianpu-time-signature'],
        },
        {
          id: 'jianpu-s4-2',
          title: '拍号与强弱规律',
          body: '「拍号的上方数字表示每小节的拍数，下方数字表示每拍的时值」（超星 1.3 原文）。单拍子：2/4 = 强-弱；3/4 = 强-弱-弱。复拍子 4/4：「每小节第一拍是强拍，第三拍是次强拍，第二、第四拍是弱拍」（超星 1.3 原文）。混合拍子 5/4 = 2/4+3/4 或 3/4+2/4。重要提醒（超星 1.3 原文）：「拍号中时值的实际时间，应视乐曲所标速度而定，因此不能视为 3/4 比 3/2 快」。',
          relatedSymbolIds: ['jianpu-time-signature'],
        },
      ],
    },
    {
      id: 'jianpu-ch5-mode',
      title: '五、调式',
      summary: '大调「全全半全全全半」、小调三种形式、起音与结束音判调法。',
      sections: [
        {
          id: 'jianpu-s5-1',
          title: '自然大调与小调',
          body: '自然大调音阶「全、全、半、全、全、全、半」（超星 1.6 原文）。小调三种形式：自然小调、和声小调、旋律小调。判调法（超星 1.6 原文）：「开始音符是使用 1、3 或 5 的，而结束在 1 上的就是大调音乐」；小调「从 6 或 3 开始，而结束在 6 上」。',
          relatedSymbolIds: ['jianpu-key-signature'],
        },
      ],
    },
    {
      id: 'jianpu-ch6-symbols',
      title: '六、常见简谱符号',
      summary: '演奏法记号、装饰音、力度与反复：逐个对照图鉴。',
      sections: [
        {
          id: 'jianpu-s6-1',
          title: '演奏法记号',
          body: '顿音 ▽/▼（「避免与高音点混淆，断音不用圆点」——超星 1.1 原文，本站渲染约定同）；保持音「-」（音符上方）；重音 >；延长号 ⌒（「∞ 放在复纵线上表示终止」）；换气 v；延音线（同音）与圆滑线（异音）同一条弧线两种含义。',
          relatedSymbolIds: [
            'jianpu-dunyin',
            'jianpu-baochi',
            'jianpu-zhongyin',
            'jianpu-yanzhang',
            'jianpu-huanqi',
            'jianpu-yan-yin-xian',
          ],
        },
        {
          id: 'jianpu-s6-2',
          title: '装饰音',
          body: '倚音（前倚音/后倚音，「短倚音用小的十六分音符或八分音符标记，写在主要音的左上方或右上方，并用连线与被装饰的主要音相连」——超星 1.1）；颤音 tr；波音（上波音「~~」、下波音中间加斜杠）；滑音（钢琴等键盘乐器无法演奏——两源一致，钢琴学习者注意）；回音 ∽（罕见，细节待核）。',
          relatedSymbolIds: [
            'jianpu-yiyin',
            'jianpu-chanyin',
            'jianpu-boyin',
            'jianpu-huayin',
            'jianpu-huiyin',
          ],
        },
        {
          id: 'jianpu-s6-3',
          title: '力度、速度与反复段落',
          body: '力度记号沿用国际写法（f/p/mf/mp/渐强/渐弱）——「五线谱中所用的装饰音记号、省略记号、力度记号、速度记号基本上都适用于简谱」（超星 1.1 原文）。速度用 ♩= 数字或中文术语（「中速」「进行曲速度」），记在第一行乐谱开始处的上面。反复记号 ||: :||（从头反复可省略左侧）；反复跳越（1 房/2 房，实际唱奏 A B C A B D）；D.C. 到 Fine 结束；D.S. 从 Segno 记号处反复。多声部「各声部的小节线一定要上下对齐」；「记写和弦时，音符下面的短横线，仅在最低音下记出」。',
          relatedSymbolIds: [
            'jianpu-dynamics',
            'jianpu-tempo-term',
            'jianpu-repeat-sign',
            'jianpu-volta',
            'jianpu-dc-ds',
            'jianpu-barline-types',
            'jianpu-chord-notation',
          ],
        },
        {
          id: 'jianpu-s6-4',
          title: '学习顺序建议（有历史分量的依据）',
          body: '李叔同《昨非录》（1906）原文：「按唱歌者，当先练习音阶与音程。学琴者，当先学练习之教则本，此乐界之通例，必不可外者也」「宁可生不可滑，生可以再练，滑最难医」——先音阶音程、后歌曲的顺序，是有百年历史依据的通例。本站提供「简谱与五线谱对照速查」页作为两条主线的交汇点。',
          relatedSymbolIds: ['jianpu-numbers', 'jianpu-movable-do'],
        },
      ],
    },
  ],
  sources: [
    CX11,
    CX13,
    CX14,
    CX16,
    CX17,
    QINGDAO,
    ZHOUQI,
    cnJianpuSite(
      '华图教师网《教师资格证音乐笔试中音史——学堂乐歌的考点梳理》',
      'https://sx.huatu.com/2021/0218/1021384.html',
      '沈心工/李叔同/曾志忞成就清单互证',
    ),
    cnJianpuSite(
      '雅唐艺术网《中国音乐通史》第四章第三节',
      'https://www.yatang.com/zt/yinyuetongshi/23.htm',
      '学堂乐歌背景与「简谱法来自日本」佐证',
    ),
    cnJianpuSite(
      '作曲大师《简谱中常用的音乐记号》',
      'https://www.zuoqu.com/jianpuzhishixuexi/1097.html',
      '增减时线/附点/反复/Fine 等原文引用',
    ),
    cnJianpuSite(
      'jpFun grammar.md',
      'https://raw.githubusercontent.com/madderscientist/jpFun/main/packages/jpfun/grammar.md',
      '共同减时线断开规则（A 级实现规格）',
    ),
  ],
}
