# 依依相音 · 网页版（yiyi-notation）

「依依相音」系列生态（yiyi-*，各端独立仓库）的**网页部分**：简谱与钢琴五线谱的识谱教学与符号图鉴站点。纯展示型教学——没有测验、练习、打分与进度徽章。

> 系列仓库命名：`yiyi-notation`（本仓库 · 网页版）。其它端（移动 App、Windows 端等）规划为独立仓库（如 `yiyi-app`、`yiyi-desktop`，暂未创建）。

工程位于 [`web/`](web/)（Vite + React 19 + TypeScript），部署到 GitHub Pages（base：`/yiyi-notation/`）。架构与内容纪律见 [`web/docs/ARCHITECTURE.md`](web/docs/ARCHITECTURE.md)，乐理内容的调研出处见 [`web/docs/research/`](web/docs/research/)。

## 开发

```bash
cd web
npm install
npm run dev        # 开发服务器
npm run build      # 产物构建（dist/）
npm run preview    # 本地预览构建产物
npm run typecheck && npm run lint && npm run lint:css && npm run test   # 质量门禁
```

## 版本与许可清单

依赖版本以 [`web/package.json`](web/package.json) 为准（锁文件 [`web/package-lock.json`](web/package-lock.json)）。主要开源库许可：

| 库 | 许可 | 用途 |
|---|---|---|
| react / react-dom | MIT | UI 框架 |
| three / @react-three/fiber / @react-three/drei | MIT | 首页 3D 主视觉 |
| vexflow | MIT | 五线谱手工谱例渲染 |
| opensheetmusicdisplay | BSD-3-Clause | MusicXML 渲染（真实谱例） |
| tonal | MIT | 乐理音高计算 |
| smplr | MIT | 钢琴采样音源（默认采样库 AKAI Public Domain） |
| tone | MIT | 音频调度 |
| fast-xml-parser | MIT | MusicXML 解析 |
| motion | MIT | 动效 |

字体（经 fontsource 自托管，均 OFL-1.1）：Noto Sans SC（正文）、Ma Shan Zheng（手写体标题）、Bravura Text（SMuFL 音乐符号）。

内容来源与署名（Wikipedia CC BY-SA 4.0、Dolmetsch Online、超星 MOOC 等）在站点「关于与许可」页逐条列出。

## 素材说明

仓库根目录的「资料参考」文件夹已清空；真实谱面素材（PDF / MusicXML / MIDI / MP3）只存在于 [`web/资料参考/`](web/资料参考/)。版权归属见站点「关于与许可」页——教学演示引用，版权归原作者所有。

本站代码为原创，采用与各上游库许可兼容的方式发布；如发现素材署名或许可有误，请提仓库 Issue。
