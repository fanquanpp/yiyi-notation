/**
 * 依依相音 · 图鉴条目卡（owner：界面组）
 *
 * 契约 §8.1：按 entry.staff / example.system 选择渲染 VexExample 或 JianpuScore
 * （两个组件直接 import 自 components/notation/，owner 引擎组）。
 * 卡片模板照契约 §9.3：1px 直角描边 + card 底，hover 只换边框色。
 * SMuFL 单符号用 --pg-font-music（Bravura Text）直排展示。
 */
import { lazy, Suspense } from 'react'
import type { SymbolEntry } from '@/types/notation'
import { smuflChar } from '@/lib/smufl'
import styles from './SymbolCard.module.css'

// 谱面组件来自引擎组（components/notation/），带各自的样式与交互，全部懒加载——
// 图鉴页一次列出几十张卡，谱面库（VexFlow/OSMD）不应进首屏包。
const VexExample = lazy(() => import('@/components/notation/VexExample'))
const JianpuScore = lazy(() => import('@/components/notation/JianpuScore'))

export interface SymbolCardProps {
  entry: SymbolEntry
  /** 展开与否由图鉴页统一管理（卡片本身不做折叠态） */
  expanded?: boolean
}

export function SymbolCard({ entry, expanded = false }: SymbolCardProps) {
  const example = entry.example

  return (
    <article className={styles.card} aria-labelledby={`symbol-${entry.id}`}>
      <header className={styles.head}>
        {/* SMuFL 字形：glyphSmufl 是字形名（如 gClef），须经码位映射表转成
            U+Exxx 字符再交给 Bravura Text 渲染；未收录的字形名不显示文字
            （防止字形名被当普通文本渲染撑爆卡片），只留占位框。 */}
        <span className={styles.glyph} aria-hidden="true">
          {entry.glyphSmufl !== undefined ? (smuflChar(entry.glyphSmufl) ?? '') : ''}
        </span>
        <div>
          <h3 id={`symbol-${entry.id}`} className={styles.name}>
            {entry.nameZh}
          </h3>
          {entry.nameEn ? <p className={styles.nameEn}>{entry.nameEn}</p> : null}
        </div>
      </header>

      <p className={styles.summary}>{entry.summary}</p>

      {entry.playingEffect ? (
        <p className={styles.effect}>
          <span className={styles.effectLabel}>奏效：</span>
          {entry.playingEffect}
        </p>
      ) : null}

      {entry.variantNotes ? <p className={styles.variant}>异写：{entry.variantNotes}</p> : null}

      {expanded && example ? (
        <div className={styles.example}>
          <ExampleFrame entry={entry} />
        </div>
      ) : (
        <p className={styles.examplePending}>谱例待补（本条以文字定义与出处承载）</p>
      )}

      <footer className={styles.sources}>
        <span className={styles.sourcesLabel}>出处</span>
        {entry.sources.length === 0 ? (
          <p className={styles.sourceNote}>
            本条暂无可核实出处（调研图例缺失，待补权威教材后拆条）。
          </p>
        ) : (
          <ul className={styles.sourceList}>
            {entry.sources.map((source) => (
              <li key={source.url}>
                <a className={styles.sourceLink} href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>
                {source.note ? <span className={styles.sourceNote}>（{source.note}）</span> : null}
              </li>
            ))}
          </ul>
        )}
      </footer>
    </article>
  )
}

function ExampleFrame({ entry }: { entry: SymbolEntry }) {
  const example = entry.example
  if (!example) return null

  return (
    <Suspense fallback={<p className={styles.exampleLoading}>谱例加载中……</p>}>
      {example.system === 'vex' ? (
        <VexExample spec={example.spec} />
      ) : example.system === 'jianpu' ? (
        <JianpuScore score={example.spec} />
      ) : (
        <div className={styles.bothWrap}>
          <VexExample spec={example.vex} />
          <JianpuScore score={example.jianpu} />
        </div>
      )}
    </Suspense>
  )
}
