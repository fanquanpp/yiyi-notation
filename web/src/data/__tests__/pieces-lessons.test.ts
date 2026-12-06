/**
 * 曲例与教程数据完整性测试：事实纪律（ARCHITECTURE.md §0.2）的机器检查。
 */
import { describe, expect, it } from 'vitest'
import { allPieces, audioOnlyEntries, pieceById } from '../pieces'
import { allTutorials, tutorialById } from '../lessons'

describe('曲例数据事实纪律', () => {
  it('笨鸥：D 大调 4/4 105 小节 ♩=90（MusicXML 实测口径）', () => {
    const benou = pieceById('benou')
    expect(benou).toBeDefined()
    expect(benou?.keyName).toBe('D 大调')
    expect(benou?.timeSignature).toBe('4/4')
    expect(benou?.totalMeasures).toBe(105)
    expect(benou?.tempo).toBe(90)
  })

  it('南京：C 大调 4/4 84 小节 ♩=120（MusicXML 实测口径）', () => {
    const nanjing = pieceById('nanjing')
    expect(nanjing).toBeDefined()
    expect(nanjing?.keyName).toBe('C 大调')
    expect(nanjing?.timeSignature).toBe('4/4')
    expect(nanjing?.totalMeasures).toBe(84)
    expect(nanjing?.tempo).toBe(120)
  })

  it('告死鸟：♩=77 仅 PDF，无 MusicXML 实测字段不编造', () => {
    const gaosiniao = pieceById('gaosiniao')
    expect(gaosiniao).toBeDefined()
    expect(gaosiniao?.format).toBe('pdf-only')
    expect(gaosiniao?.tempo).toBe(77)
    expect(gaosiniao?.scoreFile).toBeUndefined()
    expect(gaosiniao?.midiFile).toBeUndefined()
    expect(gaosiniao?.totalMeasures).toBeUndefined()
    // 调号无实测依据，不得写死大调名
    expect(gaosiniao?.keyName).toContain('待核')
  })

  it('严禁出现「第 87 小节转调」错误说法（ARCHITECTURE.md §0.2）', () => {
    const forbidden = ['第 87 小节转调', '降 E 大调', '转调到降 E']
    for (const piece of allPieces) {
      const text = [
        piece.summary,
        ...piece.teachingPoints,
        ...piece.segments.map((segment) => segment.narration),
      ].join('\n')
      for (const phrase of forbidden) {
        expect(text.includes(phrase), `《${piece.title}》出现禁用说法「${phrase}」`).toBe(false)
      }
    }
  })

  it('每个曲例 sources 非空；谱例片段 ≤ 16 小节', () => {
    for (const piece of allPieces) {
      expect(piece.sources.length, `曲例 ${piece.id} sources 为空`).toBeGreaterThanOrEqual(1)
      for (const segment of piece.segments) {
        const span = segment.measures[1] - segment.measures[0] + 1
        expect(span, `曲例 ${piece.id} 段 ${segment.id} 超过 16 小节`).toBeLessThanOrEqual(16)
      }
    }
  })

  it('有 MusicXML 的曲例声明了存在的谱面文件名', () => {
    for (const piece of allPieces) {
      if (piece.format === 'musicxml') {
        expect(piece.scoreFile?.startsWith('scores/')).toBe(true)
        expect(piece.midiFile?.startsWith('scores/')).toBe(true)
      }
    }
  })

  it('上山岗.mp3：无署名不虚构作者（ffprobe 实测口径）', () => {
    const audio = audioOnlyEntries[0]
    expect(audio?.id).toBe('shanshangang')
    expect(audio?.durationSec).toBe(236.5)
    expect(audio?.bitrateKbps).toBe(192)
    expect(audio?.summary).not.toMatch(/作者|演唱者|歌手/)
    expect(audio?.sources.length).toBeGreaterThanOrEqual(1)
  })
})

describe('教程章节数据', () => {
  it('两条主线均存在且章节 ≥ 3', () => {
    expect(allTutorials.length).toBe(2)
    for (const tutorial of allTutorials) {
      expect(tutorial.chapters.length, `${tutorial.id} 章节数不足`).toBeGreaterThanOrEqual(3)
    }
  })

  it('教程正文不含测验/练习/打分表述（纯展示纪律）', () => {
    const forbidden = ['测验', '练习题', '答题', '打分', '得分', '小测']
    for (const tutorial of allTutorials) {
      const text = [
        tutorial.title,
        tutorial.subtitle,
        ...tutorial.chapters.flatMap((chapter) => [
          chapter.title,
          chapter.summary,
          ...chapter.sections.map((section) => `${section.title}\n${section.body}`),
        ]),
      ].join('\n')
      for (const phrase of forbidden) {
        expect(text.includes(phrase), `教程 ${tutorial.id} 出现禁用词「${phrase}」`).toBe(false)
      }
    }
  })

  it('关联图鉴 id 均能在图鉴总集中找到（联动引用一致性）', async () => {
    const { allSymbolEntries } = await import('../symbols')
    const known = new Set(allSymbolEntries.map((entry) => entry.id))
    const check = (owner: string, symbolIds: readonly string[]): void => {
      for (const symbolId of symbolIds) {
        expect(known.has(symbolId), `${owner} 引用了不存在的图鉴 id「${symbolId}」`).toBe(true)
      }
    }
    for (const tutorial of allTutorials) {
      for (const chapter of tutorial.chapters) {
        for (const section of chapter.sections) {
          check(`${tutorial.id}/${section.id}`, section.relatedSymbolIds)
        }
      }
    }
    for (const piece of allPieces) {
      for (const segment of piece.segments) {
        check(`曲例 ${piece.id} 段 ${segment.id}`, segment.relatedSymbolIds ?? [])
      }
    }
  })

  it('关联曲例片段 id 均存在', () => {
    const segmentIds = new Set(
      allPieces.flatMap((piece) => piece.segments.map((segment) => segment.id)),
    )
    for (const tutorial of allTutorials) {
      for (const chapter of tutorial.chapters) {
        for (const section of chapter.sections) {
          const ref = section.relatedPieceSegmentId
          if (ref !== undefined) {
            expect(
              segmentIds.has(ref),
              `${tutorial.id}/${section.id} 引用不存在的曲例段「${ref}」`,
            ).toBe(true)
          }
        }
      }
    }
  })

  it('tutorialById 检索正确', () => {
    expect(tutorialById('staff-tutorial')?.title).toContain('五线谱')
    expect(tutorialById('missing')).toBeUndefined()
  })
})
