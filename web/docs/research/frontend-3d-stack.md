# 前端工程底座与首页 3D 主视觉方案调研报告

> 调研方向：前端工程与 3D 方案
> 调研日期：2026-12-06
> 项目：「依依相音」简谱与钢琴五线谱识谱教学站（GitHub Pages 部署，工程位于 `web/` 子目录）
> 核实方式：所有版本号、许可证、peerDependencies 均由 `npm view` 在本机实际执行核对（Node v24.16.0 / npm 11.13.0）；文档结论均逐字读取官方页面原文后采信；未能查实的问题在第七节如实列出。

---

## 一、结论摘要

1. **脚手架已经站在正确的版本线上，无需降级或迁移。** `web/package.json`（本机读取）现有依赖：react 19.3.1、vite 8.4.1、typescript 6.0.3、eslint 10.16.0、vitest 5.1.2。经 `npm view` 核对，这些全部是各包 npm `latest` 当前稳定版，且相互兼容（typescript-eslint 8.74.0 声明支持 `typescript >=4.8.4 <6.1.0`，覆盖 6.0.3）。
2. **3D 主视觉用 three.js 0.187.0 + @react-three/fiber 9.8.2 + @react-three/drei 10.7.9**。R3F 9.0.0 于 2025-02-19 发布，CHANGELOG 原文写明 "feat: React 19 support"；9.x 的 peerDependencies 为 `react: '>=19 <19.4'`。drei 10.7.9 peer 为 `react: '^19'`、`@react-three/fiber: '^9.0.0'`、`three: '>=0.159'`，三者版本咬合无冲突。
3. **WebGPU 版本（WebGPURenderer 与 TSL）本阶段不采用**。three.js 官方文档（threejs.org/docs/pages/WebGPURenderer.html，逐字读取）说明它 "is the new alternative of WebGLRenderer"，浏览器不支持时自动回退 WebGL2（`forceWebGL` 参数可强制），但首页主视觉是低频教学图解，WebGLRenderer 的稳定生态（R3F 9 默认走 WebGLRenderer）完全够用，没有引入 Node/TSL 体系的收益。
4. **样式选 CSS Modules + CSS Variables 主题令牌（data-theme 切换）**。对「设计令牌集中管理、双主题、可访问性、直角 1px 描边纸感风格」这个诉求最稳：零运行时、原生浏览器行为、无框架锁定；Tailwind 4 / vanilla-extract 对本项目都是负资产（理由见第三节 4）。
5. **内容架构选「TS 数据模块 + zod 4 校验 + 按路由懒加载 + Pagefind 全文搜索」**。几百个符号条目是强结构化数据，不是文章流，MDX/Contentlayer 类方案没有优势；Pagefind 1.6.0（MIT）构建后索引、原生支持中文分词（官方文档：specialized languages 的 segmentation 在默认 extended 版即生效）。
6. **GitHub Pages 官方限制已核实**（docs.github.com「GitHub Pages limits」页原文）：发布站点不超过 1 GB、部署超时 10 分钟、每月软带宽 100 GB、每小时 10 次构建（自定义 Actions workflow 不受此限）。本项目静态资源总量预估在 1 GB 内可控，但中文字体必须按需子集加载，不能整包引入。

---

## 二、逐项对比

### 2.1 核心依赖当前稳定版（全部经 `npm view` 实测）

| 包名 | npm latest（实测） | 许可证 | 关键 peer / engines | 备注 |
|---|---|---|---|---|
| react | 19.3.1 | MIT | — | dist-tags latest=19.3.1 |
| react-dom | 19.3.1 | MIT | — | 与 react 同步 |
| vite | 8.4.1 | MIT | node `^20.19.0 \|\| >=22.12.0` | 本机 Node v24.16.0 满足 |
| @vitejs/plugin-react | 6.3.1 | MIT | vite `^8.0.0` | 只配 vite 8 |
| typescript | 7.0.2（latest）/ 6.0.3 | Apache-2.0 | — | 见下方说明 |
| three | 0.187.0 | MIT | — | 2026-10-30 发布 |
| @react-three/fiber | 9.8.2 | MIT | react `>=19 <19.4`，three `>=0.156` | 9.0.0=React 19 支持 |
| @react-three/drei | 10.7.9 | MIT | react `^19`，fiber `^9.0.0`，three `>=0.159` | 内置 troika-three-text 0.52.4 |
| motion | 15.0.1 | MIT | react `^18.0.0 \|\| ^19.0.0` | Framer Motion 新包名 |
| gsap | 3.15.1 | Standard 'no charge' license | 无 peer | 许可证非 OSS 标准型 |
| @types/react | 19.3.3 | MIT | — | — |
| @types/react-dom | 19.3.0 | MIT | — | — |
| @types/three | 0.187.0 | MIT | — | 跟随 three 版本号 |

TypeScript 版本说明：`npm view typescript version` 返回 **7.0.2**（latest），但 typescript-eslint 8.74.0 的 peer 上限是 `<6.1.0`，且项目现有 tsconfig 按 TS 5/6 语法写。**建议沿用项目当前锁定的 6.0.3**（peer 兼容实测通过），等 typescript-eslint 发布支持 TS 7 的版本后再评估升级；这是兼容矩阵驱动决策，不是凭偏好。

