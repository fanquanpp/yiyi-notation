# 五线谱渲染库调研报告（教学网站「依依相音」）

> 调研日期：2026-12-06。调研对象：React 19 + TypeScript + Vite 环境下渲染「教学用」五线谱（以钢琴大谱表为主）的技术路线。
> 采信原则：所有版本号、许可证、体积均来自本会话内实际执行的命令输出或实际打开的网页/源码原文；未核实的内容在第七节单独列明。

---

## 一、结论摘要

1. **主推组合：VexFlow 5（5.11.0，MIT）自绘教学谱例 + OpenSheetMusicDisplay 3（3.0.0，BSD-3-Clause）渲染三首真实钢琴谱的 MusicXML 片段。** 两者同源（OSMD 底层就是 VexFlow），输出的都是带 CSS 类名（`vf-stavenote`、`vf-stave` 等）的 SVG，可以用同一套「看图识字」高亮方案贯穿全站。
2. VexFlow 是五条候选里**符号覆盖最完整、交互粒度最细**的一个：源码里 `registry.ts` 提供 id/type/class 三索引的元素注册表，`element.ts` 提供 `getSVGElement()` 与 `setAttribute()`，每个音符、每个记号都能单独拿到 DOM 节点做高亮与点击。代价是所有元素要手工摆放，不适合整曲排版。
3. OSMD 解决「手工摆放」问题：直接 `load(MusicXML)` → `render()`，内建 `Cursor` 游标、点击定位（`GetNearestNote`）与官方的音符时间提取教程，天然满足「读 MusicXML + 播放联动」两条硬需求；但可画的记号受限于其 MusicXML 解析覆盖度（官方 README 明确承认不是所有 MusicXML 标签都支持）。
4. abcjs（6.7.3，MIT）输入是 ABC 文本而非 MusicXML，作为「三首钢琴谱 MusicXML → 谱例」的通道不成立，只能作备选；Verovio（6.4.1，LGPL-3.0-only）以 MEI 为中心、npm 包 27.9 MB unpacked（dist 产物 12.4 MB/模块），对纯前端教学站偏重；alphaTab（1.9.0，MPL-2.0）强项是吉他谱与内建合成器播放，教学站无播放打分需求，用不上其最重的部分。
5. 自研 SVG 渲染器不推荐作为主路线：钢琴大谱表所需的记号清单（约 30 类符号）意味着每类都要自绘字形或引入 SMuFL 字体并自建排版/避让算法；但 VexFlow 本身就是「SMuFL 字形 + 排版引擎」的开源实现，自研只能得到更差的同款。唯一合理的自研子集是「简谱（numbered notation）」部分——现有五库里没有任何一个原生支持简谱，这块将来可能要自绘。
6. 乐理计算库推荐 **tonal 6.19.1（MIT，unpacked 1.06 MB，零运行时依赖）**：音名、音程、调号、频率换算（`Note.freq("a4") => 440`）全部覆盖，官方 README 即含示例。

---

## 二、逐项对比（表格）

记号：✅ 原生支持并有一手来源；△ 部分支持/需绕行；❌ 无证据支持；「—」表示不适用。

### 2.1 硬性需求逐项核对

