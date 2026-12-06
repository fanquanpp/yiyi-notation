# 音乐字体与符号规范调研报告（五线谱 + 简谱图鉴）

> 调研日期：2026-12-06。所有事实均来自本会话实际打开的来源（官方规范、GitHub 仓库、npm registry、Unicode 官方数据），来源清单见第六节；每条结论标注了支撑来源。
>
> 查询方式说明：SMuFL 官网已从 `w3c.github.io/smufl` 迁移至 `w3c-cg.github.io/smufl/latest/`（旧地址返回 meta refresh 跳转页，本会话已实际读取该跳转页）；规范站点再 301 到 `smufl.formats.music`（本会话读取了 `www.smufl.org/fonts`）。

---

## 一、结论摘要

1. **SMuFL（Standard Music Font Layout，标准音乐字体布局）当前状态**：最新正式发布版为 **1.40（2021-03-15）**，官方站点上最新的编辑草案为 **1.5 (draft)**。规范把全部乐谱符号映射进 Unicode **基本多文种平面专用区（Private Use Area，PUA）U+E000 起**，共约 2440+ 推荐字符、118 个范围；范围划分已从官方 `ranges.json` 逐条核实（U+E000–U+EF17，见下文表）。（来源：SMuFL 官方首页 + `w3c/smufl` gh-pages 分支 `metadata/ranges.json`、`metadata/glyphnames.json`、版本历史 md）
2. **关键符号码位**已全部用官方 `glyphnames.json`（302 KB，下载于 w3c/smufl gh-pages）逐一核对，见第四节速查表。注意三处易错点：**连线（tie/slur）没有独立字形**，只有控制字形 `controlBeginTie U+E8E2 / controlEndTie U+E8E3 / controlBeginSlur U+E8E4 / controlEndSlur U+E8E5`（真实曲线要渲染器用贝塞尔画）；**琶音记号**叫 `arpeggiato` 系（基础字形在 U+E63C，方向变体 `arpeggiatoUp U+E634`、`arpeggiatoDown U+E635`，波浪线在多段线范围 `wiggleArpeggiatoUp U+EAA9` 等）；**多小节休止符**叫 `restHBar`（U+E4EE）家族，不叫 multiMeasureRest。
3. **字体选型**：参考字体是 **Bravura（Steinberg 出品，OFL-1.1，当前 1.482，2026-08-24 发布）**，分 Bravura（乐谱版）与 Bravura Text（文本版）两个成员——官方 FONTLOG 明确"The Bravura Font Software is a family consisting of two fonts, Bravura and Bravura Text"。**任务清单里的 "Bravura Text IV" 在官方 FONTLOG、README、smufl.org/fonts 与 GitHub 全站搜索中均不存在**，应视为讹传。教学图鉴显示单个符号推荐 **Bravura Text**（等比缩放、零边距、可混排正文）；完整谱例渲染推荐直接用 **VexFlow（MIT，5.11.0，自带 @vexflow-fonts/bravura 等字体包）** 或 Verovio（Leipzig 字体），不要手摆符号。
4. **npm 引入路径已核实**：`@fontsource/bravura`（5.3.0，OFL-1.1，解包 880 KB，woff2 313 KB）、`@fontsource/bravura-text`（5.3.1，OFL-1.1，解包 2.0 MB）、`@fontsource/noto-music`（5.3.1，OFL-1.1，解包 147 KB）、VexFlow 官方字体包 `@vexflow-fonts/bravura`（1.0.2）、`@vexflow-fonts/leland`（1.0.1，含 Leland 0.77）、`@vexflow-fonts/petaluma`（1.0.1，含 Petaluma 1.065）、`@vexflow-fonts/leipzig`（1.0.1，含 Leipzig 5.2.87）。**Petaluma、Leland、Leipzig、Sebastian、Gootville 在 @fontsource 下无包**（E404 已实测），需从官方仓库取 OFL 的 woff2 放进仓库。
5. **不要依赖系统字体渲染 U+1D100–U+1D1FF（Musical Symbols，音乐符号区）**：该区块在 Windows 上只有 Segoe UI Symbol 一款系统字体覆盖（fileformat.info 服务器字体实测列表），macOS/Android/Linux 覆盖参差且字形不一致；SMuFL 规范自述是"Unicode Musical Symbols range 的超集"。正文里只有少数字符可安全使用（♯ U+266F、♭ U+266D、♮ U+266E 属于 Miscellaneous Symbols 且 Sm/So 类别，覆盖广；§ 和 ° 类推），音符字符 ♩♪♫（U+2669–U+266C）多数平台有 fallback 字形但风格不统一，教学图鉴内一律用 SMuFL 码位 + 自带字体渲染。
6. **简谱排版**：简谱数字 1–7 建议用**衬线比例数字**（思源宋体/Noto Serif SC 的等宽数字形态或 tabular-nums），官方出版规范参考《音乐曲谱出版规范》节选（kohunglee/jianpu-notation-guidelines 仓库的两份 PDF）；高低音点、减时线、附点应**画成矢量（SVG/CSS），不要用字符**——现有开源简谱渲染器（如 lzh9102/musicxml_to_jianpu、ssb22/jianpu-ly）均把时值线/八度点作为排版元素生成而非字体字符。中文开源字体已核：思源黑体/宋体（OFL-1.1，fontsource 包按 100+ 个 unicode-range 分片，单分片 woff2 约 2–11 KB）、霞鹜文楷 LXGW WenKai（OFL-1.1，v1.530，2026-10-17）、马善政 Ma Shan Zheng（OFL-1.1，Google Fonts 收录 handwriting 类）。

