# 调研报告：谱例「点一下就响、按谱播放」的音频与播放方案

> 调研方向：音频与播放方案（依依相音 · 简谱与钢琴五线谱教学网站）
> 调研日期：2026-12-06
> 约束前提：纯前端、部署到 GitHub Pages（站点 base 为 `/yiyixiangyin/`）、纯展示型教学（无测验/练习/打分）、工程位于 `C:\Atian\Project\yiyixiangyin\web`。

---

## 一、结论摘要

1. **首选方案已经明确且零成本起步**：用 `smplr@1.3.0`（MIT 许可证）的 `SplendidGrandPiano`（4 个 velocity 层的施坦威三角钢琴采样，ogg/m4a 双格式，托管在 `smpldsnds.github.io` GitHub Pages 上）做「点击发声」；用 `@coderline/alphatab@1.9.0`（MPL-2.0）做 MusicXML 渲染 + 内置 SoundFont2/3 合成器做「按谱播放」，两者职责互补。
2. **「点一下就响」的关键不是音源而是 AudioContext 生命周期**：首次用户点击时同步 `new AudioContext()` 并调用 `resume()`（MDN 明确：`start()` 在用户输入事件之外触发会受 autoplay policy 限制；AudioContext 初始处于 suspended 状态需 resume）。把这一步封装成一个全局单例 + 「音频解锁」工具函数即可，与音源选型无关。
3. **按谱播放的调度**：采用 Chris Wilson《A Tale of Two Clocks》的 lookahead 调度模式——`setInterval(25ms)` 轮询、lookahead 100ms、用 `AudioContext.currentTime` 精确排程音符；视觉游标用 `requestAnimationFrame` 比对 `AudioContext.currentTime`（不用 rAF 时间戳）。alphaTab 内置了这一整套（beat-accurate cursor、可变速、循环），自己写调度器只用于「简谱」那条渲染路线。
4. **许可证全链路干净**：Salamander Grand Piano V3 是 CC-BY-3.0（仓库 LICENSE 原文核实，允许商用与再分发，仅需署名）；tonejs.github.io/audio 下的采样 README 同样标注 CC-BY 3.0；FluidR3_GM 是 MIT（Frank Wen 许可原文核实）；MuseScore_General 是 MIT。没有 GPL 类强传染的音源进入推荐链路。
5. **体积预算**：首屏可用钢琴音色约 **200–600 KB**（一个八度 3–5 个采样，每个 mp3 约 30–80 KB，实测 `C4.mp3` 78,718 字节）；全套 30 文件约 2.0 MB（mp3）/ 6.9 MB（ogg）；`SplendidGrandPiano` 全量 453 文件共 43.7 MB（ogg+m4a 双份），但按需加载 + `notesToLoad` 限制后首用只有几百 KB。
6. **降级方案**：采样加载失败（断网/CORS/超时）时回退到 Tone.js `PolySynth` 合成音色（零网络依赖），或者直接使用 alphaTab 内置合成器的默认 SoundFont——保证「点一下必有声」。

---

## 二、逐项对比（表格）

### 2.1 钢琴采样来源

