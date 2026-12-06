/**
 * 冒烟测试（ARCHITECTURE.md §10.6：staff-rendering.md §七.1）：
 * VexFlow 与 OSMD 在 jsdom 下渲染各 1 个，跑不过立即上报主控，不得静默绕过。
 *
 * jsdom 环境限制（官方已知，OSMD 视觉回归同样用打桩方案）：
 * - 无布局引擎：容器 offsetWidth 为 0，OSMD 会跳过渲染 → 打桩 800px；
 * - 无 canvas 2d 实现：OSMD 文本测量拿 null context → 打桩最小 2d 接口。
 */

import { describe, expect, it, beforeEach, afterEach } from 'vitest'
import * as VexFlow from 'vexflow'

/** jsdom canvas 打桩（每个用例独立安装/卸载，避免污染其他测试） */
function stubCanvas2d(): void {
  const ctx2d = {
    font: '10px Arial',
    measureText: (text: string) => ({ width: text.length * 6 }),
    save: () => undefined,
    restore: () => undefined,
    fillRect: () => undefined,
    getImageData: () => ({ data: new Uint8ClampedArray(4) }),
  }
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
    value: (type: string) => (type === '2d' ? ctx2d : null),
    configurable: true,
  })
}

function unstubCanvas2d(): void {
  // 恢复 jsdom 原生行为（未安装 canvas 包时 getContext 返回 null）
  delete (HTMLCanvasElement.prototype as unknown as Record<string, unknown>).getContext
}

describe('冒烟：VexFlow 5.11.0 jsdom 渲染', () => {
  it('Renderer(SVG) 出 <svg> 且 StaveNote 落 data-id', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const renderer = new VexFlow.Renderer(container, VexFlow.Renderer.Backends.SVG)
    renderer.resize(500, 160)
    const context = renderer.getContext()
    const registry = new VexFlow.Registry()
    VexFlow.Registry.enableDefaultRegistry(registry)
    try {
      const stave = new VexFlow.Stave(10, 40, 420)
      stave.addClef('treble').addTimeSignature('4/4')
      stave.setContext(context).draw()
      const note = new VexFlow.StaveNote({ keys: ['c/4'], duration: 'q' })
      note.setAttribute('id', 'smoke-test-note')
      const voice = new VexFlow.Voice({ numBeats: 1, beatValue: 4 }).setMode(
        VexFlow.Voice.Mode.SOFT,
      )
      voice.addTickables([note])
      new VexFlow.Formatter().joinVoices([voice]).format([voice], 380)
      voice.draw(context, stave)
    } finally {
      VexFlow.Registry.disableDefaultRegistry()
    }
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    // Registry 反查 → SVG 节点落地（VexFlow 5 给 id 加 vf- 前缀）
    const registered = registry.getElementById('smoke-test-note')
    expect(registered).toBeDefined()
    const svgEl = registered?.getSVGElement()
    expect(svgEl).not.toBeNull()
    expect(svgEl?.getAttribute('id')).toBe('vf-smoke-test-note')
  })
})

describe('冒烟：OSMD 3.0.0 jsdom 渲染', () => {
  beforeEach(() => {
    stubCanvas2d()
  })
  afterEach(() => {
    unstubCanvas2d()
  })

  it('load + render 出 <svg> 且可取到乐谱结构', async () => {
    const { OpenSheetMusicDisplay } = await import('opensheetmusicdisplay')
    const container = document.createElement('div')
    document.body.appendChild(container)
    // jsdom 无布局：OSMD 读 offsetWidth 判 0 跳过渲染（官方行为），打桩宽度
    Object.defineProperty(container, 'offsetWidth', { value: 800, configurable: true })
    const xml = `<?xml version='1.0' encoding='utf-8'?>
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>P</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1">
      <attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note>
    </measure>
  </part>
</score-partwise>`
    const osmd = new OpenSheetMusicDisplay(container, { backend: 'svg', autoResize: false })
    await osmd.load(xml)
    osmd.render()
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    // 乐谱结构可读（时间轴提取依赖此结构；恒 BPM 缺省口径）
    expect(osmd.Sheet.SourceMeasures.length).toBe(1)
  })
})
