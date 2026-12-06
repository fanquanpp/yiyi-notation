/**
 * 五线谱手工谱例组件（VexFlow 5 封装，owner：引擎组）。
 *
 * 契约（ARCHITECTURE.md §3.4）：VexExampleProps { spec, highlightIds?, onSymbolClick? }。
 * - Renderer(SVG) + Stave + StaveNote（staff-rendering.md 4.4 官方教程写法）；
 * - Registry：每个 VexNoteSpec.id 注册到 Registry 并 setAttribute('data-id', id)
 *   落到 SVG 节点（staff-rendering.md 4.5：element.ts:284 getSVGElement / :291 setAttribute）；
 * - 点击：container 事件代理，向上找 [data-id] → onSymbolClick(id)；
 * - highlightIds：命中节点加 .is-highlight 类（强调 = 描边/亮度，无发光）；
 * - grand 谱表：两条 Stave + StaveConnector 花括线（官方教程 Step 2 多声部式）。
 */

import { useEffect, useRef } from 'react'
import * as VexFlow from 'vexflow'
import type { VexExampleProps, VexExampleSpec, VexNoteSpec } from '@/types/notation'
import styles from './VexExample.module.css'

/** 音符行高与谱表几何（px） */
const STAVE_X = 10
const STAVE_Y = 40
const STAVE_WIDTH = 420
const NOTE_HEIGHT = 40 // 大谱表每行高度

/** 把 VexNoteSpec 转 VexFlow StaveNote（id 注册 + data-id 标记） */
function buildStaveNote(spec: VexNoteSpec, registry: VexFlow.Registry): VexFlow.StaveNote {
  void registry
  const note = new VexFlow.StaveNote({
    keys: spec.keys,
    duration: spec.duration,
    clef: 'treble',
  })
  if (spec.dots !== undefined && spec.dots > 0) {
    VexFlow.Dot.buildAndAttach([note], { all: true })
    // VexFlow 的 Dot 按音符默认点数处理；多附点通过 keys/duration 组合有限，先支持单附点
  }
  if (spec.accidental !== undefined) {
    const accidentalGlyph = spec.accidental === 'n' ? 'n' : spec.accidental
    note.addModifier(new VexFlow.Accidental(accidentalGlyph), 0)
  }
  if (spec.articulation !== undefined) {
    for (const code of spec.articulation) {
      note.addModifier(new VexFlow.Articulation(code), 0)
    }
  }
  if (spec.ornament !== undefined) {
    for (const code of spec.ornament) {
      note.addModifier(new VexFlow.Ornament(code), 0)
    }
  }
  if (spec.annotation !== undefined) {
    const annotation = new VexFlow.Annotation(spec.annotation)
      .setFont('Arial', 10, 'normal')
      .setVerticalJustification(VexFlow.Annotation.VerticalJustify.TOP)
    note.addModifier(annotation, 0)
  }
  // Registry 注册：default registry 开启时 setAttribute('id') 即自动登记，
  // 之后可 registry.getElementById(spec.id) 反查并落到 SVG data-id（点击/高亮联动键）。
  note.setAttribute('id', spec.id)
  return note
}

/** 渲染前的 spec 校验（与 renderSpec 同参，异常即不可绘制） */
function validateSpec(spec: VexExampleSpec): void {
  if (spec.notes.length === 0) {
    throw new Error('谱例没有音符')
  }
  const width = spec.width ?? STAVE_WIDTH
  if (!Number.isFinite(width) || width <= 0) {
    throw new Error(`谱例宽度非法：${String(width)}`)
  }
  for (const note of spec.notes) {
    if (note.keys.length === 0) {
      throw new Error(`音符 ${note.id} 没有 keys`)
    }
  }
}

