# 依依相音 · 前端架构契约（docs/ARCHITECTURE.md）

> 本文件是四个并行施工模块的唯一协调依据。所有签名、令牌名、路由、id 规范以本文为冻结基线；
> 修改本文须经主控（架构师）确认后同步全体。版本：v1.0（2026-12-06）。
> 依据：`web/docs/research/*.md` 八份调研报告 + 参考项目 `tianyi-mingyige/docs/design-rules.md` + `web/package.json` / `web/vite.config.ts` 实测。

---

## 0. 项目铁律（先读）

1. **纯展示型教学**：全站禁止测验、练习、答题、打分、进度徽章。四份原型 HTML 中的 bou.html 第⑧板块、wxp.html 第③板块一律不迁移（local-survey.md 3.1）。
2. **事实性纪律**：曲例数据以 MusicXML 实测为准。《笨鸥》全曲调号自始至终只有第 1 小节 `fifths=2`（D 大调），**严禁引用 shuzi.html「第 87 小节转调到降 E 大调」的说法**（local-survey.md 3.2 已证伪）。任何「第几小节有什么」的陈述必须先对照所选谱面文件核实；未经核实的写法标注「待核」，不得凭常识补写（jianpu-symbols-pedagogy.md 三）。
3. **工程位置**：一切代码在 `web/` 子目录内；`vite.config.ts` 已设 `base: '/yiyixiangyin/'`，`server.watch.ignored` 已排除 `.mimosa/` 与 `资料参考/`（Windows 文件锁 EBUSY 教训，local-survey.md 2.1）——**这两个文件任何人不得改动**。
4. **素材只读**：`web/资料参考/` 内的原始素材（3 谱 PDF、2 MusicXML、2 MIDI、1 MP3、4 原型 HTML）只读；需要部署的素材由内容组拷贝进 `web/public/`，不得在原目录就地引用到构建产物里。
5. **依赖冻结**：`package.json` / `package-lock.json` 由主控按第 1 节定栈一次性安装到位；四个施工员**不得自行 `npm install`**，需要新增依赖时向主控申请。

---

## 1. 技术栈决策表

运行时依赖：

