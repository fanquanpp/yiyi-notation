/**
 * 依依相音 · 品牌字标（owner：界面组）
 *
 * 手写体「依依相音」+ 波浪线装饰（参考站 BrandLogo.module.css:56-59 的
 * underline wavy 做法，1.5px 描边 + 半透明点缀色）。
 * 点击回首页，用 react-router Link。
 */
import { Link } from 'react-router'
import styles from './BrandLogo.module.css'

export function BrandLogo() {
  return (
    <Link to="/" className={styles.brand} aria-label="依依相音，回到首页">
      <span className={styles.name}>依依相音</span>
      <span className={styles.tagline}>识谱 · 图鉴</span>
    </Link>
  )
}
