/**
 * markdown-it token 流 → AST。
 *
 * 本文件为独立实现（依据 markdown-it 公开 token 结构），未改编自 pandoc。
 * 脚注使用 markdown-it-footnote 的 token（footnote_ref / footnote_block）。
 */
import MarkdownIt from 'markdown-it'
import footnotePlugin from 'markdown-it-footnote'
import { mathPlugin } from './md-math.js'
import type Token from 'markdown-it/lib/token.mjs'
import type {
  Block,
  CodeBlock,
  ColumnAlign,
  FootnoteItem,
  Inline,
  ListBlock,
  ListItem,
  MdDocument,
  TableBlock,
} from './ast.js'

/** 脚注编号状态：markdown-it 的 id → 导出序号（按正文首次引用顺序，从 1 开始） */
interface FootnoteState {
  seqOf: Map<number, number>
  order: Array<{ seq: number; mdId: number }>
}

function createFootnoteState(): FootnoteState {
  return { seqOf: new Map(), order: [] }
}

/** 取（或分配）某个 markdown-it 脚注 id 的导出序号 */
function footnoteSeq(mdId: number, state: FootnoteState): number {
  const found = state.seqOf.get(mdId)
  if (found !== undefined) return found
  const seq = state.order.length + 1
  state.seqOf.set(mdId, seq)
  state.order.push({ seq, mdId })
  return seq
}

/** 从 markdown-it 的 `style="text-align:center"` 取列对齐 */
function alignOf(token: Token): ColumnAlign {
  const style = token.attrGet('style') ?? ''
  if (style.includes('center')) return 'center'
  if (style.includes('right')) return 'right'
  if (style.includes('left')) return 'left'
  return null
}

/**
 * 行内 token 区间转换。stop 为闭合 token 类型（如 strong_close），null 表示到末尾。
 * 返回 next 便于递归后跳过闭合 token。
 */
function parseRange(
  tokens: Token[],
  start: number,
  stop: string | null,
  state: FootnoteState,
): { nodes: Inline[]; next: number } {
  const nodes: Inline[] = []
  let i = start
  while (i < tokens.length) {
    const t = tokens[i]
    if (stop !== null && t.type === stop) return { nodes, next: i + 1 }
    i++
    switch (t.type) {
      case 'text':
        nodes.push({ type: 'text', value: t.content })
        break
      case 'code_inline':
        nodes.push({ type: 'code', value: t.content })
        break
      case 'softbreak':
        nodes.push({ type: 'text', value: ' ' })
        break
      case 'hardbreak':
        nodes.push({ type: 'break' })
        break
      case 'strong_open':
      case 'em_open':
      case 's_open': {
        const close = { strong_open: 'strong_close', em_open: 'em_close', s_open: 's_close' }[t.type]
        const inner = parseRange(tokens, i, close, state)
        const kind = { strong_open: 'strong', em_open: 'emph', s_open: 'del' }[t.type] as 'strong' | 'emph' | 'del'
        nodes.push({ type: kind, children: inner.nodes })
        i = inner.next
        break
      }
      case 'link_open': {
        const href = t.attrGet('href') ?? ''
        const title = t.attrGet('title') ?? undefined
        const inner = parseRange(tokens, i, 'link_close', state)
        nodes.push({ type: 'link', href, title, children: inner.nodes })
        i = inner.next
        break
      }
      case 'image': {
        const src = t.attrGet('src') ?? ''
        const alt = t.content || t.attrGet('alt') || ''
        const title = t.attrGet('title') ?? undefined
        const size = parseImageSize(title)
        nodes.push({ type: 'image', src, alt, title, ...size })
        break
      }
      case 'math_inline': {
        nodes.push({ type: 'mathInline', value: t.content })
        break
      }
      case 'footnote_ref': {
        const mdId = Number((t.meta as { id?: number } | null)?.id ?? -1)
        nodes.push({ type: 'footnoteRef', id: footnoteSeq(mdId, state) })
        break
      }
      case 'html_inline':
      case 'html_block':
      case 'footnote_anchor':
        // 最小闭环：HTML 与锚点占位丢弃
        break
      default:
        break
    }
  }
  return { nodes, next: i }
}

