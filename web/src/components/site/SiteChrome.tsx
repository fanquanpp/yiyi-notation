/**
 * 依依相音 · 站点外壳（owner：界面组）
 *
 * 固定顶栏（纯文字导航，无 PillNav 式胶囊/玻璃拟态——设计禁令 6/7 与
 * local-survey.md 2.10 的明确否决）+ 主内容区 + 页脚。
 * document.title 与 meta description 随路由统一切换。
 */
import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { BrandLogo } from './BrandLogo'
import { SiteFooter } from './SiteFooter'
import { ThemeToggle } from './ThemeToggle'
import { NAV_ITEMS, routeMeta } from './navigation'
import styles from './SiteChrome.module.css'

export function SiteChrome() {
  const location = useLocation()

  // 每路由唯一 <title> + description（契约 §5）
  useEffect(() => {
    const meta = routeMeta(location.pathname)
    document.title = meta ? meta.title : '页面未找到 · 依依相音'
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (desc) desc.content = meta ? meta.description : '请求的页面不存在。'
    // jsdom 无滚动实现（jsdom Window.js:972 notImplemented），try/catch 兜底
    try {
      window.scrollTo(0, 0)
    } catch {
      // 测试环境忽略
    }
  }, [location.pathname])

  return (
    <div className={styles.page}>
      <a href="#main-content" className={styles.skipLink}>
        跳到主要内容
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <BrandLogo />
          <nav className={styles.nav} aria-label="站点导航">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.headerSide}>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
