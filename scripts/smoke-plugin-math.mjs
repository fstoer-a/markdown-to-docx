// 冒烟：按 pluginLoader 方式加载 main.js，检查打包后的插件能导出公式
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'

const code = readFileSync(new URL('../main.js', import.meta.url), 'utf8')
const zimin = Object.freeze({ apiVersion: 1, invoke: async () => ({ ok: true }) })
const module = { exports: {} }
new Function('module', 'exports', 'zimin', code)(module, module.exports, zimin)
const plugin = module.exports.default ?? module.exports
const md = {}
plugin(md)
const api = md.ziminDocx
const bytes = await api.convert('公式 $x^2$ 与 $\\frac{a}{b}$\n\n$$\\sum_{i=1}^{n} i$$\n')
const zip = await JSZip.loadAsync(bytes)
const doc = await zip.file('word/document.xml').async('string')
console.log(JSON.stringify({
  bytes: bytes.length,
  oMath: (doc.match(/<m:oMath[ >]/g) ?? []).length,
  fraction: doc.includes('<m:f>'),
  nary: doc.includes('<m:nary'),
  sup: doc.includes('<m:sSup>'),
}))
