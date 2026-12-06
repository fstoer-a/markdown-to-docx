/**
 * dev.4 验收：表格列宽/对齐（TB1–TB4）与脚注（FN1–FN3）。
 */
import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { markdownToDocx } from '../src/index.js'
import { fromMarkdown } from '../src/from-md.js'
import { columnWidths, PAGE_CONTENT_WIDTH } from '../src/table.js'

async function parts(bytes: Uint8Array) {
  const zip = await JSZip.loadAsync(bytes)
  const document = await zip.file('word/document.xml')!.async('string')
  const footnotes = zip.file('word/footnotes.xml')
  return { document, footnotesXml: footnotes ? await footnotes.async('string') : '' }
}

const TABLE_MD = [
  '| 左列 | 中列 | 右列 |',
  '|:-----|:----:|-----:|',
  '| a | 12345 | x |',
  '| 长一点的单元格内容 | b | y |',
].join('\n')

const FN_MD = [
  '先用 b 的脚注[^b]，再用 a 的脚注[^a]，再引一次[^b]。',
  '',
  '[^a]: 这是 A 脚注的正文。',
  '[^b]: 这是 B 脚注的正文。',
].join('\n')

describe('表格精修（W1）', () => {
  it('TB1：三列 gridCol 恰好 3 个，宽度和等于表宽（100%）', async () => {
    const { document } = await parts(await markdownToDocx(TABLE_MD))
    const cols = [...document.matchAll(/<w:gridCol w:w="(\d+)"\/>/g)].map((m) => Number(m[1]))
    const tblW = Number(/<w:tblW[^>]*w:w="(\d+)"[^>]*\/>/.exec(document)?.[1])
    expect(cols).toHaveLength(3)
    expect(cols.reduce((a, b) => a + b, 0)).toBe(tblW)
    expect(cols.reduce((a, b) => a + b, 0)).toBe(PAGE_CONTENT_WIDTH)
  })

  it('TB2：:-- / :-: / --: 映射为 left / center / right', async () => {
    const { document } = await parts(await markdownToDocx(TABLE_MD))
    const jc = [...document.matchAll(/<w:jc w:val="([^"]+)"\/>/g)].map((m) => m[1])
    expect(jc).toContain('left')
    expect(jc).toContain('center')
    expect(jc).toContain('right')
  })

  it('TB3：表头行有 tblHeader 且加粗', async () => {
    const { document } = await parts(await markdownToDocx(TABLE_MD))
    expect(document).toContain('<w:tblHeader/>')
    const headRow = document.slice(document.indexOf('<w:tr>'), document.indexOf('</w:tr>'))
    expect(headRow).toContain('<w:b/>')
  })

  it('TB4：单元格文本与 Markdown 源码逐字一致', async () => {
    const { document } = await parts(await markdownToDocx(TABLE_MD))
    const tbl = document.slice(document.indexOf('<w:tbl>'), document.indexOf('</w:tbl>'))
    const texts = [...tbl.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1])
    expect(texts).toEqual(['左列', '中列', '右列', 'a', '12345', 'x', '长一点的单元格内容', 'b', 'y'])
  })

  it('列宽算法：单列占满版心，多列和恒等于版心', () => {
    const one = fromMarkdown('| a |\n|---|\n| b |\n')
    expect(columnWidths(one.children[0] as never)).toEqual([PAGE_CONTENT_WIDTH])
    const sum = columnWidths(fromMarkdown(TABLE_MD).children[0] as never).reduce((a, b) => a + b, 0)
    expect(sum).toBe(PAGE_CONTENT_WIDTH)
  })
})

describe('脚注（W2）', () => {
  it('FN1/FN2：有 footnotes.xml，引用 id 与脚注条目一一对应', async () => {
    const { document, footnotesXml } = await parts(await markdownToDocx(FN_MD))
    expect(footnotesXml).toContain('<w:footnotes')
    const refs = [...document.matchAll(/<w:footnoteReference w:id="(\d+)"\/>/g)].map((m) => Number(m[1]))
    const notes = [...footnotesXml.matchAll(/<w:footnote w:id="(\d+)"/g)]
      .map((m) => Number(m[1]))
      .filter((id) => id > 0)
    expect(refs).toEqual([1, 2, 1])
    expect(notes.sort()).toEqual([1, 2])
    expect(refs.every((id) => notes.includes(id))).toBe(true)
  })

  it('FN3：脚注正文逐字一致，且按正文首次引用排序', async () => {
    const { footnotesXml } = await parts(await markdownToDocx(FN_MD))
    const noteText = (id: number): string => {
      const block = new RegExp(`<w:footnote w:id="${id}"[^>]*>([\\s\\S]*?)</w:footnote>`).exec(footnotesXml)
      return [...(block?.[1] ?? '').matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1]).join('')
    }
    // 正文先引 b 再引 a：编号 1 必须是 B，2 才是 A
    expect(noteText(1)).toBe('这是 B 脚注的正文。')
    expect(noteText(2)).toBe('这是 A 脚注的正文。')
  })
})
