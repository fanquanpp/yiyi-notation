# 本地素材与风格勘察报告

> 调研范围：①美术风格参考项目 `C:\Atian\Project\tianyi-mingyige`（只读，未修改其中任何文件）；②本项目素材目录 `web/资料参考`（只读，未修改/移动/删除任何文件）。报告写入 `docs/research/local-survey.md`，供架构师与施工人员使用。
>
> 本次为纯本地勘察任务，未进行联网搜索；所有结论均来自本会话实际读取的文件与实际执行的命令。临时分析脚本放在系统临时目录 `%TEMP%/yyxy_survey/`（xmlstats.py / pdfstats.py / midimp3.py），未放进任何项目目录。

---

## 一、结论摘要

1. **美术风格可以直接照搬**：参考项目的主题令牌集中在 `SiteChrome.module.css` 一个文件里（亮色纸感青灰 + 暗色深夜蓝两套 `--pg-*` 变量），配合 `index.html` 里的首帧引导脚本防闪白、`index.css` 的滚动条与 `::selection` 样式，构成完整可复用的主题基座。新站只需换内容，配色/描边/字体阶梯可以原样迁移。
2. **参考站自己也没有完全守住禁令**：顶栏 `PillNav`（来自 ReactBits，MIT）大量使用 `border-radius: 999px` 胶囊、`backdrop-filter` 玻璃拟态、渐变高亮块，与 `docs/design-rules.md` 的禁令直接冲突；新站导航应按禁令重写为纯文字 + 1px 直角描边，不要照抄 PillNav。
3. **四份原型 HTML 内容质量高但风格全部已被否决**：深色霓虹（radial-gradient 夜色底、渐变按钮、胶囊圆角）与测验/练习板块（bou.html 第⑧板块、wxp.html 第③板块）都是新站明确不要的方向；但其乐理教学内容（读谱零件拆解、五线谱↔简谱对照、符号词典）结构专业，值得在浅色纸感风格下重做。
4. **三首曲子的硬数据已全部核实**：《笨鸥》D 大调（2 个升号）4/4、105 小节、♩=90；《南京夜无电波讯号》C 大调 4/4、84 小节、♩=120；《告死鸟》♩=77（PDF 文本层）。三份 PDF 均为 MuseScore Studio 4.5.2 导出，制谱者统一标注「唐朝那些事儿　制谱」，原曲作者分别为 純白/本家、ilem/本家、花水r/本家。
5. **shuzi.html 中「第 87 小节转调到降 E 大调（3 个降号）」的说法与 MusicXML 不符**：`笨鸥.musicxml` 全曲调号自始至终只有第 1 小节的 2 个升号（fifths=2），没有任何调号变化；该 HTML 只是教学演示而非逐音转写（它自己也注明了），新站引用时必须以 MusicXML 实测为准。
6. **上山岗.mp3 与三首乐谱曲目无对应关系**：时长 236.5 秒、192kbps、ID3 标签仅有编码器信息，曲名与三首乐谱均不同——它应作为独立的第四个曲例或试听素材使用，不能当作任何一首谱子的示范音频。

---

## 二、A 部分：参考项目 tianyi-mingyige 的视觉语言

### 2.1 技术栈（package.json 实测）

Vite 7.1.0 + React 19.1.0 + TypeScript ~5.9.0（strict）+ CSS Modules + Motion ^12.23.0 + GSAP ^3.15.1 + @fontsource/ma-shan-zheng ^5.2.5。构建脚本 `tsc -b && vite build`。`vite.config.ts` 设 `base: './'`（GitHub Pages 子路径镜像），`server.watch.ignored` 用函数谓词排除 `.mimosa/`（Windows 文件锁 EBUSY 教训，docs/design-rules.md「已知实现注意」也记载了）——新站同样要加。

### 2.2 配色令牌（逐项照录，来源 `src/components/site/SiteChrome.module.css:7-15, 28-38`）

