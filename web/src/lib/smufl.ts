/**
 * SMuFL 字形名 → 码位映射（依依相音图鉴用到的 41 个字形）。
 *
 * 码位全部取自 SMuFL 官方 metadata/glyphnames.json（W3C standard music fonts
 * community group 发布，U+Exxx 专用区；music-fonts.md §4.1 速查表同源）。
 * Bravura Text 的 @font-face 按 unicode 码位命中字形；未收录的字形名返回
 * undefined，SymbolCard 渲染为空占位框（不再把字形名当文本渲染溢出卡片）。
 *
 * 来源：web/docs/research/music-fonts.md（官方 glyphnames.json 逐条核对）。
 */

export const SMUFL_CODEPOINTS: Readonly<Record<string, string | undefined>> = {
  // 谱表与谱号
  staff5Lines: '\uE014', // staff5Lines
  brace: '\uE000', // staffBracketsAndDividers 首形（花括线，用粗括线近似）
  gClef: '\uE050',
  fClef: '\uE062',
  cClef: '\uE05C',
  legerLine: '\uE0F0', // legerLine
  // 变音记号
  accidentalSharp: '\uE262',
  accidentalFlat: '\uE260',
  accidentalNatural: '\uE261',
  accidentalDoubleSharp: '\uE263',
  // 音符与时值
  noteheadWhole: '\uE0A2',
  noteheadBlack: '\uE0A4',
  augmentationDot: '\uE1E7',
  restQuarter: '\uE4E5',
  restHBar: '\uE4EE',
  tuplet3: '\uE883',
  tremolo1: '\uE220',
  // 拍号
  timeSigCommon: '\uE08A',
  // 发音法
  articStaccatoAbove: '\uE4A2',
  articStaccatissimoAbove: '\uE4A6',
  articTenutoAbove: '\uE4A4',
  articAccentAbove: '\uE4A0',
  articMarcatoAbove: '\uE4AC',
  breathMarkComma: '\uE4CE',
  // 装饰音
  ornamentTrill: '\uE566',
  ornamentTurn: '\uE567',
  ornamentShortTrill: '\uE56C',
  arpeggiato: '\uE63C',
  // 力度
  dynamicPiano: '\uE520',
  dynamicPPP: '\uE52A',
  dynamicZ: '\uE525',
  dynamicCrescendoHairpin: '\uE53E',
  // 反复与结构
  barlineSingle: '\uE030',
  repeatLeft: '\uE040',
  segno: '\uE047',
  coda: '\uE048',
  daCapo: '\uE046',
  // 延长与踏板
  fermataAbove: '\uE4C0',
  keyboardPedalPed: '\uE650',
  keyboardPedalHalf: '\uE656',
  ottavaAlta: '\uE511',
}

/** 字形名 → 显示字符（未收录返回 undefined，调用方渲染空占位） */
export function smuflChar(name: string): string | undefined {
  return SMUFL_CODEPOINTS[name]
}
