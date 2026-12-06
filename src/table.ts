/**
 * 表格渲染：列宽按内容估算、列对齐、套 pandoc 的 Table 样式。
 *
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/Table.hs 的 tableToOpenXML
 * （按各列内容决定相对宽度、表头行加粗）以及 OpenXML.hs 中表格网格宽度的处理方式。
 */
import {
  AlignmentType,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  WidthType,
} from 'docx'
import type { ColumnAlign, Inline, TableBlock } from './ast.js'
import { inlinesToRuns } from './inline.js'
import type { ImageLoader } from './image.js'

/** A4 版心宽度（twips）：11906 - 2 × 1440 = 9026 */
export const PAGE_CONTENT_WIDTH = 9026
/** 单列最小宽度（twips），避免极窄列导致 Word 里文字竖排 */
const MIN_COLUMN_WIDTH = 480

/**
 * 行内节点的「显示宽度」近似：CJK / 全角等算 2，其余算 1。
 * 不真正量字形宽度——够用于列宽比例。
 */
export function displayWidth(nodes: Inline[]): number {
  let total = 0
  for (const node of nodes) {
    if (node.type === 'text') total += visualLength(node.value)
    else if (node.type === 'code') total += visualLength(node.value)
    else if (node.type === 'image') total += 4
    else if (node.type === 'footnoteRef') total += 1
    else if ('children' in node) total += displayWidth(node.children)
    else total += 1
  }
  return total
}

/** 字符串显示宽度：码点 > 0x2e80 视为宽字符 */
function visualLength(text: string): number {
  let n = 0
  for (const ch of text) n += ch.codePointAt(0)! > 0x2e80 ? 2 : 1
  return n
}

/**
 * 按每列最长内容分配列宽（twips），总和恒等于 total。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/Table.hs：列宽由各列内容的相对长度推导。
 */
export function columnWidths(block: TableBlock, total = PAGE_CONTENT_WIDTH): number[] {
  const cols = block.head.length
  if (cols === 0) return []
  if (cols === 1) return [total]
  const rows = [block.head, ...block.rows]
  const weights = Array.from({ length: cols }, (_, c) => {
    let max = 1
    for (const row of rows) {
      const cell = row[c]
      if (cell) max = Math.max(max, displayWidth(cell))
    }
    return max
  })
  const sum = weights.reduce((a, b) => a + b, 0)
  const widths = weights.map((w) => Math.max(MIN_COLUMN_WIDTH, Math.floor((total * w) / sum)))
  // 把误差补到最宽的一列，保证总和恰好等于版心宽度
  const diff = total - widths.reduce((a, b) => a + b, 0)
  let widest = 0
  for (let i = 1; i < widths.length; i++) if (widths[i] > widths[widest]) widest = i
  widths[widest] += diff
  return widths
}

/** 列对齐 → docx 对齐值（左列显式写 left，便于消费方断言） */
function toAlignment(align: ColumnAlign): (typeof AlignmentType)[keyof typeof AlignmentType] | undefined {
  if (align === 'center') return AlignmentType.CENTER
  if (align === 'right') return AlignmentType.RIGHT
  if (align === 'left') return AlignmentType.LEFT
  return undefined
}

/**
 * 生成表格：表头 tableHeader + 加粗，列宽写进 tblGrid 与每个 cell。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/Table.hs 的 tableToOpenXML（表头加粗、Table 样式、列宽）。
 */
export async function renderTable(
  block: TableBlock,
  loadImage: ImageLoader,
): Promise<Table> {
  const cols = block.head.length
  const widths = columnWidths(block, PAGE_CONTENT_WIDTH)
  while (widths.length < cols) widths.push(MIN_COLUMN_WIDTH)

  const makeRow = async (cells: Inline[][], header: boolean): Promise<TableRow> => {
    const children: TableCell[] = []
    for (let c = 0; c < cols; c++) {
      const cell = cells[c] ?? []
      const runs = await inlinesToRuns(cell, { loadImage, bold: header || undefined })
      children.push(
        new TableCell({
          width: { size: widths[c] ?? MIN_COLUMN_WIDTH, type: WidthType.DXA },
          children: [
            new Paragraph({
              style: 'Compact',
              alignment: toAlignment(header ? block.aligns[c] ?? null : block.aligns[c] ?? null),
              children: runs,
            }),
          ],
        }),
      )
    }
    return new TableRow({ tableHeader: header, children })
  }

  const rows: TableRow[] = [await makeRow(block.head, true)]
  for (const row of block.rows) rows.push(await makeRow(row, false))

  return new Table({
    style: 'Table',
    width: { size: PAGE_CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: widths,
    rows,
  })
}