| 变量 | 亮色（`.page`） | 暗色（`[data-theme='dark'] .page`） | 用途 |
|---|---|---|---|
| `--pg-bg` | `#ebf1f4` 纸感青灰底（原 `#f5fafc` 白度降一档） | `#161c23` 深夜蓝 | 页面背景 |
| `--pg-ink` | `#16283b` 深墨 | `#e6edf2` 浅字 | 正文/标题 |
| `--pg-sub` | `#5f8ba3` 青灰 | `#93a7b6` | 次要文字 |
| `--pg-accent` | `#2e9ccb` 深青 | `#66ccff` 天依蓝 | 强调 |
| `--pg-accent-deep` | `#1f6f9e` | `#3fa9dd` | 深一档强调 |
| `--pg-pop` | `#ff5c8a` | `#ff5c8a` | 点缀粉 |
| `--pg-card` | `#f8fbfd` | `#1e262e` | 卡片底 |
| `--pg-line` | `#cfe2ee` | `#313c46` | 1px 描边 |
| `--pg-bub` | `rgba(102,204,255,.5)` | `rgba(102,204,255,.3)` | 装饰气泡描边 |

配套（`src/index.css`）：

- `body` 背景硬编码 `#ebf1f4` / `html[data-theme='dark'] body` 覆盖为 `#161c23`（index.css:13-16, 46-51）；
- `::selection` 背景 `#66ccff`、文字 `#0b2a45`（index.css:35-38）——点缀色的主要用途之一；
- 滚动条：亮色拇指 `#b7cfdd`→hover `#8fb5c9`，暗色 `#3a4a58`→hover `#4c6070`，拇指用 3px 透明 border + `background-clip: content-box` 收成 4px 细条（index.css:74-98）；Firefox 走 `scrollbar-color`；移动端 `@media (pointer: coarse)` 通配隐藏；
- 全站禁横向滚动：`overflow-x: hidden; overflow-x: clip`（index.css:55-56）。

### 2.3 字体族与字号阶梯

- 字体族只有两套：手写体标题 `'Ma Shan Zheng', 'KaiTi', 'STKaiti', 'DFKai-SB', cursive`（body 默认，index.css:51）；信息文字 `'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif`（kicker、页脚、专辑行等小字处显式声明）。@fontsource 按需分片加载。
- 字号全部用 `clamp()` 流式，实测样本（grep 汇总）：
  - 页面大标题：`clamp(44px, 6vw, 76px)`（图集）/ `clamp(56px, 8vw, 110px)`（声明页）；
  - Hero 主标题：`clamp(34px, min(9dvh, 6vw), 108px)`，letter-spacing `0.12em`（Home.module.css:57-67）；
  - 区块标题：`clamp(36px, 4.6vw, 60px)`；
  - 小节标题：20px / `clamp(17px, 1.8vw, 20px)`；
  - 正文：`clamp(13px, 1.5vw, 14.5px)`；
  - kicker/元信息：`clamp(10px, 1.4dvh, 12px)`，font-weight 700，letter-spacing `0.3em`；
  - 注释小字：11.5px、letter-spacing 1px。
- 特点：以 `dvh` 参与流式收缩（单屏构图需要），长文本 nowrap + 固定高度占位防版面突变（MusicPanel trackTitle，MusicPanel.module.css:130-143）。

### 2.4 间距、圆角与容器

- 圆角铁律：页面级容器一律 `border-radius: 0` 直角；只有圆标/唱片用 `border-radius: 50%`（正圆是内容需要，不是弧形按钮）。grep 验证 site/home/pages/brand 四个目录下没有第三种圆角值。
- 间距偏好 `clamp()`：页边 `clamp(16px, 3vw, 48px)`；区块间 26px；卡片 padding 18–20px；grid gap 14–16px。
- 卡片写法（GalleryPage.module.css:49-57 为标准模板）：`border: 1px solid var(--pg-line); border-radius: 0; background: var(--pg-card); padding: 10px;` + hover `border-color: var(--pg-accent)`。
- 按钮写法（MusicPanel.module.css:164-198）：纯文字按钮 = `background: none; border: none; border-radius: 0`，hover 只提亮文字色；主按钮 = `border: 1px solid var(--pg-accent-deep); background: none` 直角描边，hover 换 accent 色。静音态用 `text-decoration: line-through`（SiteChrome.module.css:120-124）——强调态只允许文字亮度变化与文本装饰。
- 页头页脚：固定顶栏（`position: fixed`，z-50，`pointer-events: none` + 子项恢复 auto），页脚纯文字 11px；固定顶栏后页头要用 `padding: clamp(108px, 14vh, 150px)` 让开（GalleryPage.module.css:4-6）。

