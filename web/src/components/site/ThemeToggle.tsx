/**
 * 依依相音 · 主题切换按钮（owner：界面组）
 *
 * 三态循环 auto → light → dark → auto；纯文字按钮（设计禁令 7：无背景无填充），
 * 当前为手动覆盖时用删除线标记 auto 项（参考站静音态 text-decoration: line-through 的做法）。
 * auto 态下系统主题变化实时联动（theme.ts 订阅 matchMedia change）。
 */
import { useCallback } from 'react'
import type { ThemeMode } from './theme'
import { useThemeMode } from './theme'
import styles from './ThemeToggle.module.css'

const NEXT: Record<ThemeMode, ThemeMode> = {
  auto: 'light',
  light: 'dark',
  dark: 'auto',
}

const LABEL: Record<ThemeMode, string> = {
  auto: '主题：跟随系统',
  light: '主题：亮色',
  dark: '主题：暗色',
}

export function ThemeToggle() {
  const [mode, setMode] = useThemeMode()

  const cycle = useCallback(() => {
    setMode(NEXT[mode])
  }, [mode, setMode])

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={cycle}
      aria-label={LABEL[mode]}
      title={LABEL[mode]}
    >
      <span className={mode === 'auto' ? styles.auto : styles.manual}>{LABEL[mode]}</span>
    </button>
  )
}