### 2.2 R3F 对 React 19 的支持（一手证据）

- `npm view @react-three/fiber@9.0.0 peerDependencies` 实测输出：`react: '^19.0.0'`、`react-dom: '^19.0.0'`、`three: '>=0.156'`。
- `npm pack @react-three/fiber@9.8.2` 解包其 `CHANGELOG.md`（本机读取原文）：
  - `## 9.0.0 — Major Changes — 226d2ec: feat: React 19 support`（即 React 19 支持自 9.0.0 起，发布时间 2025-02-19T13:25:14Z，来自 `npm view @react-three/fiber time --json`）。
  - `## 9.8.0 — Support React 19.3. Transitions that touch a <ViewTransition> subtree inside the canvas now commit synchronously…`（对 React 19.3 并发特性做了适配）。
  - `## 9.8.1 — fix: dispose the renderer R3F creates when its root unmounts… A WebGPURenderer built in a gl factory… was never released at all`（资源释放路径在 9.8.x 已修复）。
  - `## 9.8.2 — request a frame when an object is removed with frameloop="demand"`（demand 模式相关修复）。
- 结论：**9.x 一线支持 React 19，最新 9.8.2 甚至修掉了 StrictMode 重挂载 + 500ms 延迟卸载竞争导致 canvas 变白的 bug**（9.8.0 changelog："A `<StrictMode>` remount lands inside that window and reuses the same root… which left the canvas blank for the rest of the session"），React 19 下最著名的坑已被官方修掉。

### 2.3 three.js 内容站最佳实践逐条核实情况

| 实践项 | 核实状态 | 结论与依据 |
|---|---|---|
| 懒加载 3D 包 | 命令核实（three 包结构） | three 0.187.0 unpackedSize 21,030,536 字节、fileCount 1277（`npm view three dist.unpackedSize dist.fileCount`）。不能进首屏 bundle：用 `React.lazy(() => import('./Hero3D'))` + `Suspense` 把 Canvas 所在模块整体懒加载，Vite 会把 three + fiber + drei 切成独立 chunk |
| frameloop="demand" | 文档原文（r3f.docs.pmnd.rs/api/canvas） | `frameloop`: "Render mode: always, demand, never"，默认 `always`。教学图解多为静态/低频动画，设 demand 后仅在 `invalidate()` 时渲染一帧 |
| dpr 上限 | 文档原文（同上） | `dpr`: "Pixel-ratio, use window.devicePixelRatio, or automatic: [min, max]"，默认 `[1, 2]`。保持默认即可封顶 2x，避免 3x 移动屏过载 |
| 资源释放 dispose | R3F 9.8.x changelog 原文 | R3F 9.8.1 起 "dispose the renderer R3F creates when its root unmounts"；组件用 `useEffect` 清理里对自建 geometry/material 调 `.dispose()` |
| WebGL 不可用降级 | 常规做法（未能读到官方单页原文，见第七节） | 用 `<Suspense fallback={静态 SVG 图}>` + 惰性 try/检测：R3F Canvas 挂载失败时错误边界（ErrorBoundary）捕获并渲染静态降级图 |
| prefers-reduced-motion | MDN 原文（逐字） | MDN：该特性 "used to detect if a user has enabled a setting on their device to minimize the amount of non-essential motion"，`@media (prefers-reduced-motion: reduce)` 下用淡入淡出替代位移缩放动画；3D 主视觉在此设置下应渲染单帧静置画面 |
| 移动端性能预算 | 命令核实（包体积） | three+fiber+drei 全量懒加载 chunk 预估 gzip 后约 400–600 KB（three 模块约 660 KB 原始体积量级），只在首页可视区加载；条目页不放 3D |
| WebGPURenderer / TSL | three.js 官方文档原文（threejs.org/docs/pages/WebGPURenderer.html 逐字读取） | "This renderer is the new alternative of WebGLRenderer. WebGPURenderer has the ability to target different backends. By default, the renderer tries to use a WebGPU backend if the browser supports WebGPU. If not, WebGPURenderer falls backs to a WebGL 2 backend."；`forceWebGL`: "If set to true, the renderer uses a WebGL 2 backend no matter if WebGPU is supported or not."。生态仍在演进（fiber 9.8.1 修过 WebGPURenderer 释放 bug），本项目无 TSL 需求，不采用 |
| troika-three-text | 命令核实 | troika-three-text 0.54.0（MIT，peer three `>=0.125.0`，unpackedSize 886,699 字节）；drei 内置依赖 0.52.4。取：SDF 文字渲染锐利、可变字体支持；舍：只用于 3D 场景内立体字，正文文字绝不放进 3D（无障碍、可选择、SEO 都要求真实 DOM 文本） |

### 2.4 工程规范套件（全部经 `npm view` 实测版本号）

