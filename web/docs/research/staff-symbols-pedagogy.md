# 钢琴五线谱「识谱」与「符号图鉴」内容全集调研报告

> 调研方向：钢琴五线谱识谱教学与符号图鉴应收录的全部内容、权威定义、中文译名与出处；识谱教学法（口诀、唱名法）的主流做法。
> 目标读者：想系统学会看钢琴谱的自学者。用途：「依依相音」简谱与钢琴五线谱识谱教学网站的图鉴与课程内容规划。
> 调研日期：2026-12-06。

## 调研环境与来源可达性说明（必须先读）

本次调研在以下网络条件下进行，直接影响来源覆盖面，如实说明：

- **Wikipedia 网页本体在本网络直连不可达**：`curl -s https://en.wikipedia.org/wiki/Clef` 连接超时（HTTP 000）。但 **Wikimedia REST API（api.wikimedia.org）在携带规范 User-Agent 时可达**（首次请求返回 429「We suspect this request is automated」，改用含联系方式的 UA `YiyixiangyinResearch/1.0 (contact: research@example.org) curl/8` 后返回 200）。本报告所有 Wikipedia 引文均通过 `curl -s -A "YiyixiangyinResearch/1.0 ..." https://api.wikimedia.org/core/v1/wikipedia/{en,zh}/page/<条目>/html` 实际抓取正文 HTML 后提取文本读到，共抓取英文条目约 30 个、中文条目约 12 个。zh.wikipedia.org 本体同样直连超时，全部走 api.wikimedia.org。
- **Dolmetsch Online（www.dolmetsch.com，Dr. Brian Blood 主持的权威乐理在线教材）全程可达**：`curl -s https://www.dolmetsch.com/musictheory1.htm` 返回 200。本报告精读了其中 13 课正文（第 1、2、3、4、5、7、9、10、14、15、16、20、21、23、24、26 课）。
- **百科类其它来源均不可用**：Britannica、baike.baidu.com 返回 403；zh.wikipedia 本体、wikiwand、openlibrary、IMSLP（302 后不可读）、ABRSM（403）与 musescore.com（403）均无法读正文。musescore.org handbook 首页可读但无具体条目正文。
- **搜索引擎**：cn.bing.com 可达但结果页质量差（多次返回无关内容劫持），html.duckduckgo.com、lite.duckduckgo.com、mojeek.com 连接超时。未能用搜索引擎找到独立的中文口诀页面。
- 因此本报告采信来源 = Dolmetsch Online 13 课 + 英文 Wikipedia 约 30 条目 + 中文 Wikipedia 约 12 条目；全部为本次实际抓取并读到正文的页面。**中文教材（李重光《音乐理论基础》等）无合法电子全文可读，仅能通过中文 Wikipedia 条目对其书目的引用间接确认存在性与权威地位**，相关结论均在正文标注。

---

## 一、结论摘要

1. **图鉴骨架可用「Dolmetsch Online 32 课目录 + Wikipedia 音乐记谱条目群 + 中文 Wikipedia 术语导航模板」三源交叉建立**：Dolmetsch 的课程目录本身就是一个完整的分类学（谱表/音符休止符/小节/拍号/速度/调号/连音符/装饰音/反复/记谱格式），与英文 Wikipedia 的「Musical notation」导航模板（Clef、Key signature、Accidental、Tuplet、Dynamics、Articulation、Ornament、Repeat sign、Ossia、Cadenza 等，见 Dal_segno.html 页尾导航栏，实际抓取可读）高度一致；中文 Wikipedia「音樂記譜法」模板（見 zh-clef2.html 页尾）提供了全部中文译名：譜號、调号、临时记号/变音记号、附点音符、音符時值、符頭、符桿、符尾、符槓、休止符、震音、連音、裝飾音、漣音、滑音、圓滑線、斷奏、保持音、延音、強弱法、反复记号、排練號、選奏（ossia）、尾聲（coda）等——**三源交集就是图鉴应收录的条目全集**。
2. **每条符号都有至少两个独立来源可交叉**：定义以英文 Wikipedia 为准（内容维护活跃、有引文），演奏/教学解释以 Dolmetsch 为准（作者 Brian Blood 有音乐学背景、含历史出处如 C.P.E. Bach《Versuch über die wahre Art das Clavier zu spielen》1753、Quantz 1751），中文译名以中文 Wikipedia 为准（部分条目引用人民音乐出版社 2015《音乐理论基础》ISBN 9787103048504 与李重光 1962 版 ISBN 978-7-103-00346-6）。
3. **识谱教学的口诀体系有权威英文出处**：英文 Wikipedia「Clef」条目原文给出高音谱表口诀 Every Good Boy Does Fine（线）、FACE（间），低音谱表 Good Boys Do Fine Always（线）、All Cows Eat Grass（间）——已实际读到原文。中文口诀未能查到权威公开来源（详见第七节），网站宜采用「英文口诀 + 直接位置记忆（landmark notes）」双轨。
4. **唱名法教学主流做法已核实**：英文 Wikipedia「Solfège」与中文 Wikipedia「视唱法」条目一致：固定唱名法（Fixed do，唱名固定对应音名 C-D-E-F-G-A-B，罗曼语系与东欧、中国专业院校主流）与首调唱名法（Movable do，当前调主音唱 do，英语国家、Kodály 教学法、中国业余/成人教学常用）。中文条目原文：「首调唱名法：将当前调的主音唱成do。固定唱名法：将do、re、mi、fa、sol、la、ti与C、D、E、F、G、A、B一一对应。无论哪个调，唱名都是绝对的。」钢琴识谱教学界主流是**位置记忆（见键即见位）+ 固定音名**，唱名只作辅助（详见 3.5 节分析）。
5. **意大利语速度术语 BPM 表有两个独立来源可用**：英文 Wikipedia「Tempo」条目给出完整 BPM 区间表（Larghissimo 24 及以下 → Prestissimo 200 以上，逐条已读）；Dolmetsch 第 5 课给出各家节拍器参考（19 世纪 Mälzel 节拍器、1950 年代机械节拍器、现代电子节拍器三列对照），并明确警示「节拍器记号应像其它速度标记一样只作参考」。网站应采用 Wikipedia 区间为主、Dolmetsch 注明分歧来源。
6. **力度记号表同样双源交叉**：英文 Wikipedia「Dynamics (music)」给出 ppp→fff 全阶梯及 sfz/rfz/niente 等附加记号；Dolmetsch 第 21 课 Table of Dynamic Markings 给出同表并加 fp、sf、sfz、sfp、fz、rfz、più/meno、subito、una corda 等扩展条目，两源一致。

---

## 二、符号图鉴逐分类条目清单（含定义、中文译名、出处）

以下每条标注：定义出处【EN】= 英文 Wikipedia（已抓取正文），【D】= Dolmetsch Online 对应课（已抓取正文），【ZH】= 中文 Wikipedia（已抓取正文）。

### 2.1 谱表与谱号（Clef）

| 条目 | 权威定义（摘要，读自原文） | 中文译名 | 出处 |
|---|---|---|---|
| staff | 「a set of horizontal lines (usually five) with spaces between them, that each represent a different musical pitch」；「lines and spaces are numbered from bottom to top」 | 五线谱/谱表（线与间自下而上编号） | 【EN】Staff_(music).html |
| ledger line | 「used to notate pitches above or below the lines and spaces of the regular musical staff. A line slightly longer than the note head is drawn parallel to the staff」；键盘音乐 16 世纪初开始大量使用 | 加线（附加线） | 【EN】Ledger_line.html |
| G-clef (treble clef) | 「fixes the G above middle C」；通常置于第二线（G4） | 高音谱号（G 谱号） | 【EN】Clef.html；【ZH】谱号条目：「高音譜號（G譜號）……開始畫高音譜表時穿過的第一條線」 |
| F-clef (bass clef) | 「fixes the F below middle C」；通常置于第四线（F3） | 低音谱号（F 谱号） | 【EN】Clef.html；【ZH】同上：「低音譜號（F譜號）……兩點夾住的那條線」 |
| C-clef (alto/tenor) | 「fixes middle C」；alto = 第三线，tenor = 第四线 | 中音谱号（C 谱号，三线）/次中音谱号（四线） | 【EN】Clef.html；【D】第 14 课：tenor clef 即 C4 clef，「middle C is placed on the second line from the top」 |
| 其它 C 谱号 | 历史 C 谱号位置：soprano（一线）、mezzo-soprano（二线）、baritone（五线） | 女高音/女中音/男中音谱号 | 【EN】Clef.html（9 种历史位置 + 2 等价）；【D】第 14 课 |
| octave clefs（8/15） | 「the figure 8 is placed above the clef sign……sounds an octave higher；15……two octaves」；vocal tenor clef = G 谱号下加 8 | 八度谱号（带 8 或 15 的谱号） | 【D】第 14 课 Octave Clefs 节；【EN】Clef.html Octave clefs 节（吉他、男高音声部传统） |
| clef change | 谱中更换谱号：作用范围「到下一个谱号出现或者行尾」（zh 原文） | 谱号更换 | 【ZH】谱号条目；【EN】Clef.html |
| clef 起源 | 「the reference line of a staff was simply labeled with the name of the note……litterae clavis (key-letters), in Gregorian chant notation」，字母经风格化演变为今形；早期最常用 F、c、f、C 等字母谱号，圆 b（降 B）与方 b（还原 B）是调号的起源 | 谱号的历史（源于格雷高利圣咏的 key-letters） | 【EN】Clef.html History 节 |
| grand staff / brace | 「When music on two staves is joined by a brace……a grand staff (American English) or great stave (British English) is created」；钢琴上谱右手、下谱左手；中央 C 位于两谱表之间（上加一线或下加一线）；管风琴三行谱（双手+脚键盘） | 大谱表（美）/大谱表（英）、花括线（brace） | 【EN】Staff_(music).html Grand staff 节；【ZH】谱号条目（钢琴键盘谱表） |
| 三行谱 | 「a grand staff normally comprises three staves, one for each hand on the manuals and one for the feet on the pedalboard」（管风琴）；合唱+钢琴伴奏谱亦为三行（zh 26 课：SATB + 三行管风琴谱） | 三行谱表 | 【EN】Staff_(music).html；【D】第 26 课 Keyboards 节 |
| 打击谱号 | 「indefinite pitch clef, neutral clef, rhythm clef, percussion clef」，一至五线不定 | 无音高谱号/打击乐谱号 | 【D】第 14 课 Indefinite Pitch Clef 节；【ZH】谱号条目「打击乐谱号」 |

