/**
 * 404 页（owner：界面组）
 *
 * 路由 * 通配落点；GitHub Pages 场景下 public/404.html 也会把未匹配路径引回 SPA，
 * 两边文案一致。提供纯文字回首页链接。
 */
import { Link } from 'react-router'
import { Kicker } from '@/components/ui/Kicker'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <Kicker>404 · NOT FOUND</Kicker>
      <h1 className={styles.title}>这一页没有谱面</h1>
      <p className={styles.lead}>请求的地址不存在或已被移动。可以从下面的入口回到站点：</p>
      <p className={styles.links}>
        <Link to="/" className={styles.link}>
          回到首页
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/staff-symbols" className={styles.link}>
          五线谱符号图鉴
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/jianpu-symbols" className={styles.link}>
          简谱符号图鉴
        </Link>
      </p>
    </div>
  )
}
