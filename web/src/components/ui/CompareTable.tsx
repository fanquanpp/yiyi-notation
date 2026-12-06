/**
 * 依依相音 · 对照表通用件（owner：界面组）
 *
 * 直角 1px 描边表格（shuzidz.html 的符号词典结构在浅色纸感下的重做，
 * local-survey.md 3.1：「最值得原样保留结构的页面」）。
 * 简谱写法列用 --pg-font-music 之外的正文字体（数字主体），谱面符号列才用音乐字体。
 */
import type { ReactNode } from 'react'
import styles from './CompareTable.module.css'

export interface CompareTableColumn {
  key: string
  header: string
  /** 该列是否用 SMuFL 音乐字体展示（如五线谱符号字形） */
  musicFont?: boolean
  width?: string
}

export interface CompareTableRow {
  key: string
  cells: Record<string, ReactNode>
}

export interface CompareTableProps {
  columns: readonly CompareTableColumn[]
  rows: readonly CompareTableRow[]
  /** 无障碍摘要（caption） */
  caption?: string
}

export function CompareTable({ columns, rows, caption }: CompareTableProps) {
  return (
    <div className={styles.scrollWrap}>
      <table className={styles.table}>
        {caption ? <caption className={styles.caption}>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={styles.th}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className={styles.tr}>
              {columns.map((col) => (
                <td key={col.key} className={col.musicFont ? styles.tdMusic : styles.td}>
                  {row.cells[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