| 项 | 选型（版本锁 exact） | 调研依据 | 备选（不采用的理由） |
|---|---|---|---|
| 框架 | react / react-dom 19.3.1 | 脚手架已锁定（web/package.json 实读）；frontend-3d-stack.md 2.1 确认为 latest 且与全链兼容 | — |
| 构建 | vite 8.4.1 + @vitejs/plugin-react 6.3.1 | 脚手架已锁定，latest | — |
| 语言 | typescript 6.0.3（锁，不升 7） | typescript-eslint 8.74.0 peer 上限 `<6.1.0`（frontend-3d-stack.md 2.1） | TS 7.0.2（lint 生态未跟上） |
| 路由 | react-router 8.5.3（History API，`basename` 取 `import.meta.env.BASE_URL`） | frontend-3d-stack.md 2.8：hash 路由不进服务器日志、SPA fallback 失效，SEO 劣 | 参考站的 hash 路由（SEO 与 Pages 404 机制不兼容） |
| 五线谱·真实谱例 | opensheetmusicdisplay 3.0.0（BSD-3） | staff-rendering.md 三：`load(MusicXML)`→`render()` 一行接入，`GetNearestNote` 点击定位 + 官方 iterator 时间提取教程支撑播放联动；jsdom 可渲染（其官方视觉回归即用 jsdom） | alphaTab 1.9.0（MPL-2.0、14.4MB unpacked，播放/打分强项本项目用不上）、Verovio（LGPL + 27.9MB）、abcjs（输入是 ABC 非 MusicXML） |
| 五线谱·手工谱例 | vexflow 5.11.0（MIT，`import * as VexFlow from 'vexflow'`） | staff-rendering.md 三：Registry（id/type/class 索引）+ `Element.getSVGElement()`（element.ts:284）实现逐元素高亮点击；与 OSMD 同源（OSMD 底层即 VexFlow），SVG 类名体系一致 | 自研（30+ 类符号的字形/布局/避让三层成本不可接受） |
| 乐理计算 | tonal 6.19.1（MIT，零运行时依赖） | staff-rendering.md 一.6：`Note.midi("C4")=>60`、`Note.freq("a4")=>440`、调号/音程全覆盖 | teoria（维护弱于 tonal） |
| 简谱渲染 | **自研 SVG 引擎**（`src/notation/`，纯 TS，不依赖 React） | jianpu-rendering.md 一.3/三：五库均无简谱支持（abcjs issue #1010、VexFlow issue #132 维护者原话）；jpfun 无事件回调且 API 未稳定；简谱排版=行内文本流，复杂度可控 | jpfun（需 fork 补交互）、jianpurender（输入模型 MIDI 化，表达不了倚音/反复/散板语义） |
| 点击发声 | smplr 1.3.0 `SplendidGrandPiano`（MIT；采样 AKAI Public Domain） | audio-playback.md 三：`piano.ready`/`notesToLoad`/`fallback:"nearest"` 按需加载，首用仅几百 KB | tone 采样（单 velocity 层）、soundfont-player（停更） |
| 播放调度 | 自写 lookahead 调度器（25ms setInterval + 100ms lookahead + `AudioContext.currentTime` 排程；游标用 rAF 比对音频时钟） | audio-playback.md 4.4（Chris Wilson《A Tale of Two Clocks》原文参数） | alphaTab 内置播放器（见上）；OSMD 官方播放器（Sponsors 早享，不开放） |
| 音频降级 | tone 15.1.22 `PolySynth`（仅采样加载失败时动态 import） | audio-playback.md 三：零网络合成音色兜底「点一下必有声」 | — |
| MusicXML 解析 | fast-xml-parser 5.12.1（MIT） | audio-playback.md 2.2：活跃维护、无 CDN 依赖；用于小节切片，不做渲染 | — |
| 3D 主视觉 | three 0.187.0 + @react-three/fiber 9.8.2 + @react-three/drei 10.7.9（全部懒加载） | frontend-3d-stack.md 二/三：R3F 9.0.0 起一线支持 React 19（CHANGELOG 原文），9.8.x 修掉 StrictMode 卸载/demand/释放系列坑；peer 咬合核实 | WebGPURenderer/TSL（生态仍在打磨，静态图解无收益） |
| 动效 | motion 15.0.1（MIT） | frontend-3d-stack.md 2.1；隔壁项目同款，风格工程一致 | gsap 3.15.1（"Standard 'no charge' license" 非 OSI 标准，法务成本不值） |
| 样式 | CSS Modules + CSS Variables（`--pg-*` 令牌，`[data-theme]` 切换） | frontend-3d-stack.md 2.5 对比表：零运行时、原生双主题、直角 1px 描边零适配成本；脚手架已有 App.module.css | Tailwind 4 / vanilla-extract（为不存在的「大规模并行样式协作」引入构建层，负资产） |
| 内容数据 | TS 数据模块 + `satisfies` 收口（判别联合） | frontend-3d-stack.md 2.7：类型即文档、编译期校验、零解析成本；zod 4.6.7 仅用于素材导入脚本边界 | MDX/Contentlayer（Contentlayer 已弃用；条目是结构化数据不是散文流） |
| 站内搜索 | pagefind 1.6.0（构建后索引，`npx pagefind --source dist`） | frontend-3d-stack.md 2.7：唯一对中文开箱分词、索引不进 JS bundle | minisearch/fuse.js（中文分词自己做；fuse 按字符距离对中文不友好） |
| 字体 | `@fontsource-variable/noto-sans-sc`（正文）、`@fontsource/ma-shan-zheng`（手写标题，与隔壁项目同款保持系列视觉一致）、`@fontsource/bravura-text`（图鉴单符号，SMuFL 文本字体） | frontend-3d-stack.md 2.6 + music-fonts.md 三：全部 OFL-1.1；fontsource 按 unicode-range 分片按需加载；Bravura Text 零边距字形适合图鉴卡片直排 | lxgw-wenkai（55.9MB unpacked，无收益）；不依赖系统字体渲染 U+1D100 区（Windows 仅 Segoe UI Symbol 覆盖，music-fonts.md 一.5） |
| 校验 | zod 4.6.7（仅导入脚本边界） | frontend-3d-stack.md 2.7 | — |

开发工具链沿用脚手架（eslint 10 + typescript-eslint 8.74.0 + react-hooks 7.1.1 + react-refresh 0.5.8，stylelint 18 + stylelint-config-standard，vitest 5.1.2 + @testing-library/react 16.3.3 + jsdom 31，@playwright/test 1.65.2，husky/lint-staged/commitlint）；按定栈追加：`eslint-plugin-jsx-a11y 6.10.2`、`rollup-plugin-visualizer 7.3.0`（`analyze` 脚本）、`knip 6.52.0`、`@types/three 0.187.0`。

tsconfig 约定（frontend-3d-stack.md 2.4）：在现有基础上确认开启 `strict`、`noUncheckedIndexedAccess`、`verbatimModuleSyntax`、`noUnusedLocals`、`noUnusedParameters`、`moduleResolution: "bundler"`；不开 `exactOptionalPropertyTypes`。