/** 把 markdown-it 的 inline children 转成 AST 行内节点 */
export function parseInlines(tokens: Token[] | null, state?: FootnoteState): Inline[] {
  return parseRange(tokens ?? [], 0, null, state ?? createFootnoteState()).nodes
}

/** 从 image title 里读尺寸：`"width=300"`、`"300x200"`、`"300"` 都接受 */
function parseImageSize(title?: string): { width?: number; height?: number } {
  if (!title) return {}
  const m = /^\s*(\d+)(?:\s*[x×]\s*(\d+))?\s*(?:px)?\s*$/i.exec(title)
  if (m) {
    return { width: Number(m[1]), height: m[2] ? Number(m[2]) : undefined }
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
    .use(footnotePlugin)
    .use(mathPlugin)
  const tokens = parser.parse(md, {})
  const cursor = { i: 0 }
  const state = createFootnoteState()
  const defs = new Map<number, Block[]>()

  const parseBlocks = (stop: (t: Token) => boolean): Block[] => {
    const out: Block[] = []
    while (cursor.i < tokens.length) {
      const t = tokens[cursor.i]
      if (stop(t)) break

      if (t.type === 'heading_open') {
        cursor.i++
        const inline = tokens[cursor.i]
        cursor.i++
        if (tokens[cursor.i]?.type === 'heading_close') cursor.i++
        const level = Number(t.tag.slice(1)) as 1 | 2 | 3 | 4 | 5 | 6
        out.push({ type: 'heading', level, children: parseInlines(inline?.children ?? [], state) })
        continue
      }

      if (t.type === 'paragraph_open') {
        cursor.i++
        const inline = tokens[cursor.i]
        cursor.i++
        if (tokens[cursor.i]?.type === 'paragraph_close') cursor.i++
        out.push({ type: 'paragraph', children: parseInlines(inline?.children ?? [], state) })
        continue
      }

      if (t.type === 'fence' || t.type === 'code_block') {
        cursor.i++
        const block: CodeBlock = { type: 'code', value: t.content.replace(/\n$/, '') }
        if (t.info) block.lang = t.info.trim().split(/\s+/)[0]
        out.push(block)
        continue
      }

      if (t.type === 'footnote_block_open') {
        cursor.i++
        while (cursor.i < tokens.length && tokens[cursor.i].type !== 'footnote_block_close') {
          const open = tokens[cursor.i]
          if (open.type !== 'footnote_open') {
            cursor.i++
            continue
          }
          const mdId = Number((open.meta as { id?: number } | null)?.id ?? -1)
          cursor.i++
          const blocks = parseBlocks((x) => x.type === 'footnote_close')
          if (tokens[cursor.i]?.type === 'footnote_close') cursor.i++
          defs.set(mdId, blocks)
        }
        if (tokens[cursor.i]?.type === 'footnote_block_close') cursor.i++
        continue
      }

      if (t.type === 'table_open') {
        cursor.i++
        let head: Inline[][] = []
        const rows: Inline[][][] = []
        const aligns: ColumnAlign[] = []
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
            if (tk.type === 'th_open') aligns.push(alignOf(tk))
            cursor.i++
            const inline = tokens[cursor.i]
            cursor.i++
            if (tokens[cursor.i]?.type === close) cursor.i++
            row.push(parseInlines(inline?.children ?? [], state))
            continue
          }
          cursor.i++
        }
        if (tokens[cursor.i]?.type === 'table_close') cursor.i++
        while (aligns.length < head.length) aligns.push(null)
        const table: TableBlock = { type: 'table', head, rows, aligns }
        out.push(table)
        continue
      }

      if (t.type === 'math_block') {
        cursor.i++
        out.push({ type: 'mathBlock', value: t.content.trim() })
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
        cursor.i++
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

      // 未支持/装饰性 token
      cursor.i++
    }
    return out
  }

  const children = parseBlocks(() => false)
  const footnotes: FootnoteItem[] = state.order.map(({ seq, mdId }) => ({
    id: seq,
    blocks: defs.get(mdId) ?? [],
  }))
  return { type: 'document', children, footnotes }
}
