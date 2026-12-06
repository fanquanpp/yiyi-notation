/**
 * 五线谱谱例组件（OSMD 封装，owner：引擎组）——纯静态展示。
 *
 * 内部 `osmd.load(xml)` → `render()`（staff-rendering.md 4.1 官方最小示例）。
 * 无点击定位、无播放走带——谱例即图片，讲解语义由周边图文承担。
 */

import { useEffect, useRef, useState } from 'react'
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'
import type { StaffExampleProps } from '@/types/notation'
import styles from './StaffExample.module.css'

export function StaffExample(props: StaffExampleProps): React.JSX.Element {
  const { xml, measures } = props
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | undefined>(undefined)

  // 主效果：load + render（xml 或 measures 变化时重渲）
  useEffect(() => {
    const container = containerRef.current
    if (container === null) return
    let disposed = false
    const osmd = new OpenSheetMusicDisplay(container, {
      backend: 'svg',
      drawTitle: false,
      drawSubtitle: false,
      drawComposer: false,
      drawLyricist: false,
      autoResize: false,
    })

    const run = async (): Promise<void> => {
      try {
        await osmd.load(xml)
        if (disposed) return
        // measures 为调用方兜底二次裁切参数（含端点）；XML 层切片由 lib/musicxml.ts
        // sliceMeasures 负责，本组件原样渲染传入的 xml。
        void measures
        osmd.render()
        setError(undefined)
      } catch (e) {
        if (!disposed) setError(e instanceof Error ? e.message : String(e))
      }
    }
    void run()

    return () => {
      disposed = true
      container.replaceChildren()
    }
  }, [xml, measures])

  if (error !== undefined) {
    return (
      <div className={styles.frame} role="alert">
        谱例渲染失败：{error}
      </div>
    )
  }
  return <div ref={containerRef} className={styles.frame} role="img" aria-label="五线谱谱例" />
}

export default StaffExample