| 需求 | VexFlow 5.11.0 | OSMD 3.0.0 | abcjs 6.7.3 | alphaTab 1.9.0 | Verovio 6.4.1 | 自研 SVG |
|---|---|---|---|---|---|---|
| 1a 谱号 G/F/C 及 8、15 变体 | ✅ `clef.ts` 定义 treble/bass/alto/tenor/percussion/soprano/mezzo-soprano/baritone-c/baritone-f/subbass；`tables.ts:592` 的 `keyProperties` 支持 `octave_shift` 参数（1=8va，-1=8vb） | ✅ 由底层 VexFlow 绘制，随 MusicXML `<clef><sign>/<line>/<clef-octave-change>` 自动 | △ ABC 语法里谱号带 octave 转移（`K:C treble-8`），具体覆盖需实测 | ✅ 官方 README：可渲染吉他谱+五线谱 | ✅ MEI/MusicXML 谱号 | 需自绘全部谱号字形 |
| 1b 调号 | ✅ `keysignature.ts`，`Flow.keySignatures.keySpecs` 全部调性表 | ✅ 随 MusicXML `<key>` | ✅ ABC `K:` | ✅ | ✅ | 需自建调号布局 |
| 1c 拍号含 C / cut C | ✅ `timesignature.ts` + `timesigglyph.ts`（专门的 C 拍号字形） | ✅ | ✅ ABC `M:C`、`M:C|` | ✅ | ✅ | 需自绘 |
| 1d 加线、音符符杠、休止符、附点 | ✅ 教程 Step 4 演示 `Beam`；`dot.ts`、休止符 `b/4` 写法见官方教程 Step 2 | ✅ | ✅ | ✅ | ✅ | 全部自绘 |
| 1e slur / tie | ✅ `curve.ts`（slur）+ `stavetie.ts`（tie） | ✅（wiki 提到 `osmd-slur` CSS 类） | ✅ `tie.js` | ✅ | ✅ | 自绘贝塞尔曲线 |
| 1f 发音记号（跳音/保持音/重音等） | ✅ `articulation.ts`，`Flow.articulationCodes.articulations` 表 | ✅ 随 MusicXML `<articulations>` | ✅ ABC `!staccato!` 等 decoration | ✅ | ✅ | 自绘 |
| 1g 装饰音（颤音/回音/波音/倚音） | ✅ `ornament.ts`（`Flow.ornamentCodes.ornaments` 表）+ `gracenote.ts`/`gracenotegroup.ts` | ✅ OSMD issue #1878「Draw each ornament (trill, mordent, turn) and its accidental marks」已关闭合并 | △ glyphs 表里有 `scripts.trill`/`scripts.turn`/`scripts.mordent`；倚音靠 ABC 语法 `{...}`（覆盖度未逐项实测） | ✅ | ✅ | 自绘 |
| 1h 琶音记号 | ✅（VexFlow 表里有 arpeggio glyph，`stavenote` 支持） | △ 随 MusicXML `<arpeggiate>` | 未逐项核实 | ✅ | ✅ | 自绘 |
| 1i 八度记号 8va/8vb/15ma | ✅ `tables.ts:592` `octave_shift`（±1/±2 → 8va/8vb/15ma/15mb） | ✅ MusicXML `<octave-shift>` | △ ABC `octave` 转移写法 | ✅ | ✅ | 自绘 |
| 1j 力度与渐强渐弱 | ✅ `textdynamics.ts`（p/mf/f 等）+ `stavehairpin.ts`/`crescendo.ts` | ✅ | ✅ `draw/dynamics.js` + `crescendo.js` | ✅ | ✅ | 自绘 |
| 1k 踏板记号 | ✅ `pedalmarking.ts` | △ 未逐项核实（MusicXML `<pedal>` 支持需实测） | 未逐项核实 | ✅ | ✅ | 自绘 |
| 1l 指法 | ✅ `annotation.ts`（fingerprint）+ `frethandfinger.ts` | ✅ MusicXML `<technical><fingering>` | ✅ ABC 语法 | ✅ | ✅ | 自绘 |
| 1m 反复/ volta / D.C. / D.S. / Fine / Coda | ✅ `stavebarline.ts`（repeat barline）、`stavevolta.ts`（房子）、`stavesection.ts`（Segno/Coda）、`repeatnote.ts` | ✅ | ✅ ABC `|: :|` `[|1 |2]` + `scripts.segno`/`scripts.coda` 字形（glyphs.js:53-54） | ✅ | ✅ | 自绘 |
| 1n 多声部（钢琴大谱表双声部） | ✅ 多 `Voice`（官方教程 Step 2 明示）+ `StaveConnector`（`staveconnector.ts` 画大谱表花括号） | ✅ MusicXML 两手两谱自动 | △ ABC 多声部 `V:` 语法 | ✅ | ✅ | 自绘 |
| 1o 三连音等连音符 | ✅ `tuplet.ts` | ✅ | ✅ `draw/triplet.js`（源码确认 `(2:2` 等连音符绘制，含数字与括线） | ✅ | ✅ | 自绘 |
| **2 交互：逐音符/记号高亮、悬停、点击** | ✅ 最细：`Registry`（id/type/class 索引，`registry.ts`）+ `Element.getSVGElement()`（`element.ts:284`）+ `Element.setAttribute()`（`element.ts:291`）+ `addClass()`（`element.ts:225`） | ✅ 点击定位 API（`GetNearestNote`）+ SVG 全部带类名可用 CSS 着色；`graphicalNote.setColor("#FF0000")` | ✅ `clickListener` 回调（官方文档给出完整函数签名）+ `add_classes: true`；但回调对象标注「Volatile」不保证向后兼容 | ✅ 数据模型可改颜色 | ✅ MEI xml:id 保留进 SVG `id`，可按 id 着色（官方交互教程） | 自由（就是你自己写的 DOM） |
| **3 播放联动：音高与起止时间** | △ 每个 `StaveNote` 有 ticks（时长），音高在 `keys`；起止时间需自己按 voice 累加 ticks（无现成游标） | ✅ 官方 wiki 教程「Extracting note timing for playing」给出完整代码：用 `cursor.Iterator` 遍历 `CurrentVoiceEntries`，取 `iterator.CurrentSourceTimestamp.RealValue * 4 * 60/bpm` 得秒数，`note.halfTone` 得音高 | ✅ `TimingCallbacks`（官方文档：`new abcjs.TimingCallbacks(visualObj, params)`，beatCallback/eventCallback 逐拍逐音回调） | ✅ 内建播放器本身就是逐音联动 | ✅ MEI 时间轴完整，但需自行遍历 | 自由 |
| **4 读 MusicXML** | ❌ 不解析 MusicXML（OSMD 才是「MusicXML 与 VexFlow 之间的桥」——OSMD README 原话） | ✅ 核心功能，`osmd.load(urlOrXmlString)` → `render()` | ❌ 输入是 ABC 文本 | ✅ `.xml/.musicxml/.mxl` | ✅（含 on-the-fly MusicXML 转换器，README 原文） | 需接解析器（本质上就是在重造 OSMD） |
| 5 音乐字体与许可 | ✅ 默认字体栈 `[Bravura, Gonville, Custom]`（Font Rendering wiki 原文）；Bravura/Petaluma = SIL OFL 1.1（steinbergmedia/bravura 仓库 GitHub API 返回 `OFL-1.1`），Leland = OFL 1.1（MuseScoreFonts/Leland API 返回），Gonville = 作者主页声明「may be used without restriction」（无限制使用）；字形以 TS 常量（路径数据）打进 JS，无需单独字体文件 | 同 VexFlow（复用其字体栈） | 自带矢量字形表（`src/write/creation/glyphs.js`，132 KB），非 SMuFL | ✅ Bravura/Petaluma OFL（README 原文），字体文件随包分发：Bravura.woff2 306 KB / .woff 537 KB / .otf 496 KB | ✅ SMuFL，字体可换（README 原文）；包内无 woff（字形编在 WASM 内） | 需自行引入 SMuFL 字体（如 Bravura OFL 1.1，woff2 约 306 KB/套） |
| 6 维护状况 | ✅ npm `time`：5.11.0 发布于 2026-11-24；MIT | ✅ 3.0.0 发布于 2026-11-21；BSD-3-Clause | ✅ 6.7.3 发布于 2026-11-18；MIT | ✅ 1.9.0 发布于 2026-10-31；MPL-2.0 | ✅ 6.4.1 发布于 2026-11-03；LGPL-3.0-only | — |
| 6 官方 React 封装 | ❌ 无官方封装（npm 搜索仅第三方 `vexflow-react-native-svg`、`vexflow-native`，均为 React Native 后端）；接入方式即「useRef 拿 div → new Renderer(div) → draw」 | ❌ 无官方 React 封装，README 推荐用容器 div + 生命周期调用 | ❌ 仅第三方 `react-abcjs` 0.1.3（陈旧） | ✅ 官方文档有「Frameworks: React and Next.js」专页；且有 `@coderline/alphatab-vite` 官方 Vite 插件（1.9.0 peerDependency） | ❌ 无官方 React 封装 | — |
| 6 jsdom 可渲染性 | △ 未做实验验证；代码层证据：`svgcontext.ts:89,207` 直接调用 `document.createElementNS`，jsdom 提供该 API，理论上 SVG 输出可行（canvas 后端不行） | ✅ 一手证据最强：OSMD 自己的视觉回归测试就用 jsdom（issue #1981：「Updates jsdom from 30 to 31…browserless images (`generateImages_browserless.mjs`) are now much closer to how the browser renders」，jsdom 31 配 @napi-rs/canvas） | △ issue #966「Revisiting server-side rendering SVG」仍 open，说明 SSR/无 DOM 环境属于未完成事项 | 未逐项核实（内含 Web Worker/AudioWorklet，jsdom 不适用） | △ WASM 需 Node 环境 fetch/实例化，jsdom 不直接适用 | ✅（自己控制） |
| 7乐理计算（另列 tonal） | — | — | — | — | — | 推荐 tonal 6.19.1 MIT（`Note.midi("C4")=>60`、`Note.freq("a4")=>440`、`Interval.semitones("5P")=>7`，官方 README 示例） |