**推荐讲解顺序**（基于 Dolmetsch 第 1→14 课与教学逻辑）：五线四间 → 高音谱号 → 低音谱号 → 大谱表与中央 C → 加线 → C 谱号族 → 八度谱号 → 谱中换谱号 → （扩展）打击谱号与历史谱号。

**初学者常见误解（有依据）**：
- 以为谱号是「高音/低音」本身而非「定位字母」——Dolmetsch 第 1 课强调谱号只是把某个字母固定到某条线上；历史上有过 15 种位置组合（EN Clef：9 种不同 + 冗余），可见谱号与声部并非一一对应。
- 以为中央 C 的「middle」指钢琴键盘中点——Dolmetsch 第 1 课 Why Middle C? 明确指出「most pianists assume that the description 'middle' is a reference to this accident of piano manufacture」，实际名称来自中世纪 gamut（gamma-ut）体系里该 c 处于三组六声音阶交汇处（c sol fa ut）。

### 2.2 音名、唱名、八度标记法

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| A–G 音名 | 「a series of rising pitches are named using the first seven letters of the Roman alphabet: A B C D E F G」 | 音名（英式）；德式 B/H 区别：「reserves B for the note called B flat……uses H for B natural」 | 【D】第 1 课 Naming the Notes、Notes B & H |
| 唱名 do–ti | solfège 音节「do (or ut), re, mi, fa, so (or sol), la, si (or ti)」；源自圣咏《Ut queant laxis》各句首音节（Guido d'Arezzo） | 唱名 | 【D】第 1 课 Why Middle C?（含《Ut queant laxis》全文出处）；【ZH】视唱法条目 |
| Scientific Pitch Notation | 「a method of specifying musical pitch by combining a musical note name and a number identifying the pitch's octave」；「middle C is always C4」；别名 ASPN/IPN | 科学音高记法（如 C4） | 【EN】Scientific_pitch_notation.html |
| Helmholtz notation | 「uses a combination of upper and lower case letters (A to G) and the sub- and super-prime symbols」；middle C = c′；「widely used by musicians across Europe and is the one used in the New Grove Dictionary」；出自 Helmholtz《Die Lehre von den Tonempfindungen》(1863) | 亥姆霍兹音调记号法（c′、c″、C、C₁） | 【EN】Helmholtz_pitch_notation.html；【D】第 1 课 Helmholtz Pitch Notation 节（德国式：中线上加横线=大字一组 c 等）；【ZH】音名条目（c¹/c² 中文体系：小字一组/二组） |
| 中文八度点体系 | zh 音名条目原文：「需要區別不同八度的音高時，則會在音名後加上數字，中央C是c¹，高八度是c²，低八度是c……中文和日語則基於德語」；中文乐理传统称「小字一组 c¹」等 | 小字一组/大字一组等 | 【ZH】音名条目 |
| 全音/半音 | 「The difference in pitch between a key and its immediate neighbour is called a semitone……Two semitones are equivalent to a whole tone」；B–C、E–F 之间无黑键故为半音 | 半音（semitone/half step）、全音（tone/whole step） | 【D】第 7 课 The Tone and Semitone |
| 基本音级/变化音级 | 变音记号条目原文：「作用將基本音級升高或降低。帶有變音符號的音符叫做變化音」 | 基本音级/变化音级 | 【ZH】变音记号条目 |
| 等音 | 「E flat is enharmonic to D sharp, A sharp is enharmonic to B flat」；「It is only with the modern tuning system we call equal temperament that the pairs of enharmonic notes have the same pitch」 | 等音（enharmonic） | 【D】第 9 课 Enharmonics 节；【ZH】变音记号条目（重升/重降举例） |

### 2.3 变音记号与调号

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| sharp ♯ | 「A sharp raises a note's pitch by a semitone」 | 升号 | 【EN】Accidental_(music).html；【ZH】变音记号（升號 Sharp ♯） |
| flat ♭ | 「a flat lowers it by a semitone」；符号源自圣咏时代「另一种 B 音」的圆 b | 降号 | 【EN】同上；【ZH】同上（含纽姆谱源流） |
| natural ♮ | 将带升降的音还原；重升/重降还原到升/降时写 ♮♯、♮♭ | 还原号 | 【ZH】变音记号条目；【EN】同上 |
| double sharp / double flat | 「altering the unmodified note by two semitones」；小调音阶为保留字母名时使用（zh：升号调中 F、C 等重升音，举肖邦升 c 小调夜曲、柴一钢琴协奏曲例） | 重升号/重降号 | 【EN】同上；【D】第 10 课 Double Sharps & Flats 节；【ZH】同上 |
| 临时记号有效范围 | EN 原文：「An accidental applies to the note that immediately follows it and to subsequent instances of that note in the same measure, unless it is canceled by another accidental」；「If a note with an accidental is tied, the accidental continues to apply」；跨八度需重标（现代记谱）；D 原文：「The sign applies only to the line or space where it first appears; if the same note appears in another octave……the accidental must be restated」；zh 原文：「只對其依附音符與其後方同小節、同音名且同音高（同一個八度）的音符有效，不会影响后续小节」 | 临时记号/变音记号 | 【EN】Accidental_(music).html；【D】第 9 课 Using Accidentals 节；【ZH】变音记号条目（三源一致） |
| courtesy/cautionary accidental | 「a courtesy accidental would be indicated」（跨小节或帮助阅读时附加）；zh：「輔助變音記號（或叫提示變音記號、保險變音記號）……可以在左右加上括號」 | 辅助/提示变音记号（括号升号等） | 【EN】同上；【ZH】同上 |
| key signature | 「The key signature applies to all the relevant notes in every octave」；写在每行谱表谱号之后；现代调号体系成型于 18 世纪后半 | 调号 | 【D】第 9 课 The Key Signature 节；【EN】Key_signature.html |
| 五度圈 | 「Moving clockwise, place the fifth degree of the C major scale, the note G……The key signature for each key has one sharp more than the key preceding it」；降号向逆时针按四度排列（=下方纯五度）；又称 Heinichen's circle / cycle of fifths | 五度圈（五度循环） | 【D】第 9 课 The Circle of Fifths 节；【EN】Circle_of_fifths.html |
| 升/降号顺序 | 升号顺序 F♯ C♯ G♯ D♯ A♯ E♯ B♯（从 G 大调起逐个出现）；降号顺序 B♭ E♭ A♭ D♭ G♭ C♭ F♭；「the last sharp or flat on the right of the key signature, itself uniquely identifies the key」 | 升号调/降号调中升降号书写顺序 | 【D】第 9 课 Order of Sharps & Flats 节 |
| 调号识别法 | 「In the case of the sharp keys, the key, if it is a major key, is a semitone above the last sharp in the key signature（最后一升号上方小二度）；for flat keys, the key……is the last but one flat（倒数第二个降号即大调）」；一个降号=F 大调特例；无升降=C 大调 | 调号识别规则 | 【D】第 9 课同节 |
| 关系大小调 | 「In each case there is a minor key with the same key signature as a corresponding major key」；全套 15 个调号对照表（含德语 H-Dur 等） | 关系大调/关系小调 | 【D】第 10 课 Relative & Parallel 节 |
| 同主音大小调 | parallel major/minor（同一主音的大小调，调号差 3 个升降号） | 同主音大调/小调 | 【D】第 10 课同节（rule of 7 / rule of 12 解释升五度与降四度推导） |
| 调号中的半音 | 小调调号常比现代记法少写一个降号（第六级），第六、七级以临时记号补足（musica ficta 传统）；zh 调号条目亦载 | 调号半音/调号外的升六级升七级 | 【D】第 9 课（Baroque 少写一个调号的现象）；【EN】Key_signature.html（巴洛克调号顺序不同或逐八度重复标注） |