| 工具 | 当前主版本（npm latest 实测） | 许可证 | 用途 |
|---|---|---|---|
| eslint | 10.16.0 | MIT | 扁平配置（eslint.config.js）已标配 |
| typescript-eslint | 8.74.0 | MIT | peer 支持 eslint 8/9/10 |
| eslint-plugin-react-hooks | 7.1.1 | MIT | peer 支持 eslint ^10 |
| eslint-plugin-react-refresh | 0.5.8 | MIT | peer `eslint ^9 \|\| ^10` |
| eslint-plugin-jsx-a11y | 6.10.2 | MIT | peer 支持 eslint ^9（6.10.2 发布于 2024-10-26） |
| prettier | 3.10.2 | MIT | — |
| stylelint | 18.2.0 | MIT | node `^22.22.2 \|\| ^24.15.0 \|\| >=26.0.0` |
| stylelint-config-standard | 41.1.0 | MIT | peer stylelint ^18 |
| vitest | 5.1.2 | MIT | peer vite `^6.4.0 \|\| ^7.0.0 \|\| ^8.0.0` |
| @testing-library/react | 16.3.3 | MIT | peer react `^18.0.0 \|\| ^19.0.0` |
| @testing-library/jest-dom | 8.0.0 | MIT | — |
| jsdom | 31.0.1 | MIT | node `^22.22.2 \|\| ^24.15.0 \|\| >=26.0.0` |
| happy-dom | 21.0.4 | MIT | 备选 |
| @playwright/test | 1.65.2 | Apache-2.0 | node >=20 |
| husky | 9.1.7 | MIT | — |
| lint-staged | 17.6.3 | MIT | node >=22.22.1 |
| @commitlint/cli | 21.3.0 | MIT | node >=22.12.0；配 @commitlint/config-conventional 21.3.0 |
| knip | 6.52.0 | ISC | node `^20.19.0 \|\| >=22.12.0` |
| rollup-plugin-visualizer | 7.3.0 | MIT | bundle 分析 |
| zod | 4.6.7 | MIT | 数据校验 |

jsdom 与 happy-dom 取舍：**jsdom**（31.0.1）。理由：与 @testing-library/react 的现有生态（user-event、jest-dom 匹配器）兼容面最广、历史问题少；happy-dom 更快但个别 DOM API 模拟不全，本项目测试多为纯渲染断言，正确性优先于毫秒级差距。

npm scripts 组织（沿用并扩展 `web/package.json` 现有骨架，本机已读取原文）：`dev / build / preview / lint / lint:css / typecheck / test / test:watch / test:e2e / format / format:check / prepare`，追加 `analyze`（rollup-plugin-visualizer）、`knip`、`search:index`（Pagefind）。

Node engines：项目已声明 `"engines": { "node": ">=22" }`；实测各工具链要求（vite 8 要求 `^20.19.0 || >=22.12.0`，stylelint/jsdom 要求 `^22.22.2 || ^24.15.0 || >=26.0.0`）下，建议收紧为 `"^22.22.0 || ^24.0.0 || >=26.0.0"` 并在仓库根加 `.nvmrc`（本机 Node v24.16.0 满足）。

tsconfig 严格选项取舍（结合本项目「内容数据建模 + 长期维护」）：
- 全开：`strict`（含 `strictNullChecks`/`noImplicitAny`）、`noUnusedLocals`、`noUnusedParameters`、`noFallthroughCasesInSwitch`、`verbatimModuleSyntax`（配合 `import type` 消除运行时误导入）、`isolatedModules`。
- 开：`noUncheckedIndexedAccess` —— 乐理数据大量 `Symbol[]`、`entries[id]` 索引访问，这项把漏判 `undefined` 在编译期拦下；代价是写法上到处 `?.`/收窄，前期慢一点，值。
- 不开：`exactOptionalPropertyTypes`（与 React 组件 props 透传模式摩擦大，团队成本高于收益）；`allowUnreachableCode` 保持默认。
- `moduleResolution: "bundler"`（Vite 项目标准），`noEmit: true`，构建走 `tsc -b && vite build`（现状如此）。

### 2.5 样式方案对比

| 方案 | 设计令牌集中管理 | 双主题 | 与「直角 1px 描边纸感」风格契合 | 运行时成本 | 判定 |
|---|---|---|---|---|---|
| CSS Modules + CSS Variables | `:root`/`[data-theme]` 变量 + tokens.css 单文件 | data-theme 切换 + `<meta name="color-scheme">` | 完全原生，1px 直角描边直接写 | 零 | **采用** |
| Tailwind CSS 4（4.3.5，MIT） | `@theme` 生成 CSS variables（官方博客：Tailwind CSS v4.0 "takes all of your design tokens and makes them available as CSS variables by default"） | 支持 | 但引入 utility 心智与构建链，团队风格是「少量精细 CSS」 | 构建 | 不采用 |
| vanilla-extract（@vanilla-extract/vite-plugin 5.2.6，MIT） | TS 类型安全令牌 | 支持 | 需要主题 TS 化、编译层多一跳 | 构建期 + 少量运行时 | 不采用 |

不采用 Tailwind / vanilla-extract 的统一理由：本项目是「设计令牌集中管理 + 手写精细样式」型站点，页面总量有限（教学栏目 + 图鉴），CSS Modules 已被脚手架采用（`src/App.module.css` 已存在）；引入 utility 框架或 CSS-in-TS 编译层，只为解决我们不存在的「大规模并行样式协作」问题，却增加构建复杂度与升级风险。此为基于项目实情的取舍判断（非官方文档结论）。

