import katex from 'katex'
const cases = [
  String.raw`\undefinedcmd`,
  String.raw`\begin{matrix}a & b \\ c & d\end{matrix}`,
  String.raw`\sqrt[3]{x}`,
  String.raw`\sum_{i=1}^{n} i`,
]
for (const t of cases) {
  try {
    const s = katex.renderToString(t, { output: 'mathml', throwOnError: false })
    console.log('---', JSON.stringify(t), 'len=' + s.length)
    console.log(s.slice(0, 500))
  } catch (e) {
    console.log('THREW', t, e.message)
  }
}