### 2.2 其他值得关注的库

- **vexflow-musicxml 0.3.1**：npm 搜索发现的 MusicXML→VexFlow 第三方解析器，版本号与星标都低，未深入核实，不建议替代 OSMD。
- **vexflow4 4.2.6**：v4 的独立发行版（npm search 输出确认），若担心 v5 大改可回退，但 v5 已稳定发布 9 个 minor 版本，无必要。
- **engraver-style 库（如 Verovio 之上的 MEI 工具链）**：对「以 MEI 为数据源」的学术项目合适，本项目数据源是 MusicXML，不必引入。

---

## 三、推荐方案与理由

### 主路线：OSMD（整谱 MusicXML 谱例）+ VexFlow（手工精排教学图解）双轨

**分工逻辑**：

1. **「真实谱例」页**（三首钢琴谱片段）：数据就是 MusicXML，用 OSMD 一行 `load` + `render` 得到带类名的 SVG；播放联动直接抄官方 wiki 的 iterator 时间提取代码；点击讲解用 `GetNearestNote`。
2. **「符号图鉴」页**（每页讲一类记号，如「这就是八度记号 8va」）：谱例短小、需要精确控制每个记号的呈现位置和强调色，用 VexFlow 手工搭建——`Registry` + `getSVGElement()` 能拿到任何元素的节点，用 React 的 `onClick`/CSS 类直接挂交互。
3. 两轨输出同为 VexFlow 风格 SVG，视觉上是一致的（同一字体栈），讲解层可以共用一套「高亮 = 加 CSS 类/改 fill」组件。