/** 渲染谱例到容器（返回 SVG 就绪标记） */
function renderSpec(container: HTMLDivElement, spec: VexExampleSpec): void {
  container.replaceChildren()
  const width = spec.width ?? STAVE_WIDTH
  const renderer = new VexFlow.Renderer(container, VexFlow.Renderer.Backends.SVG)
  const grand = spec.clef === 'grand'
  const height = grand ? NOTE_HEIGHT * 2 + STAVE_Y * 2 : STAVE_Y * 2 + NOTE_HEIGHT
  renderer.resize(width + STAVE_X * 2, height)
  const context = renderer.getContext()

  const registry = new VexFlow.Registry()
  VexFlow.Registry.enableDefaultRegistry(registry)

  try {
    const keySig = spec.keySignature ?? 'C'
    const timeSig = spec.timeSignature ?? '4/4'

    if (grand) {
      // 大谱表：高低两行 Stave + 花括线（StaveConnector type brace）
      const trebleNotes = spec.notes.map((n: VexNoteSpec) => buildStaveNote(n, registry))
      const staveTop = new VexFlow.Stave(STAVE_X, STAVE_Y, width)
      staveTop.addClef('treble').addKeySignature(keySig)
      if (spec.timeSignature !== undefined) staveTop.addTimeSignature(timeSig)
      staveTop.setContext(context).draw()
      const staveBottom = new VexFlow.Stave(STAVE_X, STAVE_Y + NOTE_HEIGHT, width)
      staveBottom.addClef('bass').addKeySignature(keySig)
      if (spec.timeSignature !== undefined) staveBottom.addTimeSignature(timeSig)
      staveBottom.setContext(context).draw()
      new VexFlow.StaveConnector(staveTop, staveBottom).setType('brace').setContext(context).draw()
      new VexFlow.StaveConnector(staveTop, staveBottom)
        .setType('singleLeft')
        .setContext(context)
        .draw()
      new VexFlow.StaveConnector(staveTop, staveBottom)
        .setType('singleRight')
        .setContext(context)
        .draw()
      if (trebleNotes.length > 0) {
        const voice = new VexFlow.Voice({ numBeats: 4, beatValue: 4 }).setMode(
          VexFlow.Voice.Mode.SOFT,
        )
        voice.addTickables(trebleNotes)
        new VexFlow.Formatter().joinVoices([voice]).format([voice], width - 60)
        voice.draw(context, staveTop)
      }
    } else {
      const clef = spec.clef === 'bass' ? 'bass' : 'treble'
      const notes = spec.notes.map((n: VexNoteSpec) => buildStaveNote(n, registry))
      const stave = new VexFlow.Stave(STAVE_X, STAVE_Y, width)
      stave.addClef(clef).addKeySignature(keySig)
      if (spec.timeSignature !== undefined) stave.addTimeSignature(timeSig)
      stave.setContext(context).draw()
      if (notes.length > 0) {
        const voice = new VexFlow.Voice({ numBeats: 4, beatValue: 4 }).setMode(
          VexFlow.Voice.Mode.SOFT,
        )
        voice.addTickables(notes)
        new VexFlow.Formatter().joinVoices([voice]).format([voice], width - 60)
        voice.draw(context, stave)
      }
    }
  } finally {
    VexFlow.Registry.disableDefaultRegistry()
  }

  // 渲染后把每个音符节点的 SVG 元素补 data-id（getSVGElement 在 draw 后才有值），
  // 并补键盘可达性：tabindex=0 + role=button + aria-label（键序 = 谱例音符序，
  // 键盘用户可 Tab 逐音符定位，Enter/Space 触发 onSymbolClick —— 质量门禁 §10.3）。
  const svg = container.querySelector('svg')
  if (svg !== null) {
    for (const specNote of spec.notes) {
      const element = registry.getElementById(specNote.id)
      if (element === undefined) continue
      const svgEl = element.getSVGElement()
      svgEl?.setAttribute('data-id', specNote.id)
      if (svgEl !== null && svgEl !== undefined) {
        svgEl.setAttribute('tabindex', '0')
        svgEl.setAttribute('role', 'button')
        svgEl.setAttribute('aria-label', `谱例音符 ${specNote.id}`)
      }
    }
  }
}

export function VexExample(props: VexExampleProps): React.JSX.Element {
  const { spec, highlightIds } = props
  // 回调不解构（契约签名为方法语法，解构触发 unbound-method）；统一经 props.onSymbolClick 调用
  const containerRef = useRef<HTMLDivElement>(null)

  // 渲染期同步预检：spec 能否绘制（renderSpec 纯函数；真正绘制在 effect 中做 DOM 副作用）。
  // 预检结果直接用于本次渲染输出（合法：派生自 props，非 effect 内 setState）。
  let renderError: string | undefined
  try {
    validateSpec(spec)
  } catch (e) {
    renderError = e instanceof Error ? e.message : String(e)
  }

  // 渲染副作用（spec 变化重画）
  useEffect(() => {
    const container = containerRef.current
    if (container === null) return
    try {
      renderSpec(container, spec)
    } catch {
      // 预检已拦截常规错误；此处兜底不抛（避免 unhandled）
    }
  }, [spec])

  // 高亮（直接改 DOM 类，不重渲）
  useEffect(() => {
    const container = containerRef.current
    if (container === null) return
    container.querySelectorAll<SVGElement>('[data-id]').forEach((node) => {
      const id = node.getAttribute('data-id')
      const on = id !== null && highlightIds !== undefined && highlightIds.includes(id)
      node.classList.toggle('is-highlight', on)
    })
  }, [highlightIds, spec])

  // 点击/键盘（事件代理 → [data-id]；键盘目标即带 tabindex 的音符节点，
  // 逐音符定位，不再回退到「第一个音符」）
  const activate = (element: Element): void => {
    if (props.onSymbolClick === undefined) return
    const target = element.closest<SVGElement>('[data-id]')
    if (target === null) return
    const id = target.getAttribute('data-id')
    if (id !== null) props.onSymbolClick(id)
  }

  const handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    activate(event.target as Element)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const target = (event.target as Element).closest<SVGElement>('[data-id]')
    if (target === null) return
    event.preventDefault()
    activate(event.target as Element)
  }

  if (renderError !== undefined) {
    return (
      <div className={styles.frame} role="alert">
        谱例绘制失败：{renderError}
      </div>
    )
  }
  return (
    <div
      ref={containerRef}
      className={styles.frame}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="group"
      aria-label="可点击谱例：Tab 逐音符定位，Enter 查看说明"
    />
  )
}

export default VexExample
