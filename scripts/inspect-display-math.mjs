// 打印含 n-ary（块级公式）的段落，确认是独立段落 + 居中
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'
const zip = await JSZip.loadAsync(readFileSync(process.argv[2]))
const doc = await zip.file('word/document.xml').async('string')
const paras = [...doc.matchAll(/<w:p>[\s\S]*?<\/w:p>/g)].map((m) => m[0])
const mathParas = paras.filter((p) => p.includes('<m:oMath'))
for (const p of mathParas) {
  const hasText = /<w:t[^>]*>[^<]*<\/w:t>/.test(p)
  const center = p.includes('w:val="center"')
  if (p.includes('<m:nary') || center) console.log(JSON.stringify({ hasText, center, xml: p.slice(0, 500) }, null, 2))
}
