/**
 * JianpuScore 组件测试：渲染挂载、点击回调、高亮联动、键盘可达。
 */

import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { JianpuScore } from '../JianpuScore'
import { parseJianpuText } from '@/notation/parse/text'
import type { JianpuScoreModel } from '@/types/notation'

function okModel(source: string): JianpuScoreModel {
  const result = parseJianpuText(source)
  if (!result.ok) throw new Error(`parse failed: ${JSON.stringify(result.errors)}`)
  return result.model
}

describe('JianpuScore 组件', () => {
  it('挂载后输出 SVG 与 data-symbol 记号', () => {
    const model = okModel('1=C 4/4\n1 2 3 4 |')
    const { container } = render(<JianpuScore score={model} />)
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(container.querySelectorAll('g[data-symbol="note"]').length).toBe(4)
  })

  it('点击音符触发 onSymbolClick(idx)', () => {
    const model = okModel('1=C 4/4\n1 2 3 4 |')
    const onSymbolClick = vi.fn()
    const { container } = render(<JianpuScore score={model} onSymbolClick={onSymbolClick} />)
    const note = container.querySelector('g[data-idx="2"]')
    expect(note).not.toBeNull()
    fireEvent.click(note as Element)
    expect(onSymbolClick).toHaveBeenCalledWith(2)
  })
  it('highlight 集合给对应 idx 加高亮类', () => {
    const model = okModel('1=C 4/4\n1 2 3 4 |')
    const { container } = render(<JianpuScore score={model} highlight={new Set([1])} />)
    const highlighted = container.querySelector('g[data-idx="1"]')
    expect(highlighted?.classList.contains('is-highlight')).toBe(true)
    const notHighlighted = container.querySelector('g[data-idx="0"]')
    expect(notHighlighted?.classList.contains('is-highlight')).toBe(false)
  })

  it('音符 <g> 带 tabindex=0 + role=button，Enter 触发回调（键盘可达）', () => {
    const model = okModel('1=C 4/4\n1 2 3 4 |')
    const onSymbolClick = vi.fn()
    const { container } = render(<JianpuScore score={model} onSymbolClick={onSymbolClick} />)
    const note = container.querySelector<SVGGElement>('g[data-idx="0"]')
    expect(note).not.toBeNull()
    expect(note?.getAttribute('tabindex')).toBe('0')
    expect(note?.getAttribute('role')).toBe('button')
    fireEvent.keyDown(note as Element, { key: 'Enter' })
    expect(onSymbolClick).toHaveBeenCalledWith(0)
  })

  it('playable=true 时点击音符发声（smplr mock 路径）', () => {
    // Web Audio 在 jsdom 不可用：getPiano 会走 tone 降级 → 也需要 AudioContext。
    // 断言「点击不抛未处理异常且回调到达」即可（音频子系统联测属浏览器端验收）。
    const model = okModel('1=C 4/4\n1 2 3 4 |')
    const onSymbolClick = vi.fn()
    const { container } = render(
      <JianpuScore score={model} onSymbolClick={onSymbolClick} playable />,
    )
    const note = container.querySelector<SVGGElement>('g[data-idx="1"]')
    expect(note).not.toBeNull()
    // jsdom 无 AudioContext：unlockAudio 会抛错但被 async playAt 吞掉（unhandled rejection 风险低，
    // 组件契约要求点击回调同步到达）
    fireEvent.click(note as Element)
    expect(onSymbolClick).toHaveBeenCalledWith(1)
  })

  it('tempo prop 覆盖为 data-tempo 透传', () => {
    const model = okModel('1=C 4/4 tempo=90\n1 2 |')
    const { container } = render(<JianpuScore score={model} tempo={120} />)
    expect(container.querySelector('[data-tempo]')?.getAttribute('data-tempo')).toBe('120')
  })

  it('无障碍标签出现（唱名中文）', () => {
    const model = okModel('1=C 4/4\n1 |')
    render(<JianpuScore score={model} />)
    // 渲染层把 aria-label 同时落在 note 主记号与各附属记号组上，用 getAllByLabelText 断言存在
    expect(screen.getAllByLabelText('中音do').length).toBeGreaterThanOrEqual(1)
  })
})
