/**
 * 依依相音 · 首页（owner：界面组）
 *
 * 3D 主视觉按契约 §8.2 懒加载 components/hero/ 默认导出（props: {height?, reduced?}），
 * 3D chunk 独立于所有路由（契约 §10.2）；无障碍与 reduced-motion 降级由 hero 内部处理。
 * 栏目入口用 EntryCard（纯展示导航，无测验无打分入口）。
 */
import { lazy, Suspense } from 'react'
import { EntryCard } from '@/components/ui/EntryCard'
import { Kicker } from '@/components/ui/Kicker'
import { Section } from '@/components/ui/Section'
import styles from './HomePage.module.css'

// 3D 主视觉整体懒加载：three/R3F 全部代码独立 chunk，首屏不加载（frontend-3d-stack.md 三）
const Hero3D = lazy(() => import('@/components/hero/Hero3D'))

const ENTRIES = [
  {
    to: '/staff-symbols',
    kicker: '图鉴 · GRAND STAFF',
    title: '五线谱符号图鉴',
    description: '谱号、音符时值、拍号调号、演奏记号——每个符号配定义、谱例与出处。',
  },
  {
    to: '/jianpu-symbols',
    kicker: '图鉴 · NUMBERED',
    title: '简谱符号图鉴',
    description: '高低音点、减时线、附点与简谱专属记号——含「异写」争议标注。',
  },
  {
    to: '/staff-tutorial',
    kicker: '教程 · 五线谱',
    title: '五线谱识谱教程',
    description: '从谱表坐标到音名定位：先认谱号定锚点，再按线间逐级推读。',
  },
  {
    to: '/jianpu-tutorial',
    kicker: '教程 · 简谱',
    title: '简谱识谱教程',
    description: '从唱名到节奏线：数字记音高，横线记时值，圆点记八度与附点。',
  },
  {
    to: '/pieces',
    kicker: '导读 · 真实谱例',
    title: '真实谱例导读',
    description: '以真实钢琴谱片段为例逐段读谱，谱例数据以 MusicXML 实测为准。',
  },
  {
    to: '/cheatsheet',
    kicker: '速查 · 对照',
    title: '简谱与五线谱对照速查',
    description: '同一件事在两种记谱体系里怎么写：逐项对照表。',
  },
] as const

export default function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        {/* 3D 主视觉：内部自带 ErrorBoundary → HeroFallback；reduced-motion 渲染静帧 */}
        <Suspense fallback={<div className={styles.heroFallback} aria-hidden="true" />}>
          <Hero3D height="min(56dvh, 520px)" />
        </Suspense>
        <div className={styles.heroText}>
          <Kicker>识谱教学 · 符号图鉴 · 纯展示</Kicker>
          <h1 className={styles.heroTitle}>依依相音</h1>
          <p className={styles.heroLead}>
            一座简谱与钢琴五线谱的识谱站点：符号逐一图鉴、体系逐项对照、真实谱例逐段导读。
            没有测验，没有打分——只把符号与谱面讲清楚。
          </p>
        </div>
      </section>

      <Section title="栏目" aside="六个入口">
        <div className={styles.entryGrid}>
          {ENTRIES.map((entry) => (
            <EntryCard
              key={entry.to}
              to={entry.to}
              kicker={entry.kicker}
              title={entry.title}
              description={entry.description}
            />
          ))}
        </div>
      </Section>
    </div>
  )
}