| 来源 | 内容 | 许可证（核实方式） | 体积 | 可随站点再分发 |
|---|---|---|---|---|
| **Salamander Grand Piano V3**（Alexander Holm） | Yamaha C5，24bit/48kHz，16 velocity 层，小三度间隔采样 | **CC-BY-3.0**（读 `sfzinstruments/SalamanderGrandPiano` 仓库 LICENSE 原文，第一行即 "Attribution 3.0 Unported"；README 作者 Alexander Holm） | 44.1kHz/16bit 约 394 MB；48kHz/24bit 约 1.18 GB（sfzinstruments 页面） | ✅ 允许商用与再分发，需署名 |
| **Tonejs/audio 托管的 Salamander V2**（tonejs.github.io/audio/salamander/） | 30 个采样（每 4 个半音 1 个），mp3 + ogg 双格式，共 2.0 MB（mp3）/ 6.9 MB（ogg）（GitHub API 实测 `mp3 files: 30 total bytes: 2012677`） | **CC-BY 3.0**（读该仓库 salamander/README 原文 "Licence: CC-by http://creativecommons.org/licenses/by/3.0/ Author: Alexander Holm"） | 单音 mp3 实测：C4 78,718 B、C5 68,920 B、A5 45,747 B、A0 113,969 B、A7 18,730 B | ✅ |
| **smpldsnds splendid-grand-piano**（smplr 默认钢琴） | AKAI 公版施坦威采样，4 velocity 层，ogg + m4a，453 个文件 | AKAI 采样 **Public Domain**（读仓库 README 原文 "Public Domain samples by AKAI…released as public domain in early 2000"） | 全量 43.7 MB（453 文件，GitHub API 实测）；单文件如 `FF A4.ogg` 49,937 B | ✅ |
| **University of Iowa MIS（Musical Instrument Samples）** | 钢琴等 20+ 乐器录音 | 页面原文："these recordings have been freely available on this website and may be downloaded and used for any projects, without restrictions" | 未逐文件测量（源站 theremin.music.uiowa.edu 本次访问缓慢，仅确认页面存在与许可声明） | ✅ 但无明确的许可证文本，粒度是「无限制使用」声明 |
| **FluidR3_GM.sf2**（Frank Wen） | General MIDI 全乐器 SoundFont | **MIT**（读 FluidR3_GM.txt 许可原文："I hereby release Fluid under the MIT license"） | 约 140 MB（sf2 未压缩；社区通行值，本次未直接下载测量） | ✅ |
| **MuseScore_General.sf3**（S. Christian Collins 等） | MuseScore 3 默认音色库 | **MIT**（MuseScore 3 手册原文 "License: MIT license"） | SF3 35.9 MB / SF2 208 MB（手册原文） | ✅ |
| **GeneralUser GS v1.471** | GM/GS 兼容音色库，259 预置 | 自定义许可 v2.0（读仓库 LICENSE.txt 原文："You may use GeneralUser GS without restriction for your own music creation, private or commercial…Please feel free to use it in your software projects"），但**含来源不完全可考的第三方采样**，作者本人声明了这一不确定性 | <30 MB 内存占用；约 30 MB（README 原文 "less than 30 MB of RAM"） | ✅ 许可宽松，但合规干净度不如 MIT 系 |
| **TimGM6mb** | MuseScore 1 默认 | **GPL v2**（手册原文 "License: GNU GPL, version 2"） | 5.7 MB | ⚠️ GPL 类：随网站分发需谨慎，不推荐 |
| **The City Piano** | 钢琴 SF2 | Public domain（手册原文） | 696 MB | ✅ 但体积过大 |

### 2.2 npm 播放/解析库

| 包 | 版本（`npm view` 实测） | 许可证 | unpackedSize | 维护状态 | 依赖外部 CDN |
|---|---|---|---|---|---|
| **smplr** | 1.3.0 | MIT | 1,265,552 B | 活跃（npm time.modified 2026-11-30；GitHub pushed 2026-11-30，333 stars） | 采样在 `smpldsnds.github.io`（可自托管替换 baseUrl） |
| **tone**（Tone.js） | 15.1.22（dist-tag latest）/ 15.5.79（next） | MIT | 5,401,640 B | 活跃（GitHub pushed 2026-12-05，15,019 stars，MIT） | 否（Sampler baseUrl 由你指定） |
| **soundfont-player** | 0.12.0 | MIT | 102,577 B | **停止维护**（npm time.modified 2022-06-26） | 默认从 gleitz/midi-js-soundfonts CDN 拉取 |
| **@tonejs/midi** | 2.0.28 | MIT | 287,668 B | 低维护（2022-04 后未更新），但 API 稳定、依赖仅 `midi-file` | 否 |
| **@coderline/alphatab** | 1.9.0 | MPL-2.0（alphatab.net/docs/licenses 页面；GitHub API 显示 NOASSERTION/Other，官网明确 MPL-2.0） | 14,411,907 B | 活跃（GitHub pushed 2026-12-06，1,966 stars） | 否（Vite 插件把 worker、字体、SoundFont 一并打包） |
| **opensheetmusicdisplay** | 3.0.0 | BSD-3-Clause | 2,631,657 B | 活跃（GitHub pushed 2026-12-02，2,043 stars） | 渲染本身不依赖；**官方音频播放器仅对 GitHub Sponsors 早期开放**（README 原文） |
| **fast-xml-parser** | 5.12.1 | MIT | 1,337,290 B | 活跃（2026-11 更新） | 否 |
| **midi-player-js** | 2.0.17 | MIT | — | 一般（2026-03 更新） | 否 |
| **howler** | 2.2.4 | MIT | — | 一般（2023-09 后未更新） | 否 |
| **@magenta/music**（SoundFontPlayer） | 1.23.1 | Apache-2.0 | — | 基本停滞（Google Magenta 团队重心转移） | 音色从专业 CDN 拉取 |
| **WebAudioFont** | 无 npm 包（名称含大写字母不能注册） | js 文件内嵌许可声明，未在 npm 上核实 | — | 仓库 nesq0/WebAudioFontPlayer 本次 gh API 未查到 | 硬依赖其自托管 JS |