部署：GitHub Pages 子路径 `/yiyixiangyin/`，GH Actions 自定义 workflow 构建（豁免每小时 10 次构建软限制，frontend-3d-stack.md 2.9）。

---

## 2. 目录规范

```
web/
├─ public/
│  ├─ scores/          # 笨鸥.musicxml、南京夜无电波讯号.musicxml、两份 .mid（内容组拷入）
│  ├─ audio/           # 上山岗.mp3（内容组拷入；ID3 无署名，页面不得虚构作者）
│  ├─ _headers         # 界面组
│  ├─ robots.txt       # 界面组
│  └─ 404.html         # 界面组（复制 index.html + 内联改写脚本防循环重定向）
├─ src/
│  ├─ notation/        # 【A】简谱 SVG 排版引擎（纯 TS，零 React 依赖）
│  │  ├─ model.ts      #   数据模型（JianpuScoreModel 等，§3.2）
│  │  ├─ layout.ts     #   排版器：小节流式布局、共同减时线分组（B4 规则）、避让
│  │  ├─ render.ts     #   SVG 生成器：每个语义记号一个 <g data-symbol=... data-idx=...>
│  │  └─ parse/        #   文本 DSL → model（参考 jianpu-ly / jpFun 语法）
│  ├─ types/
│  │  └─ notation.ts   # 【A】全站契约类型（§3 全部签名按此文件原样落地）
│  ├─ lib/
│  │  ├─ theory.ts     # 【A】tonal 封装
│  │  ├─ audio.ts      # 【A】AudioContext 单例 + 手势解锁 + smplr 封装 + lookahead 调度器
│  │  ├─ musicxml.ts   # 【A】fast-xml-parser：按小节号切片段、音符时间轴提取
│  │  └─ motion.ts     # 【D】motion variants 共享预设
│  ├─ hooks/
│  │  └─ useReducedMotion.ts   # 【D】
│  ├─ data/            # 【B】全部内容数据（纯 TS + satisfies，不 import React）
│  │  ├─ symbols/
│  │  │  ├─ staff/     #   五线谱符号全集（按分类拆分模块）
│  │  │  ├─ jianpu/    #   简谱符号全集
│  │  │  └─ index.ts   #   聚合 + 分类索引
│  │  ├─ pieces/       #   三首曲例分段导读数据
│  │  └─ lessons/      #   两条教学主线章节结构
│  ├─ components/
│  │  ├─ notation/     # 【A】JianpuScore.tsx / StaffExample.tsx / VexExample.tsx（各配 .module.css）
│  │  ├─ site/         # 【C】SiteChrome / BrandLogo / ThemeToggle / SiteFooter
│  │  ├─ ui/           # 【C】SymbolCard / CompareTable / SectionPage / Kicker 等通用件
│  │  ├─ hero/         # 【D】Hero3D（Canvas 懒加载 + demand + 降级）/ HeroFallback
│  │  └─ interactive/  # 【D】悬停识别谱表 / 简谱播放器面板 / 谱面游标联动
│  ├─ pages/           # 【C】8 个路由页（每页一 tsx + 一 module.css）
│  ├─ styles/
│  │  ├─ tokens.css    # 【C】--pg-* 全套令牌 + 三个音乐/手写字体 font-face
│  │  └─ global.css    # 【C】body/::selection/滚动条/scroll-padding-top/focus-visible 基线
│  ├─ App.tsx          # 【C】路由表 + 懒加载
│  ├─ main.tsx         # 【C】入口
│  └─ test/            # 脚手架已有（setup.ts），任何人不得改动
├─ e2e/                # 【C】页面级 e2e spec
└─ docs/
   ├─ ARCHITECTURE.md  # 本文件
   └─ research/        # 八份调研（只读）
```

目录规则：
- `src/notation/` 与 `src/data/` 内**禁止 import React**（引擎与数据保持纯 TS，便于 vitest 直测与复用）。
- 组件一律「一组件一目录内一个 tsx + 一个同命 module.css」，不建共享 styles 目录（令牌统一走 `tokens.css`）。
- 跨组 import 只允许向下引用类型与数据：`pages → components → (lib | data | types)`；`data/` 与 `notation/` 不 import 任何组件。

---

## 3. 关键接口契约（冻结签名）

> 全部落在 `src/types/notation.ts`（owner：引擎组）。引擎组第一个里程碑必须先交付此文件；
> 内容组、界面组、体验组照本节编码，**只 import，不得改写类型**。

### 3.1 图鉴条目 SymbolEntry

