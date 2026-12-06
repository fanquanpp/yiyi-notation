/**
 * 关于与许可页（owner：界面组）
 *
 * 内容纪律落地点：Wikipedia 引用统一署名 CC BY-SA 4.0；
 * 上山岗.mp3 ID3 无署名信息，页面如实写「来源未标注」不得虚构作者（local-survey.md 3.6）；
 * 音频采样来源 smplr 默认采样库（smpldsnds.github.io，AKAI Public Domain 采样）。
 */
import { CompareTable } from '@/components/ui/CompareTable'
import type { CompareTableColumn, CompareTableRow } from '@/components/ui/CompareTable'
import { Section } from '@/components/ui/Section'
import { SectionPage } from '@/components/ui/SectionPage'
import styles from './AboutPage.module.css'

const COLUMNS: readonly CompareTableColumn[] = [
  { key: 'material', header: '素材', width: '220px' },
  { key: 'source', header: '来源' },
  { key: 'license', header: '许可', width: '200px' },
]

const ROWS: readonly CompareTableRow[] = [
  {
    key: 'musicxml',
    cells: {
      material: '笨鸥 / 南京夜无电波讯号（MusicXML、MIDI、PDF）',
      source: '谱面署名：純白／ilem（本家），唐朝那些事儿（制谱）——PDF 文本层原样保留',
      license: '教学演示引用，版权归原作者所有',
    },
  },
  {
    key: 'mp3',
    cells: {
      material: '上山岗.mp3（试听音频，无对应谱面）',
      source: '来源未标注（文件 ID3 标签仅含编码器信息，无署名）',
      license: '未标注；不得虚构作者',
    },
  },
  {
    key: 'wiki',
    cells: {
      material: '符号定义与译名（两份图鉴）',
      source: '英文/中文 Wikipedia 相关条目，逐条出处见各图鉴卡片',
      license: 'CC BY-SA 4.0（本页统一署名）',
    },
  },
  {
    key: 'dolmetsch',
    cells: {
      material: '教学解释交叉参考',
      source: 'Dolmetsch Online Music Theory 第 1–26 课（仅事实引用，不整段复制）',
      license: '事实引用与出处标注',
    },
  },
  {
    key: 'samples',
    cells: {
      material: '钢琴采样音源（点击谱面发声）',
      source: 'smplr 默认采样库（smpldsnds.github.io），AKAI Public Domain 采样',
      license: 'Public Domain（采样）／MIT（smplr 代码）',
    },
  },
  {
    key: 'fonts',
    cells: {
      material: '字体：Noto Sans SC、Ma Shan Zheng、Bravura Text',
      source: 'Google Fonts / SMuFL 项目，经 fontsource 自托管分片',
      license: 'OFL-1.1',
    },
  },
  {
    key: 'notation-engine',
    cells: {
      material: '开源库：VexFlow、OSMD、tonal、smplr、tone、three.js 等',
      source: '版本与许可清单见仓库 README（VexFlow/tonal/smplr/three 等均为 MIT；OSMD 为 BSD-3）',
      license: 'MIT / BSD-3 / Apache-2.0（以各库 LICENSE 为准）',
    },
  },
]

export default function AboutPage() {
  return (
    <SectionPage
      kicker="关于 · LICENSE"
      title="关于与许可"
      lead="依依相音是一个纯展示型的识谱教学站点：没有测验、练习、打分与进度徽章——只提供符号图鉴、体系对照与真实谱例导读。"
    >
      <Section title="站点定位">
        <div className={styles.prose}>
          <p>
            本站是「依依相音」系列生态的网页部分。内容围绕一个问题展开：把谱面上的记号讲清楚。
            两条识谱主线（五线谱、简谱）各自配有符号图鉴与识谱教程，再用真实钢琴谱片段做逐段导读，
            最后提供两套记谱体系的对照速查。
          </p>
          <p>
            事实性纪律：凡涉及「第几小节有什么」的陈述，一律以本站实际引用的谱面文件（MusicXML
            实测） 为准；无法核实的内容标注「待核」或直接删减，不凭常识补写。
          </p>
        </div>
      </Section>

      <Section title="素材与许可">
        <CompareTable columns={COLUMNS} rows={ROWS} caption="素材来源与许可一览" />
      </Section>

      <Section title="开源许可摘要">
        <div className={styles.prose}>
          <p>
            引用 Wikipedia 内容的部分（符号定义与中文译名）在此统一署名：
            <strong>CC BY-SA 4.0</strong>
            。具体每条定义的来源页与引用说明，见各图鉴条目卡片底部列出的出处。
          </p>
          <p>
            本站代码为原创；音频采样不自托管原始录音，首版通过 smplr 库按需加载其默认采样源。
            若发现任何素材的许可或署名有误，请通过仓库 Issue 指出，我们会核实并更正。
          </p>
        </div>
      </Section>
    </SectionPage>
  )
}