### 2.5 装饰元素

| 元素 | 实现位置 | 做法 |
|---|---|---|
| 偏移色块 | MusicPanel.module.css:36-43、SongsPage.module.css:53-60 | 唱片/黑胶右后方一整块 `background: rgba(102,204,255,0.28)` 实色方格，无渐变无发光 |
| 菱形 | MusicPanel.module.css:226-234 进度指针；kicker 前置 SVG | 正方形 `transform: rotate(45deg)`，或 45° 旋转几何 SVG |
| 波浪线 | BrandLogo.module.css:56-59 | `text-decoration: underline wavy; text-decoration-thickness: 1.5px; text-decoration-color: rgba(102,204,255,.55)` |
| 四角括号光标 | fx/TargetCursor（ReactBits MIT，本站微调） | 四个 L 形 border 角 + 中心点，`cursorColor="#66ccff"`，`blendMode` 必须显式给 `normal`（默认 difference 会把天依蓝反成暗红，App.tsx:86-88 注释） |
| 装饰气泡 | Home.module.css:97-113 | 1.5px 描边正圆，5.5s 上下浮动，`prefers-reduced-motion` 时停 |
| 背景水印大字 | SongsPage.module.css:16-32 | `rgba(102,204,255,0.12)` 低透明度大号数字/汉字，构成层不参与交互 |
| 八分音符图标 | Home.tsx:28-38 | 纯色几何 SVG（ellipse + rect + path），符合「图标只用纯色几何 SVG」规范 |

### 2.6 动效分工（README:14 一句话定则 + 代码佐证）

- **Motion（motion/react）**：入出场/位移/透明度。App.tsx 的 Skip 按钮淡入、Intro 组件的入场编排、`pageIn 0.9s ease-out` 页面淡入（SiteChrome.module.css:40-47）。
- **GSAP**：侧滑面板 StaggeredMenu（StaggeredMenu.tsx:42-101，gsap.context + timeline 编排 panel xPercent / 菜单项 yPercent rotate / 数字序号 / 社交链接错峰入。
- **纯 CSS**：环境层（气泡浮动、唱片 18s/22s 旋转 sparkTwinkle 星芒呼吸）；全部只动 opacity/transform，全部带 `@media (prefers-reduced-motion: reduce)` 关闭。
- 自定义弹簧动画：PillNav/TargetCursor 内嵌自写弹簧积分器（rAF + 半隐式欧拉），这是 ReactBits 组件自带的做法。

### 2.7 亮暗主题切换与首帧不闪白（SiteChrome.tsx:17-79 + index.html 引导脚本）

1. `index.html` `<head>` 内同步内联脚本：读 `localStorage('mingyige-theme')` → 无则 `matchMedia('(prefers-color-scheme: dark)')` → 首帧绘制前写死 `document.documentElement.dataset.theme`，try/catch 兜底（index.html:12-20）。这是不闪白的关键。
2. React 接管后：`mode` 三态 `auto/light/dark`（顶栏纯文字按钮循环切换），auto 时订阅 `matchMedia` change 实时联动；手动值存 localStorage，auto 清除记忆。
3. 所有组件的暗色样式统一挂在 `[data-theme='dark']` 选择器上；同时同步移动端地址栏 `meta[name=theme-color]`（dark `#161c23` / light `#ebf1f4`）。
4. `<html>` 上按主题切 `color-scheme`（index.css:1-11）。

### 2.8 路由方式（navigation.ts）

