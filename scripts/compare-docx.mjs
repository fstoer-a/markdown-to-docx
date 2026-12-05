// 对比两份 .docx 的正文文本（w:t 序列），验证「只改样式不影响内容」
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'

async function texts(path) {
  const zip = await JSZip.loadAsync(readFileSync(path))
  const xml = await zip.file('word/document.xml').async('string')
  return [...xml.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1])
}

const [aPath, bPath] = process.argv.slice(2)
const a = await texts(aPath)
const b = await texts(bPath)

const same = a.length === b.length && a.every((v, i) => v === b[i])
let firstDiff = -1
if (!same) {
  const n = Math.min(a.length, b.length)
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) { firstDiff = i; break }
  if (firstDiff === -1) firstDiff = n
}

// 子序列检查：a 是否按序出现在 b 中（用于「新增了表格文本」的场景）
let j = 0
for (let i = 0; i < b.length && j < a.length; i++) if (b[i] === a[j]) j++
const subsequence = j === a.length

console.log(JSON.stringify({
  before: { path: aPath, textRuns: a.length, chars: a.join('').length },
  after: { path: bPath, textRuns: b.length, chars: b.join('').length },
  exactEqual: same,
  beforeIsOrderedSubsequenceOfAfter: subsequence,
  firstDiffIndex: firstDiff,
  beforeAtDiff: firstDiff >= 0 ? a[firstDiff] : null,
  afterAtDiff: firstDiff >= 0 ? b[firstDiff] : null,
}, null, 2))