### 2.3 纯合成方案

| 方案 | 真实度 | CPU | 体积 | 评价 |
|---|---|---|---|---|
| Tone.js `PolySynth` + 包络/滤波 | 中下：双/三振荡器叠加 + 快 attack、长 release、低通滤波可听出「电子味」，但作为**教学降级音色**完全够用 | 低 | 0 KB 额外下载（tone 本身 5.4 MB unpacked，gzip 后浏览器实际传输约 400–500 KB） | 推荐作为降级方案 |
| Web Audio 原生振荡器叠加 | 同上，需手写包络与混音 | 低 | 0 KB | 同上，省掉 tone 依赖 |
| 物理建模（如 Karplus-Strong、模态合成） | 琴弦类尚可，钢琴共鸣链（音板、弦共振）建模成本高 | 高 | 0 KB | 教学站不推荐作为主音色 |
| alphaTab 内置 SoundFont2/3 合成器 | 中上（AudioWorklet 上运行） | 中 | SoundFont 随 Vite 插件打包（约 2–6 MB 量级，未单独测量） | 「按谱播放」主力的另一个理由 |

---

## 三、推荐方案与理由

### 首选方案（两条播放链路）

**A. 「点一下就响」（符号图鉴页、单音符试听）→ smplr `SplendidGrandPiano`**

理由（全部来自本次核实）：
- API 面向「免配置」设计，README 明言 "all samples are online, so no need for a server"，且 `piano.ready` / `onLoadProgress` / `notesToLoad` 提供加载进度与按需加载控制（源码 `src/splendid-grand-piano.ts` 可传自定义 `baseUrl`，将来可把采样拷进站点静态目录完全自托管，消除第三方 CDN 依赖）。
- 采样本身 AKAI Public Domain，无署名义务也无污染风险。
- 4 velocity 层比 tonejs.github.io/audio 的单层 Salamander 音色更有层次，而首用体积相近。

**B. 「按谱播放」（谱面游标走带）→ @coderline/alphatab**

理由：
- 一个库同时解决 MusicXML 渲染（基于 VexFlow）+ 播放（内置 SoundFont2/3 合成器）+ 游标同步（README 原文 "Beat-accurate cursor, click to seek, range selection and looping"），避免自己把 OSMD 渲染的音符映射到音频时间轴（OSMD 官方播放器是 Sponsors 付费早享，不在开放路线里）。
- MPL-2.0 是文件级 copyleft：把 npm 包打进 bundle 交付给浏览器用户属于分发，但只要在文件级保留 MPL 声明并提供该库的源码获取链接（GitHub 链接即可），网站自身代码不受影响（Mozilla MPL FAQ 原文核实）。
- 官方提供 `@coderline/alphatab-vite@1.9.0` Vite 插件，与现有工程栈匹配。

**简谱渲染路线**（简谱没有现成高质量 Web 渲染库）：自绘（SVG/HTML）+ 自写 lookahead 调度器 + smplr 发声。调度器模式照抄 Chris Wilson《A Tale of Two Clocks》（web.dev/audio-scheduling）：25ms 轮询、100ms lookahead、`AudioContext.currentTime` 排程。

### 降级方案

采样加载失败或超时（比如 GitHub Pages 偶发不可达）时：
1. smplr 路线 → 回退 Tone.js `PolySynth`（纯合成、零网络）；
2. alphaTab 路线 → alphaTab 合成器本身与采样加载无强耦合（SoundFont 随站点打包），风险天然更低。

---

## 四、可直接照用的关键 API 用法或规则条目

### 4.1 AudioContext 解锁（最关键的一条规则）

