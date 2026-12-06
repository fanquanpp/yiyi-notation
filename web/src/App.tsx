/**
 * 依依相音 · 路由表（owner：界面组）
 *
 * createBrowserRouter + basename=import.meta.env.BASE_URL（契约 §5）；
 * 每路由 React.lazy + 单页 Suspense；顶层包 SiteChrome 站点外壳。
 */
import { Suspense, lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { SiteChrome } from '@/components/site/SiteChrome'

const HomePage = lazy(() => import('@/pages/HomePage'))
const StaffSymbolsPage = lazy(() => import('@/pages/StaffSymbolsPage'))
const JianpuSymbolsPage = lazy(() => import('@/pages/JianpuSymbolsPage'))
const StaffTutorialPage = lazy(() => import('@/pages/StaffTutorialPage'))
const JianpuTutorialPage = lazy(() => import('@/pages/JianpuTutorialPage'))
const PiecesPage = lazy(() => import('@/pages/PiecesPage'))
const CheatsheetPage = lazy(() => import('@/pages/CheatsheetPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const router = createBrowserRouter(
  [
    {
      element: <SiteChrome />,
      children: [
        { path: '/', element: <HomePage /> },
        { path: '/staff-symbols', element: <StaffSymbolsPage /> },
        { path: '/jianpu-symbols', element: <JianpuSymbolsPage /> },
        { path: '/staff-tutorial', element: <StaffTutorialPage /> },
        { path: '/jianpu-tutorial', element: <JianpuTutorialPage /> },
        { path: '/pieces', element: <PiecesPage /> },
        { path: '/cheatsheet', element: <CheatsheetPage /> },
        { path: '/about', element: <AboutPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)

/**
 * GitHub Pages 404 回退深链还原（与 public/404.html 的跳板脚本配套）：
 * 404.html 把「原始路径 + 查询串」写进 hash 跳回首页；SPA 启动时若发现
 * 「路径型 hash」（以 / 开头），替换回 History API 地址并清掉 hash，
 * 让 createBrowserRouter 正常匹配。sessionStorage 防循环已在 404.html 侧处理。
 */
function restoreDeepLinkFromHash(): void {
  const hash = window.location.hash
  if (!hash.startsWith('#/')) return
  const restored = hash.slice(1) + window.location.search
  window.history.replaceState(null, '', import.meta.env.BASE_URL + restored.replace(/^\//, ''))
}

restoreDeepLinkFromHash()

export default function App() {
  return (
    <Suspense fallback={null}>
      <RouterProvider router={router} />
    </Suspense>
  )
}
