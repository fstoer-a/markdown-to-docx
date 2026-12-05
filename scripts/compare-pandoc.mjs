// 对比我们的产物与 pandoc 原生产物的正文文本
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'

async function texts(p) {
  const zip = await JSZip.loadAsync(readFileSync(p))
  const xml = await zip.file('word/document.xml').async('string')
  return [...xml.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1])
}
const [ours, pandoc] = process.argv.slice(2)
const a = await texts(ours)
const b = await texts(pandoc)
const same = a.length === b.length && a.every((v, i) => v === b[i])
let i = -1
if (!same) { const n = Math.min(a.length, b.length); for (let k = 0; k < n; k++) if (a[k] !== b[k]) { i = k; break } }
console.log(JSON.stringify({ oursRuns: a.length, pandocRuns: b.length, exactEqual: same, firstDiff: i, ours: i>=0?a[i]:null, pandoc: i>=0?b[i]:null }, null, 2))