### 2.4 音符与时值

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| 音符解剖 | 「Each note sign is a construct of three distinct parts. The notehead……each note has a stem and, for the notes of shorter time-value, a hook or flag」；符尾永远在符桿右侧；「the position indicates the relative pitch」 | 符头、符干/符桿、符尾/符钩 | 【D】第 2 课 The Anatomy of a Note Sign；【ZH】音符時值条目（符桿插上方右侧/下方左侧规则、符尾在右侧） |
| 时值阶梯 | breve(2)→semibreve(1)→minim(2)→crotchet(4)→quaver(8)→semiquaver(16)→demisemiquaver(32)→hemidemisemiquaver(64)→semihemidemisemiquaver(128)，各为前者的 1/2（多语言对照表已读，含意大利/法/德/西语名） | 二全音符/倍全音符、全音符、二分音符、四分音符、八分音符、十六分音符、三十二分音符、六十四分音符、一百二十八分音符 | 【D】第 2 课 Chart of Note and Rest Signs；【ZH】音符時值条目（中文名与相对时值表，含 256 分音符） |
| breve | 现代通常用于 4/2 全小节休止；方形符头 | 二全音符（double whole note） | 【D】第 2 课表；【EN】Note_value.html |
| longa | 中世纪长音符，现代记谱几乎仅作为曲终无明确时值的持续音（zh：長音符若是放置在一首曲子的最後，可能是用來表示一個沒有明確長度的持續時間） | 长音符（longa） | 【D】第 2 课 Origin of Music Notation（Franco of Cologne 有量记谱法）；【ZH】音符時值条目 |
| 符杠 | 「When notes with flags lie together in groups they are often linked by one or more lines called beams. The number of beams reflect the number of flags」；primary beam（主干）不可断，secondary beam 可断；fractional beam（部分符杠） | 符杠（主符杠/次符杠/分数符杠） | 【D】第 2 课 Beams and Beaming；【ZH】音符時值条目（符尾以連線方式表現=符槓） |
| 附点 | 「A dot, placed to the immediate right of the notehead, increases its time-value by half」；第二点再加原值的 1/4；三附点=1.875 倍（「quite common in the music of Richard Wagner and Anton Bruckner」）；线上符头的点写在上一间 | 附点（单附点/复附点/三附点） | 【D】第 2 课 Dotting 节；【EN】Dotted_note.html（「the dot increases the duration of the original note by half of its value」） |
| 休止符全家 | 与各音符时值一一对应各有专形（多语言表已读）；附点休止符同规则 | 二全休止符（写第四线以上）、全休止符（挂第四线）、二分休止符（第三线上）、四分/八分/十六分/三十二分休止符 | 【D】第 2 课 Rest 表；【EN】Rest_(music).html；【ZH】休止符条目 |
| 整小节休止 | 「While, in general, every bar will contain the number of beats set by the time signature……The written time value is always 4 crotchets. However the played time value of a whole bar rest is set by the time signature. Thus, in 2/4, the whole bar rest has a played time value of 2 crotchets」；4/2 例外用二全休止符 | 整小节休止（全休止符兼用） | 【D】第 4 课 The Whole Bar Rest 节 |
| 多小节休止 | 「Where there are a number of successive bars all marked……they may be 'collected together'……a multiple bar rest lasting 21 bars」 | 多小节休止（数字置于符上） | 【D】第 4 课同节；【EN】Rest_(music).html |
| 连音符 tuplet | 「any rhythm that involves dividing the beat into a different number of equal subdivisions from that usually permitted by the time-signature (e.g., triplets, duplets)」；「indicated by a number, or sometimes two indicating the fraction involved……grouped with a bracket or (in older notation) a slur」；三连音=3 in the time of 2；duplet=2 in the time of 3（复拍子）；mixed-rhythm triplet | 连音符/三连音/二连音（对位二连音）/五连音等 | 【EN】Tuplet.html；【D】第 15 课 Triplets、Duplets、Other-lets 节 |
| 带附点的连音符 | Dolmetsch 引 Stone、Roemer、Rosenthal 与 Read、Ross 两派记谱争议（附点八分音符二连音的正确记法），「technically correct……a note can only be shortened, never lengthened」，但通行记法不如此 | 附点连音记谱争议 | 【D】第 15 课 Duplets 节（转引 Music Notation Questions Answered） |
| 切分音 | 「the rhythmic pattern wanted does not fit the rhythmic pattern shown by the barring. One says that the rhythm is 'off the beat' or syncopated……The 'effect' is notated using ties」；另有强拍为休止的类型 | 切分音（syncopation） | 【D】第 20 课 Syncopation 节 |
| 音值组合法 | 单拍子：「beam quavers through the whole of the bar in 2 or 3 crotchets per bar; if the signature is 4 crotchets per bar, divide the beaming into two groups, separating the second beat from the third」；复拍子按附点拍分组（6/8 内部结构是 2 不是 3、12/8 是 4 不是 6）；少用连线；休止符组合规则（附点四分休止=四分休止+八分休止，顺序不可反） | 音值组合法/音符组合规则 | 【D】第 15 课 Grouping Notes and Rests 节 |

### 2.5 节拍与拍号

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| 拍号读法 | 「The upper number tell us the number of beats in a bar. The lower number tells us which note sign is to represent the beat」；读作 three-four/four-two/six-eight；德语 Dreivierteltakt 等 | 拍号（分子=每小节拍数，分母=单位拍时值） | 【D】第 4 课 Time Signature and Meter + 第 15 课 How We 'Say' Time Signatures；【EN】Time_signature.html（「spoken as four–four time」）；【ZH】拍號条目（同规则，含人民音乐出版社引文） |
| 单拍子/复拍子 | 「the beat is a crotchet and the beat is divided into two inner beats——simple time；the beat is actually a dotted crotchet……divided into three quavers——compound time」；2/4、3/4、4/4 简单；6/8、9/8、12/8 复合（对照表已读） | 单拍子/复拍子 | 【D】第 15 课 Simple & Compound Time 节；【EN】Time_signature.html（「upper number is 2, 3, or 4……compound……grouped into threes」）；【ZH】拍號条目（拍数目分类法与拍性质分类法双体系+相通拍概念，引李重光 1962） |
| 混合/不对称拍子 | 「Time signatures in which the number of notes in the bar is odd (5, 7, 9, 11……) are common……5 will break down into 2+3 or 3+2」；9 若按 4+3+2 分组则是不对称拍子（complex/irregular meter） | 混合拍子/变换拍子（不对称拍子） | 【D】第 15 课 Uneven/Asymmetrical Time 节；【EN】Time_signature.html（complex, mixed, additive meters） |
| 变换拍子 | 「if the composer wants to change the time signature during the piece, this takes place at the beginning of the bar where the change is required, and the change remains in force until……a further change」；换拍本身不改变四分音符时值（除非另有术语） | 变换拍子 | 【D】第 4 课 Changing Time Signatures 节；【ZH】拍號条目（需在双纵线后注明） |
| C 与 cut C | 「Triple metre……tempus perfectum was represented by a circle……tempus imperfectum, i.e. 4/4, was represented by a half circle in the form of a letter C. Duple metre, i.e. 2/2, was represented by a semicircle with a vertical line」；C=common time（四拍）；cut C=alla breve/cut time（两拍，进行曲常用）；爵士舞曲中 cut time 意为加倍演奏速度 | C（四四拍号）/cut C（二二拍号，alla breve） | 【D】第 4 课 Common Time & Alla Breve 节；【EN】Time_signature.html |
| 强弱规律 | 「A march, for example, imitates the 'left-right' pattern……the meter comprises two beats; the first strong and the second weak. By convention, the first beat in a bar is usually the strongest」；4 拍=Strong-Weak-Medium-Weak；6 拍=Strong-Medium-Weak-Strong-Medium-Weak（表格已读） | 强拍/弱拍/次强拍 | 【D】第 4 课（Pattern of Beats 表）；【ZH】拍號条目（单拍子强弱、复拍子含次强拍） |
| anacrusis 弱起 | 「An opening that begins on a weak beat is called an anacrusis……good practice to balance the incomplete bar at the beginning with a truncated or short bar at the end」 | 弱起小节（不完全小节） | 【D】第 4 课 Incomplete Bars 节 |