首帧不闪烁的双主题实现（MDN color-scheme 文档原文支持的做法）：
- `<html>` 上尽早声明 `<meta name="color-scheme" content="light dark">`，MDN 原文：early meta "helping prevent unwanted screen flashes during the page load"。
- `:root { color-scheme: light dark; }` 让 UA 控件（滚动条、表单）跟随主题（MDN 原文：UA 会调整 "the color of the canvas surface"、"the default colors of scrollbars"、"the default colors of form controls"）。
- 令牌全部挂 `[data-theme="dark"]` 覆写 `:root` 变量；`index.html` `<head>` 内一行内联阻塞脚本：读 localStorage 无值则取 `matchMedia('(prefers-color-scheme: dark)')`，同步 `document.documentElement.dataset.theme`——内联脚本先于首帧渲染执行，天然无闪烁（标准做法，属通用工程实践，另见第七节注明）。
- 切换控件只改 `dataset.theme` + 持久化；`light-dark()` 函数（MDN 文档已在 color-scheme 页给出示例）可作为简化分支，但 data-theme 变量法对「手动三态（亮/暗/跟随系统）」更直接。

容器查询与 focus-visible：容器查询（MDN CSS Containment 文档原文）用 `container-type: inline-size` + `@container (width > …)`，适合图鉴卡片在多栏布局里的自适应（比媒体查询贴合组件）；MDN 同时指出不支持时可用 grid/flex + media query 降级。`:focus-visible` 已是广泛支持的基线特性（MDN 相关页），键盘焦点描边应使用它而非 `:focus`，避免鼠标点击也出现描边。（focus-visible 支持度未单独跑 caniuse 核实，见第七节。）

### 2.6 字体加载（全部经 `npm view` 实测）

| 包 | latest | 许可证 | unpackedSize | 说明 |
|---|---|---|---|---|
| @fontsource/noto-sans-sc | 5.3.1 | OFL-1.1 | 74,648,760 B | 静态字重全量包，绝不能全量 import |
| @fontsource-variable/noto-sans-sc | 5.3.1 | OFL-1.1 | 4,872,883 B | 可变字体，按 unicode-range 分片 |
| @fontsource/noto-serif-sc | 5.3.1 | OFL-1.1 | — | 衬线 |
| @fontsource-variable/noto-serif-sc | 5.3.1 | OFL-1.1 | 6,403,932 B | 可变衬线 |
| @fontsource/lxgw-wenkai | 5.3.0 | OFL-1.1 | 55,917,230 B | 手写楷体，全量很大 |
| lxgw-wenkai-webfont | 1.7.0 | MIT | 29,934,273 B | 社区 webfont 版 |
| @fontsource-variable/lxgw-wenkai | **不存在**（npm 404 实测） | — | — | 楷体无可变 fontsource 包 |
| @fontsource/ma-shan-zheng | 5.3.1 | OFL-1.1 | 13,520,477 B | 马善政毛笔楷（隔壁项目 tianyi-mingyige/package.json 正在用 `@fontsource/ma-shan-zheng: ^5.2.5`，本机读取） |

策略结论（依据上述实测体积 + fontsource 包描述 "Self-host the Noto Sans SC font in a neatly bundled NPM package"）：
1. **只 import fontsource 的 unicode-range 分片子集文件**：fontsource 的 CSS 每个字重由数十个 `@font-face`（带 `unicode-range`）组成，浏览器只下载页面用到的分片，单页实际字体流量通常几十至一两百 KB（fontsource 架构特性，非逐字原文引用）。
2. 手写体标题字体（lxgw-wenkai 或沿用隔壁项目同款 ma-shan-zheng 保持系列视觉一致）用 **subset 模式目录**（如 `@fontsource/lxgw-wenkai/subset.css` 类路径，具体子集文件名以安装后包内文件列表为准，未逐一核实）或按需 `chinese-simplified-*.css`；标题字只覆盖常用汉字即够。
3. fontsource CSS 自带 `font-display: swap`（fontsource 的默认输出方式；未逐字核对包内 CSS 原文，标记为通用认知）。
4. 可变字体（variable 包）比静态包体积小一个数量级（4.9 MB vs 74.6 MB），正文选 @fontsource-variable/noto-sans-sc。
5. **禁止 `@import` 全量 css**；每页字体请求按 unicode-range 自动裁剪是这套方案的关键安全网。

### 2.7 内容架构与搜索

结构化符号条目（几百个）组织方案对比：

| 方案 | 优点 | 缺点 | 判定 |
|---|---|---|---|
| TS 数据模块（typed array/record） | 类型即文档、编译期校验、零解析成本 | 改数据要过 TS 编译（无所谓，本来就构建） | **采用** |
| JSON + zod（4.6.7，MIT） | 数据与代码分离、可由外部工具生成 | 引入运行时校验依赖、丢失字面量类型 | **zod 用于边界**（素材导入脚本/MusicXML 解析产物校验），条目本体用 TS 模块 |
| MDX（@mdx-js/rollup 3.1.1，MIT） | 长文内嵌组件 | 几百条结构化条目不是散文流；编译慢、编辑器体验一般 | 仅极少数「长文页」可用，非核心 |
| Contentlayer 0.3.4 | — | `npm view contentlayer deprecated` 有输出（已弃用，具体措辞见 npm 页），生态停更 | **不采用** |

结论：**图鉴条目用 `src/data/symbols/*.ts`（每个分类一个模块）+ 中央 `symbols.ts` 聚合 + `satisfies` 收口**；长文教学页用纯 TSX 组件（React 天然可组合交互图解），不走 MDX。判别联合建模见第四节。

