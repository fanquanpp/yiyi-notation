/**
 * 依依相音 · 站点页脚（owner：界面组）
 *
 * 纯文字 11px 基线（参考站页脚做法）；版权行 + 备案式说明，
 * 不放任何图标与装饰符号（设计禁令 8）。
 */
import { Link } from 'react-router'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.line}>
        依依相音 · 简谱与钢琴五线谱识谱教学 —— 纯展示型教学站，不含测验与打分。
      </p>
      <p className={styles.line}>
        <Link to="/about" className={styles.link}>
          关于与许可
        </Link>
        <span aria-hidden="true">·</span>
        <span>谱例素材仅作教学演示，版权归原作者所有</span>
      </p>
    </footer>
  )
}
