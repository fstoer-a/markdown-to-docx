/**
 * 端到端测试：生成 .docx 后解 zip，断言 word/document.xml 的结构与文本。
 */
import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { markdownToDocx } from '../src/index.js'
import { imageSize } from '../src/image.js'

/** 解出 word/document.xml 文本 */
async function documentXml(bytes: Uint8Array): Promise<string> {
  const zip = await JSZip.loadAsync(bytes)
  const file = zip.file('word/document.xml')
  if (!file) throw new Error('缺少 word/document.xml')
  return file.async('string')
}

/** 生成一个最小合法 PNG（1x1），用于图片用例 */
function tinyPng(): Uint8Array {
  const b64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
  return new Uint8Array(Buffer.from(b64, 'base64'))
}

describe('markdownToDocx', () => {
  it('标题映射到 Word 原生 Heading 样式（可进大纲）', async () => {
    const xml = await documentXml(await markdownToDocx('# 一级标题\n\n## 二级标题\n'))
    expect(xml).toContain('w:val="Heading1"')
    expect(xml).toContain('w:val="Heading2"')
    expect(xml).toContain('一级标题')
    expect(xml).toContain('二级标题')
  })

  it('嵌套列表：外层与内层分别带 ilvl 0 / ilvl 1，且各自有编号定义', async () => {
    const md = '- 第一层\n  - 第二层\n  - 第二层之二\n- 第一层之二\n'
    const bytes = await markdownToDocx(md)
    const xml = await documentXml(bytes)
    const zip = await JSZip.loadAsync(bytes)
    const numbering = await zip.file('word/numbering.xml')!.async('string')
    expect(xml).toContain('w:ilvl w:val="0"')
    expect(xml).toContain('w:ilvl w:val="1"')
    expect(xml).toContain('第一层')
    expect(xml).toContain('第二层')
    // 每一级都定义了缩进
    expect(numbering).toContain('w:left="720"')
    expect(numbering).toContain('w:left="1440"')
  })

  it('行内混合：粗体/斜体/删除线/行内代码/外链', async () => {
    const md = '这是**粗体**、*斜体*、~~删除~~、`code` 与 [链接](https://example.com)。\n'
    const bytes = await markdownToDocx(md)
    const xml = await documentXml(bytes)
    const zip = await JSZip.loadAsync(bytes)
    const rels = await zip.file('word/_rels/document.xml.rels')!.async('string')
    expect(xml).toContain('<w:b/>')
    expect(xml).toContain('<w:i/>')
    expect(xml).toContain('<w:strike/>')
    expect(xml).toContain('Consolas') // 行内代码等宽字体
    expect(xml).toContain('w:hyperlink')
    expect(rels).toContain('https://example.com')
    // 中文正文文本完整保留
    expect(xml).toContain('粗体')
  })

  it('图片：读文件 → ImageRun，且带 drawing 与 media 关系', async () => {
    const png = tinyPng()
    expect(imageSize(png)).toEqual({ width: 1, height: 1 })
    const bytes = await markdownToDocx('![示例图](img/a.png "120x60")\n', {
      readFile: async () => png,
    })
    const xml = await documentXml(bytes)
    const zip = await JSZip.loadAsync(bytes)
    const media = Object.keys(zip.files).filter((n) => n.startsWith('word/media/'))
    expect(xml).toContain('<w:drawing>')
    expect(media.length).toBe(1)
    // 指定了 120x60，则不应按 1x1 原图渲染
    expect(xml).toContain('cx="1143000"')
    expect(xml).toContain('cy="571500"')
  })

  it('引用：段落带左缩进与左边框', async () => {
    const xml = await documentXml(await markdownToDocx('> 引用内容\n> 第二行\n'))
    expect(xml).toContain('引用内容')
    expect(xml).toContain('<w:pBdr>')
    expect(xml).toContain('<w:left')
    expect(xml).toContain('w:ind')
  })

  it('分割线：生成带下边框的空段落', async () => {
    const xml = await documentXml(await markdownToDocx('上文\n\n---\n\n下文\n'))
    expect(xml).toContain('上文')
    expect(xml).toContain('下文')
    expect(xml).toContain('<w:bottom')
  })
})