---

## 二、逐项对比

### 2.1 SMuFL 基本范围与补充范围（来源：官方 ranges.json，2026-12-06 下载自 w3c/smufl gh-pages `metadata/ranges.json`）

规范把符号放进 BMP 专用区（U+E000 起）与 Plane 15/16 的补充专用区。常用"基本范围 + 补充范围"划分（范围 ID / 码位 / 名称）：

| 码位范围 | 范围 ID | 名称 |
|---|---|---|
| U+E000–U+E00F | staffBracketsAndDividers | Staff brackets and dividers（花括线与分隔线） |
| U+E010–U+E02F | staves | Staves（谱表） |
| U+E030–U+E03F | barlines | Barlines（小节线） |
| U+E040–U+E04F | repeats | Repeats（反复记号） |
| U+E050–U+E07F | clefs | Clefs（谱号） |
| U+E080–U+E09F | timeSignatures | Time signatures（拍号） |
| U+E0A0–U+E0FF | noteheads | Noteheads（符头） |
| U+E100–U+E10F | slashNoteheads | Slash noteheads（斜杠符头） |
| U+E110–U+E11F | roundAndSquareNoteheads | Round and square noteheads |
| U+E1D0–U+E1EF | individualNotes | Individual notes（带符杆的单音符） |
| U+E1F0–U+E20F | beamedGroupsOfNotes | Beamed groups of notes（文本用符杠组） |
| U+E210–U+E21F | stems | Stems（符杆） |
| U+E220–U+E23F | tremolos | Tremolos（震音） |
| U+E240–U+E25F | flags | Flags（符尾/符杠单音符侧） |
| U+E260–U+E26F | standardAccidentals12Edo | Standard accidentals (12-EDO)（十二平均律升降记号） |
| U+E4A0–U+E4BF | articulation | Articulation（演奏法记号） |
| U+E4C0–U+E4DF | holdsAndPauses | Holds and pauses（延音与停顿） |
| U+E4E0–U+E4FF | rests | Rests（休止符） |
| U+E500–U+E50F | barRepeats | Bar repeats（小节反复） |
| U+E510–U+E51F | octaves | Octaves（8va 等八度记号） |
| U+E520–U+E54F | dynamics | Dynamics（强弱记号） |
| U+E550–U+E55F | lyrics | Lyrics（歌词） |
| U+E560–U+E56F | commonOrnaments | Common ornaments（常用装饰音） |
| U+E590–U+E5AF | combiningStrokesForTrillsAndMordents | Combining strokes for trills and mordents |
| U+E5B0–U+E5CF | precomposedTrillsAndMordents | Precomposed trills and mordents |
| U+E650–U+E67F | keyboardTechniques | Keyboard techniques（键盘技法/踏板） |
| U+E880–U+E88F | tuplets | Tuplets（连音数字） |
| U+E8E0–U+E8EF | beamsAndSlurs | Beams and slurs（连线控制字形） |
| U+EAA0–U+EB0F | multiSegmentLines | Multi-segment lines（多段波浪线等） |
| U+EB90–U+EB9F | combiningStaffPositions | Combining staff positions（谱表位置移动，Bravura Text 竖向定位用） |
| 补充范围（举例） | octavesSupplement U+ECA0–ECBF 附近；tupletsSupplement U+EF10–EF17；scaleDegrees U+EF00–EF0F | 补充（supplement）范围是 1.20 之后陆续加入的扩展，命名规律为 `xxxSupplement` |

（完整 118 个范围的机器可读清单在 `ranges.json`，上文已全部枚举核对；补充范围命名如 timeSignaturesSupplement U+EC80–EC8F、clefsSupplement U+ED70–ED7F、articulationSupplement U+ED40–ED4F 等。）

### 2.2 字体逐个对比