```ts
export type SymbolId = string; // kebab-case 英文，见 §6

export interface SymbolSource {
  title: string;   // 来源名，如「英文 Wikipedia: Clef (CC BY-SA 4.0)」
  url: string;
  note?: string;   // 引用说明，如「定义照译；Dolmetsch 第 21 课交叉」
}

export type SymbolKind =
  | 'clef' | 'staff' | 'note-value' | 'rest' | 'accidental' | 'key-signature'
  | 'time-signature' | 'articulation' | 'ornament' | 'dynamic' | 'tempo'
  | 'repeat' | 'pedal' | 'jianpu-specific' | 'other';

export type SymbolExample =
  | { system: 'vex'; spec: VexExampleSpec }      // staff: 'grand' 用
  | { system: 'jianpu'; spec: JianpuScoreModel } // staff: 'numbered' 用
  | { system: 'both'; vex: VexExampleSpec; jianpu: JianpuScoreModel }; // 对照条目

export interface SymbolEntry {
  readonly id: SymbolId;
  readonly kind: SymbolKind;
  readonly staff: 'numbered' | 'grand' | 'both';
  readonly nameZh: string;
  readonly nameEn?: string;
  readonly aliases?: string[];
  readonly category: string;            // 图鉴分类键（staff-symbols-pedagogy.md §二 分类表）
  readonly glyphSmufl?: string;         // SMuFL 字形名，如 'gClef'/'accidentalSharp'/'articStaccatoAbove'
                                        // （music-fonts.md §四速查表；tie/slur 无独立字形，只有 control* 控制字形）
  readonly summary: string;             // 定义（逐条标注出处等级）
  readonly playingEffect?: string;      // 演奏效果
  readonly example?: SymbolExample;     // 谱例数据
  readonly variantNotes?: string;       // 「异写」争议标注（如 简谱断音 ▽▼ vs 圆点、休止符延长两写法）
  readonly sources: SymbolSource[];     // ≥1 条；未经核实的条目不得出此字段之外杜撰出处
}
```

### 3.2 简谱数据模型（jianpu-rendering.md §三 数据结构照用）

```ts
// 一切时值以「四分音符 = 1」为单位的有理数表示（避免浮点误差）
export interface JianpuNote {
  kind: 'note';
  pitch: number;              // 相对音级 1-7
  octave: number;             // 相对中音的八度偏移：-2..+2（高低音点个数）
  accidental?: '#' | 'b' | 'n';
  duration: number;           // 四分=1；八分=0.5；附点四分=1.5
  dots: number;
  tuplet?: { n: number; groupIdx: number };  // 连音符：n=3 表三连音
  articulation?: ('staccato' | 'tenuto' | 'accent' | 'breath')[];
  lyric?: string;
}
export interface JianpuRest { kind: 'rest'; duration: number; dots: number; }

export type JianpuBarline =
  | 'single' | 'double' | 'end'
  | 'repeat-start' | 'repeat-end' | 'repeat-both';

export interface JianpuMeasure {
  items: (JianpuNote | JianpuRest)[];
  barline?: JianpuBarline;
}
export interface JianpuVoice { measures: JianpuMeasure[]; }

export interface JianpuScoreModel {
  keySignature: string;   // '1=C' | '1=bB' | '6=m' …（正式谱用字母+降号：1=bB）
  timeSignature: string;  // '4/4'
  tempo?: number;         // ♩= 数字
  voices: JianpuVoice[];
}
```

引擎渲染约定（jianpu-rendering.md §四 B1–B13 为实现规格，要点）：
- 基准标尺 = 音符数字高度（默认 24px），全部间距用相对比例（jianpurender 配置面做法）。
- 共同减时线：同拍内相邻短值音连成一横；拍边界/小节线/拍号变更/换行断开（jpFun grammar.md 自动连梁规则）。
- 断音用 ▼ 实心倒三角（B8：避免与高音点冲突——**本引擎圆点只用于八度点与附点**）。
- 临时变音记号生效判定四条件：小节内、同数字、同八度点、记号之后（B5）。
- 「中音 1 的绝对音高」做成配置项，默认 do = MIDI 60（B13 各来源不一致，引擎不写死）。
- 每个语义记号输出 `<g data-symbol="<kind>" data-idx="<序号>">`；`data-idx` 与 model 遍历序号一一对应，供 `onSymbolClick(idx)` 与 `highlight: Set<number>` 使用。

### 3.3 五线谱谱例规格（VexExampleSpec）