**为什么不选其它：**

- **只用 VexFlow**：三首真实钢琴谱是双系统多小节长谱例，手工摆放所有音符、符杠、slur 的工作量和出错率不可接受（OSMD README 明确指出 VexFlow「each measure and symbol has to be created and positioned by hand」）。
- **只用 OSMD**：图鉴页需要「故意画一个 8va 记号」这种 MusicXML 里写起来别扭的内容，且 OSMD 不是编辑器、不能精确控制排版细节（README Limitations 原话）。
- **abcjs**：输入格式 ABC 与素材（MusicXML）错配；ABC 表达钢琴大谱表的 8va、复杂装饰音等语法覆盖也未证实。
- **alphaTab**：最强项（内建 SoundFont 合成器播放、Guitar Pro 读取）在本项目里用不上（无测验练习、无打分）；MPL-2.0 许可对纯展示站无碍，但引入 14.4 MB unpacked 的包不划算。
- **Verovio**：LGPL-3.0-only 对静态链接进网站的前端 bundle 有合规义务需评估（LGPL 对「作为库使用」较宽松，但比 MIT/BSD 麻烦）；npm 包 27.9 MB unpacked、单模块 12.4 MB；以 MEI 为中心而素材是 MusicXML。
- **自研 SVG**：教学站需要的符号清单超过 30 类，每类都涉及字形、布局、避让三层问题。VexFlow 已把这些做成 MIT 开源实现；自研的合理空间只在「简谱」渲染——五个候选库均无原生简谱支持，这块将来大概率要自绘字形与布局，可作为二期专项。