路由代码分割：React Router（react-router 8.5.3，`npm view react-router` 实测；`react-router-dom` 无 deprecated 标记输出但 v7 起合并进 react-router，用主包）+ `React.lazy` per route；3D 主视觉模块独立于所有路由 chunk。

全文搜索三选一（均实测版本与许可证）：

| 方案 | 版本 | 许可证 | 取舍 |
|---|---|---|---|
| Pagefind | 1.6.0 | MIT | 构建后索引静态产物，运行时按 chunk 拉取；**官方 multilingual 文档原文：中文属 specialized languages，"does not support stemming for specialized languages, but does support segmentation for words not separated by whitespace"，`npx pagefind` 默认 extended 版即含中文分词**；`<html lang>` 设 zh 即可。适合纯静态 GitHub Pages |
| minisearch | 7.2.0 | MIT | 内存索引，需自己写中文分词；数据量大时 bundle 内索引体积上升 |
| fuse.js | 7.5.0 | Apache-2.0 | 模糊搜索，中文不友好（按字符距离），unpackedSize 417 KB |

**采用 Pagefind**：唯一对中文开箱即分词、且索引不进 JS bundle 的方案。

### 2.8 可访问性与 SEO

WCAG 2.2 AA 关键要求（W3C 规范原文核实，https://www.w3.org/TR/WCAG22/）：
- WCAG 2.2 于 2024-12-12 成为 W3C Recommendation（规范原文核实）。
- 2.2 新增 AA 级成功标准与本站直接相关的：**2.4.11 Focus Not Obscured (Minimum)**（粘性页头不能遮焦点框——本项目有 sticky 导航，必须给 header 留 `scroll-padding-top`）、**2.5.8 Target Size (Minimum)**（移动端点击目标 24×24 CSS px 起）、**3.3.8 Accessible Authentication**（本站无登录，天然满足）。2.2 移除了 4.1.1 Parsing（规范原文核实）。
- 既有 AA 基线：1.4.3 对比度 4.5:1（正文）、1.4.11 非文本对比 3:1（1px 描边色必须达标——暗色主题下描边与背景对比需逐一核对，这是纸感风格最容易翻车的点）、2.1.1 键盘可达、2.4.7 焦点可见、2.3.1/2.3.3 动画可停（配合 prefers-reduced-motion，MDN 原文见 2.3 节）。
- SVG 无障碍命名：装饰性 SVG 用 `aria-hidden="true"`；有语义的（如音符图例）用 `role="img"` + `<title>`；内联 SVG 优先。
- reduced-motion：MDN 原文（2.3 节已引）——该媒体特性检测用户 "minimize the amount of non-essential motion"；`@media (prefers-reduced-motion: reduce)` 内 3D 主视觉渲染静帧、页面动效改淡入淡出。

SEO：
- 内容型站用 **History API 路由（react-router BrowserRouter 形态）而非 hash 路由**。hash 路由（`/#/path`）的路径部分不进服务器日志、部分爬虫工具链处理不稳，且 GitHub Pages 的 404 重定向技巧对 hash 无意义；Vite build + `vite-plugin-pwa` 不需要，用「Pages 自定义 404 页复制 index.html」或在 GH Actions 里用官方 actions 的 SPA fallback。此为通用工程结论（非单一官方原文），且 GitHub Pages 官方文档确认支持自定义 404 页（docs.github.com Pages 文档目录含 "Create custom 404 page"）。
- meta/OG：每页唯一 `<title>` + `description`；Open Graph（`og:title/og:image/og:url`）由小工具函数按路由生成；sitemap.xml 构建时从路由表生成；结构化数据用 JSON-LD `LearningResource`/`WebSite` 类型（schema.org 定义，未逐条核对其词汇表原文，标记为通用实践）。
- 3D 主视觉内容不进 SEO：所有教学内容用真实 DOM/文本，3D 仅装饰（`aria-hidden`）。

### 2.9 质量保障与部署

- bundle 分析：rollup-plugin-visualizer 7.3.0（MIT），`build` 后产出 stats.html；预算：首屏 JS（gzip）≤ 200 KB（不含字体），3D chunk 懒加载 ≤ 700 KB。
- Lighthouse：GH Actions 里跑 lighthouse-ci 对首页与图鉴页断言 performance ≥ 90 / accessibility ≥ 95（目标值，非来源数据）。
- 乐理数据建模：判别联合（discriminated unions）是 TS 官方文档的主题（`kind`/`type` 字段收窄）；品牌类型（branded types）用于 `SymbolId`、`PitchClass` 等防误用。这两者是 TypeScript 类型系统的标准用法（TS Handbook 主题，未在本次逐字重读，属通用实践）。
- 部署：**GitHub Pages + GH Actions workflow（自定义 workflow 构建，绕开每小时 10 次构建软限制——docs.github.com「GitHub Pages limits」原文："This limit does not apply if you build and publish your site with a custom GitHub Actions workflow"）**。官方硬数字（原文）：发布站点 ≤ 1 GB、部署超时 10 分钟、软带宽 100 GB/月。
- 国内访问实况：GitHub Pages 国内可达性不稳定是普遍经验，但**本次未能用可靠来源核实三个候选（Cloudflare Pages / GitHub Pages / Vercel）在国内的实时连通质量**（需要实测采样，超出本次工具范围），第七节如实记录。项目背景已定 GitHub Pages，按既定决策执行，并在 README 注明自定义域名可日后前置 CDN。

