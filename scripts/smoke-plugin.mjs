// 冒烟：按 pluginLoader 的方式（new Function(module, exports, zimin)）加载 main.js，
// 再用 fake zimin 跑一次 convert + export，确认插件在宿主形态下可用。
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'

const code = readFileSync(new URL('../main.js', import.meta.url), 'utf8')
const calls = []
const zimin = Object.freeze({
  apiVersion: 1,
  invoke: async (cmd, payload) => {
    calls.push({ cmd, filename: payload.filename, size: payload.bytes.length })
    return { ok: true }
  },
})

const module = { exports: {} }
const fn = new Function('module', 'exports', 'zimin', code)
fn(module, module.exports, zimin)
const plugin = module.exports.default ?? module.exports
if (typeof plugin !== 'function') throw new Error('入口未导出函数')

const fakeMd = {}
plugin(fakeMd)
const api = fakeMd.ziminDocx ?? globalThis.ziminDocx
if (!api) throw new Error('插件未挂载 API')

const bytes = await api.convert('# 标题\n\n**粗体** 与 *斜体*\n\n- a\n  - b\n')
const zip = await JSZip.loadAsync(bytes)
const xml = await zip.file('word/document.xml').async('string')
console.log('convert bytes:', bytes.length, '| has Heading1:', xml.includes('Heading1'), '| ilvl1:', xml.includes('w:ilvl w:val="1"'))

const res = await api.export('# 导出\n', 'demo.docx')
console.log('export result:', JSON.stringify(res), '| invoke calls:', JSON.stringify(calls))