### 2.6 连音线、延音线、乐句线、次连音线

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| tie | 「A tie is a curved line above or below two notes of the same pitch, which indicates that they are to be performed like one note equal in length to the two」；「Rests are never tied」；D 原文补充「the tie is always written so as to join the noteheads……placed between the noteheads (without touching them)」 | 延音线/连音线（tie，同音高） | 【EN】Tie_(music).html；【D】第 2 课 Ties 节 |
| slur | 「slurs join notes of different pitches which need to be played independently, but seamlessly (legato)」；键盘上「the notes are played legato (smoothly) and with a light touch」；slur 去除首音后各音的 attack | 圆滑线/连线（slur，异音高） | 【EN】Tie_(music).html（与 slur 对比）；【D】第 21 课 Slur & Phrase 节 |
| phrase mark | 「large sweeping 'slur-like' lines called 'phrase marks'. Slurs, which tend to embrace a smaller number of notes……performers must be able to distinguish between them」 | 乐句线（phrase mark） | 【D】第 21 课 Slur & Phrase 节 |
| 区别要点 | tie=同音高、延长时值；slur=异音高、legato 演奏；phrase mark=更大幅度、乐句呼吸划分；「The beginning and end of the tie are on the same horizontal level」（延音线两端同高，圆滑线可跨高低音） | —— | 【EN】Tie_(music).html；【D】第 2、21 课 |

### 2.7 发音法与运音记号（Articulation）

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| staccato | 「a note of shortened duration, separated from the note that may follow by silence」；D：「Staccato means no more than sustaining the note, so marked, for only half its written length」；dot 标记 | 断奏/顿音 | 【EN】Staccato.html；【D】第 21 课 Tenuto & Staccato |
| staccatissimo | 「a wedge is used for the more emphatic staccatissimo」（20 世纪记法）；D：「hold the note for one quarter of its time value」；单引号/楔形标记 | 大断奏/短断奏 | 【EN】Staccato.html；【D】同上 |
| mezzo staccato（portato 一义） | D：「hold the note for three quarters of its time value」；横线+点 | 次断奏/半断奏 | 【D】第 21 课 |
| tenuto | D：「can mean either hold the note in question its full length (or longer, with slight rubato) or else play the note slightly louder」；三种记法（文字 ten.、横线） | 保持音/持续音 | 【D】第 21 课；【EN】Tenuto.html（最早可溯 Notker of St. Gall，c.840–912；与 staccato dot 连用时意为 non legato） |
| accent > | 「a stress or special emphasis on a beat」；normal accent（中等力度任何动态可用） | 重音记号 | 【D】第 21 课 Variety of Accents 表 |
| marcato ∧ | strong accent（强断/锤击感）；D 表中 marcato 与 normal accent 分列，marcato 楔形最强 | 强音记号/锤奏 | 【D】同上；【EN】Articulation_(music).html |
| portato | 「Portato or articulated legato, notated as a slur over a series of notes each bearing a staccato mark」；两音一连的 portato=第一音保持第二音略提 | 次连音/连断奏 | 【D】第 21 课 Slurs & Staccato 节 |
| legato | 「played legato (smoothly) and with a light touch」（键盘）；风管乐器一弓一息内不换舌 | 圆滑奏/连奏 | 【EN】Legato.html；【D】第 21 课 |
| non legato | 与 staccato dot 连用的 tenuto 意为 non legato | 非连奏 | 【EN】Tenuto.html |

### 2.8 装饰音

| 条目 | 定义与演奏效果 | 中文译名 | 出处 |
|---|---|---|---|
| grace note | 「usually printed smaller to indicate that it is melodically and harmonically nonessential」；「不計入小節時值總和」（zh 音符時值、D 均载） | 装饰音（小音符） | 【EN】Grace_note.html；【D】第 23 课 Grace Notes |
| appoggiatura | 「an added non-chord note in a melody that is resolved to the regular note of the chord……By putting the non-chord tone on a strong beat, this accents the appoggiatura note, which also delays the appearance of the principal, expected chord note」；D 引 C.P.E. Bach 规则：写在拍上、占主音时值的一半（主音不带附点）或三分之二（主音带附点）；记谱为不带斜线的小音符加小连线 | 长倚音/倚音 | 【EN】Appoggiatura.html；【D】第 23 课 Appoggiaturas 节（C.P.E. Bach《Versuch》1753 规则原文引用） |
| acciaccatura | 18 世纪原义「an ornament applied to any of the main notes of arpeggiated chords……struck simultaneously with it and then immediately released」（德 Zusammenschlag）；19 世纪演变为「shorter variant of the long appoggiatura」；记谱为符干加斜线的小八分音符；「In the Classical period……usually performed before the beat and the emphasis is on the main note」 | 短倚音/碎音 | 【EN】Ornament_(music).html Acciaccatura 节；【EN】Grace_note.html；【D】第 23 课（「played on the beat together with……the principal note before being released. It is generally, although not always, written as a small quaver with a stroke through its stem」） |
| trill tr / tr~~ | 「a rapid alternation between two adjacent notes, usually a semitone or tone apart」；「In the late 18th century, when performers played a trill, it always started from the upper note」（巴洛克从上方音起；D 亦警示「trilling from the written note is only generally correct in music written after the late-1700s」）；可带装饰升降号；cadential trill 常以 turn 收尾；巴洛克亦用 + 号 | 颤音（tr）及其波线 | 【EN】Trill_(music).html；【EN】Ornament_(music).html；【D】第 23 课 Trills 节 |
| turn（gruppetto/Doppelschlag） | 「a short figure consisting of the note above the one indicated, the note itself, the note below the one indicated, and the note itself again」；标记为横置 S 形；inverted turn=下-本-上-本；「C.P.E. Bach spends twelve pages discussing the turn」；带升降号时作用于上方音/下方音 | 回音（上回音/倒回音） | 【EN】Ornament_(music).html Turn 节；【D】第 23 课 Turns 节 |
| mordent | 「a rapid single alternation between an indicated note, the note above (the upper mordent) or below (the lower mordent) and the indicated note again」；上波音记号=短粗波浪线（Schneller/pralltriller），下波音=带竖线；词源 mordere「to bite」；Pralltriller 仅用于下行二度后（C.P.E. Bach：「joins the preceding note to the decorated one」） | 波音（上波音/下波音/单波音） | 【EN】Mordent.html；【EN】Ornament_(music).html Mordent 节；【D】第 23 课 Mordents、Pralltriller 节 |
| glissando | 「a glide from one pitch to another……In some contexts, it is equivalent to portamento, which is a continuous, seamless glide between notes. In other contexts, it refers to discrete, stepped glides across notes, such as on a piano」；记谱为两音间斜线或波浪线 | 滑音/刮奏（glissando） | 【EN】Glissando.html；【EN】Ornament_(music).html |
| 琶音记号 | 和弦各音依次奏出而非同时（arpeggio，「the notes of a chord are played in succession rather than simultaneously」——D 第 21 课术语表原文）；钢琴谱为和弦左侧竖波浪线；上行/下行及括号琶音（延长踏板踏板标记另见 12 类） | 琶音记号（上行/下行） | 【D】第 21 课 Table of General Musical Markings（arpeggio 词条）；【D】第 16 课 Broken & Spread Chords |

**简化的常用奏法教学建议**（基于以上原文）：短倚音在古典与浪漫派主流为「拍前极短、重音落在主音」（EN Ornament 原文）；长倚音古典占拍（C.P.E. Bach 规则），浪漫以后渐少；颤音巴洛克起上音、浪漫派起本音（D 警示）；波音快速一次交替；回音四音环绕。图鉴中每个记号配「记谱→实际演奏」双行谱例（Dolmetsch 第 23 课即此做法）。

### 2.9 力度

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| ppp–fff 全阶梯 | EN 表：piano=quiet、forte=loud、pp/p「very quiet/very loud」、ppp pianississimo、fff fortississimo「as loud and strong as possible」（最多四个 f） | 极弱/很弱/弱/中弱/中强/强/很强/极强 | 【EN】Dynamics_(music).html Dynamic markings 表 |
| mp / mf | 「mezzo piano, meaning 'moderately quiet'；mezzo forte, 'moderately loud'」 | 中弱/中强 | 【EN】同上；【D】第 21 课表 |
| più p / più f / meno | 「più p, standing for più piano and meaning 'quieter'」 | 更弱/更强（più）/较少（meno） | 【EN】同上；【D】第 21 课 |
| fp / sfp | forte 立即转 piano | 强后即弱 | 【D】第 21 课（fp forte immediately dropping to piano；sfp 同） |
| sf / sfz / fz | 「sfz or sf, standing for sforzando and meaning 'suddenly very loud', which only applies to a given beat」 | 特强（单个音上） | 【EN】同上；【D】第 21 课（sf sforzato: force；fz forza, forzando: sudden accent） |
| rfz / rf | 「rinforzando and meaning 'reinforced', which refers to a sudden increase in volume that only applies to a given phrase」 | 突强/加强（一段落上） | 【EN】同上；【D】同上 |
| subito | （Dolmetsch 术语表：subito suddenly）突然地（如 sub. p） | 突然 | 【D】第 21 课 Table of General Musical Markings |
| cresc. / decresc. / dim. | 「Three Italian words are used to show gradual changes in volume: crescendo (increasing)……decrescendo (decreasing)……diminuendo (diminishing). Decrescendo and diminuendo mean roughly the same thing」；渐强渐弱用张口/合口线条 | 渐强/渐弱（cresc.、decresc.、dim.；hairpin） | 【EN】Dynamics_(music).html Changes 节；【D】第 21 课 |
| 相对性 | 「The signs do not give duration in units of time……So it is with musical 'denominations'」（时值同理）；力度无绝对分贝标准（EN 与 D 均无绝对值表，且 EN 强调相对层级） | 力度记号的相对性 | 【EN】Dynamics_(music).html（scale 层级表）；【D】第 2 课（货币类比） |

