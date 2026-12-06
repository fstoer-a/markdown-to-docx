// 验收：表格列宽/对齐 + 脚注（dev.4 W1/W2）
import { writeFileSync } from 'node:fs'
import JSZip from 'jszip'
import { markdownToDocx } from '../dist/src/index.js'

const md = [
  '| 左列 | 中列 | 右列 |',
  '|:-----|:----:|-----:|',
  '| a | 12345 | x |',
  '| 长一点的单元格内容 | b | y |',
  '',
  '正文先用 b 的脚注[^b]，再用 a 的脚注[^a]，再引一次[^b]。',
  '',
  '[^a]: 这是 A 脚注的正文。',
  '[^b]: 这是 B 脚注的正文。',
].join('\n')

const bytes = await markdownToDocx(md)
const out = process.argv[2]
if (out) writeFileSync(out, bytes)

const zip = await JSZip.loadAsync(bytes)
const doc = await zip.file('word/document.xml').async('string')
const fn = zip.file('word/footnotes.xml') ? await zip.file('word/footnotes.xml').async('string') : ''

const gridCols = [...doc.matchAll(/<w:gridCol w:w="(\d+)"\/>/g)].map((m) => Number(m[1]))
const tblW = /<w:tblW[^>]*w:w="(\d+)"[^>]*\/>/.exec(doc)?.[1]
const jc = [...doc.matchAll(/<w:jc w:val="([^"]+)"\/>/g)].map((m) => m[1])
const refs = [...doc.matchAll(/<w:footnoteReference w:id="(\d+)"\/>/g)].map((m) => Number(m[1]))
const notes = [...fn.matchAll(/<w:footnote w:id="(\d+)"[^>]*>([\s\S]*?)<\/w:footnote>/g)]
  .filter((m) => Number(m[1]) > 0)
  .map((m) => ({ id: Number(m[1]), text: [...m[2].matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((x) => x[1]).join('') }))

const sum = gridCols.reduce((a, b) => a + b, 0)
console.log(JSON.stringify({
  docxBytes: bytes.length,
  hasFootnotesPart: Boolean(zip.file('word/footnotes.xml')),
  gridCols,
  gridColCount: gridCols.length,
  gridColSum: sum,
  tblW: Number(tblW),
  gridMatchesTableWidth: sum === Number(tblW),
  gridShareOfTable: Number(tblW) ? +(sum / Number(tblW)).toFixed(4) : null,
  jcValues: [...new Set(jc)],
  footnoteRefs: refs,
  footnotes: notes,
  refsMatchNotes: refs.every((id) => notes.some((n) => n.id === id)),
  firstRefIs: notes.find((n) => n.id === refs[0])?.text ?? null,
}, null, 2))
