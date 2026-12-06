/**
 * 依依相音 · 内容区块容器（owner：界面组）
 *
 * 「需要容器感时：直角 + 1px 直线描边」（禁令 9.2）。区块标题用小节档 clamp。
 */
import type { ReactNode } from 'react'
import styles from './Section.module.css'

export interface SectionProps {
  title?: string
  /** 标题右侧的补充说明（如「共 12 条」） */
  aside?: string
  children: ReactNode
}

export function Section({ title, aside, children }: SectionProps) {
  return (
    <section className={styles.section}>
      {title ? (
        <div className={styles.head}>
          <h2 className={styles.title}>{title}</h2>
          {aside ? <span className={styles.aside}>{aside}</span> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}
