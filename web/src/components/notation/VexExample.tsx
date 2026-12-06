/**
 * 五线谱手工谱例组件（VexFlow 5 封装，owner：引擎组）——纯静态展示。
 *
 * Renderer(SVG) + Stave + StaveNote（staff-rendering.md 4.4 官方教程写法）。
 * 无点击、无高亮联动——谱例即图片，讲解语义由周边图文承担。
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

/** 把 VexNoteSpec 转 VexFlow StaveNote */
function buildStaveNote(spec: VexNoteSpec): VexFlow.StaveNote {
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

/** 渲染谱例到容器 */
function renderSpec(container: HTMLDivElement, spec: VexExampleSpec): void {
  container.replaceChildren()
  // 谱例逻辑宽度固定（VexFlow 按像素排版），显示尺寸交给 CSS：
  // SVG 设 width=100% + max-width，窄容器整体等比缩小（不裁切不撑破）。
  const width = spec.width ?? STAVE_WIDTH
  const renderer = new VexFlow.Renderer(container, VexFlow.Renderer.Backends.SVG)
  const grand = spec.clef === 'grand'
  const height = grand ? NOTE_HEIGHT * 2 + STAVE_Y * 2 : STAVE_Y * 2 + NOTE_HEIGHT
  renderer.resize(width + STAVE_X * 2, height)
  const context = renderer.getContext()

  try {
    const keySig = spec.keySignature ?? 'C'
    const timeSig = spec.timeSignature ?? '4/4'

    if (grand) {
      // 大谱表：高低两行 Stave + 花括线（StaveConnector type brace）
      const trebleNotes = spec.notes.map((n: VexNoteSpec) => buildStaveNote(n))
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
      const notes = spec.notes.map((n: VexNoteSpec) => buildStaveNote(n))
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
  } catch {
    // 预检已拦截常规错误；此处兜底不抛（避免 unhandled）
  }

  // SVG 响应式：VexFlow resize() 会把「逻辑宽度 px」以三处内联样式写死
  // （容器 div.style.width、svg.style.width、svg.style.height），窄卡片必然溢出。
  // 渲染后全部清除，改由 CSS 决定显示尺寸：svg width=100%、height:auto 等比缩放。
  const svg = container.querySelector('svg')
  if (svg !== null) {
    svg.style.width = '100%'
    svg.style.height = 'auto'
    svg.style.display = 'block'
    svg.removeAttribute('width')
    svg.removeAttribute('height')
  }
  // VexFlow 在外层容器 div 上也写了 style.width（element.style.width = 逻辑宽度 px）
  container.style.width = ''
  container.style.height = ''
}

export function VexExample(props: VexExampleProps): React.JSX.Element {
  const { spec } = props
  const containerRef = useRef<HTMLDivElement>(null)

  // 渲染期同步预检：spec 能否绘制（renderSpec 纯函数；真正绘制在 effect 中做 DOM 副作用）。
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
    renderSpec(container, spec)
  }, [spec])

  if (renderError !== undefined) {
    return (
      <div className={styles.frame} role="alert">
        谱例绘制失败：{renderError}
      </div>
    )
  }
  return <div ref={containerRef} className={styles.frame} role="img" aria-label="五线谱谱例" />
}

export default VexExample
