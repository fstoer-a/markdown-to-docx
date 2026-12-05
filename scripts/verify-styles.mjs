// 临时验收脚本：用真实文档生成 .docx，解压统计 styles / pStyle / 正文文本。
// 用法: node scripts/verify-styles.mjs <input.md> <output.docx> [jsonOut]
import { readFileSync, writeFileSync } from 'node:fs'
import JSZip from 'jszip'
import { markdownToDocx } from '../dist/src/index.js'

const [mdPath, outPath, jsonOut] = process.argv.slice(2)
const md = readFileSync(mdPath, 'utf8')
const bytes = await markdownToDocx(md, { baseDir: mdPath.replace(/[\\/][^\\/]+$/, '') })
writeFileSync(outPath, bytes)

const zip = await JSZip.loadAsync(bytes)
const stylesXml = await zip.file('word/styles.xml').async('string')
const documentXml = await zip.file('word/document.xml').async('string')
const styleIds = [...stylesXml.matchAll(/w:styleId="([^"]+)"/g)].map((m) => m[1])
const pStyles = [...documentXml.matchAll(/<w:pStyle w:val="([^"]+)"\/>/g)].map((m) => m[1])
const texts = [...documentXml.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1])

const summary = {
  docxBytes: bytes.length,
  stylesXmlBytes: stylesXml.length,
  styleCount: styleIds.length,
  styleIds,
  pStyleCount: pStyles.length,
  pStyleDistinct: [...new Set(pStyles)].sort(),
  textCount: texts.length,
  textJoined: texts.join(''),
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(summary, null, 2))
console.log(JSON.stringify({
  docxBytes: summary.docxBytes,
  stylesXmlBytes: summary.stylesXmlBytes,
  styleCount: summary.styleCount,
  pStyleCount: summary.pStyleCount,
  pStyleDistinct: summary.pStyleDistinct,
  textCount: summary.textCount,
}, null, 2))