### 2.10 速度

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| 节拍机记号 | 「Maelzel's metronome……MM=120 - MM is short for 'Maelzel's Metronome'」；「Metronome marks should be treated just like any other tempo marking - as a guide」；贝多芬节拍器记号仅适用于开头数小节（其致出版商信） | 节拍机记号（♩=120；附点音符单位；区间 ♩=66–76） | 【D】第 5 课 Metronome Marks 节；【EN】Tempo.html |
| Grave | 40 bpm 或以下（1950 年代节拍器作 44） | 庄板（沉重严肃地） | 【D】第 5 课 Table of Tempo Markings（下列各行同此表，注明三个年代节拍器读数）；【EN】Tempo.html（Grave 24–40 bpm） |
| Larghissimo | 40 bpm 或以下（EN：24 bpm 及以下） | 最缓板 | 同上双源 |
| Largo | 42–66 bpm（19 世纪 Mälzel 40；1950 年代 46；现代电子 50）（EN：40–66） | 广板 | 同上双源 |
| Larghetto | 60–66 bpm（EN：44–66） | 小广板 | 同上双源 |
| Adagio | 58–97 bpm（各来源 48–76 不一）（EN：44–76） | 柔板 | 同上双源 |
| Lento | 52–108 bpm（EN：40–60） | 缓板 | 同上双源 |
| Andante | 56–88 bpm（亦有 76–108 之说）（EN：56–108） | 行板 | 同上双源 |
| Andantino | 语义两可（比 andante 略快或略慢，D 与 EN 均注明） | 小行板 | 同上双源 |
| Moderato | 66–126 bpm（EN：108–120） | 中板 | 同上双源 |
| Allegretto | （19 世纪 Mälzel 100）（EN：112–120，并注明 19 世纪中叶前用法不同） | 小快板 | 同上双源 |
| Allegro | 84–144 bpm（EN：120–156） | 快板 | 同上双源 |
| Vivace | ~140 bpm（EN：156–176） | 活泼地/活板 | 同上双源 |
| Presto | 100–152 bpm（EN：168–200） | 急板 | 同上双源 |
| Prestissimo | （Mälzel 184–240）（EN：200 bpm 及以上） | 最急板 | 同上双源 |
| 两表差异说明 | BPM 区间因来源而异（D 列出多个来源的差异并如实标注；EN 的区间也不同），网站必须注明「各家参考区间不一，区间仅供定位」 | —— | 【D】第 5 课（括号内多来源对照）；【EN】Tempo.html |
| accel. / stringendo | 「accelerando, accel. getting steadily faster；stringendo getting faster」 | 渐快/加急 | 【D】第 5 课 changing the tempo 节；【EN】Tempo.html |
| rit. / ritard. / rall. | 「ritardando, rit. getting gradually slower；rallentando, rall. getting gradually slower」——两者定义相同，惯感 rall. 渐慢更缓和、rit. 更直接（教学惯例，来源未区分处如实标注） | 渐慢（两种） | 【D】第 5 课 |
| ritenuto | 「holding back tempo - sometimes suddenly taking a slower tempo」；「take the new section at a slower steady pace than the preceding section」——区别于 rit.（渐进） | 突慢/转慢（立即较慢的速度） | 【D】第 5 课；【EN】Tempo.html Additional terms 节 |
| allargando | 「getting slower, and maybe also louder」 | 渐宽（渐慢渐强） | 【D】第 5 课 |
| mosso / più mosso / meno mosso | 「più mosso take the new section at a faster steady pace……meno mosso……slower steady pace」 | 更快/稍快/稍慢地移动 | 【D】第 5 课 |
| rubato | 「a direction related to rhythmic shape rather than tempo - the overall tempo remains unchanged but the rhythmic division within one or more bars is freer」；EN：「robbed time, speeding up and slowing down」 | 弹性速度 | 【D】第 5 课；【EN】Tempo.html |
| a tempo / tempo I | 「a tempo returning to a previous tempo；tempo primo returning to tempo at beginning」 | 回原速/回到最初速度 | 【D】第 5 课 |
| l'istesso tempo | 「the same tempo but where the meter changes, for example from 2/2 to 6/4」 | 同速（拍号变化时保持实际速度） | 【D】第 5 课；【EN】Tempo.html（L'istesso 词条，含 4/4→2/2 例子） |
| 法德语速度术语 | 法：Au mouvement、Grave、Lent、Modéré、Vif、Vite、Rapide；德：Langsam、Mäßig、Rasch、Schnell、Lebhaft、Kräftig、Bewegt | 法文/德文速度术语 | 【EN】Tempo.html French/German tempo markings 节 |

### 2.11 表情与演奏术语（词典式清单）

Dolmetsch 第 21 课 Table of General Musical Markings 实际读到 **130+ 条意大利语术语及英文释义**，全部条目可作网站词典底稿。已读原文中精选 60 条以上（释义为 Dolmetsch 原文英释，中文为译）：

dolce（sweetly 甜美地）、cantabile（in a singing style 如歌地）、espressivo（expressive 有表现力地）、agitato（agitated, excited 激动地）、affettuoso（affectionate 深情地）、amabile（sweet, amiable 可爱地）、amoroso（loving 温柔地）、appassionato（impassioned 热情地）、arioso（in the style of an air 如咏叹调地）、brillante（with brilliance 辉煌地）、calando（diminishing in dynamic and speed 渐弱渐慢）、comodo（comfortable, easy 舒适地）、con brio（with brilliance or vivacity 有活力地）、con dolore（with sorrow 悲痛地）、con forza（with force 有力地）、con fuoco（with fire 火热地）、con passione（with passion 热情地）、con spirito（with spirit 精神饱满地）、decisivo（with decision 果断地）、delicato（delicately 细致地）、dolente（doleful, sorrowful 哀伤地）、dolcissimo（very gently 极温柔地）、facilmente（easily 轻松地）、feroce（ferocious 凶猛地）、furioso（furiously 狂怒地）、giocoso（gay, playful 戏谑地）、grandioso（grandly 雄伟地）、grazioso（gracefully 优雅地）、impetuoso（in an energetic manner 冲动地）、lacrimoso（tearfully 泪水涟涟地）、lamentoso（in a mournful style 哀怨地）、largamente（in a dignified manner 宽广地）、legato（smoothly 圆滑地）、leggiero（light and graceful 轻巧地）、lusingando（alluring, flattering 妩媚地）、maestoso（majestically 庄严地）、mancando（dying away 逐渐消失）、marciale（march-like 进行曲风）、marcato（emphasized 强调地）、martellato（hammered 锤击地）、mesto（mournful, sad 忧伤地）、misterioso（mysteriously 神秘地）、nobilmente（nobly 高贵地）、parlando（singing in speaking style 说话式）、pateticamente（pathetically 悲怆地）、perdendosi（dying away 逐渐消失）、pesante（heavy, weighting 沉重地）、piacevole（agreeable 悦人地）、piangevole（plaintively 哀诉地）、placidamente（peacefully 平静地）、pomposo（pompous 华丽地）、religioso（with devotion 虔诚地）、risoluto（resolutely 果断地）、ritmico（rhythmical 富节奏地）、scherzando（playfully 嬉戏地）、secco（dry, short 干净短促地）、sempre（always 始终）、semplice（simplely 朴素地）、serioso（seriously 严肃地）、smorzando（smother dynamic to nothing 渐趋寂静）、soave（suave, gentle 温和地）、solennemente（solemnly 庄严地）、sostenuto（suggested 保持地）、sotto voce（with a barely audible sound 极轻声）、spiritoso（lively, with spirit 生气勃勃地）、strepitoso（noisy, boisterous 喧闹地）、teneramente（tenderly 温柔地）、tranquillo（tranquil, quiet 安静地）、tutti（all 全体）、un poco（a little 稍稍）、vigoroso（vigorous, strong 有力地）、vivo（live 活泼地）、mezza voce（in an undertone 半声）、voce piena / sonore（sound with full tone 全声）。

**修饰词**（可与上述任意词组合，D 原文）：assai（very）、ben/bene（well）、molto（much）、poco（little）、poco a poco（little by little）、più（more）、meno（less）、non troppo（not too much——EN Tempo）、quasi（almost）、subito（suddenly）、e/ed（and）、ma（but）、col/colla/con（with）、senza（without）、sino al（up to the）。

**法文德文常见例**（EN Tempo.html 原文已读）：法文 Au mouvement、Lent、Modéré、Vif、Vite、Rapide、Grave；德文 Langsam、Mäßig、Rasch、Schnell、Lebhaft、Kräftig、Bewegt；马勒《第九交响曲》第二乐章标记「Im Tempo eines gemächlichen Ländlers, etwas täppisch und sehr derb」为德语复合术语实例。

