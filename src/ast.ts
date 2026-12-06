/**
 * 中间表示（AST）：Markdown 块级 / 行内节点。
 *
 * 本文件为独立实现，未改编自 pandoc。
 */

/** 行内节点 */
export interface TextNode {
  type: 'text'
  value: string
}

export interface StrongNode {
  type: 'strong'
  children: Inline[]
}

export interface EmphNode {
  type: 'emph'
  children: Inline[]
}

export interface DelNode {
  type: 'del'
  children: Inline[]
}

export interface CodeNode {
  type: 'code'
  value: string
}

export interface LinkNode {
  type: 'link'
  href: string
  title?: string
  children: Inline[]
}

export interface ImageNode {
  type: 'image'
  src: string
  alt: string
  title?: string
  /** 期望宽度（像素，96dpi）；缺省按原图尺寸 */
  width?: number
  /** 期望高度（像素）；只给宽度时按原图比例算 */
  height?: number
}

export interface BreakNode {
  type: 'break'
}

/** 脚注引用：id 是导出用的序号（从 1 开始，按正文出现顺序） */
export interface FootnoteRefNode {
  type: 'footnoteRef'
  id: number
}

/** 行内公式：value 是原始 LaTeX */
export interface MathInlineNode {
  type: 'mathInline'
  value: string
}

export type Inline =
  | TextNode
  | StrongNode
  | EmphNode
  | DelNode
  | CodeNode
  | LinkNode
  | ImageNode
  | BreakNode
  | FootnoteRefNode
  | MathInlineNode

/** 列对齐（null = Markdown 分隔行没指定） */
export type ColumnAlign = 'left' | 'center' | 'right' | null

/** 块级节点 */
export interface HeadingBlock {
  type: 'heading'
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: Inline[]
}

export interface ParagraphBlock {
  type: 'paragraph'
  children: Inline[]
}

export interface ListItem {
  children: Block[]
}

export interface ListBlock {
  type: 'list'
  ordered: boolean
  /** 有序列表起始编号（无序列表恒为 1） */
  start: number
  items: ListItem[]
}

export interface QuoteBlock {
  type: 'quote'
  children: Block[]
}

export interface RuleBlock {
  type: 'rule'
}

export interface CodeBlock {
  type: 'code'
  value: string
  lang?: string
}

/** 块级公式：value 是原始 LaTeX */
export interface MathBlock {
  type: 'mathBlock'
  value: string
}

/** 表格：表头行 + 数据行，单元格是行内节点数组 */
export interface TableBlock {
  type: 'table'
  head: Inline[][]
  rows: Inline[][][]
  /** 每列对齐（长度与 head 一致） */
  aligns: ColumnAlign[]
}

/** 脚注定义：id 与 FootnoteRefNode.id 对应 */
export interface FootnoteItem {
  id: number
  blocks: Block[]
}

export type Block =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | QuoteBlock
  | RuleBlock
  | CodeBlock
  | MathBlock
  | TableBlock

export interface MdDocument {
  type: 'document'
  children: Block[]
  /** 按正文首次引用顺序编号的脚注 */
  footnotes?: FootnoteItem[]
}