```ts
export interface VexNoteSpec {
  id: string;                    // 图鉴联动 id（kebab-case），Registry 注册 + data-id 落到 SVG 节点
  keys: string[];                // VexFlow keys：['c/4']；和弦多元素 ['c/4','e/4','g/4']
  duration: string;              // 'w'|'h'|'q'|'8'|'16'|'32'；休止加 'r'（'qr'）
  dots?: number;
  accidental?: 'n' | '#' | 'b' | '##' | 'bb';
  articulation?: string[];       // VexFlow articulation codes：'a.'（staccato）|'a-'（tenuto）|'a>'|'a^'
  ornament?: string[];           // VexFlow ornament codes：'tr' 等（ornament.ts 表）
  annotation?: string;           // 文字标注（力度/术语）
}

export interface VexExampleSpec {
  clef?: 'treble' | 'bass' | 'grand';   // grand = 大谱表（StaveConnector 花括线）
  keySignature?: string;                // tonal 格式：'C'|'G'|'F'|'Bb'…
  timeSignature?: string;               // '4/4' | 'C' | 'C|'
  notes: VexNoteSpec[];
  width?: number;                       // 缺省 420
}
```

### 3.4 组件 Props（三个谱面组件，owner：引擎组）

```tsx
// components/notation/JianpuScore.tsx
export interface JianpuScoreProps {
  score: JianpuScoreModel;
  onSymbolClick?(idx: number): void;      // idx = model 遍历序号
  highlight?: Set<number>;
  tempo?: number;                         // 覆盖 score.tempo
  playable?: boolean;                     // true 时点击发声（走 lib/audio.ts）
}
export function JianpuScore(props: JianpuScoreProps): JSX.Element;

// components/notation/StaffExample.tsx —— OSMD 封装
export interface StaffNoteInfo {
  pitchName: string;      // 'C4'（SPN）
  midi: number;
  measureNumber: number;
  timestampSec: number;   // 官方 iterator 时间提取式：RealValue * 4 * 60 / bpm（恒 BPM 假设）
}
export interface StaffExampleProps {
  xml: string;                      // MusicXML 片段（可由 lib/musicxml.ts sliceMeasures 产出）
  measures?: [number, number];      // 兜底二次裁切（含端点）
  onNoteClick?(note: StaffNoteInfo): void;  // 内部走 GetNearestNote
  play?: boolean;                   // true 时显示走带游标并按谱播放（smplr + lookahead）
}
export function StaffExample(props: StaffExampleProps): JSX.Element;

// components/notation/VexExample.tsx —— VexFlow 封装（手工精排谱例）
export interface VexExampleProps {
  spec: VexExampleSpec;
  highlightIds?: string[];
  onSymbolClick?(id: string): void;  // id = VexNoteSpec.id
}
export function VexExample(props: VexExampleProps): JSX.Element;
```

### 3.5 lib/audio.ts 对外 API（owner：引擎组；体验组界面层只调这个）

```ts
export function getAudioContext(): AudioContext;      // 全站单例；首次手势内 resume（MDN autoplay 规则）
export function unlockAudio(): Promise<void>;          // pointerdown/click/keydown 中调用一次
export function getPiano(): Promise<PianoLike>;        // smplr SplendidGrandPiano；notesToLoad 每 3-5 半音一个采样点
export interface PianoLike {
  start(note: { midi: number; time?: number; duration?: number; velocity?: number }): void;
  ready: Promise<void>;
}
export interface SchedulerHandle { stop(): void; }
export function scheduleNotes(
  notes: { midi: number; timeSec: number; durationSec: number }[],
  ctx: AudioContext,
  onCursor?: (idx: number) => void,   // rAF 比对 AudioContext.currentTime，驱动游标
): SchedulerHandle;                    // 25ms setInterval / 100ms lookahead
```

### 3.6 lib/musicxml.ts 对外 API

```ts
export function sliceMeasures(xml: string, from: number, to: number): string;
export function extractNoteTimeline(
  xml: string,
): { midi: number; measure: number; timeSec: number; durationSec: number }[];
// 时间轴换算规则（audio-playback.md 4.5）：时长秒 = duration/divisions × (60/bpm)；
// 附点 ×1.5、双附点 ×1.75；tie 合并同音高相邻音符；<sound tempo>/<metronome> 更新 BPM。
```

---

## 4. 主题令牌与全局样式（owner：界面组）

`src/styles/tokens.css` 照录参考站 `SiteChrome.module.css:7-38` 全套 `--pg-*`（亮 `.page` / 暗 `[data-theme='dark'] .page` 两块），并新增三个字体令牌与 font-face：

