// 统计产物中的表格：每表 gridCol 数、宽度和、tblW、jc 值
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'

const zip = await JSZip.loadAsync(readFileSync(process.argv[2]))
const doc = await zip.file('word/document.xml').async('string')
const tables = doc.split('<w:tbl>').slice(1)
const report = tables.map((t, i) => {
  const body = t.slice(0, t.indexOf('</w:tbl>'))
  const cols = [...body.matchAll(/<w:gridCol w:w="(\d+)"\/>/g)].map((m) => Number(m[1]))
  const w = Number(/<w:tblW[^>]*w:w="(\d+)"[^>]*\/>/.exec(body)?.[1] ?? 0)
  const jc = [...new Set([...body.matchAll(/<w:jc w:val="([^"]+)"/g)].map((m) => m[1]))]
  return { index: i, cols: cols.length, sum: cols.reduce((a, b) => a + b, 0), tblW: w, jc }
})
console.log(JSON.stringify({ tables: tables.length, report }, null, 2))