纯 hash 路由，无 react-router：`#home / #songs / #gallery / #disclaimer`，App.tsx 监听 `hashchange`；页面切换用 `history.replaceState` 同步地址栏（不产生历史记录）；支持二级深链 `#songs/<albumKey>`（`viewFromHash` 取第一段、`albumFromHash` 取第二段并做白名单校验）。`src/navigation.ts` 集中管理页面清单与导航数组，`PAGE_TITLES` 让 `document.title` 随页切换（SiteChrome.tsx:82-84）。Vite `base: './'` + 站内静态资源一律相对路径（代码里不带前导 `/`），两者配合子路径部署不 404（vite.config.ts 注释）。对「依依相音」同样部署 GitHub Pages 子路径的场景完全适用。

### 2.9 参考站的品牌专有内容（新站只借风格、必须换内容）

- 洛天依圆标 `icon-tianyi.svg`、手写签名水印 `tianyi-signature.webp`（暗色下用 `filter: invert(0.92) hue-rotate(180deg) saturate(0.9)` 反转成浅蓝笔画——若新站也用深墨签名图，这个技巧可直接搬）；
- 应援色 `#66ccff` 的「天依蓝」身份（新站沿用色值没问题，但语义上属于品牌点缀而非应援对象）；
- 歌词本（LyricBook）、五专辑点播、跨标签播放锁（localStorage 锁 + 心跳）等音频生态；
- 入场动画（海报素材、十句发光文案——注意其文字光效是 design-rules.md 里唯一的例外条款，新站没有对应素材，不应自设发光例外）；
- 免责声明的「非官方粉丝站」定位文案。

### 2.10 参考站未守住禁令之处（新站必须按 design-rules.md 执行）

| 位置 | 违例 | 禁令条款 |
|---|---|---|
| nav/PillNav.css:22, 62, 110, 146, 254, 305… | `border-radius: 999px` 胶囊按钮/容器/汉堡按钮 | 禁令 6「弧形」 |
| PillNav.css:27-30 | `backdrop-filter: blur(20px) saturate(1.6)` 玻璃拟态 surface | 禁令 5「玻璃拟态」 |
| PillNav.tsx:83, 89, 107, 173-175 | `linear-gradient` 高亮块与 tile 底 | 禁令 4「渐变」与 7「控件背景填充」 |
| PillNav.css:80-85, 48-51 | box-shadow 大投影 + inset rim 光边 | 禁令 3「光晕」边缘情况 |
| StaggeredMenu.css:27 | 面板底 `#0a1b2e` 实色尚可，但入场动效为整面板滑动 + 阴影 | 轻度，可接受；主要是色板与令牌脱节 |
| Intro 文字发光 | 有明示例外条款（design-rules.md:17） | 例外仅限素材还原，新站不适用 |

**给新站的结论**：PillNav/StaggeredMenu 这类 ReactBits 组件不要直接引入；顶栏导航按 design-rules.md「控件写法规范」重写——纯文字（可配纯色几何 SVG）+ 无背景无边框无圆角，强调态只做文字亮度变化或加波浪线/直线装饰，需要容器感时直角 1px 描边。

---

## 三、B 部分：素材目录逐项勘察

### 3.1 四份原型 HTML