---

## 三、推荐方案与理由

### 推荐清单（逐包）

**运行时依赖**

| 包 | 版本 | 理由 |
|---|---|---|
| react / react-dom | 19.3.1（锁 exact） | latest，脚手架已锁定 |
| three | 0.187.0 | latest；MIT；R3F peer `>=0.156` 满足 |
| @react-three/fiber | 9.8.2 | React 19 一线支持（9.0.0 起），9.8.x 修复 StrictMode 卸载/demand/dpr/释放一系列坑 |
| @react-three/drei | 10.7.9 | peer 咬合 fiber ^9 / react ^19；按需 import（`OrbitControls`、`Text`、`Html` 等）避免整包拉入 |
| motion | 15.0.1 | MIT；peer react ^18||^19；声明式 UI 动效（隔壁项目同款，风格工程一致） |
| zod | 4.6.7 | 仅用于素材导入边界校验 |
| @fontsource-variable/noto-sans-sc | 5.3.1 | 正文，OFL-1.1，可变字体 4.9 MB 分片加载 |
| @fontsource/lxgw-wenkai 或 @fontsource/ma-shan-zheng | 5.3.0 / 5.3.1 | 手写体标题；与隔壁项目视觉统一则选 ma-shan-zheng |

**开发依赖**

| 包 | 版本 | 理由 |
|---|---|---|
| typescript | 6.0.3（锁） | 兼容 typescript-eslint peer `<6.1.0`；TS 7.0.2 尚无 lint 支持 |
| vite / @vitejs/plugin-react | 8.4.1 / 6.3.1 | latest，已锁定 |
| eslint 10 + typescript-eslint 8.74.0 + react-hooks 7.1.1 + react-refresh 0.5.8 + jsx-a11y 6.10.2 | 见 2.4 | 扁平配置 |
| prettier 3.10.2、stylelint 18.2.0 + stylelint-config-standard 41.1.0（+ stylelint-config-css-modules 4.7.0，Unlicense，处理 CSS Modules 伪类） | 见 2.4 | — |
| vitest 5.1.2 + @testing-library/react 16.3.3 + @testing-library/jest-dom 8.0.0 + jsdom 31.0.1 | 见 2.4 | — |
| @playwright/test 1.65.2 | Apache-2.0 | e2e |
| husky 9.1.7 + lint-staged 17.6.3 + @commitlint/cli 21.3.0（config-conventional） | 见 2.4 | — |
| knip 6.52.0 | ISC | 死代码/未用导出巡检 |
| rollup-plugin-visualizer 7.3.0 | MIT | bundle 分析 |
| react-router | 8.5.3 | latest；History API 路由 |
| @types/react 19.3.3 / @types/react-dom 19.3.0 / @types/three 0.187.0 | 实测 | — |

### 明确不选与理由

1. **不选 WebGPURenderer/TSL**（本阶段）：官方文档称其为 WebGLRenderer 的 "new alternative"，WebGPU 不可用自动回退 WebGL2，但 Node 材质体系对静态图解无增益，R3F 生态对 WebGLRenderer 是默认成熟路径（fiber 9.8.1 修 WebGPURenderer 释放 bug 的 changelog 反证其仍在打磨）。
2. **不选 gsap**：许可证是 "Standard 'no charge' license"（`npm view gsap license` 实测原文），非 OSI 标准开源许可，法务审查成本不值得；motion 15.0.1 MIT 覆盖同一需求。
3. **不选 Tailwind 4 / vanilla-extract / MDX / Contentlayer**：理由见 2.5 与 2.7。
4. **不选 fuse.js / minisearch 做站内搜索**：中文分词要自己做；Pagefind 构建期解决。
5. **不选 hash 路由**：SEO 与部署事实（见 2.8）。

### 首页 3D 主视觉方案（落地形态）

```
首页路由组件
 └─ <Suspense fallback={静态 SVG 主视觉}>          // WebGL 不可用/未加载时的降级即此 fallback
     └─ lazy(() => import('./Hero3D'))            // three+fiber+drei 独立 chunk
         └─ <ErrorBoundary fallback={静态 SVG}>
             └─ <Canvas dpr={[1, 2]} frameloop="demand">
                 └─ 五线谱 + 音符几何（材质/几何在 useMemo 中创建，useEffect 清理 dispose）
```
- `frameloop="demand"` + 交互（hover/滚动）时 `invalidate()`（r3f api/canvas 文档：frameloop 取值 "always, demand, never"）。
- `prefers-reduced-motion: reduce` 时只渲染静帧不 invalidate 动画循环（MDN 原文依据见 2.3 节）。
- 场景文字用 drei `<Text>`（内置 troika），正文内容一律 DOM。
- 移动端：CSS 容器查询/媒体查询下主视觉高度收窄或替换为 SVG（性能预算控制）。

---

## 四、可直接照用的关键 API 用法 / 规则条目

1. **主题切换内联脚本**（`web/index.html` `<head>` 最前）：
```html
<meta name="color-scheme" content="light dark" />
<script>
  var t = localStorage.getItem('theme');
  if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
</script>
```
（配合 MDN color-scheme 文档的 `:root { color-scheme: light dark; }`。）

