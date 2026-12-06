/**
 * 最小数学语法插件：`$...$` 行内公式、`$$...$$` 块级公式。
 *
 * 本文件为独立实现（MIT），未改编自 pandoc；token 形状对齐 markdown-it 社区惯例
 * （math_inline / math_block，content 存原始 TeX）。
 */
import type MarkdownIt from 'markdown-it'

const DOLLAR = 0x24
const BACKSLASH = 0x5c

/** 行内 `$...$`；行内出现的 `$$...$$` 也在这里处理（块级只认独占行的 `$$`） */
export function mathInline(state: any, silent: boolean): boolean {
  if (state.src.charCodeAt(state.pos) !== DOLLAR) return false
  const double = state.src.charCodeAt(state.pos + 1) === DOLLAR
  const openLen = double ? 2 : 1
  const start = state.pos
  let pos = start + openLen
  while (pos < state.posMax) {
    const ch = state.src.charCodeAt(pos)
    if (ch === BACKSLASH) {
      pos += 2
      continue
    }
    if (ch === DOLLAR && (!double || state.src.charCodeAt(pos + 1) === DOLLAR)) break
    pos++
  }
  if (pos >= state.posMax) return false
  const end = pos + openLen
  if (end > state.posMax) return false
  const content = state.src.slice(start + openLen, pos)
  // 与常见实现一致：首尾不能是空格，避免把 `$5 和 $6` 当公式
  if (!content.trim() || content !== content.trim()) return false
  if (silent) return true
  const token = state.push('math_inline', 'math', 0)
  token.content = content
  token.markup = double ? '$$' : '$'
  state.pos = end
  return true
}

/** 块级 `$$ ... $$`（可多行） */
export function mathBlock(state: any, startLine: number, endLine: number, silent: boolean): boolean {
  const start = state.bMarks[startLine] + state.tShift[startLine]
  const max = state.eMarks[startLine]
  if (start + 2 > max) return false
  if (state.src.slice(start, start + 2) !== '$$') return false
  if (silent) return true

  let firstLine = state.src.slice(start + 2, max)
  // 同一行闭合的 `$$...$$` 后面还有内容 → 这是行内公式，交给 inline 规则，别吞行
  if (firstLine.includes('$$') && !firstLine.trimEnd().endsWith('$$')) return false
  let body = ''
  let found = false
  if (firstLine.trim().endsWith('$$')) {
    firstLine = firstLine.trim().slice(0, -2)
    found = true
  }
  let next = startLine
  while (!found) {
    next++
    if (next >= endLine) break
    const lineStart = state.bMarks[next] + state.tShift[next]
    const lineEnd = state.eMarks[next]
    if (lineStart > lineEnd) continue
    const line = state.src.slice(lineStart, lineEnd)
    if (line.trim().endsWith('$$')) {
      body += (body ? '\n' : '') + line.trim().slice(0, -2)
      found = true
    } else {
      body += (body ? '\n' : '') + line
    }
  }
  if (!found) return false

  state.line = next + 1
  const token = state.push('math_block', 'math', 0)
  token.block = true
  token.content = [firstLine.trim(), body.trim()].filter(Boolean).join('\n')
  token.markup = '$$'
  token.map = [startLine, state.line]
  return true
}

/** 注册到 markdown-it */
export function mathPlugin(md: MarkdownIt): void {
  md.inline.ruler.after('escape', 'math_inline', mathInline)
  md.block.ruler.after('blockquote', 'math_block', mathBlock, {
    alt: ['paragraph', 'reference', 'blockquote', 'list'],
  })
}