---

## 四、可直接照用的关键 API 用法

### 4.1 OSMD 最小示例（来源：OSMD Wiki「Getting Started」，https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Getting-Started）

```typescript
import { OpenSheetMusicDisplay } from "opensheetmusicdisplay";

const osmd: OpenSheetMusicDisplay = new OpenSheetMusicDisplay(document.getElementById("osmdContainer"), {
  backend: "svg",
  drawTitle: true,
});
await osmd.load(urlOrXmlString);
osmd.render();
```

（wiki 原文注明：`load` 接受 XML/MXL 文档的 URL，或直接传字符串/`Document` 对象；`load` 返回 Promise。）

### 4.2 OSMD 点击定位与着色（来源：OSMD Wiki「Exploring the Demo → Reacting to clicks」，https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo）

```js
osmd.container.addEventListener("click", (event) => {
    const sheet = osmd.GraphicSheet;
    const svgPoint = sheet.domToSvg(new opensheetmusicdisplay.PointF2D(event.clientX, event.clientY));
    const osmdPoint = sheet.svgToOsmd(svgPoint); // OSMD 单位，与 zoom 无关
    const graphicalNote = sheet.GetNearestNote(osmdPoint, undefined);
    if (graphicalNote) {
        console.log(graphicalNote.sourceNote.Pitch?.ToString(),
                    graphicalNote.parentVoiceEntry.parentStaffEntry.parentMeasure.MeasureNumber);
        graphicalNote.setColor("#FF0000");
    }
});
```

同一 wiki 页还给出 CSS 着色方案（无需重渲染）：

```css
.osmd-lyrics text { fill: blue; }
.vf-stave path { stroke: #AAAAAA; }
```

### 4.3 OSMD 播放时间提取（来源：OSMD Wiki「Tutorial - Extracting note timing for playing」，https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Tutorial---Extracting-note-timing-for-playing）

```js
var allNotes = [];
osmd.cursor.reset();
const iterator = osmd.cursor.Iterator;

while (!iterator.EndReached) {
   const voices = iterator.CurrentVoiceEntries;
   for (let i = 0; i < voices.length; i++) {
      const v = voices[i];
      const notes = v.Notes;
      const bpm = osmd.Sheet.SourceMeasures[iterator.CurrentMeasureIndex].TempoInBPM;
      for (let j = 0; j < notes.length; j++) {
            const note = notes[j];
            if (note != null && note.halfTone != 0 && !note.isRest()) {
               allNotes.push({
                  "note": note,
                  "halftone": note.halfTone + 12, // 官方注明见 issue #224
                  "time": iterator.CurrentSourceTimestamp.RealValue * 4 * 60 / bpm
                  // 官方注明：此式假设全曲 BPM 恒定
               });
            }
      }
   }
   iterator.moveToNext();
}
```

### 4.4 VexFlow 最小示例（来源：VexFlow 官方 Tutorial，https://github.com/0xfe/vexflow/wiki/Tutorial ，Step 1 与 Step 2 原文代码合并）

```javascript
const { Renderer, Stave, StaveNote, Voice, Formatter } = Vex.Flow;

const div = document.getElementById("output");
const renderer = new Renderer(div, Renderer.Backends.SVG);
renderer.resize(500, 500);
const context = renderer.getContext();

const stave = new Stave(10, 40, 400);
stave.addClef("treble").addTimeSignature("4/4");
stave.setContext(context).draw();

const notes = [
    new StaveNote({ keys: ["c/4"], duration: "q" }),
    new StaveNote({ keys: ["d/4"], duration: "q" }),
    new StaveNote({ keys: ["b/4"], duration: "qr" }),   // 四分休止符
    new StaveNote({ keys: ["c/4", "e/4", "g/4"], duration: "q" }), // C 大三和弦
];
const voice = new Voice({ numBeats: 4, beatValue: 4 });
voice.addTickables(notes);
new Formatter().joinVoices([voice]).format([voice], 350);
voice.draw(context, stave);
```