### 2.12 钢琴专属记号

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| 指法 1–5 | EN 导航含 Fingering 条目；钢琴拇指=1 至小指=5（教学通例，本次未见独立权威文本可引——Dolmetsch 第 28 课为管乐器指法表，不覆盖钢琴指法记号，故此条注明为教学通例+EN 条目存在性） | 指法记号 | 【EN】Musical notation 导航 Fingering 条目存在；条目正文本次未抓取（详见第七节） |
| m.s. / m.d.（法）、L.H. / R.H.（英）、l.h. / r.h. | 左手/右手标记（Mano sinistra/destra 的缩写通例）；EN 导航列 Fingering 相关条目 | 左手/右手记号 | 同上（条目正文未抓取） |
| cross-staff beaming | 符杠跨谱表连接两手的音（键盘谱常规记谱技术，EN 导航 Note value beam 条目；D 第 26 课 Keyboards 节展示键盘谱内声部与符干方向处理） | 跨谱表符杠 | 【D】第 26 课 Keyboards 节；【EN】导航 |
| 踏板 Ped. 与星号 | EN Sustain pedal 原文：「A common symbol……a horizontal line below the grand staff, which lifts up and down with the pedal. An alternative (and older) notation is the use of indicating where the sustain pedal should be depressed, and an asterisk showing where it should be lifted」 | 制音/延音踏板记号（踏板线或 Ped.-* 对） | 【EN】Sustain_pedal.html（Piano_pedals.html 重定向后取后者） |
| senza sordini / con pedale | 「This may be marked with senza sordini ('without dampers'), or similar wording」 | 无制音器（全踏板提示）/用踏板 | 【EN】Sustain_pedal.html；【D】第 21 课动态表（senza sordini 词条） |
| half pedaling | 「press down the sustain pedal only partially such that the dampers just touch the strings very slightly. This technique……is called half pedaling」；una corda（左踏板改音色「primarily modifies the timbre, not just the volume」）、sostenuto pedal（中踏板只延音按下时已按下的音） | 半踏板/左踏板（una corda）/持续音踏板 | 【EN】Sustain_pedal.html Half pedaling 节；【EN】Piano_pedals.html（三踏板结构：soft/una corda、sostenuto、damper） |
| 八度记号 8va/8vb/15ma | 8va=高八度演奏；8va bassa/8vb=低八度；15ma=高两八度（D 第 14 课 octave marker：8 一组 15 两组）；loco=恢复原位（恢复记号，D 第 14 课未明示 loco 词条，EN 导航含 8va/15ma） | 八度记号（高八度/低八度/高十五度） | 【D】第 14 课 Octave Clefs（octave markers 8 与 15 原文）；【EN】Musical notation 导航 8va/15ma |
| col 8 | 与八度同奏（col ottava，重复八度记号，管弦键盘谱常见）——本次未见独立权威正文，标注为待核 | 同八度重复 | ——（见第七节） |
| 和弦/分解和弦 | 「The performer can spread the chords out into a succession of notes」 | 和弦/分解和弦（琶音奏法） | 【D】第 16 课 Broken & Spread Chords |
| 震音 tremolo | 「The repetition of a single note, as fast as possible, is called tremolo」；斜线数=符尾数（1 条斜线=八分重复……）；重复音组/tremolo legato / non legato；alternation（音程交替震音）；simile marks（大组重复的斜线加点） | 震音（单音震音/音程交替震音/同奏震音） | 【D】第 24 课 Repeated Notes、Repeated Groups 节 |
| 双手交叉 | 键盘谱双手音区互换的记谱（D 第 26 课 Blue Skies 例：「The inner chords have their tails flipped down to distinguish them from the melody above」——符干方向区分声部与手位） | 双手交叉/声部符干 | 【D】第 26 课 Keyboards 节 |
| 和弦重复缩写 | simile 斜线记号（D 第 24 课原文：「When larger groups of notes or chords are repeated, strokes, called simile marks are placed between the second and fourth lines of the stave」） | 和弦重复缩写（simile） | 【D】第 24 课 |
| 刮奏 | glissando 在钢琴上为「discrete, stepped glides across notes, such as on a piano」（EN Glissando 明确） | 刮奏/滑奏 | 【EN】Glissando.html |

### 2.13 反复与结构

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| 小节线种类 | 「single bar line；thin double bar line (double bar)——used to mark sections；final double bar line……(a thin line followed by a thick line)——used to mark the very end of a piece」；键盘谱小节线从上谱表顶线贯穿到下谱表底线 | 小节线/双纵线（分段）/终止线（细+粗） | 【D】第 3 课 Bars/Measures and Bar lines |
| 反复记号 | 「a pair of lines, one thick and the other thin, with two, or sometime four dots, which are placed to the left of the thinner line if an 'end repeat' or to the right……'begin repeat'」；乐首无需 begin repeat；Unicode U+1D106/U+1D107 | 反复记号（volta 对） | 【D】第 24 课 Repeated Sections 节；【EN】Repeat_sign.html（含 Unicode 码表原文） |
| 反复跳越（房子） | 「When a repeat calls for a different ending, numbered brackets above the bars indicate which to play the first time (1.), which to play the second time (2.)……These are called 'first-time bars' and 'second-time bars'……also known as 'volta brackets'」 | 反复跳越记号（1 房/2 房/volta bracket） | 【EN】Repeat_sign.html Different endings 节 |
| D.C. / al Fine / al Coda | 「da capo……means 'from the beginning'（literally, 'from the head'）」；D 表原文：D.C. al Fine=回到开头至 Fine 结束；D.C. al Coda=回到开头至 coda 记号跳至 Coda | 从头反复/至 Fine/至 Coda | 【EN】Da_capo.html；【D】第 24 课 Da Capo 表 |
| D.S. / Segno | 「dal segno……means 'from the sign', the sign being a symbol printed on the sheet music」；三变体：D.S.、D.S. al coda、D.S. al fine（Sibelius 5 手册引文：D.S. al Fine='go back to the 𝄋 sign and play……until you come to the bar marked Fine, then stop'） | 从记号反复/Segno 记号（𝄋） | 【EN】Dal_segno.html（Variants 节全文已读）；【D】第 24 课 |
| Coda 记号 | 「a circle with crosshairs」（D 原文描述 coda sign）；coda 义为「a passage that brings a piece (or a movement) to an end」（意大利语『尾巴』） | 尾声记号（𝄌） | 【EN】Coda_(music.html)；【D】第 24 课（coda sign 描述） |
| To Coda | 「jump from the al Coda or 'to Coda' instruction, to the section marked with the Coda sign, missing out all the bars between」 | 跳至尾声 | 【D】第 24 课 Da Capo 表（coda sign 行） |
| 重复小节记号 | 「When individual bars are to be repeated……a single oblique stroke between two dots in the bar or bars following. Like the oblique strokes……these too are called simile marks」；短乐句重复用 bis | 重复小节记号（%/bis） | 【D】第 24 课 Repeated Bars 节 |
| 排练记号 | 「From the nineteenth century rehearsal letters began to appear in scores to mark the beginnings of sections……'go from letter B'」；小节编号规则（每 5/10 小节或每行首） | 排练字母/小节编号 | 【D】第 3 课 Bars/Measure Numbers and Letters 节 |
| 双纵线用途 | 分段（两细线）vs 终止（细+粗），见上 | 双纵线 | 【D】第 3 课 |

### 2.14 其它记号

| 条目 | 定义 | 中文译名 | 出处 |
|---|---|---|---|
| fermata | 「a symbol of musical notation indicating that the note should be prolonged beyond the normal duration its note value would indicate. Exactly how much longer it is held is up to the discretion of the performer or conductor, but twice as long is common」；置于小节线上=停顿（grand pause）；置于双纵线处可为华彩起止提示；D 补充三种用法（延音/延休止/插入静默）；巴赫众赞歌 fermata 仅为乐句线提示的历史讨论（Ton Koopman 访谈） | 延长记号（自由延长） | 【EN】Fermata.html；【D】第 5 课 Fermata, Fetura & Caesura 节 |
| 换气记号 | EN 导航含 Caesura 条目；D 第 5 课 Caesura 小节存在（「Sometimes the fermata may be followed by a pair……」被截断，正文两撇记号描述未完整读到——标注见第七节） | 呼吸记号（v）/停顿记号（//） | 【EN】导航；【D】第 5 课（部分） |
| 括号音符/提示音符 | cue note（EN 导航 Cue note 条目；小尺寸提示声部音） | 提示音符（cue note） | 【EN】Musical notation 导航（正文未抓取，见第七节） |
| ossia | 「an ossia marking does not always indicate a change in difficulty; the piano solo music of Franz Liszt is typically full of alternative passages」；李斯特 ossia 多为华彩 | 可选奏（ossia，另一选择的小谱行） | 【EN】Ossia.html（含 Grove 词典引文） |
| 华彩 | 「an improvised or written-out ornamental passage played or sung by a soloist (s), usually in a 'free' rhythmic style……an improvised cadenza is indicated in written notation by a fermata in all parts」；常位于终止四六和弦或属音上 | 华彩乐段（cadenza） | 【EN】Cadenza.html |
| 省略记号 | tremolo 斜线、simile、重复小节、D.C./D.S. 皆为省略记号系统（D 第 24 课 Repeated Notes 节原文：「some examples of signs, called abbreviations, used to represent repeated notes」） | 省略记号（abbreviations） | 【D】第 24 课 |
| 爵士/流行谱特殊记号（简要） | 和弦记号（slash chords——D 第 17 课 Chords in Detail 节含 Slash Chords 小节）；lead sheet（EN 导航 Lead sheet 条目）；爵士使用拍点记号与拍号不对称组合（D 第 15 课「Jazz and folk-inspired classical music makes use of uneven time signatures」） | 和弦字母记号/领谱/散拍子记号 | 【D】第 17、15 课；【EN】导航（正文未抓取） |