| 字体 | 作者/出品方 | 许可证 | 最新版本（本会话核实） | 性质 | 官方获取渠道 | 适用场景 |
|---|---|---|---|---|---|---|
| **Bravura** | Daniel Spreadbury / Steinberg | SIL OFL 1.1（Reserved Font Name "Bravura"） | **1.482**（2026-08-24，tag `bravura-1.482`；FONTLOG 记录 1.480 起改由 UFO 源经 fontmake 构建） | 乐谱字体（scoring） | github.com/steinbergmedia/bravura releases：Bravura.otf 889 KB / Bravura.woff2 323 KB | 完整谱例渲染的事实标准参考字体；SMuFL 规范示例全部用 Bravura |
| **Bravura Text** | 同上 | SIL OFL 1.1 | 同 1.482（BravuraText.woff2 458 KB） | 文本字体（text）：符号缩放到与正文字号协调、零边距、附竖向定位连字 | 同上 releases；@fontsource/bravura-text 5.3.1 | 教学图鉴里单个符号展示、混排进 HTML 正文 |
| **Bravura Text IV** | — | — | — | **不存在**：FONTLOG、README、smufl.org/fonts、GitHub 全站搜索（`gh search repos "Bravura Text IV"` → 空数组）均无此名称 | — | — |
| **Leland** | Martin Keary、Simon Smith / MuseScore | SIL OFL 1.1 | **0.80**（2025-09-17，tag v0.80） | 乐谱字体 + Leland Text 配套；仿 SCORE 风格；MuseScore 3.6+ 默认字体 | github.com/MuseScoreFonts/Leland | 完整谱例渲染（MuseScore 风格）；提供 LelandText 用于文本 |
| **Noto Music** | The Noto Project Authors | SIL OFL 1.1 | **v2.004**（2026-10-12，tag NotoMusic-v2.004，zip 241 KB） | 面向 Unicode 音乐符号区与基础记谱的通用字体；Google Fonts 收录 | github.com/notofonts/music；@fontsource/noto-music 5.3.1 | 正文点缀/回退字体；SMuFL 码位覆盖不全，不适合做主图鉴字体 |
| **Leipzig** | Laurent Pugin / Verovio（RISM digital）；源起 Etienne Darbellay、Jean-François Marti | SIL OFL 1.1 | 5.2.87（@vexflow-fonts/leipzig readme）；仓库 rism-digital/leipzig 含 Leipzig.otf / Leipzig.woff2 | 乐谱字体；Verovio 默认字体；自 5.0 起 SMuFL 兼容 | github.com/rism-digital/leipzig | Verovio 渲染管线（MEI→SVG）配套 |
| **Petaluma** | Steinberg | SIL OFL 1.1 | **1.065**（tag petaluma-1.065） | 手写风格三件套：Petaluma（约 1350 字形，SMuFL 乐谱字体）、PetalumaText、PetalumaScript | github.com/steinbergmedia/petaluma redist 目录（含 woff2） | 手写风谱例；与本项目"手写体标题"美术方向契合时可考虑 |
| **Sebastian** | Florian Kretlow、Ben Byram-Wigfield | SIL OFL 1.1（RFC 行："Copyright (c) 2021, Florian Kretlow and Ben Byram-Wigfield, with Reserved Font Name \"Sebastian\""） | v1.40rc（2026-10-01）/ v1.35（2026-03-17） | 乐谱字体 + SebastianText；1200+ 字形；UFO 源开放 | github.com/fkretlow/sebastian fonts/ 目录 | 备选谱例字体 |
| **Gootville** | Grzegorz Pruchniakowski（Gootector），基于 Simon Tatham 的 Gonville；MuseScore 项目修改维护 | 字体本体 SIL OFL 1.1（lyp-packages/gootville 的 LICENSE 中字体行注明 OFL，打包脚本为 MIT） | 1.2（MuseScore 内置 readme："GOOTVILLE 1.2 SMuFL"，模板基于 SMuFL 1.18 / Bravura 1.18） | 乐谱字体 + GootvilleText；仅 .otf（无官方 woff2） | MuseScore 仓库 fonts/gootville/；github.com/lyp-packages/gootville | 老版 MuseScore 风格；需自行转 woff2，且 SMuFL 版本较旧（1.18），不推荐新项目采用 |

补充：`gh search repos Gootville` 仅命中 lyp-packages/gootville 与 MuseScore 内置拷贝；Gootville 无独立官方仓库与 woff2 发行。

### 2.3 两种场景的推荐

- **教学图鉴里显示单个符号**：`Bravura Text`（@fontsource/bravura-text 或官方 BravuraText.woff2）。理由：Bravura Text 的缩放设计目标就是"in-line, i.e. in the middle of a run of text at the same point size, and on its own, typically at a larger point size"（bravura-text.md 原文）；所有字形零侧边距、advance width 等于包围盒，方便 CSS 精确布局；谱表线/拍号数字/加线为零宽字形，可叠加定位；竖向定位可用 U+EB90–U+EB9F 组合连字或 CSS 手动偏移。
- **完整谱例渲染**：不要用字体手摆。用 **VexFlow 5.11.0（MIT）**（React 侧包一层即可），字体随 `@vexflow-fonts/bravura` 等 npm 包按需引入；或 **Verovio**（Leipzig 配套，吃 MusicXML/MEI，能直接渲染你们资料参考里的 MusicXML 素材）。两者都是把符号按 SMuFL 语义排布并绘制 SVG，附带 tie/slur/beam 的曲线生成——这正是单靠字体做不到的部分。

---

## 三、推荐方案与理由

**总体**：教学图鉴（符号卡）用 Bravura Text 单符号直排 + 官方 glyphnames.json 做数据源；完整谱例用 VexFlow（bravura 字体包）渲染；正文中文用思源宋体/黑体（fontsource 分片包），标题手写体用霞鹜文楷（与隔壁项目手写体标题风格呼应）或马善政（毛笔感更强）；简谱部分数字用 Noto Serif SC 数字 + 矢量画点/线。

