/**
 * 依依相音 · 路由清单与标题（owner：界面组）
 *
 * 单一数据源：App.tsx 的路由表、SiteChrome 的导航数组、document.title 设置
 * 全部从这里取值，保证三处不会漂移。
 */

export interface RouteMeta {
  path: string
  title: string
  description: string
  /** 是否进入顶栏主导航 */
  inNav: boolean
}

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    title: '依依相音 · 简谱与五线谱识谱教学',
    description: '简谱与钢琴五线谱的识谱教学站点：符号图鉴、识谱教程、真实谱例导读与对照速查。',
    inNav: false,
  },
  {
    path: '/staff-symbols',
    title: '五线谱符号图鉴 · 依依相音',
    description: '谱号、音符时值、拍号、调号、演奏记号等五线谱符号的图鉴与谱例。',
    inNav: true,
  },
  {
    path: '/jianpu-symbols',
    title: '简谱符号图鉴 · 依依相音',
    description: '简谱特有的高低音点、减时线、附点、休止与反复记号图鉴。',
    inNav: true,
  },
  {
    path: '/staff-tutorial',
    title: '五线谱识谱教程 · 依依相音',
    description: '从谱表结构到音名定位的五线谱识谱教学，纯展示无测验。',
    inNav: true,
  },
  {
    path: '/jianpu-tutorial',
    title: '简谱识谱教程 · 依依相音',
    description: '从唱名到节奏线的简谱识谱教学，纯展示无测验。',
    inNav: true,
  },
  {
    path: '/pieces',
    title: '真实谱例导读 · 依依相音',
    description: '以真实钢琴谱片段为例的读谱导读：笨鸥、南京夜无电波讯号等。',
    inNav: true,
  },
  {
    path: '/cheatsheet',
    title: '简谱与五线谱对照速查 · 依依相音',
    description: '简谱与五线谱记谱要素的逐项对照速查表。',
    inNav: true,
  },
  {
    path: '/about',
    title: '关于与许可 · 依依相音',
    description: '站点定位、素材来源与开源许可说明。',
    inNav: true,
  },
] as const

/** 顶栏导航项（inNav === true 的路由） */
export const NAV_ITEMS: readonly { path: string; label: string }[] = ROUTES.filter(
  (route) => route.inNav,
).map((route) => ({
  path: route.path,
  label: route.title.split(' · ')[0] as string,
}))

export function routeMeta(pathname: string): RouteMeta | undefined {
  return ROUTES.find((route) => route.path === pathname)
}