### 4.5 VexFlow 交互要点（来源：源码）

- `element.ts:284`：`getSVGElement(suffix?: string): SVGElement | undefined` —— 拿到该元素渲染出的 SVG 节点。
- `element.ts:291`：`setAttribute(name, value)` / `element.ts:225`：`addClass(className)` —— 直接在节点上做标记。
- `registry.ts`：`Registry.enableDefaultRegistry(registry)` 后所有新元素自动注册，可按 `id`/`type`/`class` 索引查找。
- 换字体栈（Font Rendering wiki）：`Vex.Flow.setMusicFont("Petaluma", "Bravura", "Gonville")`；默认栈为 `[Bravura, Gonville, Custom]`。

### 4.6 Vite 接入要点

- VexFlow 5 `package.json` 的 `exports`（本次实读 master 分支 package.json）：`"vexflow"`（全量含字体）、`"vexflow/bravura"`、`"vexflow/gonville"`、`"vexflow/leland"`、`"vexflow/petaluma"`、`"vexflow/core"`（核心不带字体，配 `./font/*` 入口做懒加载）。教学站建议 `import * as VexFlow from "vexflow"`（全量约 1.4 MB CJS/ESM 源码级，gzip 后显著更小）或按需 `vexflow/bravura`。
- OSMD：`npm i opensheetmusicdisplay` 即可，无 peerDependencies（本次 npm view 输出确认）。
- alphaTab（如最终采用）：官方 Vite 插件 `@coderline/alphatab-vite`，`vite.config.ts` 注册 `alphaTab()` 插件，自动处理 worker/worklet/字体/SoundFont（官方 Vite 安装文档原文）。

---

## 五、版本、许可证、体积一览表

以下数据全部来自本会话执行的 `npm view` 输出、npm tarball 解包（在系统临时目录进行）或 GitHub API：

| 包 | 版本 | 许可证 | 最近发布 | dist.unpackedSize | 关键产物体积（实测解包） |
|---|---|---|---|---|---|
| vexflow | 5.11.0 | MIT | 2026-11-24 | 5,630,618 B（5.6 MB） | CJS 全量 vexflow.js 1,386 KB；ESM 字体常量 bravura.js 322 KB / petaluma.js 294 KB；`vexflow-core.js` 613 KB（字体懒加载入口） |
| opensheetmusicdisplay | 3.0.0 | BSD-3-Clause | 2026-11-21 | 2,631,657 B（2.6 MB） | build/opensheetmusicdisplay.min.js 1,461 KB |
| abcjs | 6.7.3 | MIT | 2026-11-18 | 5,970,650 B（6.0 MB） | dist/abcjs-basic-min.js 501 KB（未压缩 basic.js 1,189 KB） |
| @coderline/alphatab | 1.9.0 | MPL-2.0 | 2026-10-31 | 14,411,907 B（14.4 MB） | alphaTab.core.mjs 2,545 KB（min 1,177 KB）；字体 Bravura.woff2 306 KB；SoundFont sonivox.sf3 0.9 MB / .sf2 1.3 MB（sonivox 为 Apache-2.0，包内 LICENSE 原文） |
| verovio | 6.4.1 | LGPL-3.0-only | 2026-11-03 | 27,942,311 B（27.9 MB） | dist/verovio-module-hum.mjs 12.39 MB；verovio-toolkit-wasm.js 7.08 MB；包内无独立字体文件（字形编入 WASM） |
| tonal | 6.19.1 | MIT | — | 1,084,650 B（1.06 MB） | 聚合包，实际按需引 `@tonaljs/core`（5.1.2）更小 |
| teoria | 2.5.0 | MIT | — | — | 备选，维护活跃度不及 tonal（本次仅查得版本与许可） |

