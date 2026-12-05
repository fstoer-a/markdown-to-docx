/**
 * 公开 API：Markdown → .docx 字节。
 *
 * 本文件为独立实现（入口与默认读文件策略），未改编自 pandoc。
 */
import { fromMarkdown } from './from-md.js'
import { buildDocument, createContext, packDocx } from './to-docx.js'
import type { ReadFileFn } from './image.js'
import type { MdDocument } from './ast.js'

export * from './ast.js'
export { fromMarkdown } from './from-md.js'
export { renderBlocks, buildDocument, createContext } from './to-docx.js'

export interface ConvertOptions {
  /** 解析图片相对路径的基准目录 */
  baseDir?: string
  /** 读取图片文件的回调（默认用 Node fs；浏览器环境由调用方注入） */
  readFile?: (path: string) => Promise<Uint8Array>
}

/** 默认读文件：动态 import node:fs，浏览器里没有 fs 时抛错，由调用方降级 */
function nodeReader(baseDir?: string): ReadFileFn {
  return async (path: string) => {
    const { readFile } = await import('node:fs/promises')
    const { isAbsolute, join } = await import('node:path')
    const full = isAbsolute(path) || !baseDir ? path : join(baseDir, path)
    return new Uint8Array(await readFile(full))
  }
}

/** 解析 Markdown 文本为中间表示 */
export function parse(md: string): MdDocument {
  return fromMarkdown(md)
}

/**
 * Markdown → .docx 字节。
 * 图片读取失败不中断转换：该图降级为占位文字。
 */
export async function markdownToDocx(md: string, opts: ConvertOptions = {}): Promise<Uint8Array> {
  const readFile = opts.readFile ?? nodeReader(opts.baseDir)
  const ast = fromMarkdown(md)
  const ctx = createContext((node) => import('./image.js').then((m) => m.loadImage(node, readFile)))
  const doc = await buildDocument(ast, ctx)
  return packDocx(doc)
}