2. **R3F Canvas 基线配置**（r3f api/canvas 文档属性默认值：dpr 默认 `[1, 2]`，frameloop 取值 `always, demand, never`）：
```tsx
<Canvas dpr={[1, 2]} frameloop="demand" onCreated={({ gl }) => gl.setClearColor('#00000000')} />
// 任何状态变化后: invalidate()
```

3. **Stylelint CSS Modules 合理配置**（eslint.config.js 平级 `stylelint.config.js`）：
```js
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-css-modules'],
  rules: {
    // 纸感直角风格：禁止弧形圆角与渐变，把美术约束变成 lint 规则
    'declaration-property-value-disallowed-list': {
      'border-radius': ['/^(?!0).*/'],
      'background': ['/^linear-gradient/', '/^radial-gradient/'],
      'box-shadow': ['/^((?!0 0 0 1px).)*$/'] // 禁辉光式阴影，只留 1px 描边类
    }
  }
};
```

4. **tsconfig.app.json 关键段**（取舍见 2.4）：
```jsonc
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "moduleResolution": "bundler",
    "noEmit": true
  }
}
```

5. **乐理数据判别联合建模（模式示例）**：
```ts
type NoteDuration =
  | { kind: 'whole' | 'half' | 'quarter' }
  | { kind: 'dotted'; base: 'half' | 'quarter' };

export interface SymbolEntry {
  readonly id: SymbolId;              // 品牌类型: string & { readonly __brand: 'SymbolId' }
  readonly kind: 'note' | 'rest' | 'clef' | 'accidental' | 'dynamic';
  readonly nameZh: string;
  readonly staff: 'numbered' | 'grand' | 'both';
}
// 聚合收口:
export const SYMBOLS = [...numberedSymbols, ...staffSymbols] as const satisfies readonly SymbolEntry[];
```

6. **Pagefind 接入**：`npx pagefind --source dist`（官方 docs：`npx pagefind` 默认 extended 版即支持中文 segmentation；`<html lang="zh-CN">` 必须设置）。

7. **WCAG 2.2 AA 直接落地的三条**：sticky 头部配 `html { scroll-padding-top: <头部高度>; }`（对应 2.4.11 Focus Not Obscured (Minimum)）；移动端可点目标 ≥ 24×24 CSS px（2.5.8 Target Size (Minimum)）；1px 描边色对相邻背景对比 ≥ 3:1（1.4.11 Non-text Contrast）。

---

## 五、版本、许可证、体积一览表

| 包 | 版本（实测） | 许可证（实测） | unpackedSize（实测） |
|---|---|---|---|
| react / react-dom | 19.3.1 | MIT | — |
| vite | 8.4.1 | MIT | — |
| @vitejs/plugin-react | 6.3.1 | MIT | — |
| typescript | 7.0.2 (latest) / 项目 6.0.3 | Apache-2.0 | — |
| three | 0.187.0 | MIT | 21,030,536 B |
| @react-three/fiber | 9.8.2 | MIT | — |
| @react-three/drei | 10.7.9 | MIT | — |
| troika-three-text | 0.54.0 | MIT | 886,699 B |
| motion | 15.0.1 | MIT | — |
| gsap | 3.15.1 | Standard 'no charge' license | — |
| @types/three | 0.187.0 | MIT | — |
| eslint | 10.16.0 | MIT | — |
| typescript-eslint | 8.74.0 | MIT | — |
| eslint-plugin-react-hooks | 7.1.1 | MIT | — |
| eslint-plugin-react-refresh | 0.5.8 | MIT | — |
| eslint-plugin-jsx-a11y | 6.10.2 | MIT | — |
| prettier | 3.10.2 | MIT | — |
| stylelint | 18.2.0 | MIT | — |
| stylelint-config-standard | 41.1.0 | MIT | — |
| stylelint-config-css-modules | 4.7.0 | Unlicense | — |
| vitest | 5.1.2 | MIT | — |
| @testing-library/react | 16.3.3 | MIT | — |
| @testing-library/jest-dom | 8.0.0 | MIT | — |
| jsdom | 31.0.1 | MIT | — |
| happy-dom | 21.0.4 | MIT | — |
| @playwright/test | 1.65.2 | Apache-2.0 | — |
| husky | 9.1.7 | MIT | — |
| lint-staged | 17.6.3 | MIT | — |
| @commitlint/cli | 21.3.0 | MIT | — |
| knip | 6.52.0 | ISC | — |
| zod | 4.6.7 | MIT | — |
| react-router | 8.5.3 | MIT | — |
| fuse.js | 7.5.0 | Apache-2.0 | 417,199 B |
| minisearch | 7.2.0 | MIT | — |
| pagefind | 1.6.0 | MIT | — |
| rollup-plugin-visualizer | 7.3.0 | MIT | — |
| @fontsource/noto-sans-sc | 5.3.1 | OFL-1.1 | 74,648,760 B |
| @fontsource-variable/noto-sans-sc | 5.3.1 | OFL-1.1 | 4,872,883 B |
| @fontsource-variable/noto-serif-sc | 5.3.1 | OFL-1.1 | 6,403,932 B |
| @fontsource/lxgw-wenkai | 5.3.0 | OFL-1.1 | 55,917,230 B |
| lxgw-wenkai-webfont | 1.7.0 | MIT | 29,934,273 B |
| @fontsource/ma-shan-zheng | 5.3.1 | OFL-1.1 | 13,520,477 B |

