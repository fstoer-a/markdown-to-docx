/**
 * markdown-it token 流 → AST。
 *
 * 本文件为独立实现（依据 markdown-it 公开 token 结构），未改编自 pandoc。
 */
import MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'
import type {
  Block,
  CodeBlock,
  Inline,
  ListBlock,
  ListItem,
  MdDocument,
} from './ast.js'

/** 把 markdown-it 的 inline children 递归转成 AST 行内节点 */
export function parseInlines(tokens: Token[] | null): Inline[] {
  const out: Inline[] = []
  let i = 0
  const walk = (stop: string): void => {
    while (i < tokens!.length) {
      const t = tokens![i]
      if (t.type === stop) return
      i++
      switch (t.type) {
        case 'text':
          out.push({ type: 'text', value: t.content })
          break
        case 'code_inline':
          out.push({ type: 'code', value: t.content })
          break
        case 'softbreak':
          out.push({ type: 'text', value: ' ' })
          break
        case 'hardbreak':
          out.push({ type: 'break' })
          break
        case 'strong_open':
          out.push({ type: 'strong', children: collect('strong_close') })
          break
        case 'em_open':
          out.push({ type: 'emph', children: collect('em_close') })
          break
        case 's_open':
          out.push({ type: 'del', children: collect('s_close') })
          break
        case 'link_open': {
          const href = t.attrGet('href') ?? ''
          const title = t.attrGet('title') ?? undefined
          out.push({ type: 'link', href, title, children: collect('link_close') })
          break
        }
        case 'image': {
          const src = t.attrGet('src') ?? ''
          const alt = t.content || t.attrGet('alt') || ''
          const title = t.attrGet('title') ?? undefined
          const size = parseImageSize(title)
          out.push({ type: 'image', src, alt, title, ...size })
          break
        }
        case 'html_inline':
        case 'html_block':
          // 最小闭环：内联 HTML 原样丢弃，避免把标签当正文
          break
        default:
          break
      }
    }
  }
  /** 收集一段子行内节点，直到遇到闭合 token */
  const collect = (closeType: string): Inline[] => {
    const saved = out.length
    const local: Inline[] = []
    // 复用同一 walk，但结果需要独立：临时切片
    const start = out.length
    walk(closeType)
    local.push(...out.splice(start, out.length - start))
    void saved
    return local
  }
  walk('')
  return out
}

/** 从 image title 里读尺寸：`"width=300"`、`"300x200"`、`"300"` 都接受 */
function parseImageSize(title?: string): { width?: number; height?: number } {
  if (!title) return {}
  const m = /^\s*(\d+)(?:\s*[x×]\s*(\d+))?\s*(?:px)?\s*$/i.exec(title)
  if (m) {
    return {
      width: Number(m[1]),
      height: m[2] ? Number(m[2]) : undefined,
    }
  }
  const w = /width\s*=\s*(\d+)/i.exec(title)
  const h = /height\s*=\s*(\d+)/i.exec(title)
  return {
    width: w ? Number(w[1]) : undefined,
    height: h ? Number(h[1]) : undefined,
  }
}

/** markdown-it token 流 → 块级 AST */
export function fromMarkdown(md: string): MdDocument {
  const parser = new MarkdownIt({ html: false, linkify: false, breaks: false })
  const tokens = parser.parse(md, {})
  const cursor = { i: 0 }

  const parseBlocks = (stop: (t: Token) => boolean): Block[] => {
    const out: Block[] = []
    while (cursor.i < tokens.length) {
      const t = tokens[cursor.i]
      if (stop(t)) break

      if (t.type === 'heading_open') {
        cursor.i++
        const inline = tokens[cursor.i]
        cursor.i++ // inline
        if (tokens[cursor.i]?.type === 'heading_close') cursor.i++
        const level = Number(t.tag.slice(1)) as 1 | 2 | 3 | 4 | 5 | 6
        out.push({ type: 'heading', level, children: parseInlines(inline?.children ?? []) })
        continue
      }

      if (t.type === 'paragraph_open') {
        cursor.i++
        const inline = tokens[cursor.i]
        cursor.i++
        if (tokens[cursor.i]?.type === 'paragraph_close') cursor.i++
        out.push({ type: 'paragraph', children: parseInlines(inline?.children ?? []) })
        continue
      }

      if (t.type === 'fence' || t.type === 'code_block') {
        cursor.i++
        const block: CodeBlock = { type: 'code', value: t.content.replace(/\n$/, '') }
        if (t.info) block.lang = t.info.trim().split(/\s+/)[0]
        out.push(block)
        continue
      }

      if (t.type === 'table_open') {
        cursor.i++
        let head: Inline[][] = []
        const rows: Inline[][][] = []
        let row: Inline[][] = []
        let section: 'head' | 'body' = 'head'
        while (cursor.i < tokens.length && tokens[cursor.i].type !== 'table_close') {
          const tk = tokens[cursor.i]
          if (tk.type === 'thead_open' || tk.type === 'tbody_open') {
            section = tk.type === 'thead_open' ? 'head' : 'body'
            cursor.i++
            continue
          }
          if (tk.type === 'tr_open') {
            row = []
            cursor.i++
            continue
          }
          if (tk.type === 'tr_close') {
            if (section === 'head') head = row
            else rows.push(row)
            cursor.i++
            continue
          }
          if (tk.type === 'th_open' || tk.type === 'td_open') {
            const close = tk.type === 'th_open' ? 'th_close' : 'td_close'
            cursor.i++
            const inline = tokens[cursor.i]
            cursor.i++
            if (tokens[cursor.i]?.type === close) cursor.i++
            row.push(parseInlines(inline?.children ?? []))
            continue
          }
          cursor.i++
        }
        if (tokens[cursor.i]?.type === 'table_close') cursor.i++
        out.push({ type: 'table', head, rows })
        continue
      }

      if (t.type === 'hr') {
        cursor.i++
        out.push({ type: 'rule' })
        continue
      }

      if (t.type === 'blockquote_open') {
        cursor.i++
        const children = parseBlocks((x) => x.type === 'blockquote_close')
        cursor.i++ // blockquote_close
        out.push({ type: 'quote', children })
        continue
      }

      if (t.type === 'bullet_list_open' || t.type === 'ordered_list_open') {
        const ordered = t.type === 'ordered_list_open'
        const start = Number(t.attrGet('start') ?? 1) || 1
        cursor.i++
        const items: ListItem[] = []
        const closeType = ordered ? 'ordered_list_close' : 'bullet_list_close'
        while (cursor.i < tokens.length) {
          const cur = tokens[cursor.i]
          if (cur.type === closeType) break
          if (cur.type !== 'list_item_open') {
            cursor.i++
            continue
          }
          cursor.i++
          const children = parseBlocks(
            (x) => x.type === 'list_item_close' || x.type === closeType,
          )
          if (tokens[cursor.i]?.type === 'list_item_close') cursor.i++
          items.push({ children })
        }
        if (tokens[cursor.i]?.type === closeType) cursor.i++
        const block: ListBlock = { type: 'list', ordered, start, items }
        out.push(block)
        continue
      }

      // 未支持/装饰性 token（如 tight list 的 paragraph 包装由上面统一处理）
      cursor.i++
    }
    return out
  }

  return { type: 'document', children: parseBlocks(() => false) }
}
