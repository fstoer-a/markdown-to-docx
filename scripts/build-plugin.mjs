// 把 src/plugin.ts 打成宿主可直接加载的 main.js（CJS，docx/markdown-it 一并内联）
// node:* 保留为 external：插件运行在浏览器侧时不走默认读文件，由调用方注入 readFile
import { build } from 'esbuild'

await build({
  entryPoints: ['src/plugin.ts'],
  outfile: 'main.js',
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2020',
  minify: false,
  legalComments: 'inline',
  external: ['node:fs/promises', 'node:path'],
  logLevel: 'info',
})