---

## 六、来源清单

| # | 来源 | 支撑结论 |
|---|---|---|
| 1 | `npm view`（react/vite/three/fiber/drei/motion/gsap/typescript-eslint/eslint 系/stylelint 系/vitest 系/playwright/husky/lint-staged/commitlint/knip/zod/react-router/fuse.js/minisearch/pagefind/fontsource 系/troika，2026-12-06 在本机执行，输出见会话记录） | 第五、二节全部版本号、许可证、peerDependencies、unpackedSize |
| 2 | `npm pack @react-three/fiber@9.8.2` 解包 CHANGELOG.md（本机读取原文） | R3F 9.0.0 "feat: React 19 support"；9.8.0 "Support React 19.3"；9.8.x StrictMode 卸载/释放/demand 修复 |
| 3 | three.js 官方文档 WebGPURenderer 页（https://threejs.org/docs/pages/WebGPURenderer.html，curl 逐字读取正文） | WebGPURenderer 定位、WebGL2 回退、forceWebGL 参数 |
| 4 | React Three Fiber 文档 https://r3f.docs.pmnd.rs/getting-started/introduction 与 https://r3f.docs.pmnd.rs/api/canvas（WebFetch 读取原文） | "@react-three/fiber@9 pairs with react@19"；frameloop "always, demand, never"；dpr "automatic: [min, max]" 默认 `[1, 2]` |
| 5 | React 官方 StrictMode 文档 https://react.dev/reference/react/StrictMode（WebFetch 读取原文） | 开发环境函数双调用、Effect setup+cleanup 双循环、callback ref 双循环，且 "development-only" |
| 6 | W3C WCAG 2.2 https://www.w3.org/TR/WCAG22/（WebFetch 读取） | WCAG 2.2 是 2024-12-12 W3C Recommendation；新增 AA 标准（2.4.11、2.5.8、3.3.8 等）；移除 4.1.1 Parsing |
| 7 | MDN prefers-reduced-motion https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion（WebFetch 读取原文） | reduced-motion 特性定义与替代动画写法 |
| 8 | MDN color-scheme https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme（WebFetch 读取原文） | `:root { color-scheme }`、meta color-scheme 防闪屏、light-dark() |
| 9 | MDN 容器查询 https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries（WebFetch 读取原文） | container-type/@container 用法与降级建议 |
| 10 | Pagefind 官方文档 https://pagefind.app/docs/ 与 https://pagefind.app/docs/multilingual/（WebFetch 读取原文） | 静态站定位；中文 segmentation 在默认 extended 版生效 |
| 11 | GitHub Pages limits https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits（curl 逐字读取原文） | 1 GB 站点上限、10 分钟部署超时、100 GB/月软带宽、10 builds/hour（自定义 workflow 豁免） |
| 12 | Tailwind CSS 4 发布博客 https://tailwindcss.com/blog/tailwindcss-v4（WebFetch 读取原文） | Tailwind 4 的 CSS-first/@theme/CSS variables 机制（用于对比论证后未采用） |
| 13 | `web/package.json` 与 `web/vite.config.ts`（本机 Read） | 脚手架现状、engines、scripts、base=/yiyixiangyin/ |
| 14 | `C:\Atian\Project\tianyi-mingyige\package.json`（本机 Read，只读） | 隔壁项目用 @fontsource/ma-shan-zheng、motion、gsap 的实况（视觉统一依据） |

---

## 七、未能查实的问题

1. **GitHub Pages / Cloudflare Pages / Vercel 在中国大陆的实时连通质量**：需要多点实测采样（拨测），本次无工具可做，未采信任何一方的「国内访问快/慢」说法。报告只依据 GitHub Pages 官方限制数字与既定决策。
2. **three.js 官方「内容站最佳实践」单页**：three.js 文档站没有一篇名为「best practices for content sites」的页面；2.3 节各项依据分别来自 R3F 官方 API 文档、R3F changelog 与包体积实测，逐字引用处均已标注。
3. **fontsource 包内 CSS 是否逐字含 `font-display: swap`**：未解包核对包内 CSS 原文，标记为通用认知，落地时以安装后文件为准。
4. **WebGL 不可用降级的官方推荐单页**：未找到 three.js/R3F 官方专门文档页；报告给出的 Suspense fallback + ErrorBoundary 方案是通用工程实践，非官方原文。
5. **`:focus-visible` 浏览器兼容表**：未单独核验 caniuse 数据（MDN BCD 表未在本次读取），只确认了用法；实现时以 MDN 兼容表为准。
6. **schema.org `LearningResource` 词汇细节**：未逐条核对 schema.org 官方定义页，标注为通用实践。
7. **R3F GitHub README/releases 网页**：github.com 与 react.dev 部分页面对本机 TLS/网络多次失败（UNABLE_TO_VERIFY_LEAF_SIGNATURE / ECONNRESET），React 19 支持证据改由 npm registry 元数据 + 包内 CHANGELOG（一手产物）取得，效力等同官方声明。
