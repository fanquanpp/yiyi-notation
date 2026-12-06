/**
 * 简谱符号图鉴页（owner：界面组）
 *
 * 数据来自内容组 @/data/symbols（只 import）；只取简谱相关条目
 * （staff = 'numbered' | 'both'），分类键用 jianpu-* 系列。
 */
import { useMemo, useState } from 'react'
import { SectionPage } from '@/components/ui/SectionPage'
import { Section } from '@/components/ui/Section'
import { SymbolCard } from '@/components/ui/SymbolCard'
import { allSymbolEntries, symbolCategories } from '@/data/symbols'
import styles from './SymbolsPage.module.css'

const CATEGORY_ORDER = [
  'jianpu-basics',
  'jianpu-articulation',
  'jianpu-ornament',
  'jianpu-repeats',
] as const

export default function JianpuSymbolsPage() {
  const entries = useMemo(() => allSymbolEntries.filter((entry) => entry.staff !== 'grand'), [])
  const [active, setActive] = useState<string>('all')

  const categories = useMemo(() => {
    const present = new Set(entries.map((entry) => entry.category))
    return CATEGORY_ORDER.filter((key) => present.has(key))
  }, [entries])

  const filtered = useMemo(
    () => (active === 'all' ? entries : entries.filter((entry) => entry.category === active)),
    [entries, active],
  )

  return (
    <SectionPage
      kicker="图鉴 · NUMBERED NOTATION"
      title="简谱符号图鉴"
      lead="简谱用数字记音高、横线记时值、圆点记八度与附点——这套体系里每个记号的位置都有含义。条目给出定义、写法要点与「异写」争议标注；带「谱例」标记的条目附可点击谱例，演奏法与反复类条目暂以文字说明为主。"
    >
      <Section title="分类" aside={`共 ${entries.length} 条`}>
        <div className={styles.filterRow} role="group" aria-label="按分类过滤">
          <FilterButton activeKey={active} keyName="all" label="全部" onPick={setActive} />
          {categories.map((key) => (
            <FilterButton
              key={key}
              activeKey={active}
              keyName={key}
              label={symbolCategories[key]?.nameZh ?? key}
              onPick={setActive}
            />
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((entry) => (
            <SymbolCard key={entry.id} entry={entry} expanded />
          ))}
        </div>
      </Section>
    </SectionPage>
  )
}

function FilterButton({
  activeKey,
  keyName,
  label,
  onPick,
}: {
  activeKey: string
  keyName: string
  label: string
  onPick: (key: string) => void
}) {
  const isActive = activeKey === keyName
  return (
    <button
      type="button"
      className={isActive ? `${styles.filter} ${styles.filterActive}` : styles.filter}
      onClick={() => onPick(keyName)}
      aria-pressed={isActive}
    >
      {label}
    </button>
  )
}
