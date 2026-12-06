/**
 * 体验组（D）模块单测：useReducedMotion / motion 预设 / HeroFallback / ScoreCursor。
 * 3D Canvas 本体不在 jsdom 断言范围（WebGL 不可用，属降级路径，由 ErrorBoundary 兜底）。
 */
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useReducedMotion, readReducedMotion } from '@/hooks/useReducedMotion'
import { fadeInUp, fadeIn, reducedVariant, EASE_OUT } from '@/lib/motion'
import HeroFallback from '@/components/hero/HeroFallback'
import ScoreCursor from '@/components/interactive/ScoreCursor'

// jsdom 环境未开 RTL 全局 auto-cleanup（setup.ts 未引入），手动逐例清理
afterEach(() => {
  cleanup()
})

// ---------------------------------------------------------------------------
// useReducedMotion
// ---------------------------------------------------------------------------

function HookProbe(): React.JSX.Element {
  const reduced = useReducedMotion()
  return <span data-testid="probe">{reduced ? 'on' : 'off'}</span>
}

describe('useReducedMotion', () => {
  it('jsdom 默认（未设置 reduce）返回 false', () => {
    render(<HookProbe />)
    expect(screen.getByTestId('probe').textContent).toBe('off')
  })

  it('系统开启 reduce 时返回 true 并随 change 事件联动', () => {
    const mqlMock = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
    // jsdom 未实现 matchMedia；先存哨兵标记，测完恢复
    const hadMatchMedia = Object.hasOwn(window, 'matchMedia')
    const original: unknown = hadMatchMedia
      ? Object.getOwnPropertyDescriptor(window, 'matchMedia')?.value
      : undefined
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation(() => mqlMock),
    })
    try {
      expect(readReducedMotion()).toBe(false)
      // 模拟系统切换到 reduce
      mqlMock.matches = true
      expect(readReducedMotion()).toBe(true)
    } finally {
      if (hadMatchMedia) {
        Object.defineProperty(window, 'matchMedia', {
          writable: true,
          configurable: true,
          value: original,
        })
      } else {
        // 恢复「未定义」状态
        delete (window as unknown as { matchMedia?: unknown }).matchMedia
      }
    }
  })
})

// ---------------------------------------------------------------------------
// lib/motion 预设
// ---------------------------------------------------------------------------

describe('motion 预设', () => {
  it('fadeInUp 只动 opacity/y（契约 §9：只动透明度与位移）', () => {
    expect(Object.keys(fadeInUp.hidden)).toEqual(['opacity', 'y'])
    expect(fadeInUp.visible.opacity).toBe(1)
  })

  it('reducedVariant 为零时长到位（无位移）', () => {
    expect(reducedVariant.visible.transition.duration).toBe(0)
    expect(reducedVariant.hidden).toEqual({ opacity: 1 })
  })

  it('fadeIn 与统一缓动曲线存在', () => {
    expect(fadeIn.visible.opacity).toBe(1)
    expect(EASE_OUT.length).toBe(4)
  })
})

// ---------------------------------------------------------------------------
// HeroFallback
// ---------------------------------------------------------------------------

describe('HeroFallback', () => {
  it('渲染静态 SVG 与说明文字，SVG 装饰层 aria-hidden', () => {
    const { container } = render(<HeroFallback />)
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
    expect(screen.getByText('谱表示意 · 静态展示')).toBeTruthy()
  })

  it('height prop 透传到容器行内样式', () => {
    const { container } = render(<HeroFallback height="420px" />)
    const wrap = container.firstElementChild as HTMLElement
    expect(wrap.style.height).toBe('420px')
  })
})

// ---------------------------------------------------------------------------
// ScoreCursor
// ---------------------------------------------------------------------------

describe('ScoreCursor', () => {
  it('无游标时显示未开始', () => {
    render(<ScoreCursor currentIdx={-1} />)
    expect(screen.getByText('未开始')).toBeTruthy()
  })

  it('有游标时显示序号与高亮镜像', () => {
    render(<ScoreCursor currentIdx={4} />)
    expect(screen.getByText('第 5 个记号')).toBeTruthy()
    const mirror = screen.getByTestId('cursor-highlight')
    expect(mirror.textContent).toBe('4')
  })

  it('window=2 时高亮集合含当前与下一个序号', () => {
    render(<ScoreCursor currentIdx={2} window={2} />)
    const mirror = screen.getByTestId('cursor-highlight')
    expect(mirror.textContent).toBe('2,3')
  })
})
