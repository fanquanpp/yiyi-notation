/**
 * 图鉴数据完整性测试：契约字段约束（ARCHITECTURE.md §10.5 / §3.1）的机器检查。
 */
import { describe, expect, it } from 'vitest'
import {
  allSymbolEntries,
  categoryKeys,
  entriesByCategory,
  entryById,
  symbolCategories,
} from '../symbols'
import { dolmetsch, enWiki, zhWiki } from '../symbols/sources'

describe('图鉴条目数据契约', () => {
  it('每个条目 sources 非空且来源字段完整', () => {
    for (const entry of allSymbolEntries) {
      expect(entry.sources.length, `条目 ${entry.id} sources 为空`).toBeGreaterThanOrEqual(1)
      for (const source of entry.sources) {
        expect(source.title.length, `${entry.id} 出处缺 title`).toBeGreaterThan(0)
        expect(source.url.startsWith('http'), `${entry.id} 出处 URL 非http`).toBe(true)
      }
    }
  })

  it('每个条目 id 为 kebab-case，简谱专属条目带 jianpu- 前缀', () => {
    for (const entry of allSymbolEntries) {
      expect(entry.id, `条目 id ${entry.id} 含非 kebab-case 字符`).toMatch(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
      )
      if (entry.staff === 'numbered') {
        expect(entry.id.startsWith('jianpu-'), `简谱条目 ${entry.id} 缺 jianpu- 前缀`).toBe(true)
      }
    }
  })

  it('每个条目 category 在 §6 固定键集合内', () => {
    for (const entry of allSymbolEntries) {
      expect(
        categoryKeys.includes(entry.category),
        `条目 ${entry.id} category「${entry.category}」不在固定键集合`,
      ).toBe(true)
    }
  })

  it('定义 summary 与中文名 nameZh 非空', () => {
    for (const entry of allSymbolEntries) {
      expect(entry.nameZh.length, `条目 ${entry.id} nameZh 为空`).toBeGreaterThan(0)
      expect(entry.summary.length, `条目 ${entry.id} summary 为空`).toBeGreaterThan(0)
    }
  })

  it('图谱谱例数据完备：vex 例必有 notes 与 id，jianpu 例必有声部与小节', () => {
    for (const entry of allSymbolEntries) {
      const example = entry.example
      if (example === undefined) continue
      if (example.system === 'vex') {
        expect(example.spec.notes.length, `条目 ${entry.id} vex 例无音符`).toBeGreaterThan(0)
        for (const note of example.spec.notes) {
          expect(note.id.length, `条目 ${entry.id} 音符缺 id`).toBeGreaterThan(0)
          expect(note.keys.length, `条目 ${entry.id} 音符缺 keys`).toBeGreaterThan(0)
        }
      } else if (example.system === 'jianpu') {
        expect(example.spec.voices.length, `条目 ${entry.id} jianpu 例无声部`).toBeGreaterThan(0)
        for (const voice of example.spec.voices) {
          expect(voice.measures.length, `条目 ${entry.id} jianpu 例无小节`).toBeGreaterThan(0)
        }
      } else {
        expect(example.vex.notes.length, `条目 ${entry.id} both 例缺 vex 音符`).toBeGreaterThan(0)
        expect(
          example.jianpu.voices.length,
          `条目 ${entry.id} both 例缺 jianpu 声部`,
        ).toBeGreaterThan(0)
      }
    }
  })

  it('简谱模型时值均为四分音符=1 的有理数（0.5/1/1.5/2…）', () => {
    for (const entry of allSymbolEntries) {
      const example = entry.example
      if (example === undefined || example.system === 'vex') continue
      const model = example.system === 'jianpu' ? example.spec : example.jianpu
      for (const voice of model.voices) {
        for (const measure of voice.measures) {
          for (const item of measure.items) {
            expect(item.duration, `条目 ${entry.id} 出现非法时值 ${item.duration}`).toBeGreaterThan(
              0,
            )
            // 0.5 的整数倍即十六分网格内的有理时值
            expect(
              (item.duration * 2) % 1,
              `条目 ${entry.id} 时值 ${item.duration} 不在十六分网格`,
            ).toBe(0)
          }
        }
      }
    }
  })

  it('entryById / entriesByCategory 检索正确', () => {
    expect(entryById('g-clef')?.nameZh).toBe('高音谱号（G 谱号）')
    expect(entryById('nonexistent')).toBeUndefined()
    const clefs = entriesByCategory('clefs')
    expect(clefs.length).toBeGreaterThanOrEqual(2)
    expect(clefs.every((entry) => entry.category === 'clefs')).toBe(true)
  })

  it('分类索引覆盖全部声明的 scope', () => {
    expect(symbolCategories.clefs?.scope).toBe('staff')
    expect(symbolCategories['jianpu-basics']?.scope).toBe('jianpu')
  })
})

describe('出处构造器', () => {
  it('enWiki / zhWiki / dolmetsch 生成合规 URL', () => {
    expect(enWiki('Clef').url).toBe('https://en.wikipedia.org/wiki/Clef')
    expect(zhWiki('谱号').title).toContain('CC BY-SA 4.0')
    expect(dolmetsch(9).url).toBe('https://www.dolmetsch.com/musictheory9.htm')
    expect(enWiki('Staff (music)', 'note').note).toBe('note')
  })
})