MDN《Using the Web Audio API》原文规则：
```js
// Check if context is in suspended state (autoplay policy)
if (audioContext.state === "suspended") {
  audioContext.resume();
}
```
MDN Autoplay guide 原文：`start()` 在用户输入事件之外触发 "is subject to autoplay rules"；Firefox 对 Web Audio 的策略是 "audio contexts are only able to play on pages once there has been Sticky activation"。

落地规则条目：
1. 全局只创建一个 AudioContext（MDN AudioContext 页原文建议 "create one AudioContext and reuse it"）。
2. 第一次任何 `pointerdown/click/keydown` 里执行 `ctx.resume()`，之后才允许 `start()` 发声。
3. 兼容旧 Safari 的探测写法（社区通行，caniuse 数据表明 Safari 6–14 一度只有前缀实现；无前缀兼容性用特征检测兜底即可）：
```ts
const AC: typeof AudioContext =
  window.AudioContext ?? (window as any).webkitAudioContext;
```

### 4.2 smplr 最小可运行示例（出处：smplr README，MIT）

```js
import { SplendidGrandPiano } from "smplr";

const context = new AudioContext();
const piano = SplendidGrandPiano(context);

document.getElementById("btn").onclick = () => {
  context.resume(); // 用户手势后解锁
  piano.start({ note: 60, velocity: 80 });
};
// 完整加载（可选）：await piano.ready;
```
（README 浏览器直用示例的等价改写；`piano.start({ note, time, duration })` 支持预排程。）

### 4.3 smplr 限制首用采样量（README 源码核实）

```js
const piano = SplendidGrandPiano(context, {
  notesToLoad: ["C2", "G2", "C3", "G3", "C4", "E4", "G4", "C5", "E5", "G5"],
  // fallback 默认 "nearest"：未加载的音自动用最近已加载采样变调播放
});
```
这就是「一个采样覆盖一个八度区间」的官方实现方式——`fallback: "nearest"` 会把未加载音 pitch-shift（README 源码注释原文："notes that weren't loaded play the nearest loaded one, pitch-shifted"）。**音质代价**：变调播放本质是 playbackRate 重采样，音色随偏离距离变尖/变闷，且时长也按比率伸缩；偏离半音数越多越明显。教学站建议每隔 3–5 个半音放一个采样点，保持失真不明显。

### 4.4 lookahead 调度器（出处：Chris Wilson《A Tale of Two Clocks》，web.dev/audio-scheduling）

原文给出的参数与核心循环：
- "A good place to start is probably 100ms of 'lookahead' time, with intervals set to 25ms"
- 核心循环 `while (nextNoteTime < audioContext.currentTime + scheduleAheadTime)` 用音频时钟排程；
- 视觉同步："图形绘制应使用 requestAnimationFrame 同步刷新率，但仍以音频时钟为准——draw() 中通过比对 notesInQueue 里音符的时间与 audioContext.currentTime 来决定画到哪一拍"。

最小骨架：
```ts
const LOOKAHEAD = 0.1;   // 100ms 预排程窗口
const INTERVAL  = 25;    // setInterval 毫秒

let nextNoteTime = ctx.currentTime;
let nextBeat = 0;

const timer = setInterval(() => {
  while (nextNoteTime < ctx.currentTime + LOOKAHEAD) {
    playBeat(nextBeat, nextNoteTime);          // 用 time 参数精确排程
    nextNoteTime += 60 / bpm;                  // 按当前 BPM 推进
    nextBeat++;
  }
}, INTERVAL);

// 游标同步：rAF 里比对音频时钟
function draw() {
  const t = ctx.currentTime;
  const beat = Math.floor((t - startTime) * bpm / 60);
  moveCursor(beat);
  requestAnimationFrame(draw);
}
```

### 4.5 谱面时间轴计算规则（MusicXML/MIDI → 秒）

- 音符时值单位：全音符 = 4 拍（4/4 拍号下）。换算：`时长秒 = divisions 值 / divisions × (60 / BPM)`；`divisions` 是 MusicXML `<attributes><divisions>` 声明的每四分音符 tick 数。
- 附点：×1.5；双附点 ×1.75；三连音：×2/3（其余 n 连音 ×(n-1)/n 对应换算）；延音线（`<tie>`）合并相邻同音高音符时长后再定时长。
- 速度变化：`<sound tempo="...">` 或 `<metronome>` 更新当前 BPM，之后音符按新 BPM 累计；延长记号（fermata）通常按原时值 ×1.5~2 处理，MusicXML 无强制定值。
- MIDI 路线：`@tonejs/midi` 的 `header.tempos[]`、`track.notes[]` 直接给出 `ticks→seconds` 换算后的 `time/duration`，无需手写换算。