| 令牌 | 亮色 | 暗色 |
|---|---|---|
| `--pg-bg` | `#ebf1f4` | `#161c23` |
| `--pg-ink` | `#16283b` | `#e6edf2` |
| `--pg-sub` | `#5f8ba3` | `#93a7b6` |
| `--pg-accent` | `#2e9ccb` | `#66ccff` |
| `--pg-accent-deep` | `#1f6f9e` | `#3fa9dd` |
| `--pg-pop` | `#ff5c8a` | `#ff5c8a` |
| `--pg-card` | `#f8fbfd` | `#1e262e` |
| `--pg-line` | `#cfe2ee` | `#313c46` |
| `--pg-bub` | `rgba(102,204,255,.5)` | `rgba(102,204,255,.3)` |
| `--pg-font-hand` | `'Ma Shan Zheng', 'KaiTi', 'STKaiti', 'DFKai-SB', cursive`（标题/品牌） | 同 |
| `--pg-font-body` | `'Noto Sans SC Variable', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif` | 同 |
| `--pg-font-music` | `'Bravura Text', serif`（SMuFL 单符号展示；`font-display: block` 防图鉴闪替，music-fonts.md 4.3） | 同 |

配套全局（`global.css`）：`html { color-scheme: light dark; scroll-padding-top: <顶栏高度>; }`（WCAG 2.2 2.4.11）、`::selection` 背景 `#66ccff` 文字 `#0b2a45`、细条滚动条（亮 `#b7cfdd`/暗 `#3a4a58`）、`overflow-x: clip`、`:focus-visible` 基线描边、`body` 背景硬编码两主题色防加载闪底。

主题引导：`index.html` `<head>` 最前内联脚本（frontend-3d-stack.md 四.1 原文模式）：读 localStorage → 无则 `matchMedia('(prefers-color-scheme: dark)')` → 首帧前写 `document.documentElement.dataset.theme`；三态按钮 auto/light/dark 由 SiteChrome 的 ThemeToggle 实现，auto 订阅 matchMedia change，手动值存 localStorage key `'yiyixiangyin-theme'`，同步 `meta[name=theme-color]`（dark `#161c23` / light `#ebf1f4`）。

---

## 5. 路由表（owner：界面组，App.tsx）

| 路径 | 页面组件 | 标题 |
|---|---|---|
| `/` | `pages/HomePage` | 首页（3D 主视觉 + 栏目入口） |
| `/staff-symbols` | `pages/StaffSymbolsPage` | 五线谱符号图鉴 |
| `/jianpu-symbols` | `pages/JianpuSymbolsPage` | 简谱符号图鉴 |
| `/staff-tutorial` | `pages/StaffTutorialPage` | 五线谱识谱教程 |
| `/jianpu-tutorial` | `pages/JianpuTutorialPage` | 简谱识谱教程 |
| `/pieces` | `pages/PiecesPage` | 真实谱例导读 |
| `/cheatsheet` | `pages/CheatsheetPage` | 简谱↔五线谱对照速查 |
| `/about` | `pages/AboutPage` | 关于与许可 |

- `createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })`（= `/yiyixiangyin`）。
- 每路由 `React.lazy` + 单页 `<Suspense>`；3D 主视觉独立于所有路由 chunk（`components/hero/` 整体懒加载）。
- 每页唯一 `<title>` + description；`document.title` 由路由切换统一设置。
- `public/404.html`：复制 index.html 后**内联改写** module script 指向 `/yiyixiangyin/assets/...`（构建后路径）或改用相对引入，防止 404 回退时循环加载 `/yiyixiangyin/404.html` 自身。

---

## 6. id 与命名规范

- 图鉴条目 `id`：**kebab-case 英文**，五线谱符号用标准英文名（`g-clef`、`f-clef`、`staccato`、`fermata`、`accidental-sharp`、`rest-quarter`、`repeat-sign`、`pedal-line`…）；简谱专属条目前缀 `jianpu-`（`jianpu-dunyin`、`jianpu-dishidian`、`jianpu-zengshixian`、`jianpu-fanfu`…）。
- `VexNoteSpec.id` 与所在条目 id 同名或加后缀（`fermata`、`fermata-example-2`）。
- 分类键 `category`：`clefs` / `notes-and-rests` / `accidentals-and-keys` / `time-signatures` / `articulation` / `ornaments` / `dynamics-and-tempo` / `repeats-and-structure` / `piano-specific` / `jianpu-basics` / `jianpu-articulation` / `jianpu-ornament` / `jianpu-repeats`。
- 组件/文件命名：组件 PascalCase，其余 camelCase，CSS Modules 与组件同名；数据文件 kebab-case。
- Git 提交走 commitlint conventional（脚手架已配）。

---

## 7. 文件分配表（owner 唯一；同文件禁止两人写）

**共享文件约定：先建者拥有，后建者只 import。** 冲突高危文件（App.tsx、index.html、tokens.css、types/notation.ts）已按下表单主化；其余人只读引用。

