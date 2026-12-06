/**
 * 依依相音 · 栏目入口卡（owner：界面组）
 *
 * 首页栏目导航用：整卡为 react-router Link（键盘可达），hover 只换边框色与文字亮度。
 * 「点缀色只用于版面上的扁平实色色块」——偏移色块照参考站 MusicPanel 做法（1.5px 外
 * 一整块半透明点缀色方格），无渐变无发光（local-survey.md 2.5）。
 */
import { Link } from 'react-router'
import styles from './EntryCard.module.css'

export interface EntryCardProps {
  to: string
  kicker: string
  title: string
  description: string
}

export function EntryCard({ to, kicker, title, description }: EntryCardProps) {
  return (
    <Link to={to} className={styles.card}>
      <span className={styles.offsetBlock} aria-hidden="true" />
      <span className={styles.inner}>
        <span className={styles.kicker}>{kicker}</span>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
        <span className={styles.go}>进入 →</span>
      </span>
    </Link>
  )
}