| 文件 | 大小 | 定位 | 板块结构 | 新站取舍 |
|---|---|---|---|---|
| `bou.html` | 51,320 B | 《笨鸥》读谱全解·交互式乐理（8 个 tab） | 谱面零件总览（可点击的谱面顶部示意图）→ 线间谱号 → 大谱表双拼 → 音符时值 → 休止符 → 附点 → 调号 → 拍号 → 力度 → 速度表情 → 小符号词典 → 第1–2小节逐音读谱 → 全曲路线图 → **⑧小测验** | 内容框架极佳（谱例驱动的逐音导读是新站「真实谱例导读」的核心范式）；**小测验板块整体砍掉**；深色霓虹样式全部重做 |
| `shuzi.html` | 34,379 B | 《笨鸥》五线谱→数字简谱转换器 | 数字1–7唱名 → 高低音点 → 时值横线下划线附点 → 连音线三连音小节线 → 高音谱表↔简谱(1=D) → 低音谱表↔简谱 → 输入简谱听效果 → 转换口诀 → 全曲结构表 → 教学示范简谱 → 第87小节转调提醒 → 「为什么完整钢琴谱不适合一键转简谱」→ 推荐工具与流程 | 简谱教学部分保留重做；「输入简谱听效果」是 Web Audio 可行功能（非测验）；转调提醒**有事实错误**（见 3.2）；结尾「推荐工具与流程」可直接沿用 |
| `shuzidz.html` | 26,084 B | 五线谱符号↔数字简谱对照表（带搜索/分类过滤的符号词典） | 核心三要素卡 → 搜索框+分类按钮 → 多张大对照表（符号/名称/含义/简谱写法/备注） | **最值得原样保留结构**的页面：符号图鉴的雏形，改为浅色纸感 + 1px 直角表格外框即符合规范 |
| `wxp.html` | 24,714 B | 五线谱读谱·交互式教程 | ①把鼠标移到五线谱上（悬停识别音符）→ 音符地图 → 钢琴键盘对照 → ②这个音符叫什么（**答题**）→ 音符时值点一下听听 | 悬停识别与键盘对照是亮点；**③识谱练习（drill 答题）板块砍掉**；标题里含 🎵 emoji（wxp.html h1），违反禁令 8，必须去掉 |

被否决方向的共性（四个文件一致的 `:root` 色板）：`--bg:#0b0e14` 深夜底、`radial-gradient` 径向渐变背景、`linear-gradient(135deg,#4fd1c5,#3b9ede)` 渐变按钮、9–16px 圆角、`backdrop-filter: blur(10px)` 毛玻璃 tab 条、`--good/--bad` 对错红绿（服务于答题）——全部按禁令 1–7 重做。

### 3.2 乐理陈述核对（可疑之处）

1. **【错误】shuzi.html:273-276 「第 87 小节调号变成三个降号，转到了降 E 大调，简谱头改写为 1=♭E」**：MusicXML 实测 `笨鸥.musicxml` 两个声部 `keys` 均只有 `[('1','2','major')]`（第 1 小节 fifths=2，全曲无调号变化），105 小节里没有任何 `attributes/key` 变更。该页 263 行自己也声明「并非对原谱的逐音精确转写」——新站不得引用此转调说法，或改写为「同主音/关系调色彩段落」等以实测为准的表述。
2. **【存疑】shuzi.html:234-241 的「全曲结构一览」表**（9–14 小节 3/8、6/8、2/4 拍号变化，69–86 小节 8va 与反复记号，87–102 转调等）：MusicXML 里两个声部 `times` 只有 `[('1','4/4')]`，无拍号变化记录，无 ottava 记录。主会话目检 PDF 报告《笨鸥》含拍号变化与 8va——PDF 与 MusicXML 是两次独立导出，内容可能有差异；新站引用任何「第几小节有什么」的陈述前，须以所选那份谱面文件为准逐条核对。
3. **【正确】shuzi.html:124「D 大调音阶 1=D，2=E，3=F♯，4=G，5=A，6=B，7=C♯」**：与 MusicXML fifths=2 及开头音符序列（D4、E4、F#4、G4、A4…）一致；275-276 行的降 E 大调音阶本身乐理正确，只是前提（有转调）错了。
4. **【正确】bou.html / shuzi.html 对附点、休止符、力度记号、大谱表「双拼」的描述**抽读未见错误。
5. wxp.html 标题中的 🎵 与按钮里的 ▶ 等符号违反禁令 8（装饰符号也不用），重做时替换为几何 SVG。

### 3.3 乐谱文件统计（MusicXML 脚本实测，脚本见 `%TEMP%/yyxy_survey/xmlstats.py`）

两份 MusicXML 均为 `pu-converter` 导出（`identification/encoding/software`），无 creator 元数据。