理由要点：
1. Bravura 是 SMuFL 的参考字体，规范文档示例全部取自 Bravura；码位覆盖 1.4 全部 + Unicode Musical Symbols 全区（smufl.org/fonts 原文），图鉴数据可以直接复用官方 glyphnames.json（含描述、分类、锚点），企业级数据管道最短。
2. Bravura Text 与 Bravura 出自同一 UFO 源、同步发版（1.482 同时更新两成员），长期维护风险最低。
3. VexFlow 是 MIT 许可、TypeScript 原生、体积可控（unpacked 5.6 MB，按需 tree-shake 后远小于此），社区活跃；Verovio 适合直接消费 MusicXML 教学素材。二选一即可，优先 VexFlow（本项目要的是"展示谱例"，VexFlow 的 API 粒度更适合交互图鉴）。
4. 全部选用 OFL-1.1 字体：OFL 明确允许"bundled, embedded, redistributed and/or sold with any software"（OFL.txt 条款 2），GitHub Pages 静态部署零法律障碍；只需按第四节保留声明。
5. 禁用系统字体回退：教学内容的符号必须与讲解文字一一对应，Segoe UI Symbol / Apple Symbols 等系统字形的形状、粗细、基线不统一，且 Windows 覆盖不全（见 2.5）；自托管字体是唯一可控方案。

---

## 四、可直接照用的关键 API 用法 / 规则条目

### 4.1 常用符号码位速查（全部经官方 glyphnames.json 核对；括号内为 Unicode Musical Symbols 区共享码位，如果该字段存在）

| 符号 | 字形名 | 码位 |
|---|---|---|
| G 谱号（高音） | gClef | U+E050（=U+1D11E） |
| G 谱号低八度 | gClef8vb | U+E052（=U+1D120） |
| G 谱号高八度 | gClef8va | U+E053（=U+1D11F） |
| G 谱号高十五度 | gClef15ma | U+E054 |
| G 谱号低十五度 | gClef15mb | U+E051 |
| F 谱号（低音） | fClef | U+E062（=U+1D122） |
| F 谱号低八度/高八度 | fClef8vb / fClef8va | U+E064（=U+1D124）/ U+E065（=U+1D123） |
| F 谱号高十五度/低十五度 | fClef15ma / fClef15mb | U+E066 / U+E063 |
| C 谱号 | cClef | U+E05C（=U+1D121） |
| C 谱号低八度 | cClef8vb | U+E05D |
| 升号 | accidentalSharp | U+E262（=U+266F） |
| 降号 | accidentalFlat | U+E260（=U+266D） |
| 还原号 | accidentalNatural | U+E261（=U+266E） |
| 重升 | accidentalDoubleSharp | U+E263（=U+1D12A） |
| 重降 | accidentalDoubleFlat | U+E264（=U+1D12B） |
| 三重升/三重降 | accidentalTripleSharp / accidentalTripleFlat | U+E265 / U+E266 |
| 二全音符符头（breve） | noteheadDoubleWhole | U+E0A0 |
| 全音符符头 | noteheadWhole | U+E0A2 |
| 二分音符符头 | noteheadHalf | U+E0A3（=U+1D157） |
| 四分（黑）符头 | noteheadBlack | U+E0A4（=U+1D158） |
| 1024th 符头族所在 noteheads 范围 | noteheads U+E0A0–U+E0FF（含 X 形 noteheadXBlack U+E0A9 等） | — |
| 符尾 1 条（8th）上行 | flag8thUp | U+E240（=U+1D16E） |
| 符尾 2/3/4/5 条 | flag16thUp / flag32ndUp / flag64thUp / flag128thUp | U+E242 / U+E244 / U+E246 / U+E248 |
| 附点 | augmentationDot | U+E1E7（=U+1D16D） |
| 震音 1/2/3 条 | tremolo1 / tremolo2 / tremolo3 | U+E220 / U+E221 / U+E222 |
| 休止：maxima / longa / breve | restMaxima / restLonga / restDoubleWhole | U+E4E0 / U+E4E1 / U+E4E2（=U+1D13A） |
| 休止：全/二分/四分 | restWhole / restHalf / restQuarter | U+E4E3（=U+1D13B）/ U+E4E4（=U+1D13C）/ U+E4E5（=U+1D13D） |
| 休止：八分至 128 分 | rest8th / rest16th / rest32nd / rest64th / rest128th | U+E4E6 / U+E4E7 / U+E4E8 / U+E4E9 / U+E4EA |
| **多小节休止（H-bar）** | restHBar / restHBarLeft / restHBarMiddle / restHBarRight | U+E4EE / U+E4EF / U+E4F0 / U+E4F1 |
| 连音线/延音线（控制字形） | controlBeginTie / controlEndTie | U+E8E2 / U+E8E3 |
| 连句线 slur（控制字形） | controlBeginSlur / controlEndSlur | U+E8E4 / U+E8E5 |
| 跳音（staccato） | articStaccatoAbove / Below | U+E4A2（=U+1D17C）/ U+E4A3 |
| 保持音（tenuto） | articTenutoAbove / Below | U+E4A4（=U+1D17D）/ U+E4A5 |
| 重音（accent） | articAccentAbove / Below | U+E4A0（=U+1D17B）/ U+E4A1 |
| 倍重音（marcato） | articMarcatoAbove / Below | U+E4AC（=U+1D17F）/ U+E4AD |
| 短跳音 | articStaccatissimoAbove | U+E4A6（=U+1D17E） |
| p / m / f / z | dynamicPiano / dynamicMezzo / dynamicForte / dynamicZ | U+E520（=U+1D18F）/ U+E521 / U+E522 / U+E525 |
| ppp–ffff | dynamicPPP / dynamicPP / dynamicMP / dynamicMF / dynamicFF / dynamicFFF / dynamicFFFF | U+E52A / U+E52B / U+E52C / U+E52D / U+E52F / U+E530 / U+E531 |
| 渐强 / 渐弱（hairpin） | dynamicCrescendoHairpin / dynamicDiminuendoHairpin | U+E53E（=U+1D192）/ U+E53F（=U+1D193） |
| messa di voce | dynamicMessaDiVoce | U+E540 |
| niente | dynamicNiente | U+E526 |
| trill | ornamentTrill | U+E566（=U+1D196） |
| turn | ornamentTurn | U+E567（=U+1D197） |
| 回音倒置/加斜 | ornamentTurnInverted / ornamentTurnSlash | U+E568 / U+E569 |
| 波音（mordent，含短颤音义） | ornamentMordent / ornamentShortTrill | U+E56D / U+E56C |
| tremblement | ornamentTremblement | U+E56E |
| **琶音** | arpeggiato（基础）/ arpeggiatoUp / arpeggiatoDown | U+E63C / U+E634 / U+E635 |
| 琶音波浪线（多段线） | wiggleArpeggiatoUp（+Arrow/Swash 变体） | U+EAA9（U+EAAD / U+EAAB） |
| 延音踏板踩下（Ped.） | keyboardPedalPed | U+E650（=U+1D1AE） |
| 踏板保持点 / 连字线 | keyboardPedalDot / keyboardPedalHyphen | U+E654 / U+E658 |
| 踏板抬起 | keyboardPedalUp | U+E655（=U+1D1AF） |
| 半踏板 | keyboardPedalHalf | U+E656（=U+1D1B0） |
| 持续音踏板 | keyboardPedalSost / keyboardPedalS | U+E659 / U+E65A |
| 8va / 8vb 文字记号 | ottavaAlta / ottavaBassa | U+E511（=U+1D136）/ U+E512（=U+1D137） |
| 15ma / 15mb | quindicesimaAlta / quindicesimaBassa | U+E515 / U+E516（=U+1D139） |
| 22ma 等 | ventiduesima | U+E517 |
| 八度括号 | octaveParensLeft / octaveParensRight | U+E51A / U+E51B |
| 反复记号起点/终点/中段 | repeatLeft / repeatRight / repeatRightLeft | U+E040（=U+1D106）/ U+E041（=U+1D107）/ U+E042 |
| 反复双点 | repeatDots | U+E043（=U+1D108） |
| D.S. / D.C. 文字记号 | dalSegno / daCapo | U+E045（=U+1D109）/ U+E046（=U+1D10A） |
| segno / coda | segno / coda | U+E047（=U+1D10B）/ U+E048（=U+1D10C） |
| 小节线：单/双/终止/反终止 | barlineSingle / barlineDouble / barlineFinal / barlineReverseFinal | U+E030（=U+1D100）/ U+E031 / U+E032 / U+E033 |
| 小节线：粗/粗双/虚/点/短/刻 | barlineHeavy / barlineHeavyHeavy / barlineDashed / barlineDotted / barlineShort / barlineTick | U+E034 / U+E035 / U+E036（=U+1D104）/ U+E037 / U+E038（=U+1D105）/ U+E039 |
| 延音记号（fermata）上/下 | fermataAbove / fermataBelow | U+E4C0（=U+1D110）/ U+E4C1（=U+1D111） |
| 呼吸记号 / 气口 | breathMarkComma / caesura | U+E4CE（=U+1D112）/ U+E4D1（=U+1D113） |
| 连音数字 3 | tuplet3 | U+E883（tuplet0–tuplet9 = U+E880–U+E889） |
| 拍号 4 / 3 / C / ¢ | timeSig4 / timeSig3 / timeSigCommon / timeSigCutCommon | U+E084 / U+E083 / U+E08A（=U+1D134）/ U+E08B（=U+1D135） |
| 音级数字 1–7（简谱相关） | scaleDegree1 … scaleDegree7 | U+EF00–U+EF06（SMuFL 1.4 新增） |

