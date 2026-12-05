// 从 pandoc 的 styles.xml 生成 src/assets/styles.xml.ts（数据资产）
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const src = process.argv[2]
const out = process.argv[3]
const xml = readFileSync(src, 'utf8')
const min = xml.replace(/>\s+</g, '><').trim()

const header = [
  '/**',
  ' * 改编自 pandoc 3.14 的 data/docx/word/styles.xml（GPL-2.0-or-later）',
  ' *',
  ' * 原始版权：Copyright (C) 2006-2024 John MacFarlane and contributors.',
  ' * 本文件为数据资产：原样收录，仅去掉元素之间的空白，未改动任何样式定义。',
  ' * 对应源码位置：data/docx/word/styles.xml（pandoc 发布包内）。',
  ' */',
  'export const stylesXml = `',
].join('\n')

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, header + min + '`' + '\n', 'utf8')
console.log('written', out, 'styles:', (min.match(/<w:style /g) || []).length)
