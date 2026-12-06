/*
 * HeroStaff —— 首页主视觉（纯 2D 静态 SVG）。
 *
 * 原 3D 方案（three.js/R3F）已按需求整体移除；本组件即原降级静态图
 * （HeroFallback）转正：大谱表五线 × 2 + 谱号几何近似 + 音符头，
 * 全部纯色几何 SVG（禁令 8：图标只用纯色几何 SVG；禁令 4：无渐变）。
 * 装饰性图形：aria-hidden，不进无障碍树与 SEO；页面语义由标题承担。
 */
import styles from './HeroStaff.module.css'

/** 单条五线的 y 基准：两条谱表共用一套比例坐标（viewBox 0 0 800 360）。 */
const TREBLE_LINES = [96, 114, 132, 150, 168]
const BASS_LINES = [216, 234, 252, 270, 288]

/** 音符头（椭圆 + 符干）位置：x、y、谱表归属。 */
const NOTE_HEADS: Array<{ x: number; y: number; stemUp: boolean }> = [
  { x: 250, y: 123, stemUp: true }, // 高音谱表 B4 线附近
  { x: 330, y: 132, stemUp: true },
  { x: 410, y: 114, stemUp: true },
  { x: 490, y: 141, stemUp: true },
  { x: 570, y: 123, stemUp: false },
  { x: 650, y: 105, stemUp: false },
  { x: 330, y: 243, stemUp: true }, // 低音谱表区域
  { x: 470, y: 261, stemUp: true },
  { x: 610, y: 234, stemUp: true },
]

function StaffLines({ ys, width }: { ys: readonly number[]; width: number }): React.ReactElement {
  const x0 = width
  return (
    <>
      {ys.map((y) => (
        <line key={y} x1={x0} y1={y} x2={800 - x0} y2={y} className={styles.line} />
      ))}
    </>
  )
}

/** 静态主视觉：直角 1px 描边容器 + 纯色几何谱表图形。 */
export default function HeroStaff(): React.ReactElement {
  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 800 360"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        {/* 大谱表：高音谱表 + 低音谱表 */}
        <StaffLines ys={TREBLE_LINES} width={120} />
        <StaffLines ys={BASS_LINES} width={120} />
        {/* 花括线：直角折线代替弧线（禁令 6：弧形） */}
        <path d="M 96 96 L 108 96 M 96 288 L 108 288 M 96 96 L 96 288" className={styles.brace} />
        {/* 高音谱号：纯色几何近似形（竖干 + 环）——装饰层，语义由页面标题承担 */}
        <g className={styles.clef}>
          <circle cx={142} cy={150} r={12} />
          <path d="M 142 162 L 142 66 Q 142 54 152 54" />
        </g>
        {/* 低音谱号：点 + 弧形起笔的几何近似 */}
        <g className={styles.clef}>
          <circle cx={136} cy={234} r={7} />
          <circle cx={136} cy={261} r={7} />
          <path d="M 128 234 Q 128 216 152 216" />
        </g>
        {/* 音符：实色椭圆头 + 直线符干，无光晕无渐变 */}
        {NOTE_HEADS.map((n) => (
          <g key={`${n.x}-${n.y}`} className={styles.note}>
            <ellipse cx={n.x} cy={n.y} rx={11} ry={8} transform={`rotate(-18 ${n.x} ${n.y})`} />
            {n.stemUp ? (
              <line x1={n.x + 10} y1={n.y} x2={n.x + 10} y2={n.y - 44} className={styles.stem} />
            ) : (
              <line x1={n.x - 10} y1={n.y} x2={n.x - 10} y2={n.y + 44} className={styles.stem} />
            )}
          </g>
        ))}
        {/* 小节线：直角竖线 */}
        <line x1={300} y1={96} x2={300} y2={168} className={styles.line} />
        <line x1={540} y1={96} x2={540} y2={168} className={styles.line} />
        <line x1={300} y1={216} x2={300} y2={288} className={styles.line} />
        <line x1={540} y1={216} x2={540} y2={288} className={styles.line} />
      </svg>
      <p className={styles.caption}>大谱表示意 · 纯展示</p>
    </div>
  )
}
