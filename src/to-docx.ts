/**
 * AST → docx 元素。
 *
 * 块级分派与列表处理对照了 pandoc 的 blockToOpenXML'：
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 blockToOpenXML' / getParaProps /
 * listItemToOpenXML（参考其「列表项首个块带编号、后续块仅缩进」「首个子块是列表时补空段落，
 * 否则外层项目符号会消失」等处理）。
 */
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  TextRun,
  type IParagraphOptions,
  type NumberingDefinition,
  type ParagraphChild,
} from 'docx'
import type { Block, ListBlock, MdDocument } from './ast.js'
import { inlinesToRuns, type InlineContext } from './inline.js'
import type { ImageLoader } from './image.js'

/** 列表缩进单位：Word 里一级 = 720 twips（0.5 英寸），与 pandoc 的 mkLvl 一致 */
const INDENT_STEP = 720
const BULLET_CHARS = ['•', '◦', '▪', '·']
const MONO_FONT = 'Consolas'

export interface RenderContext {
  loadImage: ImageLoader
  /** 已登记的列表编号定义 */
  numbering: NumberingDefinition[]
  /** 列表实例序号，保证每个 list 从 1 开始 */
  listSeq: number
  /** 引用块嵌套深度 */
  quoteDepth: number
}

export function createContext(loadImage: ImageLoader): RenderContext {
  return { loadImage, numbering: [], listSeq: 0, quoteDepth: 0 }
}

/** 行内上下文：继承引用/列表带来的样式 */
function inlineCtx(ctx: RenderContext): InlineContext {
  return { loadImage: ctx.loadImage }
}

/** 引用块样式：左缩进 + 左边框（Word 里比整段斜体更常见） */
function quoteProps(depth: number): IParagraphOptions {
  if (depth <= 0) return {}
  return {
    indent: { left: INDENT_STEP * depth, right: INDENT_STEP },
    border: {
      left: { style: BorderStyle.SINGLE, size: 18, space: 8, color: 'BFBFBF' },
    },
  }
}

/** 段落构造：统一叠加引用样式 */
function para(children: ParagraphChild[], ctx: RenderContext, extra: IParagraphOptions = {}): Paragraph {
  return new Paragraph({ ...quoteProps(ctx.quoteDepth), ...extra, children })
}

/**
 * 列表编号定义：每级缩进递增，有序列表每级编号格式循环 decimal / lowerLetter / lowerRoman。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 mkLvl（按层级设置 w:ind 缩进）。
 */
function listDefinition(ordered: boolean, start: number, ref: string): NumberingDefinition {
  const levels = Array.from({ length: 9 }, (_, i) => ({
    level: i,
    format: ordered
      ? i % 3 === 0
        ? LevelFormat.DECIMAL
        : i % 3 === 1
          ? LevelFormat.LOWER_LETTER
          : LevelFormat.LOWER_ROMAN
      : LevelFormat.BULLET,
    text: ordered ? `%${i + 1}.` : BULLET_CHARS[i % BULLET_CHARS.length],
    alignment: AlignmentType.START,
    start: i === 0 ? Math.max(1, start) : 1,
    style: {
      paragraph: {
        indent: { left: INDENT_STEP * (i + 1), hanging: INDENT_STEP / 2 },
      },
    },
  }))
  return { reference: ref, levels }
}

/** 列表块：每个 list 用独立 reference，保证编号从 start 重新开始 */
async function renderList(
  block: ListBlock,
  ctx: RenderContext,
  level: number,
): Promise<Paragraph[]> {
  const ref = `md-list-${++ctx.listSeq}`
  ctx.numbering.push(listDefinition(block.ordered, block.start, ref))
  const out: Paragraph[] = []
  for (const item of block.items) {
    out.push(...(await renderItem(item.children, ctx, level, ref)))
  }
  return out
}

/**
 * 单个列表项：首块带编号，其余块只缩进对齐。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 listItemToOpenXML 与 getParaProps：
 * 首块为子列表时先补一个空段落，避免外层项目符号丢失。
 */