**字体许可（逐一经 GitHub API / 官方页面核实）：**

| 字体 | 许可证 | 核实方式 |
|---|---|---|
| Bravura（Steinberg） | SIL Open Font License 1.1 | GitHub API `repos/steinbergmedia/bravura/license` 返回 `OFL-1.1` |
| Petaluma（Steinberg） | SIL OFL 1.1（与 Bravura 同属 steinbergmedia，README/wiki 引用） | VexFlow Font Rendering wiki 列出 |
| Leland（MuseScore） | SIL OFL 1.1 | GitHub API `repos/MuseScoreFonts/Leland/license` 返回 `OFL-1.1` |
| Gonville（Simon Tatham） | 作者主页原文：「The Gonville font files themselves may be used without restriction. You don't even have to preserve a copyright notice」 | 打开 https://www.chiark.greenend.org.uk/~sgtatham/gonville/ |
| abcjs 内置字形 | 随 abcjs MIT 一起分发 | abcjs LICENSE.md（GitHub raw 实读，版权行「Copyright (c) 2009-2026 Paul Rosen and Gregory Dyke」） |

---

## 六、来源清单

| # | 来源 | 链接 | 支撑结论 |
|---|---|---|---|
| 1 | VexFlow 官方 Tutorial（wiki） | https://github.com/0xfe/vexflow/wiki/Tutorial | 4.4 示例代码、Step 2 多声部 Voice、Step 3 Accidental/Dot、Step 4 Beam、`Flow.*` 符号表入口 |
| 2 | VexFlow Font Rendering wiki | https://github.com/0xfe/vexflow/wiki/VexFlow-Font-Rendering | 默认字体栈 `[Bravura, Gonville, Custom]`、`setMusicFont` 用法、字体文件构成 |
| 3 | VexFlow 仓库源码（GitHub raw，master） | https://github.com/0xfe/vexflow （registry.ts / element.ts / clef.ts / tables.ts / svgcontext.ts / package.json） | 谱号列表、`octave_shift`、Registry 交互 API、`getSVGElement`、jsdom 相关的 `document.createElementNS` 依赖、exports 字体入口 |
| 4 | VexFlow LICENSE | https://github.com/0xfe/vexflow/blob/master/LICENSE | MIT 原文（「Copyright (c) 2010 Mohit Muthanna Cheppudira」） |
| 5 | OSMD README | https://github.com/opensheetmusicdisplay/opensheetmusicdisplay | 「MusicXML renderer for the Browser」「Uses Vexflow」、Key Features（jsdom/browserless、SVG 类名、cursor）、Limitations（非编辑器） |
| 6 | OSMD Wiki: Getting Started | https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Getting-Started | 4.1 示例代码、`load`/`render` 约定、增量渲染 |
| 7 | OSMD Wiki: Exploring the Demo | https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo | 4.2 点击定位代码、CSS 类名着色方案 |
| 8 | OSMD Wiki: Extracting note timing | https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Tutorial---Extracting-note-timing-for-playing | 4.3 播放时间提取代码与 BPM 换算说明 |
| 9 | OSMD issue #1981（jsdom 30→31 升级 PR） | https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1981 或对应 PR | jsdom 无浏览器渲染的一手证据（505 张 browserless PNG 由 jsdom 生成） |
| 10 | OSMD LICENSE（GitHub API license 端点） | https://api.github.com/repos/opensheetmusicdisplay/opensheetmusicdisplay/license | BSD-3-Clause 原文（「Copyright 2019 PhonicScore」） |
| 11 | abcjs 文档站（docs.abcjs.net） | https://docs.abcjs.net/visual/overview.html 、…/visual/click-listener.html 、…/animation/timing-callbacks.html 、…/visual/render-abc-options.html | `renderAbc` 用法、`clickListener` 回调签名（含 Volatile 警告）、`TimingCallbacks`、`add_classes` |
| 12 | abcjs LICENSE（GitHub raw master） | https://github.com/paulrosen/abcjs/blob/master/LICENSE.md | MIT（「Copyright (c) 2009-2026 Paul Rosen and Gregory Dyke」） |
| 13 | abcjs 源码（glyphs.js、draw/dynamics.js、draw/triplet.js、parse 目录） | https://github.com/paulrosen/abcjs | 自带矢量字形表（trill/turn/mordent/segno/coda）、力度与三连音绘制实现、SSR issue #966 仍 open |
| 14 | abcjs ABC 语法说明（docs 仓库） | https://codeberg.org/abcjs/abcjs-docs （docs/overview/abc-notation.md、purpose.md） | 输入格式为 ABC（非 MusicXML）、不支持的 `%%` 指令清单、IE9+ 支持声明 |
| 15 | alphaTab README 与官网文档 | https://github.com/CoderLine/alphaTab 、https://www.alphatab.net/docs/getting-started/installation-vite 、…/frameworks/react-and-nextjs | 读取格式清单、MPL-2.0 与字体 OFL 声明、官方 Vite 插件与 React 框架页 |
| 16 | alphaTab 包内 LICENSE（tarball 解包实读） | —（npm tarball） | sonivox SoundFont Apache-2.0 原文；Bravura.woff2 306 KB 等实测体积 |
| 17 | Verovio README 与参考书 | https://github.com/rism-digital/verovio 、https://book.verovio.org/first-steps/basic-rendering.html 、…/interactive-notation/css-and-svg.html | LGPL 声明（README「available under the LGPL license (see COPYING and COPYING.LESSER)」）、MEI→SVG 工作流、MEI xml:id 保留进 SVG 的交互机制 |
| 18 | Verovio LICENSE（GitHub API） | https://api.github.com/repos/rism-digital/verovio/license | LGPL-3.0 |
| 19 | Bravura / Leland 字体仓库许可（GitHub API） | https://api.github.com/repos/steinbergmedia/bravura/license 、…/MuseScoreFonts/Leland/license | 两者均为 SIL OFL 1.1 |
| 20 | Gonville 字体主页 | https://www.chiark.greenend.org.uk/~sgtatham/gonville/ | 「may be used without restriction」原文 |
| 21 | tonal README（GitHub raw master） | https://github.com/tonaljs/tonal | 功能清单与示例（`Note.midi("C4")=>60` 等）、TypeScript、零运行时依赖声明 |
| 22 | npm registry（本会话 `npm view` 命令输出） | — | 全部版本号、dist-tags、许可证字段、发布时间（`time` 字段）、unpackedSize、dependencies |