| 项目 | 笨鸥.musicxml | 南京夜无电波讯号.musicxml |
|---|---|---|
| work-title | 笨鸥 | 南京夜无电波讯号 |
| 声部数 | 2（钢琴大谱表两手） | 2 |
| 小节数 | 105 | 84 |
| divisions | 480（全曲恒定） | 480（恒定） |
| 调号 | 第1小节 fifths=2，major（**D 大调**），无变化 | 第1小节 fifths=0，major（**C 大调**），无变化 |
| 拍号 | 第1小节 4/4，无变化 | 第1小节 4/4，无变化 |
| 速度 | words 记号 `♩ = 90`（1 处，无 metronome 元素） | words 记号 `♩ = 120`（1 处） |
| 音符数 | P1 1873 / P2 2018 | P1 931 / P2 1331 |
| 记号统计 | tied 260、slur 30、dot 95、staccato 16、tenuto 36、strong-accent 1、**arpeggiate 1**、dynamics:mp 1、words `♩=90` 1 | tied 168、dot 214、staccato 1 |
| 时值分布 | 16th 1831 / eighth 1672 / quarter 259 / half 68 / **32nd 84** / whole 11 | eighth 1622 / quarter 187 / 16th 479 |
| 三连音 tuplet 元素 | **0**（PPT 目检的三连音在 MusicXML 中未带 tuplet 标注） | 0 |
| 渐强渐弱 wedge | **0**（MusicXML 里没有 wedge；PDF 里的 cresc./dim. 是后加文本或另一版本） | 0 |
| 延长记号 fermata | 0 | 0 |

开头 4 小节音符序列（音名/时值，`+` 表示同刻和弦，`×n` 为附点数）：

**笨鸥 Part1（高音声部）**（可读出 D 大调上行主题）：
- 小节1: D4/16th | E4/16th | F#4/16th | G4/16th
- 小节2: A4/eighth×1 | G4/16th | G4/eighth | F#4/eighth | E4/eighth | D4/eighth
- 小节3: E4/eighth×1 | F#4/16th | F#4/eighth | G4/eighth | F#4/eighth | A#4/eighth | B4/16th | B4/16th+F#4/16th | …（双音开始出现）
- 小节4: F#4/half+B4/half+D5/half（**三音和弦**）| A4+C#5 | B4+D5

**笨鸥 Part2（低音声部）**：小节1 为休止；小节2 起 D3、A3、C#4 分解；小节4 结尾 F#2/A#2/C#3+F#3 和弦落 B1/quarter。

**南京夜无电波讯号 Part1**（规整的八分音符旋律）：
- 小节1: A4/8 | C5/8 | D5/8 | G5/8 | E5/4 | D5/8 | C5/8
- 小节2: D5/8 | G5/8 | E5/4 | D5/8 | C5/8 | C5/4
- 小节3、4 为小节1、2 的近似重复（A4 起 / D5 起），典型 AABA 前句。

**南京夜无电波讯号 Part2**（左手柱式和弦+附点低音）：
- 小节1: F2+F3(eighth×1) | F3/16 | A3+C4+E4 和弦 | F2+F3 | F2+F3 | F3 | A3+C4+E4/quarter…
- 小节2–4: G、E、A 上的同构进行（F→G→E→A 循环）。

### 3.4 PDF 文本层核对（pypdf 7.2.0 实测，`-I` 模式加载 `%TEMP%/pkgs`）

| 文件 | 页数 | PDF metadata | 首页文本层头部 |
|---|---|---|---|
| 笨鸥.pdf | **6** | Title「笨鸥」，Creator **MuseScore Studio 4.5.2**，Producer Qt 6.2.11 | 笨鸥 / `純白　本家` / `唐朝那些事儿　制谱` |
| 告死鸟.pdf | **5** | Title「告死鸟」，同上 | 告死鸟 / `ilem　本家` / `唐朝那些事儿　制谱` |
| 南京-无电波讯号.pdf | **4** | Title「**未命名乐谱**」，同上 | `南京夜无电波讯号` / `花水r　本家` / `唐朝那些事儿　制谱` |