---

## 三、识谱教学法（第二主题）

### 3.1 线间音记忆口诀

**已核实原文**（英文 Wikipedia Clef 条目，实际抓取）：

> Common mnemonics for the notes on treble clef:
> **Every Good Boy Does Fine** [lines]（E-G-B-D-F）
> **FACE** [spaces]（F-A-C-E）
> For bass clef:
> **Good Boys Do Fine Always** [lines]（G-B-D-F-A）
> **All Cows Eat Grass** [spaces]（A-C-E-G）

中文口诀：**未能在可达来源中找到权威公开文本**（搜索引擎不可用，中文教材无电子全文）。zh Wikipedia 视唱法/音名条目均无口诀。网站建议：英文口诀可如实引用（标注 en-wiki Clef 来源）；中文口诀如「一线 mi、二线 sol……」类，可自行编写但不得宣称权威出处。

**landmark notes（地标音）教学法**：谱号本身即定位——G 谱号定位 G4 于第二线、F 谱号定位 F3 于第四线、C 谱号定位 C4（EN Clef 原文：「Placing a clef on a staff assigns a particular pitch to one of the five lines or four spaces, which defines the pitches on the remaining lines and spaces」）。以中央 C（大谱表上：上加一线=下加一线同音）+ 各谱号锚点音为地标，其余音按二度关系推读，是避免逐音背诵口诀的现代主流做法（EN Clef 大谱表节原文：「middle C is centered between the two staffs, and it can be written on the first ledger line below the upper staff or the first ledger line above the lower staff」）。此为多源一致的记谱学事实，可作网站核心教学法。

### 3.2 加线音的读法

已核实规则：加线「slightly longer than the note head……spaced at the same distance as the lines within the staff」（EN Ledger_line 原文）；键盘音乐自 16 世纪初开始大量使用加线（EN 同上）；D 第 1 课：「If the note lies above or below the stave then it will lie on, above or below auxiliary lines called leger or ledger lines」。教学读法：从谱表最外线/间逐级外推（每条加线/间与谱内线间等距等距音），配合大谱表对称性（中央 C 居中，上加一线=A5 之类可由大谱表整体推算）。

### 3.3 调性识读（先认调号再读谱）

已核实链路：调号→首调/固定选择→临时记号修正。D 第 9 课给出调号识别规则（最后一升号上方小二度=大调主音；倒数第二个降号=大调主音）与关系小调推导；zh 拍号/调号条目及李重光体系（zh 引人民音乐出版社）同源。EN Key_signature 条目佐证调号在巴洛克时代的异写现象（顺序不同、逐八度重复），提示图鉴要注明「现代记法自 18 世纪后期成型」（D 第 9 课原文）。

### 3.4 固定唱名法与首调唱名法

已核实（两个独立来源一致）：

- 中文 Wikipedia 视唱法条目原文：「唱名有首调唱名法与固定唱名法两种。首调唱名法：将当前调的主音唱成do。固定唱名法：将do、re、mi、fa、sol、la、ti与C、D、E、F、G、A、B一一对应。无论哪个调，唱名都是绝对的。」
- 英文 Wikipedia Solfège 条目原文：「In Fixed do, each syllable always corresponds to the same pitch……used in Romance and Slavic countries」「In Movable do……each syllable corresponds to a scale degree……mostly used in Germanic countries, Commonwealth countries, and the United States」「Movable do is frequently employed in Australia, China, Japan……The movable do system is a fundamental element of the Kodály method」。

**钢琴教学主流**：英文 Solfege 条目明确 fixed do 系统的「Paris Conservatoire……solfège textbooks adhered to the conventions of Italian solfeggio, solidifying the use of Fixed do in Romance cultures」——专业视唱传统为 fixed do；但**钢琴识谱（读谱弹奏）本质是把谱面音高直接映射到键盘位置**，教学主流是「谱号锚点音 + 位置记忆 + 音名」而非逐音唱唱名（EN Clef 的 mnemonics 与锚点描述、EN Staff 的 pitch-graph 类比「The musical staff is analogous to a mathematical graph of pitch with respect to time」共同支撑）。中文视唱练耳课程用简谱首调过渡（zh 视唱法条目：中国通用首调 do 移动），进入五线谱后转固定调。网站建议：五线谱模块以「位置+音名」为主轴，唱名作为可选显示层（fixed/movable 双开关），并注明两种体系的适用范围与来源。

### 3.5 识谱渐进路径（基于以上已读来源的教学顺序建议）

1. 大谱表结构 + 中央 C（EN Staff Grand staff；D 第 1 课）
2. 高音谱表线间口诀/锚点（EN Clef mnemonics）
3. 低音谱表线间口诀/锚点（EN Clef mnemonics）
4. 加线与对称读法（EN Ledger_line）
5. 音名与八度（SPN C4 体系；EN SPN 条目「middle C is always C4」）
6. 时值与拍号（D 第 2/4/15 课）
7. 调号与临时记号（D 第 9 课；EN Accidental）
8. 符号图鉴逐类展开（本报告第二节）

---

## 四、可直接照用的规则条目（网站文案级）

1. **临时记号规则（三源一致，可作权威文案）**：变音记号作用于其后同小节、同音高（同八度）的同名音；跨小节经延音线连接时继续有效；不同八度需重标；调号则对全部八度生效。
2. **整小节休止规则**：整小节休止永远写作全休止符形状，实际时值随拍号（2/4 中=2 拍，3/4 中=3 拍），唯一例外 4/2 用二全休止符。
3. **延音线 vs 圆滑线**：同音高=延音线（时值相加）；异音高=圆滑线（legato）；延音线两端同高、连接符头且不触符头；休止符永不加延音线。
4. **附点规则**：每点为前一点/原音的 1/2；复附点=1.75 倍、三附点=1.875 倍；线上符头的附点写上一间。
5. **反复结构读取顺序**：反复记号对→（1. 房→回到反始）→（2. 房）→D.C./D.S. →al Fine/al Coda→Coda 记号跳转；遇到 segno 先记位置待后文 D.S. 指令。
6. **调号识别**：升号调大调主音=最后一个升号上方小二度；降号调大调主音=倒数第二个降号（F 大调特例记忆）；关系小调向下小三度。
7. **颤音起音提示**：巴洛克（约至 18 世纪末）上音起；浪漫派起本音（EN Trill 原文 + D 警示句）。图鉴谱例应配「巴洛克式/现代式」两行演奏对照。

---

## 五、版本、许可证、体积一览表

本项目内容调研不涉及软件包，无版本/体积数据。所引用文本材料的授权状态如下（如实）：

| 来源 | 许可/状态 | 引用方式建议 |
|---|---|---|
| Wikipedia（en/zh）正文 | CC BY-SA 4.0（Wikimedia API bare 响应原文：「license……Creative Commons Attribution-Share Alike 4.0」） | 引述与改写需署名并同样以 CC BY-SA 提供；建议网站注明「参考 Wikipedia（CC BY-SA 4.0）」并给出条目链接 |
| Dolmetsch Online | 站点未见明确开源许可（本次读取页面无 LICENSE 声明） | 只作事实引用与出处标注，不整段复制 |
| Wikimedia REST API | 服务条款要求规范 UA（本次实践验证：无 UA 返回 429） | 网站不得在运行时直接调用该 API 抓内容 |

---

## 六、来源清单（逐条给出链接并写明支撑哪条结论）

全部链接均为本次实际抓取并读到正文的页面（抓取方式：`curl -s -A "YiyixiangyinResearch/1.0 (contact: research@example.org) curl/8"`）：

