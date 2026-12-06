/**
 * 真实谱例导读页（owner：界面组）
 *
 * 曲例数据来自内容组 @/data/pieces（PieceEntry，owner 内容组，只 import）。
 * 事实纪律：所有参数与分段讲解由内容组以 MusicXML/PDF 文本层实测核实；
 * 未核实的陈述不进本页。纯展示导读，无测验无打分。
 */
import { SectionPage } from '@/components/ui/SectionPage'
import { Section } from '@/components/ui/Section'
import { allPieces, audioOnlyEntries } from '@/data/pieces'
import styles from './PiecesPage.module.css'

export default function PiecesPage() {
  return (
    <SectionPage
      kicker="导读 · 真实谱例"
      title="真实谱例导读"
      lead="以真实钢琴谱为例读谱：先看整体参数（调号、拍号、速度、小节数），再逐段看谱面上发生了什么。分段均不超过 16 小节，所有「第几小节有什么」的陈述以谱面文件实测为准。"
    >
      {allPieces.map((piece) => (
        <Section
          key={piece.id}
          title={piece.title}
          aside={piece.totalMeasures === undefined ? '小节数待核' : `${piece.totalMeasures} 小节`}
        >
          <div className={styles.card}>
            <p className={styles.credit}>
              {piece.originalArtist}（本家）· {piece.engraver}（制谱）
            </p>
            <dl className={styles.meta}>
              <div className={styles.metaItem}>
                <dt>调号</dt>
                <dd>{piece.keyName}</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>拍号</dt>
                <dd>{piece.timeSignature}</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>速度</dt>
                <dd>四分音符 = {piece.tempo}</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>谱面素材</dt>
                <dd>{piece.format === 'musicxml' ? 'MusicXML + MIDI' : '仅 PDF'}</dd>
              </div>
            </dl>
            <p className={styles.description}>{piece.summary}</p>
            <h3 className={styles.pointsTitle}>读谱要点</h3>
            <ul className={styles.highlights}>
              {piece.teachingPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            {piece.segments.length > 0 ? (
              <div className={styles.segments}>
                <h3 className={styles.pointsTitle}>分段导读</h3>
                {piece.segments.map((segment) => (
                  <div key={segment.id} className={styles.segment}>
                    <p className={styles.segmentTitle}>
                      {segment.title}
                      <span className={styles.segmentRange}>
                        第 {segment.measures[0]}–{segment.measures[1]} 小节
                      </span>
                    </p>
                    <p className={styles.segmentText}>{segment.narration}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Section>
      ))}

      {audioOnlyEntries.length > 0 ? (
        <Section title="独立试听素材">
          {audioOnlyEntries.map((entry) => (
            <div key={entry.id} className={styles.card}>
              <p className={styles.credit}>{entry.title}（音频，无对应谱面）</p>
              <p className={styles.description}>{entry.summary}</p>
            </div>
          ))}
        </Section>
      ) : null}

      {allPieces.length === 0 ? <p className={styles.pending}>曲例导读整理中。</p> : null}
    </SectionPage>
  )
}
