/**
 * 依依相音 · SectionPage 内页标准骨架（owner：界面组）
 *
 * 统一内页版式：眉题（Kicker）+ 大标题（手写体）+ 导语 + 子区块容器。
 * 标题字号 clamp 照录契约 §9.3 的两档。
 */
import type { ReactNode } from 'react'
import { Kicker } from './Kicker'
import styles from './SectionPage.module.css'

export interface SectionPageProps {
  kicker: string
  title: string
  lead?: string
  children: ReactNode
}

export function SectionPage({ kicker, title, lead, children }: SectionPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <Kicker>{kicker}</Kicker>
        <h1 className={styles.title}>{title}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </header>
      <div className={styles.body}>{children}</div>
    </div>
  )
}