1. https://www.dolmetsch.com/musictheory1.htm —— 谱表、谱号、音符命名、B/H 体系、solmization 起源、Helmholtz 记法、middle C 词源（支持 2.1、2.2、3.1）
2. https://www.dolmetsch.com/musictheory2.htm —— 音符/休止符全表（多语言）、附点、符杠、延音线、有量记谱史（支持 2.4）
3. https://www.dolmetsch.com/musictheory3.htm —— 小节线种类、小节编号、排练字母、跨小节延音线（支持 2.13）
4. https://www.dolmetsch.com/musictheory4.htm —— 拍号定义、强弱规律、C/cut C、换拍、整小节休止、弱起（支持 2.5）
5. https://www.dolmetsch.com/musictheory5.htm —— 速度术语全表（含三套节拍器 BPM 对照）、节拍机史、fermata 三用法（支持 2.10、2.14）
6. https://www.dolmetsch.com/musictheory7.htm —— 全音/半音、八度、半音阶、微分音（支持 2.2）
7. https://www.dolmetsch.com/musictheory9.htm —— 调号、五度圈、升降号顺序、等音、临时记号规则（支持 2.3、3.3）
8. https://www.dolmetsch.com/musictheory10.htm —— 自然/和声/旋律小调、重升重降、关系/同主音大小调、15 调号表（支持 2.3）
9. https://www.dolmetsch.com/musictheory14.htm —— 各线 C 谱号、八度谱号（8/15）、打击谱号、谱号总结（支持 2.1、2.12）
10. https://www.dolmetsch.com/musictheory15.htm —— 单复拍子、不对称拍子、三连音/二连音/其它连音、音值组合法、拍号读法（支持 2.4、2.5）
11. https://www.dolmetsch.com/musictheory16.htm —— 分解和弦（支持 2.12）
12. https://www.dolmetsch.com/musictheory20.htm —— 切分音、附点节奏历史（支持 2.4）
13. https://www.dolmetsch.com/musictheory21.htm —— 圆滑线/乐句线、tenuto/staccato/staccatissimo/portato、重音表、钢琴踏板史、力度表、130+ 意大利术语表（支持 2.6、2.7、2.9、2.11）
14. https://www.dolmetsch.com/musictheory23.htm —— 装饰音全节：grace note、appoggiatura（C.P.E. Bach 规则）、turn、trill、pralltriller、mordent、vibrato（支持 2.8）
15. https://www.dolmetsch.com/musictheory24.htm —— 震音斜线、重复音组、simile、重复小节、反复/DC/DS/Fine/Coda（支持 2.12、2.13）
16. https://www.dolmetsch.com/musictheory26.htm —— 键盘谱格式、符干方向区分声部、总谱与分谱（支持 2.12）
17. https://en.wikipedia.org/wiki/Clef —— 谱号定义、9+2 种位置、mnemonics（EGBDF/FACE 等）、octave clef、谱号史（支持 2.1、3.1）
18. https://en.wikipedia.org/wiki/Staff_(music) —— 五线四间定义、grand staff、中央 C 位置、管风琴三行谱（支持 2.1）
19. https://en.wikipedia.org/wiki/Ledger_line —— 加线定义、长度与间距规则、键盘乐史（支持 2.1、3.2）
20. https://en.wikipedia.org/wiki/Scientific_pitch_notation —— SPN 定义、C4=middle C、别名 ASPN/IPN（支持 2.2）
21. https://en.wikipedia.org/wiki/Helmholtz_pitch_notation —— 亥姆霍兹记法、撇号体系、New Grove 采用（支持 2.2）
22. https://en.wikipedia.org/wiki/Note_value 与 /wiki/Rest_(music) —— 时值表、休止符表、G.P.（支持 2.4）
23. https://en.wikipedia.org/wiki/Time_signature —— 拍号定义、simple/compound、C/cut C 词源（支持 2.5）
24. https://en.wikipedia.org/wiki/Tuplet —— 连音符定义、记谱方式（支持 2.4）
25. https://en.wikipedia.org/wiki/Accidental_(music) —— 变音记号定义、作用域规则、courtesy accidental（支持 2.3、四-1）
26. https://en.wikipedia.org/wiki/Key_signature 与 /wiki/Circle_of_fifths —— 调号、巴洛克异写（支持 2.3）
27. https://en.wikipedia.org/wiki/Tie_(music) 与 /wiki/Dotted_note —— tie/slur 区别、附点规则（支持 2.6、四-3/4）
28. https://en.wikipedia.org/wiki/Staccato、/wiki/Tenuto、/wiki/Legato、/wiki/Articulation_(music) —— 发音法记号定义与历史（支持 2.7）
29. https://en.wikipedia.org/wiki/Ornament_(music) 与 /wiki/Trill_(music)、/wiki/Mordent、/wiki/Grace_note、/wiki/Appoggiatura、/wiki/Glissando —— 装饰音定义与演奏时代差异（支持 2.8）
30. https://en.wikipedia.org/wiki/Dynamics_(music) —— 力度全表、sfz/rfz/niente、cresc/decresc/dim（支持 2.9）
31. https://en.wikipedia.org/wiki/Tempo —— 速度术语 BPM 表、法德语术语、l'istesso（支持 2.10）
32. https://en.wikipedia.org/wiki/Repeat_sign、/wiki/Da_capo、/wiki/Dal_segno、/wiki/Coda_(music)、/wiki/Segno、/wiki/Cadenza、/wiki/Ossia、/wiki/Fermata、/wiki/Sustain_pedal、/wiki/Piano_pedals —— 反复结构、华彩、可选奏、延长记号、踏板记号（支持 2.12–2.14、四-5）
33. https://en.wikipedia.org/wiki/Solfège 与 /wiki/Sight-reading —— 固定/首调唱名法、地域分布、Kodály（支持 3.4）
34. https://zh.wikipedia.org/wiki/谱号 —— 中文谱号术语表、四种常用谱号、适用乐器（支持 2.1 中文译名）
35. https://zh.wikipedia.org/wiki/变音记号 —— 升/降/还原/重升/重降中文定义、辅助变音记号、范围规则（支持 2.3 中文译名与四-1）
36. https://zh.wikipedia.org/wiki/音符时值 —— 时值中文表（含 256 分音符）、符头/符干/符尾/符杠、有量记谱史、附点与连音（支持 2.4）
37. https://zh.wikipedia.org/wiki/休止符 —— 休止符中文命名（支持 2.4）
38. https://zh.wikipedia.org/wiki/拍号 —— 拍号中文定义、书写位置、拍数目/拍性质分类法、相通拍（引李重光 1962《音乐理论基础》）（支持 2.5）
39. https://zh.wikipedia.org/wiki/音名 —— 音名/唱名中文八度体系（小字一组等）、东亚律名（支持 2.2）
40. https://zh.wikipedia.org/wiki/视唱法 —— 固定/首调唱名法中文定义原文、工尺谱（支持 3.4）
41. https://zh.wikipedia.org/wiki/装饰音 —— 震音/涟音/逆涟音/倚音/短倚音中文对应（支持 2.8）
42. https://zh.wikipedia.org/wiki/简谱 —— 简谱历史（Galin-Paris-Chevé、传入中国）与数字-唱名对应（支持姊妹报告与跨谱对照内容）

---

## 七、未能查实的问题（如实列出）

1. **中文口诀的权威公开出处**：因搜索引擎（Bing 结果劫持、DDG/mojeek 超时）与百科站不可用，未能找到「一线 mi 二线 sol」类中文口诀或中文版 EGBDF 口诀的权威来源。网站如需中文口诀须自行编写并注明为本站编创。
2. **钢琴指法记号（1–5、换指）与左右手记号（m.d./m.s./L.H./R.H.）的专门权威文本**：EN 导航含 Fingering 条目但本次未抓取正文；Dolmetsch 28 课为管乐器指法，不覆盖钢琴。此项定义按教学通例处理，正式引用前需补抓 en:Fingering 条目。
3. **col 8（col ottava）记号**：未见独立权威正文，仅有 D 第 14 课 octave markers（8/15）相邻概念。待补。
4. **换气记号的完整符号描述**：D 第 5 课 Caesura 节正文在抓取文本中截断（fermata 后的配对记号描述不完整）；EN Caesura 条目未抓取。待补。
5. **cue note（提示音符）**：EN 导航有 Cue note 条目但正文未抓取。待补。
6. **爵士/流行谱记号的专门资料**：仅从 D 第 17 课（Slash Chords）、第 15 课（jazz uneven meters）与 EN 导航 Lead sheet 条目名间接支撑，无完整权威正文。此项只能作「简要」处理，与题目要求一致。
7. **ABRSM、MuseScore handbook 的具体记谱指南页**：站点可达性测试中 ABRSM 与 musescore.com 均返回 403，musescore.org handbook 无具体条目可读。未能引用。
8. **李重光《音乐理论基础》等中文教材原文**：仅通过 zh Wikipedia 拍号条目的参考文献确认其存在（人民音乐出版社 1962，ISBN 978-7-103-00346-6；2015 版 ISBN 9787103048504），无法读取原文页面。凡涉及教材原文处均以 zh-wiki 转引标注。
9. **力度记号的绝对分贝对应**：未找到任何给出绝对响度数值的权威来源（两源均只给相对层级），网站不应给出分贝换算。
10. **「调号半音」（调号外第六/七级临时记号传统）**：D 第 9 课 musica ficta 段落读到的是「少写一个降号」的历史现象说明，未读到「调号半音」作为固定术语的定义。网站措辞建议用「小调调号常按自然小调记写，第六、七级以临时记号升高」这一已核事实表述。