- 速度记号文本层：笨鸥 `♩ = 90`（第 1 页文本层，即谱面开头速度标注），告死鸟 `♩ = 77` + 多处 `cresc.`/`(cresc.)`/`dim.`，南京 `♩ = 120`。
- ⚠️ **主会话给的目检描述「都是单页竖版」与 pypdf 页数不符**：三份 PDF 实际为 6/5/4 页的多页竖版乐谱。「顶部居中大字曲名、右上角作者、左上速度记号、两行大谱表」的版式在文本层可印证（曲名与作者行在最前），力度记号 mp/f/ff 等在文本层因字形编码未成可读词（MuseScore 字体映射），以 MusicXML 统计为准。
- ⚠️ 南京 PDF 的 metadata Title 是「未命名乐谱」，页面内才是真曲名——做文件清单/alt 文案时以页面文本为准。

### 3.5 MIDI（自写解析脚本实测）

| 文件 | format | 轨道数 | 分辨率(ticks/quarter) | 速度 | 音符 on 事件 |
|---|---|---|---|---|---|
| 笨鸥.mid | 1 | 3（1 元轨道 + 2 音轨） | 192 | 90.0 BPM（仅 1 处 tempo 事件） | ≈3016（轨2 1529 off / 轨3 1488 off） |
| 南京-无电波讯号.mid | 1 | 3 | 192 | 120.0 BPM | ≈2033（872 / 1163 off） |

轨道名称（track name meta）两份都有但内容是乱码/损坏字节（笨鸥轨1名为 `(%`，南京轨1名为不可解码字节串），音轨无名称——与 pu-converter 导出有关。MIDI 速度与 MusicXML words 速度完全吻合（90/120）。

### 3.6 上山岗.mp3（ffprobe 实测）

- 大小 5,678,253 bytes（5.42 MB）；ffprobe 读出 **duration=236.533333 秒（3 分 56.5 秒）、bit_rate=192049（192kbps）**；
- ID3v2.4 标签仅有一条 `TSSE: Lavf59.16.100`（编码器信息），无标题/艺术家/专辑标签；
- 曲名「上山岗」与三首乐谱（笨鸥/告死鸟/南京夜无电波讯号）均不重合，**没有对应谱面**；
- 判断：它是独立的第四首曲例音频（192kbps 与参考站音源规格一致），适合作为「听辨与示范」栏目的独立曲目，或站点的背景示范曲；不适合标注为任何一份现有谱面的示范音频。

---

## 四、素材在新站中的推荐用途

| 素材 | 用途 | 署名注意 |
|---|---|---|
| 笨鸥.pdf/.musicxml/.mid | 「真实谱例导读」主曲目：D 大调、4/4、105 小节、16 分音符密集、单音→双音→和弦的进阶结构，适合做「从旋律到和声」的读谱教学主线 | 谱面署名**純白　本家**（原曲作者）+ **唐朝那些事儿　制谱**，原样保留 |
| 南京夜无电波讯号.pdf/.musicxml/.mid | 第二首导读：C 大调规整 AABA 结构、左手柱式和弦，适合「识谱入门→节奏型」教学；八分音符旋律可直接做逐音悬停识别素材 | **花水r　本家** + **唐朝那些事儿　制谱** 原样保留；PDF metadata 标题是「未命名乐谱」，展示时用页面曲名 |
| 告死鸟.pdf（无 XML/MIDI） | 第三首导读：只有 PDF，若要交互式谱面需另行转 MusicXML（MuseScore 可开）；速度 ♩=77、有 cresc./dim. 层次 | **ilem　本家** + **唐朝那些事儿　制谱** 原样保留 |
| 上山岗.mp3 | 独立试听曲例（无对应谱面），或站内音频演示 | ID3 无署名信息，使用时需另行确认来源与授权，页面上不得虚构作者 |
| 四份 HTML | 内容骨架（板块结构、乐理讲法、符号表条目、Web Audio 试听思路）迁移到 React 组件；样式与测验板块弃用 | 页面内无第三方版权声明，教学文案可改写后使用 |

---

## 五、可直接照用的规则条目

