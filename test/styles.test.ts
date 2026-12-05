/**
 * 样式表验收（PLAN 1.0.4-dev.3 §D 的 ST1 / ST2 / ST4）。
 */
import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { markdownToDocx } from '../src/index.js'
import { stylesXml } from '../src/assets/styles.xml.js'

async function parts(bytes: Uint8Array) {
  const zip = await JSZip.loadAsync(bytes)
  const styles = await zip.file('word/styles.xml')!.async('string')
  const document = await zip.file('word/document.xml')!.async('string')
  return { styles, document, names: Object.keys(zip.files) }
}

const textRuns = (xml: string): string[] =>
  [...xml.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1])

describe('Pandoc 样式表', () => {
  it('ST1：产物 styles.xml 含 Heading1 / SourceCode / Table / Normal，且无重复 styleId', async () => {
    const { styles } = await parts(await markdownToDocx('# 标题\n\n正文\n'))
    for (const id of ['Heading1', 'SourceCode', 'Table', 'Normal', 'BodyText', 'VerbatimChar']) {
      expect(styles).toContain(`w:styleId="${id}"`)
    }
    const ids = [...styles.matchAll(/w:styleId="([^"]+)"/g)].map((m) => m[1])
    expect(ids.length).toBeGreaterThanOrEqual(81)
    expect(new Set(ids).size).toBe(ids.length)
    // 数据资产本身也应是 81 个样式
    expect((stylesXml.match(/<w:style /g) ?? []).length).toBe(81)
  })

  it('ST2：段落用 w:pStyle 引用样式（标题 / 正文 / 代码块 / 引用）', async () => {
    const md = '## 小节\n\n第一段\n\n第二段\n\n```js\ncode\n```\n\n> 引用\n'
    const { document } = await parts(await markdownToDocx(md))
    expect(document).toContain('<w:pStyle w:val="Heading2"/>')
    expect(document).toContain('<w:pStyle w:val="FirstParagraph"/>')
    expect(document).toContain('<w:pStyle w:val="BodyText"/>')
    expect(document).toContain('<w:pStyle w:val="SourceCode"/>')
    expect(document).toContain('<w:pStyle w:val="BlockText"/>')
  })

  it('表格：套 Table 样式，表头行加粗', async () => {
    const md = '| 名称 | 值 |\n|---|---|\n| a | 1 |\n| b | 2 |\n'
    const { document } = await parts(await markdownToDocx(md))
    expect(document).toContain('<w:tblStyle w:val="Table"/>')
    expect(document).toContain('<w:tblHeader/>')
    expect(document).toContain('名称')
    expect(document).toContain('a')
    expect(document).toContain('2')
  })

  it('ST4：样式化不影响正文文本（逐字一致）', async () => {
    const md = '# 标题\n\n正文 **粗** 与 *斜*\n\n- 一\n- 二\n'
    const { document } = await parts(await markdownToDocx(md))
    expect(textRuns(document)).toEqual(['标题', '正文 ', '粗', ' 与 ', '斜', '一', '二'])
  })
})
