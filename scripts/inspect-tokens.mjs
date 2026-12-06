// 调试：dump markdown-it token（脚注 inline ref 与定义块结构）
import MarkdownIt from 'markdown-it'
import footnote from 'markdown-it-footnote'

const md = new MarkdownIt({ html: false, linkify: false, breaks: false }).use(footnote)
const src = [
  '正文引用[^a] 和[^b]，还有[^a]重复。',
  '',
  '[^a]: 第一条脚注',
  '    续行',
  '',
  '[^b]: 第二条脚注',
].join('\n')
const tokens = md.parse(src, {})
tokens.forEach((t, i) => {
  if (t.type === 'inline') {
    console.log('INLINE children:', t.children.map((c) => c.type + (c.meta ? JSON.stringify(c.meta) : '')).join(' | '))
  } else if (t.type === 'footnote_open' || t.type === 'footnote_block_open' || t.type === 'paragraph_open' || t.type === 'paragraph_close' || t.type === 'footnote_close') {
    console.log(i, t.type, JSON.stringify(t.meta), 'hidden=', t.hidden, 'level=', t.level)
  }
})