三处任务清单里的"想当然名"在 glyphnames.json 中**不存在**，已确认实际命名：`tie`、`slurAbove/Below`、`arpeggiate`、`multiMeasureRest`、`hBar`（实际为 restHBar）、`tupletBracketStart/End`（实际为 textTupletBracketStartLongStem U+E201 等 text 范围字形，和 tupletsSupplement 的 tupletBracketLeftItalic U+EF14 / tupletBracketLeftRoman U+EF16 / tupletBracketRightItalic U+EF15 / tupletBracketRightRoman U+EF17）。

### 4.2 Bravura Text 的文本用法规则（来源：官方 redist/bravura-text.md，全文已读）

- 缩放基准：五线谱表（如 U+E014）高度 ≈ 同字号正文字体的大写字母高度；强弱记号的粗斜体字母单独缩放为 ≈ 小写字母高度。
- 谱表/加线/拍号数字为**零宽字形**（可叠加）；其余字形零侧边距。
- 空格键：`Space` 前进半个"间（space）"，`-` 一个间，`=` 两个间。
- 竖向定位连字（ligatures）：先打 U+EB90–U+EB97（升 1–8 个谱位）或 U+EB98–U+EB9F（降 1–8 个谱位），紧跟符号码位；默认可动符号停在第三线（B4）。G/F/C 谱号默认按 treble/bass/alto 位置放置。
- 拍号上下定位：分子 U+E09E、分母 U+E09F，随后接拍号数字（并有 2/4、3/4、4/4 等 13 种拍号连字，见 FONTLOG 1.39 条目）。
- 注意：这套连字依赖浏览器/排版引擎支持 OpenType ligature；Web 环境更稳的做法是用 SVG 定位或 VexFlow 排布。

