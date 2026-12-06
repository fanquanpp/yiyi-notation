import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('渲染站点外壳与首页标题', async () => {
    render(<App />)

    // 首页懒加载完成后出现 h1「依依相音」（品牌字标与 Hero 主标题各一，取其一即可）
    await waitFor(() => {
      expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
    })
    expect(screen.getAllByRole('heading', { level: 1 })[0]).toBeInTheDocument()

    // 站点外壳：顶栏导航与页脚都在
    expect(screen.getByRole('navigation', { name: '站点导航' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