async function renderItem(
  blocks: Block[],
  ctx: RenderContext,
  level: number,
  ref: string,
): Promise<Paragraph[]> {
  const out: Paragraph[] = []
  let numbered = false
  const first = blocks[0]
  if (first && first.type === 'list') {
    out.push(para([], ctx, { numbering: { reference: ref, level } }))
    numbered = true
  }
  for (const child of blocks) {
    if (!numbered && child.type !== 'list') {
      const children = child.type === 'paragraph'
        ? await inlinesToRuns(child.children, inlineCtx(ctx))
        : await renderBlocksToRuns([child], ctx)
      out.push(para(children, ctx, { numbering: { reference: ref, level } }))
      numbered = true
      continue
    }
    if (child.type === 'list') {
      out.push(...(await renderList(child, ctx, Math.min(level + 1, 8))))
      continue
    }
    const children = child.type === 'paragraph'
      ? await inlinesToRuns(child.children, inlineCtx(ctx))
      : await renderBlocksToRuns([child], ctx)
    // 列表项内的续段：只缩进对齐，不带编号（对应 pandoc 的 w:ind 分支）
    out.push(para(children, ctx, { indent: { left: INDENT_STEP * (level + 1) } }))
  }
  return out
}

/** 把若干块压平成一个段落的行内内容（列表项内嵌代码块等场景） */
async function renderBlocksToRuns(blocks: Block[], ctx: RenderContext): Promise<ParagraphChild[]> {
  const runs: ParagraphChild[] = []
  for (const b of blocks) {
    if (b.type === 'paragraph') {
      runs.push(...(await inlinesToRuns(b.children, inlineCtx(ctx))))
    } else if (b.type === 'code') {
      runs.push(...codeRuns(b.value))
    }
  }
  return runs
}

/** 代码块：等宽字体，逐行用软换行分隔 */
function codeRuns(value: string): TextRun[] {
  const lines = value.split('\n')
  const runs: TextRun[] = []
  lines.forEach((line, i) => {
    if (i > 0) runs.push(new TextRun({ break: 1, font: MONO_FONT }))
    if (line) runs.push(new TextRun({ text: line, font: MONO_FONT }))
  })
  return runs.length ? runs : [new TextRun({ text: '', font: MONO_FONT })]
}

/** 分割线：段落底边框（Word 原生横线，比 pandoc 的 v:rect 图形更稳） */
function rule(): Paragraph {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, space: 1, color: '999999' } },
    children: [],
  })
}

/**
 * 块级分派。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 blockToOpenXML'（按块类型分派）。
 */
export async function renderBlock(block: Block, ctx: RenderContext): Promise<Paragraph[]> {
  switch (block.type) {
    case 'heading': {
      const level = `HEADING_${block.level}` as keyof typeof HeadingLevel
      const children = await inlinesToRuns(block.children, inlineCtx(ctx))
      return [para(children, ctx, { heading: HeadingLevel[level] })]
    }
    case 'paragraph': {
      const children = await inlinesToRuns(block.children, inlineCtx(ctx))
      return children.length ? [para(children, ctx)] : []
    }
    case 'list':
      return renderList(block, ctx, 0)
    case 'quote': {
      ctx.quoteDepth += 1
      const inner = await renderBlocks(block.children, ctx)
      ctx.quoteDepth -= 1
      return inner
    }
    case 'rule':
      return [rule()]
    case 'code':
      return [para(codeRuns(block.value), ctx)]
    default:
      return []
  }
}

/** 块级列表批量渲染 */
export async function renderBlocks(blocks: Block[], ctx: RenderContext): Promise<Paragraph[]> {
  const out: Paragraph[] = []
  for (const block of blocks) {
    out.push(...(await renderBlock(block, ctx)))
  }
  return out
}

/** AST → Document（含 numbering 定义） */
export async function buildDocument(ast: MdDocument, ctx: RenderContext): Promise<Document> {
  const children = await renderBlocks(ast.children, ctx)
  return new Document({
    ...(ctx.numbering.length ? { numbering: { config: ctx.numbering } } : {}),
    sections: [{ properties: {}, children }],
  })
}

/** 打包成 .docx 字节（Node 与浏览器通用：走 ArrayBuffer，不依赖 Buffer） */
export async function packDocx(doc: Document): Promise<Uint8Array> {
  const buf = await Packer.toArrayBuffer(doc)
  return new Uint8Array(buf)
}