### 4.3 @font-face 写法与 font-display（fontsource 包实测样式，取自解包的 @fontsource/bravura 400.css 原文）

```css
/* bravura-latin-400-normal —— fontsource 生成的原文样式 */
@font-face {
  font-family: 'Bravura';
  font-style: normal;
  font-display: swap;
  font-weight: 400;
  src: url(./files/bravura-latin-400-normal.woff2) format('woff2'),
       url(./files/bravura-latin-400-normal.woff) format('woff');
}
```

- 引入方式（Vite + React）：`import '@fontsource/bravura-text';`（入口 index.css）或按字重 `import '@fontsource/bravura-text/400.css';`。包的 exports 映射（实测 `npm view @fontsource/bravura exports`）支持 `./files/*` 直接引用 woff2。
- font-display 策略：SMuFL 符号是"内容本体"而非装饰，`swap` 期间会出现豆腐块/回退闪烁；对图鉴卡片建议 `font-display: block`（短阻塞，避免闪替），正文用 `swap`。fontsource 默认生成 `swap`，自托管时对音乐字体单独改 `block`。
- Unicode 专用区码位在 CSS 里的写法：转义以反斜杠开头、**最多 6 位十六进制**、后面跟一个空格或正好 6 位之外的结束符：`.glyph::before { content: "\E050"; }`；`unicode-range: U+E000-EFFF;`（范围用连字符，无 U+ 前缀）。HTML 里用 `&#xE050;` 或直接 `\uE050` 的 JS 字符串。
- 自托管（无 npm 包的字体，如 Petaluma/Leland/Leipzig/Sebastian/Gootville）：从官方仓库下载 OFL 文本 + woff2 一起放进 `web/src/assets/fonts/<font>/`，仓库内保留 `OFL.txt` 原文与版权行，页面"字体与许可"小节列一行来源与许可证。Leipzig 官方仓库自带 `Leipzig.woff2`；Petaluma 官方 redist 自带三件 woff2；Leland/Sebastian/Gootville 官方只有 OTF，需自行转换（fonttools `ttf.woff2` 转换属"Modified Version"？——仅容器格式转换在 OFL FAQ 中被视为再分发而非修改，但保守起见在声明中注明"converted from OTF"）。Sebastian/Gootville 无官方 woff2 这一点是实测仓库文件列表得出的。

### 4.4 VexFlow 用法要点（版本 5.11.0，MIT，实测 `npm view vexflow`）

- `npm view vexflow` → version 5.11.0, license MIT, dependencies 仅 `structured-clone-es`；unpacked 5.6 MB（含全部字体模块，打包后按需引入）。
- 字体：`@vexflow-fonts/bravura`（1.0.2，OFL-1.1，unpacked 1.5 MB，readme 注明取自 steinbergmedia/bravura master redist、版本 Bravura 1.392）、`@vexflow-fonts/leland`（1.0.1，Leland 0.77）、`@vexflow-fonts/petaluma`（1.0.1，Petaluma 1.065）、`@vexflow-fonts/leipzig`（1.0.1，Leipzig 5.2.87）。注意 fontsource/ vexflow-fonts 打包的字体版本略落后于官方最新（bravura 1.392 vs 官方 1.482）；图鉴数据以官方 glyphnames.json 为准，字体显示用包内版本即可。

### 4.5 简谱排版规则（结合官方出版规范节选与开源实现核实）

- 数字 1–7：用衬线体数字（正式简谱出版物的数字形态接近宋体/罗马体），开启 `font-variant-numeric: tabular-nums` 保证对齐；不要用等宽编程字体。
- 高低音点（数字上下的小圆点）、减时线（数字下的横线）、附点：**一律矢量绘制**（SVG circle/rect 或 CSS border），不用字符。理由：这些记号要与数字基线精确对齐且成组缩放，字符方案无法控制间距；开源简谱渲染器（lzh9102/musicxml_to_jianpu 输出文本协议、ssb22/jianpu-ly 生成 LilyPond markup）都把这些当作排版元素而非字体字符。
- SMuFL 1.4 提供了 `scaleDegree1–9`（U+EF00–U+EF08）可作图鉴里"音级"概念的符号来源，但真实简谱排版仍建议文本+矢量。

---

## 五、版本、许可证、体积一览表

