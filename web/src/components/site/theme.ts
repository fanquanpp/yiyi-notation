/**
 * 依依相音 · 站点主题模式状态（owner：界面组）
 *
 * 三态 auto/light/dark：auto 跟随系统 prefers-color-scheme 并订阅其变化；
 * 手动值写入 localStorage key 'yiyi-notation-theme'，auto 清除记忆。
 * 与 index.html 的首帧内联引导脚本共用同一个 key，避免接管后闪变。
 * 同步 <meta name="theme-color">：dark #161c23 / light #ebf1f4。
 */
import { useCallback, useEffect, useState } from 'react'

export type ThemeMode = 'auto' | 'light' | 'dark'

const STORAGE_KEY = 'yiyi-notation-theme'

export const THEME_COLORS = {
  dark: '#161c23',
  light: '#ebf1f4',
} as const

function readStoredMode(): ThemeMode {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value === 'light' || value === 'dark' || value === 'auto') return value
  } catch {
    // localStorage 不可用（隐私模式等）时按 auto 处理
  }
  return 'auto'
}

function systemPrefersDark(): boolean {
  // jsdom 等测试环境无 matchMedia；浏览器里该 API 始终存在
  if (typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function resolveDark(mode: ThemeMode, sysTick = 0): boolean {
  // sysTick 仅用于把「系统主题变化」纳入派生依赖（订阅回调里已自增触发重渲染）
  void sysTick
  if (mode === 'dark') return true
  if (mode === 'light') return false
  return systemPrefersDark()
}

function applyTheme(mode: ThemeMode, sysTick = 0): void {
  const dark = resolveDark(mode, sysTick)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = dark ? THEME_COLORS.dark : THEME_COLORS.light
}

/** 全站共享的主题模式 hook：返回 [当前模式, 设置函数, 实际是否暗色] */
export function useThemeMode(): [ThemeMode, (mode: ThemeMode) => void, boolean] {
  const [mode, setMode] = useState<ThemeMode>(readStoredMode)

  // isDark 从 mode 推导（不单独 setState）：单状态源避免 effect 级联渲染。
  // auto 态的系统主题变化通过订阅手动翻转一个自增计数来触发重渲染。
  const [sysTick, setSysTick] = useState(0)
  const isDark = resolveDark(mode, sysTick)

  useEffect(() => {
    applyTheme(mode, sysTick)
    try {
      if (mode === 'auto') {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, mode)
      }
    } catch {
      // 写入失败不影响功能，只影响下次访问的记忆
    }
  }, [mode, sysTick])

  // auto 态订阅系统主题变化；light/dark 手动态不订阅
  useEffect(() => {
    if (mode !== 'auto') return
    if (typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (): void => {
      // 事件回调内 setState 合法（非 effect 同步路径）
      setSysTick((tick) => tick + 1)
    }
    query.addEventListener('change', onChange)
    return () => {
      query.removeEventListener('change', onChange)
    }
  }, [mode])

  const update = useCallback((next: ThemeMode) => {
    setMode(next)
  }, [])

  return [mode, update, isDark]
}
