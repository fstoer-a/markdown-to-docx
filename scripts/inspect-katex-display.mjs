import katex from 'katex'
const tex = String.raw`\sum_{i=1}^{n} i`
console.log(katex.renderToString(tex, { output: 'mathml', throwOnError: false, displayMode: true }).slice(0, 500))