| Owner | 模块 | 独占文件 |
|---|---|---|
| 施工员·引擎 | A 引擎 | `src/types/notation.ts`（§3 全量，第一里程碑交付）；`src/notation/model.ts`、`layout.ts`、`render.ts`、`parse/*.ts`；`src/components/notation/JianpuScore.tsx`(+css)、`StaffExample.tsx`(+css)、`VexExample.tsx`(+css)；`src/lib/theory.ts`、`audio.ts`、`musicxml.ts`；对应单测 `src/notation/__tests__/*`、`src/lib/__tests__/*` |
| 施工员·内容 | B 内容 | `src/data/symbols/staff/*.ts`、`src/data/symbols/jianpu/*.ts`、`src/data/symbols/index.ts`；`src/data/pieces/benou.ts`、`nanjing.ts`、`gaosiniao.ts`、`index.ts`；`src/data/lessons/staff-tutorial.ts`、`jianpu-tutorial.ts`、`index.ts`；`public/scores/*`、`public/audio/*`（素材拷贝）；数据单测 `src/data/__tests__/*` |
| 施工员·界面 | C 界面 | `src/App.tsx`、`src/main.tsx`、`index.html`、`src/styles/tokens.css`、`global.css`；`src/components/site/*`、`src/components/ui/*`（各含 css）；`src/pages/*.tsx`(+css) 8 组；`e2e/*.spec.ts`；`public/_headers`、`robots.txt`、`404.html`；`src/App.test.tsx` |
| 施工员·体验 | D 体验 | `src/components/hero/Hero3D.tsx`(+css)、`HeroFallback.tsx`；`src/components/interactive/HoverStaff.tsx`(+css)、`JianpuPlayerPanel.tsx`(+css)、`ScoreCursor.tsx`(+css)；`src/lib/motion.ts`；`src/hooks/useReducedMotion.ts` |

禁止越界的高危点：
- `App.tsx` 路由由界面组独占；体验组的 Hero3D 通过 `pages/HomePage` 被 import（界面组 → 体验组的唯一 import 点，接口即默认导出组件，props 见 §8）。
- `index.html` 只有界面组可改（主题引导脚本 + 字体预载）。
- 谁都不许改：`vite.config.ts`、`package.json`、`package-lock.json`、`tsconfig*.json`、`eslint.config.js`、`.stylelintrc.json`、`src/test/setup.ts`、`web/资料参考/**`、`docs/research/**`。
- `src/lib/` 下 theory/audio/musicxml（引擎）与 motion（体验）分文件共存，互不进入对方文件。

---

## 8. 跨组接口点（并行施工的对齐面）

1. **界面组 → 内容组**：`SymbolCard` 接 `entry: SymbolEntry`，按 `entry.staff`/`example.system` 选择渲染 `VexExample` 或 `JianpuScore`（两个组件直接 import 自 `components/notation/`）。
2. **界面组 → 体验组**：`HomePage` 懒加载 `components/hero` 默认导出：
   ```tsx
   export interface Hero3DProps { height?: string; reduced?: boolean }
   // reduced=true 渲染静帧；组件内部自带 ErrorBoundary → <HeroFallback/>（静态 SVG）
   ```
3. **体验组 → 引擎组**：`JianpuPlayerPanel` 用 `lib/audio.ts` 的 `getPiano/scheduleNotes`；`ScoreCursor` 消费 `scheduleNotes` 的 `onCursor` 回调。`HoverStaff` 用 `StaffExample` 的 `onNoteClick` + 自绘高亮层。
4. **界面组 → 引擎组**：`StaffExample` 的曲例 XML 由页面 fetch `public/scores/*.musicxml` 后调 `lib/musicxml.ts` 的 `sliceMeasures` 取片段传入；`onNoteClick` 回调直接展示 `StaffNoteInfo`。
5. **引擎组 → 内容组（仅类型）**：内容组 `import type { SymbolEntry } from '@/types/notation'` 并 `satisfies` 收口，不得改类型文件。
6. 路径别名：统一 `@/` → `src/`（由主控在 tsconfig/vite 配好，若尚未配则主控负责，施工员不得自行改配置）。

---

## 9. 设计禁令（参考项目 docs/design-rules.md 全文照录 + 本站适用说明）

### 9.1 严格禁止（九条，2026-11-07 定）

1. **荧光系列**——荧光色文字、图标、按钮用色；亮荧光感的 UI 用色同样禁止
2. **辉光系列**——text-shadow 发光等任何「亮起来」的效果
3. **光晕系列**——halo、box-shadow 光圈、环境光晕
4. **色彩混合渐变系列**——color-mix 渐变、多色渐变过渡
5. **AI 味道的边框与背景系列**——渐变描边、玻璃拟态、半透明浮层芯片底、悬浮小圆片等 AI 生成风俗套
6. **弧形**——大圆角胶囊/弧形按钮与容器（`border-radius: 999px` 一类）
7. **控件的背景填充**——按钮/标签的背景样式**全部禁止**：实色底、半透明底、描边底、胶囊底一律不行；按钮只能是浮在页面上的纯文字/图标
8. **任何 emoji**——界面文案、图标、favicon 全部不用；♪ ★ ↺ 等装饰符号也不用；图标只用纯色几何 SVG（原型的 ♩ 记号在谱面渲染内容中不受此条限制——它是教学内容本体，不是装饰）
9. **环形涟漪扩散**——同心圆环从中心向外扩散/呼吸的装饰效果一律禁止

