/**
 * 五线谱符号图鉴页（owner：界面组）
 *
 * 数据来自内容组聚合模块 @/data/symbols（owner 内容组，先建者拥有——只 import）。
 * 分类过滤 + 展开谱例；无搜索框（简谱版才有对照表结构需求），保持图鉴卡片流。
 */
import { useMemo, useState } from 'react'
import { SectionPage } from '@/components/ui/SectionPage'
import { Section } from '@/components/ui/Section'
import { SymbolCard } from '@/components/ui/SymbolCard'
import { allSymbolEntries, symbolCategories } from '@/data/symbols'
import styles from './SymbolsPage.module.css'

const CATEGORY_ORDER = [
  'clefs',
  'notes-and-rests',
  'accidentals-and-keys',
  'time-signatures',
  'articulation',
  'ornaments',
  'dynamics-and-tempo',
  'repeats-and-structure',
  'piano-specific',
] as const

export default function StaffSymbolsPage() {
  // 只取五线谱相关条目（staff = 'grand' | 'both'）
  const entries = useMemo(() => allSymbolEntries.filter((entry) => entry.staff !== 'numbered'), [])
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
      kicker="图鉴 · GRAND STAFF"
      title="五线谱符号图鉴"
      lead="从谱号到演奏记号：每个符号给出定义、中文译名与奏效说明；带「谱例」标记的条目附可点击谱例，暂缺谱例的条目以文字与出处承载。定义以英文 Wikipedia 与 Dolmetsch 交叉核实，出处逐条列出。"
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