1. 主题基座：把 `SiteChrome.module.css` 的 `.page` / `[data-theme='dark'] .page` 两个变量块 + `index.css` 的 selection/scrollbar/body 原样复制进新站，只改 `--pg-*` 语义保留。
2. 防闪白三件套：`index.html` 首帧内联脚本 + `[data-theme='dark']` 全站挂载 + `meta[name=theme-color]` 同步（SiteChrome.tsx:62-65）。
3. 控件铁律（design-rules.md:19-24）：按钮/标签 = 纯文字 + 无背景无边框无圆角；强调态只允许文字亮度变化与文本装饰；容器感 = 直角 1px 描边；点缀色只做扁平实色色块。
4. 卡片模板：`border: 1px solid var(--pg-line); border-radius: 0; background: var(--pg-card)`，hover 只换边框色为 `--pg-accent`。
5. hash 路由模板：`navigation.ts` 的 `viewFromHash`/`PAGE_VIEWS` 白名单 + App.tsx 的 `hashchange` 监听 + `history.replaceState` 回写。
6. 流式字号：标题 `clamp(34px, min(9dvh, 6vw), 108px)` 一档，区块 `clamp(36px, 4.6vw, 60px)` 一档，正文 `clamp(13px, 1.5vw, 14.5px)` 一档。
7. Vite 配置：`base` 对齐 GitHub Pages 子路径（本项目为 `/yiyixiangyin/`），`server.watch.ignored` 用函数谓词排除 `.mimosa/`。
8. reduced-motion：所有 CSS 动画一律配 `@media (prefers-reduced-motion: reduce)` 关闭（参考站全部动画均如此）。

---

## 六、未能查实的问题

1. **《告死鸟》与《笨鸥》PDF 的目检细节（8va、颤音、回音、琶音、三连音等）**：因当前模型服务不支持 PDF 文件内容块，未用读取工具打开；文本层对这些符号只有零星词（如 cresc./dim.），pypdf 无法定位到小节。主会话目检与 MusicXML（无 tuplet/wedge/ottava 标注）存在不一致，以「两份导出物内容可能有差异」如实记录，未下结论。
2. **《笨鸥》是否真的在第 87 小节附近有听感转调**：MusicXML 调号无变化，但作品可能在无调号变化的前提下做临时升降号转调（临时记号未纳入本次统计口径）；需要读谱核对，本次未做。
3. **上山岗.mp3 的来源与授权**：ID3 无任何署名，本地无对应谱面或文本材料可考，未能查实。
4. 本次为纯本地任务，未联网；工作规则中关于「联网搜索找线索」的要求对本次不适用，无搜索次数消耗。

---

## 七、本次实际执行的核验命令清单

- `ls` 参考项目目录与素材目录、`ls web/docs/design-reference`（9 张截图齐全：桌面 1440×900 亮/暗 × home/songs/gallery + 手机 390×844 亮/暗 home + 手机暗色 home 共 9 张，主会话已目检，本次未打开图片）。
- `cat index.html / package.json / vite.config.ts`；Read 了 design-rules.md、README.md、SiteChrome.module.css、SiteChrome.tsx、index.css、App.tsx、navigation.ts、Home.tsx/.module.css、MusicPanel.module.css、PillNav.css/.tsx、StaggeredMenu.css、GalleryPage.module.css、SongsPage.module.css、BrandLogo.module.css、TargetCursor.css/.tsx。
- `grep` 全组件 `border-radius` / `clamp(` / `gsap` / `motion` 用法。
- MusicXML 统计：`python -X utf8 -I %TEMP%/yyxy_survey/xmlstats.py 笨鸥.musicxml 南京夜无电波讯号.musicxml`。
- PDF 文本层：`pip install --target %TEMP%/pkgs pypdf`（装到 pypdf 7.2.0）→ `python -X utf8 -I pdfstats.py` 三份 PDF。
- MIDI/MP3：`python -X utf8 -I midimp3.py` 两份 .mid 与 .mp3；`ffprobe 上山岗.mp3`。