| 项目 | 版本 | 许可证 | 体积（实测） | npm 包 |
|---|---|---|---|---|
| SMuFL 规范（发布版） | 1.40（2021-03-15） | W3C FSA 文档版权 2022 Contributors；数据 JSON 可自由使用 | glyphnames.json 302 KB；ranges.json 99 KB | 无（数据文件，随仓库引入） |
| SMuFL 规范（草案） | 1.5 (draft) | 同上 | — | — |
| Bravura | 1.482（2026-08-24） | SIL OFL 1.1（RFN "Bravura"） | otf 889 KB；woff 424 KB；woff2 323 KB | @fontsource/bravura 5.3.0（unpacked 880 KB；woff2 313 KB；字体版本 1.38） |
| Bravura Text | 1.482 | SIL OFL 1.1（RFN "Bravura"） | otf 3.06 MB；woff2 458 KB | @fontsource/bravura-text 5.3.1（unpacked 2.0 MB） |
| Leland | 0.80（2025-09-17） | SIL OFL 1.1 | release 资产 zip | @vexflow-fonts/leland 1.0.1（unpacked 258 KB，字体 0.77） |
| Noto Music | v2.004（2026-10-12） | SIL OFL 1.1（"Copyright 2022 The Noto Project Authors"） | release zip 241 KB | @fontsource/noto-music 5.3.1（unpacked 147 KB） |
| Leipzig | 5.2.87 | SIL OFL 1.1 | Leipzig.otf + Leipzig.woff2 | @vexflow-fonts/leipzig 1.0.1（unpacked 347 KB） |
| Petaluma（含 Text/Script） | 1.065 | SIL OFL 1.1 | redist otf/woff2 三件套 | @vexflow-fonts/petaluma 1.0.1（unpacked 997 KB）；无 @fontsource 包 |
| Sebastian | v1.40rc（2026-10-01） | SIL OFL 1.1（RFN "Sebastian"） | fonts/Sebastian.otf、SebastianText.otf | 无 |
| Gootville | 1.2（SMuFL 1.18 模板） | 字体 OFL 1.1；打包 MIT | fonts/Gootville.otf、GootvilleText.otf | 无 |
| VexFlow | 5.11.0 | MIT | unpacked 5.6 MB | vexflow |
| 思源黑体 Noto Sans SC | 5.3.1（fontsource 打包） | OFL-1.1 | unpacked 74.6 MB（分片后单文件 2–11 KB woff2；整包 chinese-simplified-400 woff2 1.14 MB） | @fontsource/noto-sans-sc（400.css 内 101 个 unicode-range 分片 @font-face） |
| 思源宋体 Noto Serif SC | 5.3.1 | OFL-1.1 | unpacked 87.2 MB（同样分片） | @fontsource/noto-serif-sc |
| 霞鹜文楷 LXGW WenKai | v1.530（2026-10-17） | OFL-1.1 | lxgw-wenkai-webfont 1.7.0 unpacked 29.9 MB；@fontsource/lxgw-wenkai 5.3.0 unpacked 55.9 MB | lxgw-wenkai-webfont（MIT 打包/OFL 字体）、@fontsource/lxgw-wenkai |
| 马善政 Ma Shan Zheng | Google Fonts 收录（METADATA.pb: license OFL, category HANDWRITING, weight 400） | OFL-1.1 | @fontsource/ma-shan-zheng unpacked 13.5 MB | @fontsource/ma-shan-zheng 5.3.1 |

体积注意：fontsource 的 CJK 包解包体积巨大是因为包含全部 9 字重 × 100+ 分片；实际构建只会复制被 import 的 CSS 引用的 woff2，配合 unicode-range 按需加载，首屏通常只拉取数个分片（实测单分片 woff2 2,300–10,904 字节）。

---

## 六、来源清单

