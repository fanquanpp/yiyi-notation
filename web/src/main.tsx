/**
 * 依依相音 · 入口（owner：界面组）
 *
 * 样式加载顺序：tokens（令牌与音乐字体 font-face）→ global（body 基线）。
 * fontsource 三个字体包按 unicode-range 分片，浏览器按页面实际用字下载。
 * 主题引导在 index.html 内联脚本中已完成（首帧前），这里不重复处理。
 */
import '@fontsource-variable/noto-sans-sc'
import '@fontsource/ma-shan-zheng'
import '@fontsource/bravura-text'
import '@/styles/tokens.css'
import '@/styles/global.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
