/*
 * useReducedMotion —— 体验组（D）提供的 JS 侧 reduced-motion 探测 Hook。
 *
 * 依据：frontend-3d-stack.md 2.3（MDN prefers-reduced-motion 原文）与契约 §10.4：
 * 所有动效在 prefers-reduced-motion: reduce 下停用或降级；
 * CSS 侧由各动效文件自带 @media query，JS 侧（3D 静帧 / motion 编排 / 游标动画）统一走本 Hook。
 *
 * 实现要点：
 * - SSR / 无 window 环境安全返回 false（本站纯客户端渲染，防御性兜底）。
 * - 监听 matchMedia 的 change 事件实时联动（对应参考站 auto 模式订阅做法）。
 * - 组件卸载时移除监听，避免泄漏。
 */
import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** 读取当前系统是否开启「减少动态效果」。非响应式一次性读取请用 readReducedMotion()。 */
export function readReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(QUERY).matches
}

/** 订阅式 Hook：系统设置变化时触发重渲染。 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(readReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mql = window.matchMedia(QUERY)
    const onChange = (event: MediaQueryListEvent): void => {
      setReduced(event.matches)
    }
    mql.addEventListener('change', onChange)
    return () => {
      mql.removeEventListener('change', onChange)
    }
  }, [])

  return reduced
}