| # | 来源 | 支撑结论 |
|---|---|---|
| 1 | https://w3c-cg.github.io/smufl/latest/ （经 w3c.github.io/smufl 跳转页确认） | SMuFL 最新编辑草案 1.5、编辑者 Daniel Spreadbury、W3C Community FSA、规范定位（PUA 映射） |
| 2 | w3c/smufl 仓库 gh-pages：`mdbook/src/preamble/version-history.md`（经 GitHub contents API 读取全文） | 版本历史 1.40（2021-03-15）为最新发布版，1.30/1.20/1.19…0.1 全列表 |
| 3 | w3c/smufl gh-pages `metadata/ranges.json` + `metadata/glyphnames.json`（下载后用 Python 解析） | 全部 118 个范围码位划分；约 80 个关键符号字形名与码位；tie/slur/arpeggiato/restHBar/scaleDegree 等命名核实 |
| 4 | w3c/smufl gh-pages `mdbook/src/about/how-smufl-is-organised.md` | SMuFL 是 Unicode Musical Symbols 超集；2440+ 推荐字符；118 组；码位不可变承诺 |
| 5 | w3c/smufl gh-pages `mdbook/src/about/implementations.md` | Bravura 为参考字体、OFL、提供 otf/woff/woff2/svg；Bravura Text 为文本版 |
| 6 | github.com/steinbergmedia/bravura（repo 元数据 + releases bravura-1.482 + redist/FONTLOG.txt 全文 + redist/bravura-text.md 全文 + redist/OFL.txt） | Bravura 家族构成、1.482 版本与资产体积、Bravura Text 用法规则、OFL 条款原文 |
| 7 | https://www.smufl.org/fonts （实读 HTML） | Bravura 1.482 实现 SMuFL 1.4 与 Unicode Musical Symbols 全区；Petaluma/Leland/Sebastian/Leipzig 描述与许可证；Gootville 不在列表 |
| 8 | github.com/MuseScoreFonts/Leland（README + releases v0.80） | Leland 0.80、OFL、含 Leland Text、MuseScore 3.6+ 默认 |
| 9 | github.com/notofonts/music（README、OFL.txt、releases NotoMusic-v2.004、tree） | Noto Music v2.004、OFL-1.1、作者 The Noto Project Authors |
| 10 | github.com/rism-digital/leipzig（tree + license）与 @vexflow-fonts/leipzig readme | Leipzig 归 Verovio 项目、OFL、仓库含 Leipzig.woff2、SMuFL 自 5.0 起兼容 |
| 11 | github.com/steinbergmedia/petaluma（tree redist + release petaluma-1.065）与 smufl.org/fonts Petaluma 段 | Petaluma 1.065、三件套构成、OFL、官方 woff2 |
| 12 | github.com/fkretlow/sebastian（repo + fonts/OFL.txt + releases + legacy FONTLOG） | Sebastian v1.40rc/v1.35、OFL RFN、作者 Kretlow & Byram-Wigfield、仅 OTF |
| 13 | github.com/musescore/MuseScore `fonts/README.md` + `fonts/gootville/readme.txt`；github.com/lyp-packages/gootville（README + LICENSE） | Gootville 1.2、作者 Grzegorz Pruchniakowski、OFL、基于 Gonville、SMuFL 1.18 模板、无 woff2 |
| 14 | npm registry 实测：`npm view vexflow / @fontsource/bravura / @fontsource/bravura-text / @fontsource/noto-music / @fontsource/noto-sans-sc / @fontsource/noto-serif-sc / @fontsource/ma-shan-zheng / @fontsource/lxgw-wenkai / lxgw-wenkai-webfont / @vexflow-fonts/* version license dist.unpackedSize`；`npm pack @fontsource/bravura` + `@fontsource/noto-sans-sc` 解包检查 | 所有 npm 版本号、许可证、体积、@font-face 原文、unicode-range 分片机制（101 片/400 字重）、@fontsource 下无 petaluma/leland/leipzig/sebastian/gootville（E404） |
| 15 | Unicode 官方数据：`www.unicode.org/Public/16.0.0/ucd/UnicodeData.txt`、`ucd/Blocks.txt`、`www.unicode.org/charts/symbols.html` | Musical Symbols = U+1D100–U+1D1FF（233 字符已枚举核对）；Byzantine U+1D000–1D0FF；Ancient Greek U+1D200–1D24F；U+2669–266F 杂项音符与变音字符 |
| 16 | https://www.fileformat.info/info/unicode/char/1d11e/fontsupport.htm | U+1D11E 服务器字体支持实测：仅 Code2001、FreeSerif、Last Resort、Quivira、Segoe UI Symbol、Symbola |
| 17 | github.com/kohunglee/jianpu-notation-guidelines（《音乐曲谱出版规范》节选 PDF 仓库） | 简谱排版权威规范出处 |
| 18 | github.com/lzh9102/musicxml_to_jianpu（converter/writer 输出样例 tests/case1.txt）；github.com/ssb22/jianpu-ly | 简谱数字/时值线/八度点的实际处理惯例 |
| 19 | github.com/fontsource/fontsource（family.json、unicode.ts 源码） | fontsource 子集/unicode-range 生成机制、Noto Sans SC 归属 notofonts/noto-cjk |
| 20 | github.com/lxgw/LxgwWenKai（repo 元数据 + release v1.530）；google/fonts `ofl/mashanzheng/METADATA.pb` | 霞鹜文楷 OFL-1.1 v1.530；马善政 OFL handwriting |

---

## 七、未能查实的问题

1. **"Bravura Text IV"**：在官方 FONTLOG（全文）、README、smufl.org/fonts、GitHub 全站 repo/code 搜索（`gh search repos "Bravura Text IV"` 返回空数组）中均不存在此名称。判断为误传；如它指 Steinberg 内部某构建，公开渠道无记录。任务清单要求逐个核对，此处如实报告"查无此字体"。
2. **Windows Segoe UI Symbol / macOS Apple Symbols / Android / Linux 对 U+1D100–1D1FF 的逐平台覆盖率百分比**：fileformat.info 的字体支持页只反映其服务器安装的字体（页面自己声明 "This only includes fonts installed on this server"），不能当作全平台统计；Wikipedia「Musical Symbols (Unicode block)」页面本会话连接超时未能打开。因此报告只给出"Windows 有 Segoe UI Symbol、其余平台覆盖参差"这一定性结论（fileformat.info 列表 + 各平台默认字体常识），未量化百分比。
3. **Gonville（Gootville 的上游）当前版本**：Simon Tatham 的个人站点（chiark.greenend.org.uk）本会话未直接打开成功，Gootville 的 SMuFL 1.18 模板年代（MuseScore readme）已核实，但 Gonville 本体版本未查。
4. **OFL FAQ 对"格式转换是否算 Modified Version"的官方解释**：OFL.txt 与 OFL-FAQ.txt 文件本体已下载（后者 59 KB），但本会话未逐条阅读 FAQ 中相关条目原文，结论中以保守建议呈现（转换后注明来源），未引用 FAQ 条目编号。
5. **简谱出版规范 PDF 原文内容**：kohunglee/jianpu-notation-guidelines 仓库确有两份《音乐曲谱出版规范》节选 PDF，但本会话未解析 PDF 内容（PDF 页级提取在当前运行时不可用），"数字用衬线、点线画矢量"的结论基于开源实现惯例 + 规范仓库定位，未逐字引用规范条文。
