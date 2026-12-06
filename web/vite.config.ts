import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 契约 §8.6：@/ → src/ 别名（主控配置；vitest.config.ts 保持同款）。
const srcAlias = fileURLToPath(new URL('./src', import.meta.url))

// 排除工具状态目录与素材目录本身及其全部子路径，避免文件锁（EBUSY）导致开发服务器崩溃。
const isExcludedWatchPath = (path: string): boolean =>
  /[\\/]\.mimosa(?:[\\/]|$)/.test(path) || /[\\/]资料参考(?:[\\/]|$)/.test(path)

export default defineConfig({
  // GitHub Pages 仓库名 yiyi-notation → 站点子路径 /yiyi-notation/。
  base: '/yiyi-notation/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': srcAlias,
    },
  },
  server: {
    watch: {
      ignored: isExcludedWatchPath,
    },
  },
})
