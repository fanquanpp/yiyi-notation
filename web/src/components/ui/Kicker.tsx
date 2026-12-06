/**
 * 依依相音 · Kicker 眉题通用件（owner：界面组）
 *
 * 参考站做法：小号 + 全大写/宽字距 + 前置菱形几何 SVG（纯色几何图形，符合禁令 8 允许范围）。
 */
import type { ReactNode } from 'react'
import styles from './Kicker.module.css'

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className={styles.kicker}>
      <svg className={styles.diamond} viewBox="0 0 8 8" aria-hidden="true" focusable="false">
        <rect
          x="1.7"
          y="1.7"
          width="4.6"
          height="4.6"
          fill="currentColor"
          transform="rotate(45 4 4)"
        />
      </svg>
      <span>{children}</span>
    </p>
  )
}
