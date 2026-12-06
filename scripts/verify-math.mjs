// 验收：公式导出（DX5–DX9）——生成 docx 并打印相关 OMML 片段
import { writeFileSync } from 'node:fs'
import JSZip from 'jszip'
import { markdownToDocx } from '../dist/src/index.js'

const md = String.raw`行内公式 $x^2$ 与分式 $\frac{a}{b}$。

$$\sum_{i=1}^{n} i$$

$$x_i^2$$ 根号 $\sqrt{x}$ 下标 $x_i$ 上标 $x^2$

矩阵 $\begin{matrix}a & b \\ c & d\end{matrix}$ 与坏命令 $\undefinedcmd$
`

const bytes = await markdownToDocx(md)
const out = process.argv[2]
if (out) writeFileSync(out, bytes)
const zip = await JSZip.loadAsync(bytes)
const doc = await zip.file('word/document.xml').async('string')

const count = (re) => (doc.match(re) ?? []).length
const omath = [...doc.matchAll(/<m:oMath[ >][\s\S]*?<\/m:oMath>/g)].map((m) => m[0])
console.log(JSON.stringify({
  bytes: bytes.length,
  oMathCount: count(/<m:oMath[ >]/g),
  oMathPara: count(/<m:oMathPara/g),
  fractions: count(/<m:f>/g),
  sup: count(/<m:sSup>/g),
  sub: count(/<m:sSub>/g),
  subSup: count(/<m:sSubSup>/g),
  radical: count(/<m:rad>/g),
  nary: count(/<m:nary>/g),
  mathTexts: [...doc.matchAll(/<m:t[^>]*>([^<]*)<\/m:t>/g)].map((m) => m[1]),
}, null, 2))
console.log('--- first oMath ---')
console.log(omath[0]?.slice(0, 1200))
console.log('--- display paragraph ---')
const i = doc.indexOf('<m:oMath>')
console.log(doc.slice(Math.max(0, i - 300), i + 200))