---

## 七、未能查实的问题

1. **VexFlow 5 / abcjs 在 jsdom 下渲染的实测结论**：本次只做了代码层证据（`svgcontext.ts` 用 `document.createElementNS`；OSMD 官方用 jsdom 出图），**没有实际在临时目录搭建 jsdom 环境跑通验证**。此项应在工程搭建后第一时间用现有脚手架补一个冒烟测试。
2. **OSMD 对 8va/踏板/琶音这三个具体 MusicXML 标签的支持程度**：wiki 未逐条列出，README 只承认「Not all MusicXML tags and attributes are (fully) supported」。建议拿 `web/资料参考` 里三份真实 MusicXML 直接跑 OSMD 验证——这比查文档更可靠。
3. **abcjs 的八度记号（8va 线）与踏板记号**：ABC 语法里只有 octave 转移（影响音高）而非 8va 虚线记号绘制，未在文档中找到明确绘制支持证据，按「未证实」处理。
4. **各库 npm 周下载量与依赖方生态**：npm search / view 未返回 downloads 字段，未做统计，本次结论不依赖此项。
5. **Verovio LGPL 对「打包进 GitHub Pages 静态站」的具体合规操作**：LGPL 允许作为库链接使用，但 JS bundle 内联是否算「可替换的库」存在解释空间，本次未读 LGPL 全文做法律判断；这也是不选 Verovio 的理由之一，但非唯一理由。
6. **react-abcjs、vexflow-musicxml 等第三方封装的可用性**：仅记录存在与版本号，未核实其 React 19 兼容性，不纳入推荐。
