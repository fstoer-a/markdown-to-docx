/**
 * dev.5 W2 验收：公式导出（DX5–DX9）。
 * 说明：docx 9.16.2 不提供 m:oMathPara，块级公式按规格退化为「独立 + 居中」的 m:oMath 段落。
 */
import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { markdownToDocx } from '../src/index.js'
import { mathmlToOmml } from '../src/math.js'

async function documentXml(bytes: Uint8Array): Promise<string> {
  const zip = await JSZip.loadAsync(bytes)
  return (await zip.file('word/document.xml')!.async('string'))
}

const mathParagraphs = (xml: string): string[] =>
  [...xml.matchAll(/<w:p>[\s\S]*?<\/w:p>/g)]
    .map((m) => m[0])
    .filter((p) => p.includes('<m:oMath'))

describe('公式导出（W2）', () => {
  it('DX5：行内 $x^2$ → m:oMath + m:sSup，文本含 x 与 2', async () => {
    const xml = await documentXml(await markdownToDocx('行内 $x^2$ 结束。\n'))
    expect(xml).toContain('<m:oMath>')
    expect(xml).toContain('<m:sSup>')
    expect(mathParagraphs(xml)[0]).toContain('<m:t>x</m:t>')
    expect(mathParagraphs(xml)[0]).toContain('<m:t>2</m:t>')
  })

  it('DX6：$\frac{a}{b}$ → m:f，分子分母文本正确', async () => {
    const xml = await documentXml(await markdownToDocx('分式 $\\frac{a}{b}$。\n'))
    expect(xml).toContain('<m:f>')
    const num = /<m:num>([\s\S]*?)<\/m:num>/.exec(xml)?.[1] ?? ''
    const den = /<m:den>([\s\S]*?)<\/m:den>/.exec(xml)?.[1] ?? ''
    expect(num).toContain('<m:t>a</m:t>')
    expect(den).toContain('<m:t>b</m:t>')
  })

  it('DX7：块级 $$...$$ → 独立段落（无正文 run）且居中', async () => {
    const xml = await documentXml(await markdownToDocx('前文\n\n$$\\frac{a}{b}$$\n\n后文\n'))
    const mathParas = mathParagraphs(xml)
    expect(mathParas).toHaveLength(1)
    expect(mathParas[0]).toContain('w:val="center"')
    expect(mathParas[0]).not.toContain('<w:t')
    // docx 9.16.2 无 m:oMathPara；此断言记录退化方式
    expect(xml).not.toContain('<m:oMathPara')
  })

  it('DX8：下标 / 根号 / 上下标结构正确', async () => {
    const xml = await documentXml(await markdownToDocx('$x_i$ $\\sqrt{x}$ $x_i^2$\n'))
    expect(xml).toContain('<m:sSub>')
    expect(xml).toContain('<m:rad>')
    expect(xml).toContain('<m:sSubSup>')
  })

  it('DX9：不支持的语法降级为文本，不抛错、不丢内容', async () => {
    // 1) KaTeX 无法解析的命令 → 仍保留原文
    const bad = await documentXml(await markdownToDocx('坏命令 $\\undefinedcmd$。\n'))
    expect(mathParagraphs(bad)[0]).toContain('undefinedcmd')
    // 2) 矩阵（mtable）第一版降级为纯文本
    const matrix = '矩阵 $\\begin{matrix}a & b \\\\ c & d\\end{matrix}$\n'
    const table = await documentXml(await markdownToDocx(matrix))
    const text = [...table.matchAll(/<m:t[^>]*>([^<]*)<\/m:t>/g)].map((m) => m[1]).join('')
    expect(text).toContain('a b; c d')
    // 3) 未知 MathML 节点同样退化为 MathRun，不抛错
    expect(mathmlToOmml('<math><mrow><foo>bar</foo><mi>y</mi></mrow></math>')).toHaveLength(2)
  })

  it('行内 $$...$$ 不吃掉同一行后面的正文', async () => {
    const xml = await documentXml(await markdownToDocx('$$x^2$$ 之后的正文\n'))
    expect(xml).toContain('之后的正文')
  })
})
