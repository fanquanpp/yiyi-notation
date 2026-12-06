/**
 * 简谱识谱教程页（owner：界面组）
 *
 * 教程数据来自内容组 @/data/lessons（tutorialById('jianpu-tutorial')，owner 内容组，只 import）。
 * 纯展示教学：只有讲解与谱例线索，无测验、无练习、无打分（契约 §0.1）。
 */
import { SectionPage } from '@/components/ui/SectionPage'
import { Section } from '@/components/ui/Section'
import { tutorialById } from '@/data/lessons'
import styles from './TutorialPage.module.css'

export default function JianpuTutorialPage() {
  const tutorial = tutorialById('jianpu-tutorial')
  if (!tutorial) return <p className={styles.pending}>教程内容整理中。</p>

  return (
    <SectionPage kicker="教程 · 简谱" title={tutorial.title} lead={tutorial.subtitle}>
      {tutorial.chapters.map((chapter, index) => (
        <Section key={chapter.id} title={chapter.title} aside={`第 ${index + 1} 章`}>
          <div className={styles.card}>
            <p className={styles.summary}>{chapter.summary}</p>
            {chapter.sections.map((section) => (
              <div key={section.id} className={styles.section}>
                <h3 className={styles.sectionTitle}>{section.title}</h3>
                <p className={styles.body}>{section.body}</p>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </SectionPage>
  )
}