### 4.6 alphaTab 最小接入（README 与官网核实）

```html
<script src="...alphatab.js"></script>
<div id="alphaTab" data-file="score.musicxml"></div>
```
```ts
const api = new alphaTab.AlphaTabApi(document.querySelector('#alphaTab'));
api.soundFontDownloaded!.then(() => { /* 音色就绪 */ });
api.playerStarted.on(() => api.play()); // 或绑定按钮
```
配套 Vite 插件 `@coderline/alphatab-vite` 自动打包 worker / 音频 worklet / 字体 / SoundFont（README 原文："Vite plugin that bundles alphaTab's workers, fonts and SoundFont"）。

### 4.7 音频格式选择

MDN Web audio codec guide 核实的兼容性：**mp3 全平台可用（Chrome/Edge/Firefox/Opera/Safari 3.1+）**；**Ogg Vorbis Safari 不支持**（原文 Safari 一栏 "No"）；Opus 需要 Safari 11+ 且有限制。→ **教学站采样统一选 mp3**（或 ogg+mp3 双源探测），不要只发 ogg。

---

## 五、版本、许可证、体积一览表

| 项 | 值 | 来源 |
|---|---|---|
| smplr | 1.3.0 / MIT / unpacked 1.27 MB / 最近发布 2026-11-30 | `npm view smplr version license dist.unpackedSize time.modified` |
| tone | 15.1.22 / MIT / unpacked 5.4 MB | `npm view tone …` |
| @tonejs/midi | 2.0.28 / MIT / unpacked 288 KB | `npm view @tonejs/midi …` |
| @coderline/alphatab | 1.9.0 / MPL-2.0 / unpacked 14.4 MB | `npm view @coderline/alphatab …` + alphatab.net/docs/licenses |
| opensheetmusicdisplay | 3.0.0 / BSD-3-Clause / unpacked 2.63 MB | `npm view opensheetmusicdisplay …` |
| fast-xml-parser | 5.12.1 / MIT / unpacked 1.34 MB | `npm view fast-xml-parser …` |
| soundfont-player | 0.12.0 / MIT / 停更（2022-06） | `npm view soundfont-player …` |
| Salamander V3 全量 | 394 MB（16bit/44.1k）～1.18 GB（24bit/48k）/ CC-BY-3.0 | sfzinstruments.github.io 页面 + 仓库 LICENSE |
| tonejs/audio Salamander | 30 文件 / 2.0 MB mp3、6.9 MB ogg / CC-BY 3.0 | GitHub API contents 统计 + salamander/README |
| smplr 默认钢琴 | 453 文件 / 43.7 MB（ogg+m4a）/ Public Domain | GitHub API contents 统计 + 仓库 README |
| MuseScore_General.sf3 | 35.9 MB / MIT | MuseScore 3 手册 |
| FluidR3_GM.sf2 | 约 140 MB / MIT | 许可原文（Frank Wen）；体积为通行值未实测 |
| 首屏可用钢琴 | ~3–5 采样 ≈ 200–600 KB（mp3 30–80 KB/个） | 本报告实测推算 |

---

## 六、来源清单

