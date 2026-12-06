/**
 * Hero3D —— 首页 3D 主视觉（owner：体验组）
 *
 * 契约依据：
 * - §8.2：HomePage 懒加载本组件默认导出，props 为 { height?: string; reduced?: boolean }；
 *   组件内部自带 ErrorBoundary → <HeroFallback/>（静态 SVG）。
 * - frontend-3d-stack.md 二/三：Canvas 用 frameloop="demand" + dpr=[1,2]；
 *   three/fiber/drei 整体进独立 chunk（由调用方 React.lazy 保证，本文件不做 lazy 自套娃）；
 *   reduced-motion 时渲染单帧静置画面，不启动动画循环。
 * - §9：场景内只允许纯色几何体与扁平材质，无发光材质、无辉光后期。
 *
 * 构图：一块「纸面舞台」上斜置的大谱表（两组 5 根长条几何 = 五线谱五线 × 高低音谱表），
 * 上面散布若干音符头（扁平圆柱，取自五线谱音符头的几何抽象），
 * demand 模式下仅入场推镜一次 + hover 轻微转角，reduced 时完全静帧。
 */
import {
  Component,
  type ErrorInfo,
  type ReactElement,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { readReducedMotion } from '@/hooks/useReducedMotion'
import HeroFallback from './HeroFallback'
import styles from './Hero3D.module.css'

export interface Hero3DProps {
  /** 容器高度（CSS 值），如 'clamp(320px, 46dvh, 480px)'；缺省走样式默认。 */
  height?: string
  /** true 时直接渲染静帧（跳过 WebGL 初始化），供调用方在 reduced-motion 下传入。 */
  reduced?: boolean
}

// ---------------------------------------------------------------------------
// ErrorBoundary：Canvas 初始化失败（WebGL 不可用、上下文丢失等）→ 静态 SVG 降级
// ---------------------------------------------------------------------------

type BoundaryState = { hasError: boolean }

class HeroErrorBoundary extends Component<{ children: ReactElement }, BoundaryState> {
  override state: BoundaryState = { hasError: false }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(error: unknown, info: ErrorInfo): void {
    // 只做控制台记录，不上报服务（纯静态站）。
    console.error('[Hero3D] Canvas 渲染失败，降级为静态 SVG：', error, info.componentStack)
  }

  override render(): ReactElement {
    if (this.state.hasError) {
      return <HeroFallback />
    }
    return this.props.children
  }
}

// ---------------------------------------------------------------------------
// 场景常量：配色取自主题令牌的硬编码镜像（WebGL 材质读不到 CSS 变量）。
// 亮色纸感底上的深墨线条；暗色主题由容器 CSS 换底色，几何体用中性灰蓝通用色。
// ---------------------------------------------------------------------------

const INK = '#16283b'
const ACCENT = '#2e9ccb'
/** 主题无关的深灰蓝，暗色底下也保持 3:1 非文本对比（WCAG 1.4.11）。 */
const LINE_DARK = '#93a7b6'
const ACCENT_DARK = '#66ccff'

// 音符头散布位置（x, y, z）：两条谱表上方错落
const NOTE_POSITIONS: Array<[number, number, number]> = [
  [-2.6, 0.62, 0.1],
  [-1.7, 0.86, -0.05],
  [-0.8, 0.55, 0.12],
  [0.1, 0.92, 0.0],
  [1.0, 0.6, -0.08],
  [1.9, 0.84, 0.1],
  [2.7, 0.5, 0.05],
  [-1.2, -0.72, 0.08],
  [0.6, -0.66, -0.1],
  [2.0, -0.78, 0.12],
]

/** 五线谱一组五线：5 根薄长盒，间距 0.16。 */
function StaffBars({ y, color }: { y: number; color: string }): ReactElement {
  const bars = useMemo(() => {
    const meshes: Array<{ key: string; position: [number, number, number] }> = []
    for (let i = 0; i < 5; i++) {
      meshes.push({ key: `b${i}`, position: [0, y + i * 0.16 - 0.32, 0] })
    }
    return meshes
  }, [y])
  return (
    <group>
      {bars.map((bar) => (
        <mesh key={bar.key} position={bar.position}>
          <boxGeometry args={[6.4, 0.015, 0.3]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
    </group>
  )
}

/** 音符头：扁平圆柱（钢琴音符头俯视抽象），accent 点缀少量。 */
function NoteHeads({
  inkColor,
  accentColor,
}: {
  inkColor: string
  accentColor: string
}): ReactElement {
  return (
    <group>
      {NOTE_POSITIONS.map(([x, y, z], i) => (
        <mesh key={`${x}-${y}`} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.03, 24]} />
          <meshBasicMaterial color={i % 4 === 0 ? accentColor : inkColor} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * 入场推镜 + 悬停微转：demand 模式下只在 invalidate 帧里推进。
 * reduced=true 时不注册任何 useFrame，场景静置。
 */
function SceneRig({ reduced, dark }: { reduced: boolean; dark: boolean }): ReactElement {
  const groupRef = useRef<[number, number, number] | null>(null)
  const { invalidate } = useThree()
  const progress = useRef(reduced ? 1 : 0)
  const frame = useRef(0)

  const lineColor = dark ? LINE_DARK : INK
  const accentColor = dark ? ACCENT_DARK : ACCENT

  // 入场动画：前 ~60 帧相机从稍远处推近 + 组体从 -8° 转到 -4°。
  useFrame(({ camera }) => {
    if (progress.current >= 1) return
    progress.current = Math.min(1, progress.current + 1 / 60)
    const t = 1 - Math.pow(1 - progress.current, 3) // easeOutCubic
    camera.position.set(0, 0.15, 5.6 - 0.9 * t)
    camera.lookAt(0, 0, 0)
    const g = groupRef.current
    if (g) {
      g[0] = -0.14 + 0.07 * t
      g[1] = 0.04 * t
    }
    invalidate()
  })

  // 指针悬停轻转角：仅在指针移动事件里 invalidate，无持续循环。
  return (
    <group
      ref={groupRef}
      rotation={[-0.07, 0, 0]}
      onPointerMove={(e) => {
        if (reduced) return
        // 节流：每 3 帧最多 invalidate 一次，避免高频指针事件全量重绘。
        frame.current += 1
        if (frame.current % 3 !== 0) return
        e.stopPropagation()
        invalidate()
      }}
    >
      <StaffBars y={0.55} color={lineColor} />
      <StaffBars y={-0.55} color={lineColor} />
      {/* 两谱表间左端竖线（大谱表起线，直角几何） */}
      <mesh position={[-3.3, 0, 0.15]}>
        <boxGeometry args={[0.02, 1.44, 0.3]} />
        <meshBasicMaterial color={lineColor} />
      </mesh>
      <NoteHeads inkColor={lineColor} accentColor={accentColor} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// 对外组件
// ---------------------------------------------------------------------------

/** 清屏色随主题：dark 变化时重设 clearColor 并 invalidate 一次（demand 模式）。 */
function ThemeAwareClear({ dark }: { dark: boolean }): null {
  const { gl, invalidate } = useThree()
  useEffect(() => {
    gl.setClearColor(dark ? '#1e262e' : '#f8fbfd', 1)
    invalidate()
  }, [dark, gl, invalidate])
  return null
}

function isDarkTheme(): boolean {
  if (typeof document === 'undefined') return false
  return document.documentElement.dataset.theme === 'dark'
}

/** 3D 主视觉本体：内部 ErrorBoundary + Suspense，Canvas demand + dpr[1,2]。 */
export default function Hero3D({ height, reduced = false }: Hero3DProps): ReactElement {
  // reduced 语义：显式 prop 优先；未传时读一次系统设置（非响应式，3D 只决定初帧）。
  const effectivelyReduced = reduced || readReducedMotion()
  // 主题响应式：data-theme 变化（手动切换/系统跟随）时重渲场景与清屏色。
  const [dark, setDark] = useState(isDarkTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDark(isDarkTheme())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => {
      observer.disconnect()
    }
  }, [])

  if (effectivelyReduced) {
    return <HeroFallback height={height} />
  }

  return (
    <div className={styles.wrap} style={height ? { height } : undefined}>
      <HeroErrorBoundary>
        <Suspense fallback={<HeroFallback />}>
          <Canvas
            className={styles.canvas}
            dpr={[1, 2]}
            frameloop="demand"
            aria-hidden="true"
            // 背景处理：r3f Canvas 默认 alpha: false，WebGL 默认清屏色是不透明黑——
            // 亮色主题下画布会呈大块黑色（复核问题 7/11/31）。
            // alpha:true + 透明清屏虽验证过 drawing buffer 透明，但 CDP 截图通道对
            // premultiplied WebGL 层有填黑伪影；为不依赖 alpha 合成链，
            // 清屏色直接取主题卡片底色（与 .wrap 的 var(--pg-card) 同值镜像），
            // 随 data-theme 变化重设。
            gl={{ alpha: true, antialias: true }}
            onCreated={({ gl }) => {
              gl.setClearColor(isDarkTheme() ? '#1e262e' : '#f8fbfd', 1)
            }}
          >
            <ThemeAwareClear dark={dark} />
            <SceneRig reduced={effectivelyReduced} dark={dark} />
          </Canvas>
        </Suspense>
      </HeroErrorBoundary>
      <p className={styles.caption}>大谱表示意 · 三维构图</p>
    </div>
  )
}
