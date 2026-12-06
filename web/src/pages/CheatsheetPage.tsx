/**
 * 简谱与五线谱对照速查页（owner：界面组）
 *
 * shuzidz.html「符号词典对照表」结构在纸感风格下的重做（local-survey.md 3.1）。
 * 全部为静态对照表（纯展示），用 CompareTable 通用件；SMuFL 字形列用音乐字体列。
 */
import { CompareTable } from '@/components/ui/CompareTable'
import type { CompareTableColumn, CompareTableRow } from '@/components/ui/CompareTable'
import { Section } from '@/components/ui/Section'
import { SectionPage } from '@/components/ui/SectionPage'
import styles from './CheatsheetPage.module.css'

/** 表格列模板：五线谱写法列用 Bravura Text 音乐字体展示 SMuFL 字形 */
const STAFF_COL: CompareTableColumn = {
  key: 'staff',
  header: '五线谱写法',
  musicFont: true,
  width: '120px',
}
const JIANPU_COL: CompareTableColumn = { key: 'jianpu', header: '简谱写法', width: '140px' }
const MEANING_COL: CompareTableColumn = { key: 'meaning', header: '含义' }

const COLUMNS_PITCH: readonly CompareTableColumn[] = [
  { key: 'item', header: '要素', width: '110px' },
  STAFF_COL,
  JIANPU_COL,
  MEANING_COL,
]

const COLUMNS_RHYTHM: readonly CompareTableColumn[] = [
  { key: 'item', header: '时值', width: '110px' },
  STAFF_COL,
  JIANPU_COL,
  { key: 'value', header: '以四分音符为 1', width: '140px' },
]

const ROWS_PITCH: readonly CompareTableRow[] = [
  {
    key: 'clef',
    cells: {
      item: '定音锚点',
      staff: '𝄞 / 𝄢（谱号）',
      jianpu: '1=X（调号）',
      meaning:
        '五线谱靠谱号把线间映射到音高；简谱靠调号声明「1（do）等于哪个音」，其余唱名按大调音阶推。',
      note: '简谱默认可动唱名（movable do），五线谱为固定音高坐标。',
    },
  },
  {
    key: 'octave',
    cells: {
      item: '八度',
      staff: '谱表位置上移/下移一组线间',
      jianpu: '数字上方/下方加圆点（每点一个八度）',
      meaning: '两种体系都用「位置」表达八度：一个用谱表纵向位置，一个用圆点个数。',
      note: '本站简谱渲染的圆点只用于八度点与附点（断音另用 ▼）。',
    },
  },
  {
    key: 'accidental',
    cells: {
      item: '临时变音',
      staff: '♯ ♭ ♮',
      jianpu: '数字左上角记 # / b / 还原号',
      meaning: '升降半音的临时修饰；五线谱内一小节内有效，简谱按「同小节同数字同八度」判定生效。',
      note: '判定规则细节见简谱符号图鉴「临时变音记号」条目。',
    },
  },
  {
    key: 'scale',
    cells: {
      item: '大调音阶（1=C）',
      staff: 'C D E F G A B',
      jianpu: '1 2 3 4 5 6 7',
      meaning: 'C 大调下两者一一对应；其余调号下简谱唱名仍按大调全全半全全全半关系推。',
      note: '音级间隔：全全半全全全半。',
    },
  },
]

const ROWS_RHYTHM: readonly CompareTableRow[] = [
  {
    key: 'whole',
    cells: { item: '全音符', staff: '𝅝', jianpu: '1 - - -（延续线）', value: '4' },
  },
  {
    key: 'half',
    cells: { item: '二分音符', staff: '𝅗𝅥', jianpu: '1 -（或 1 一条下划线体系）', value: '2' },
  },
  {
    key: 'quarter',
    cells: { item: '四分音符', staff: '♩', jianpu: '1', value: '1' },
  },
  {
    key: 'eighth',
    cells: { item: '八分音符', staff: '♪', jianpu: '1（下加一条减时线）', value: '0.5' },
  },
  {
    key: 'sixteenth',
    cells: { item: '十六分音符', staff: '𝅘𝅥𝅯', jianpu: '1（下加两条减时线）', value: '0.25' },
  },
  {
    key: 'dot',
    cells: {
      item: '附点',
      staff: '音符右侧记 ·',
      jianpu: '数字右侧记 ·',
      value: '延长原时值的一半（×1.5）',
    },
  },
  {
    key: 'rest-quarter',
    cells: { item: '四分休止', staff: '𝄽', jianpu: '0', value: '1' },
  },
]

const ROWS_STRUCTURE: readonly CompareTableRow[] = [
  {
    key: 'barline',
    cells: {
      item: '小节线',
      staff: '竖线 |',
      jianpu: '竖线 |',
      meaning: '两体系一致：按拍号把乐句切成等拍长的小节。',
    },
  },
  {
    key: 'repeat',
    cells: {
      item: '反复记号',
      staff: '𝄇 𝄆',
      jianpu: ':|| ||:',
      meaning: '记号之间演奏两遍；简谱写法与五线谱同义。',
      note: '详见图鉴「反复记号」条目。',
    },
  },
  {
    key: 'time',
    cells: {
      item: '拍号',
      staff: '4/4（谱号后上下叠写）',
      jianpu: '4/4（调号后单行写）',
      meaning: '都表示「以四分音符为一拍，每小节四拍」。',
    },
  },
]

export default function CheatsheetPage() {
  return (
    <SectionPage
      kicker="速查 · 对照"
      title="简谱与五线谱对照速查"
      lead="同一件事在两种记谱体系里怎么写。这里只做对照与提示；每一项的完整讲解见两个图鉴与教程页。"
    >
      <Section title="音高体系">
        <CompareTable
          columns={COLUMNS_PITCH}
          rows={ROWS_PITCH}
          caption="音高要素在两种记谱体系中的对照"
        />
      </Section>

      <Section title="时值体系">
        <CompareTable
          columns={COLUMNS_RHYTHM}
          rows={ROWS_RHYTHM}
          caption="音符时值在两种记谱体系中的对照（以四分音符 = 1）"
        />
      </Section>

      <Section title="结构记号">
        <CompareTable
          columns={COLUMNS_PITCH}
          rows={ROWS_STRUCTURE}
          caption="小节线、拍号、反复记号的对照"
        />
      </Section>

      <p className={styles.footNote}>
        说明：表格中的 Unicode 音乐字符（𝄞 ♩ ♪ 等）仅为网页文本示意；正式谱面渲染见各图鉴条目的
        Bravura/谱面组件。简谱减时线体系与「延续线」写法的细节差异见简谱符号图鉴对应条目。
      </p>
    </SectionPage>
  )
}