**例外条款**：参考站入场动画文字光效是对其素材图的忠实还原；**本站没有对应素材，不得自设发光例外**（local-survey.md 2.10）。

### 9.2 控件写法规范

- 按钮/标签 = 纯文字（可配纯色几何 SVG 图标）+ **无背景 + 无边框 + 无圆角**
- 强调态只允许：文字亮度变化、波浪线/直线等文本装饰
- 需要容器感时：直角 + 1px 直线描边，禁止弧形
- 点缀色只用于版面上的扁平实色色块（构成用途），不用于控件

### 9.3 本站落实细则

- 顶栏导航按 9.2 重写纯文字导航（**不引入参考站 PillNav/StaggeredMenu 这类 ReactBits 组件**——胶囊、玻璃拟态、渐变高亮全部违例，local-survey.md 2.10）。
- 卡片标准模板：`border: 1px solid var(--pg-line); border-radius: 0; background: var(--pg-card);` hover 仅换 `border-color: var(--pg-accent)`。
- 圆角铁律：页面级容器 `border-radius: 0`；仅内容确需正圆时允许 `50%`。
- 流式字号：大标题 `clamp(44px, 6vw, 76px)` 一档、区块标题 `clamp(36px, 4.6vw, 60px)` 一档、正文 `clamp(13px, 1.5vw, 14.5px)` 一档、kicker `clamp(10px, 1.4dvh, 12px)` + letter-spacing `0.3em`。
- Stylelint 把禁令变成机器检查（frontend-3d-stack.md 四.3）：`border-radius` 禁非 0/50% 值、`background` 禁 linear/radial-gradient、`box-shadow` 禁光晕类值、`text-shadow` 全禁。

---

## 10. 质量门禁（合并前提，全绿才算完成）

1. **命令全绿**：`npm run typecheck` / `lint` / `lint:css` / `test` / `build` 在 `web/` 下全部通过（CI 与本地 pre-push 同口径）。
2. **体积预算**：`npm run analyze`（vite analyze 模式 + rollup-plugin-visualizer 产出 stats.html）——首屏入口 JS（gzip）**≤ 200 KB**；3D 主视觉懒加载 chunk（gzip）**≤ 700 KB** 另计不占首屏预算；字体与音频采样不计入 JS 预算。
3. **键盘可达**：每页所有可交互元素（导航、图鉴卡、谱面符号点击目标、播放控制）Tab 顺序合理且 `:focus-visible` 可见；谱面 `<g>` 交互目标补 `tabindex=0` + `role` + 键盘 Enter/Space 触发；移动端可点目标 ≥ 24×24 CSS px（WCAG 2.5.8）。
4. **reduced-motion 全覆盖**：所有 CSS 动画/transition、motion 编排、3D invalidate 循环在 `prefers-reduced-motion: reduce` 下停用或降级为淡入淡出/静帧（每个动效文件自带 media query，体验组提供 `useReducedMotion` 供 JS 侧使用）。
5. **内容纪律**（对应 §0.2）：数据条目 `sources` 字段非空；未核实事实以「待核」或删减处理；引用 Wikipedia 的条目在 `/about` 页统一署名 CC BY-SA 4.0。
6. **验收冒烟**（引擎组第一里程碑，staff-rendering.md §七.1）：jsdom 下 VexFlow/OSMD 渲染冒烟测试各 1 个，跑不过立即上报主控，不得静默绕过。

---

## 11. 施工顺序与里程碑约定

- **M0（引擎组，最先）**：交付 `src/types/notation.ts`（§3 原样）——其余三组可立即并行开写。
- **M1**：引擎组交付三组件空实现 + musicxml.ts / audio.ts；内容组交付 symbols 骨架（每分类 ≥2 条示范条目）；界面组交付 tokens + SiteChrome + App 路由骨架；体验组交付 HeroFallback + motion.ts。
- **M2**：全量内容填充、简谱引擎 B1–B13 规则落地、3D 主视觉、对照速查。
- **M3**：门禁全绿 + `404.html`/`_headers`/robots + 部署联调。
- 任何组发现自己需要改动他人文件：**停下来 escalate 给主控**，不得直接改。