1. smplr GitHub 仓库与 README（用法、SplendidGrandPiano、浏览器示例）—— https://github.com/danigb/smplr
2. smplr 源码 `src/splendid-grand-piano.ts`（baseUrl、notesToLoad、fallback:"nearest"）—— https://github.com/danigb/smplr/blob/main/src/splendid-grand-piano.ts
3. smpldsnds/sfzinstruments-splendid-grand-piano 仓库（AKAI Public Domain 采样声明、453 文件、43.7 MB）—— https://github.com/smpldsnds/sfzinstruments-splendid-grand-piano
4. sfzinstruments/SalamanderGrandPiano 仓库（LICENSE 原文 CC-BY-3.0、README 16 velocity 层）—— https://github.com/sfzinstruments/SalamanderGrandPiano
5. sfzinstruments Salamander 乐器页（体积 394 MB–1.18 GB、作者 Alexander Holm）—— https://sfzinstruments.github.io/pianos/salamander/
6. Tonejs/audio 仓库（salamander 目录 README 标注 CC-BY 3.0 与作者；30 mp3/30 ogg 体积统计）—— https://github.com/Tonejs/audio
7. Creative Commons BY 3.0 许可文本（商用与再分发条款）—— https://creativecommons.org/licenses/by/3.0/
8. University of Iowa MIS 页面（"may be downloaded and used for any projects, without restrictions"）—— https://theremin.music.uiowa.edu/MIS.html
9. MuseScore 3 手册 SoundFonts and SFZ files（MuseScore_General MIT 35.9 MB、TimGM6mb GPL v2、GeneralUser GS 29.8 MB 等）—— https://musescore.org/en/handbook/3/soundfonts-and-sfz-files
10. FluidR3_GM 许可证原文（Frank Wen "MIT license"）—— https://github.com/openssound/soundtext/blob/main/licenses/FluidR3_GM.txt
11. GeneralUser GS LICENSE.txt（许可 v2.0 原文与采样来源声明）—— https://github.com/JustEnoughLinuxOS/generaluser-gs
12. MDN AudioContext（单例复用建议、resume/suspend）—— https://developer.mozilla.org/en-US/docs/Web/API/AudioContext
13. MDN Using the Web Audio API（autoplay policy 下 suspended→resume 示例原文）—— https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API
14. MDN Autoplay guide（Web Audio 受 autoplay rules 约束、Sticky activation）—— https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
15. Chris Wilson《A Tale of Two Clocks》（25ms/100ms lookahead 调度与 rAF 视觉同步）—— https://web.dev/audio-scheduling
16. MDN Web audio codec guide（mp3/ogg/opus 各浏览器兼容）—— https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Audio_codecs
17. MDN ScriptProcessorNode（Deprecated 标注原文）与 MDN Using AudioWorklet —— https://developer.mozilla.org/en-US/docs/Web/API/ScriptProcessorNode
18. opensheetmusicdisplay 仓库 README（"OSMD on its own does not support playback"；播放器为 Sponsors 早享）—— https://github.com/opensheetmusicdisplay/opensheetmusicdisplay
19. alphaTab 官网许可页（MPL-2.0）与仓库 README（内置 SoundFont2/3 合成器、Vite 插件）—— https://alphatab.net/docs/licenses 、 https://github.com/coderline/alphaTab
20. Mozilla MPL 2.0 FAQ（文件级 copyleft、网站分发义务）—— https://www.mozilla.org/en-US/MPL/2.0/FAQ/
21. caniuse Web Audio API（各浏览器支持版本）—— https://caniuse.com/audio-api

（第 1–21 条均为本次实际打开/读取过的链接；npm 各包数据来自 `npm view <pkg> …` 命令实测输出；GitHub 仓库统计来自 `gh api repos/…` 实测输出。）

---

## 七、未能查实的问题

1. **GeneralUser GS 官网页面**（schristiancollins.com/generaluser.php）多次抓取均只返回页面框架无正文，其「非商业可用性」等条款改由仓库内 LICENSE.txt 原文核实（已列第 11 条）；官网原文未能直接引用。
2. **FluidR3_GM.sf2 的确切文件体积**：源站 member.keymusician.com DNS 解析失败（`getaddrinfo EAI_AGAIN`），本报告采用社区通行值「约 140 MB」并明确标注为未实测。
3. **WebAudioFont**：无合法 npm 包名（大写不可注册）、其 GitHub 仓库（nesq0/WebAudioFontPlayer）本次通过 gh API 与直接抓取均未成功获取，其 js 文件内嵌许可声明未能读到原文，**不采信其许可证状态**，故未纳入推荐。
4. **Tonejs/audio 仓库根 README 提到 "Links and licenses for the files are located in each collection's folder"**，salamander 子目录 README 已读到并含 CC-BY 声明；其它子目录（berklee、casio 等）许可未逐一核对（与钢琴选型无关）。
5. **alphaTab 打包后实际给站点带来的净增下载量**（含 SoundFont 与 worklet）：`npm view dist.unpackedSize` 为 14.4 MB 源码体积，gzip 后真实传输量未实测（需要实际构建才能得到，超出本次只读调研范围）。
6. **@magenta/music 的 SoundFontPlayer 所用 CDN 音源的许可**：未逐文件核对（该包已停滞，不在推荐链路，仅作背景对比）。
