/**
 * AST → docx 元素。
 *
 * 块级分派与列表处理对照了 pandoc 的 blockToOpenXML'：
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 blockToOpenXML' / getParaProps /
 * listItemToOpenXML（参考其「列表项首个块带编号、后续块仅缩进」「首个子块是列表时补空段落，
 * 否则外层项目符号会消失」等处理）。
 *
 * 样式表直接套用 pandoc 的 styles.xml（见 src/assets/styles.xml.ts），
 * 段落用样式 ID 引用（Heading1 / BodyText / FirstParagraph / SourceCode / BlockText / Table），
 * 这对应 pandoc blockToOpenXML' 里 pStyleM "Heading n" / "Body Text" / "First Paragraph" /
 * "Source Code" / "Block Text" 的用法。
 */
import {
  AlignmentType,
  BorderStyle,
  Document,
  LevelFormat,
  Packer,
  Paragraph,
  TextRun,
  type FileChild,
  type IParagraphOptions,
  type NumberingDefinition,
  type ParagraphChild,
} from 'docx'
import type { Block, ListBlock, MdDocument } from './ast.js'
import { inlinesToRuns, type InlineContext } from './inline.js'
import type { ImageLoader } from './image.js'
import { stylesXml } from './assets/styles.xml.js'
import { renderTable, PAGE_CONTENT_WIDTH } from './table.js'
import { createMath } from './math.js'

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
  /** 是否处于「标题/列表/引用之后的第一段」——pandoc 用 First Paragraph 样式 */
  firstPara: boolean
}

export function createContext(loadImage: ImageLoader): RenderContext {
  return { loadImage, numbering: [], listSeq: 0, quoteDepth: 0, firstPara: true }
}

/** 行内上下文：继承引用/列表带来的样式 */
function inlineCtx(ctx: RenderContext): InlineContext {
  return { loadImage: ctx.loadImage }
}

/** 引用块样式：左缩进 + 左边框（Word 里比整段斜体更常见）；段落样式用 pandoc 的 BlockText */
function quoteProps(depth: number): IParagraphOptions {
  if (depth <= 0) return {}
  return {
    indent: { left: INDENT_STEP * depth, right: INDENT_STEP },
    border: {
      left: { style: BorderStyle.SINGLE, size: 18, space: 8, color: 'BFBFBF' },
    },
  }
}

/** 段落构造：统一叠加引用样式；引用块内默认引用 pandoc 的 BlockText 样式 */
function para(children: ParagraphChild[], ctx: RenderContext, extra: IParagraphOptions = {}): Paragraph {
  const quote = quoteProps(ctx.quoteDepth)
  const style = ctx.quoteDepth > 0 && !extra.style ? { style: 'BlockText' } : {}
  return new Paragraph({ ...style, ...quote, ...extra, children })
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
      const children = await blockToRuns(child, ctx)
      out.push(para(children, ctx, { numbering: { reference: ref, level } }))
      numbered = true
      continue
    }
    if (child.type === 'list') {
      out.push(...(await renderList(child, ctx, Math.min(level + 1, 8))))
      continue
    }
    const children = await blockToRuns(child, ctx)
    // 列表项内的续段：只缩进对齐，不带编号（对应 pandoc 的 w:ind 分支）
    out.push(para(children, ctx, { indent: { left: INDENT_STEP * (level + 1) } }))
  }
  return out
}

/** 把单个块压成行内内容（段落 / 代码块） */
async function blockToRuns(block: Block, ctx: RenderContext): Promise<ParagraphChild[]> {
  if (block.type === 'paragraph') return inlinesToRuns(block.children, inlineCtx(ctx))
  if (block.type === 'code') return codeRuns(block.value)
  return []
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
export async function renderBlock(block: Block, ctx: RenderContext): Promise<FileChild[]> {
  switch (block.type) {
    case 'heading': {
      const children = await inlinesToRuns(block.children, inlineCtx(ctx))
      ctx.firstPara = true
      return [para(children, ctx, { style: `Heading${block.level}` })]
    }
    case 'paragraph': {
      const children = await inlinesToRuns(block.children, inlineCtx(ctx))
      if (!children.length) return []
      const style = ctx.quoteDepth > 0 ? 'BlockText' : ctx.firstPara ? 'FirstParagraph' : 'BodyText'
      ctx.firstPara = false
      return [para(children, ctx, { style })]
    }
    case 'list': {
      const list = await renderList(block, ctx, 0)
      ctx.firstPara = true
      return list
    }
    case 'quote': {
      ctx.quoteDepth += 1
      const inner = await renderBlocks(block.children, ctx)
      ctx.quoteDepth -= 1
      ctx.firstPara = true
      return inner
    }
    case 'rule':
      ctx.firstPara = true
      return [rule()]
    case 'code': {
      ctx.firstPara = true
      return [para(codeRuns(block.value), ctx, { style: 'SourceCode' })]
    }
    case 'mathBlock': {
      // 块级公式：独立段落 + 居中（docx 9.16.2 无 m:oMathPara 支持，按规格退化）
      ctx.firstPara = true
      return [para([createMath(block.value, true)], ctx, { alignment: AlignmentType.CENTER })]
    }
    case 'table': {
      ctx.firstPara = true
      return [await renderTable(block, ctx.loadImage)]
    }
    default:
      return []
  }
}

/** 块级列表批量渲染 */
export async function renderBlocks(blocks: Block[], ctx: RenderContext): Promise<FileChild[]> {
  const out: FileChild[] = []
  for (const block of blocks) {
    out.push(...(await renderBlock(block, ctx)))
  }
  return out
}

/**
 * AST → Document。
 * styles.xml 用 externalStyles 整份替换：docx 的 Styles 会按 styleId 去重并保留后者，
 * 因此 externalStyles 里同 id 的样式覆盖 docx 默认样式（避免重复 styleId）。
 */
export async function buildDocument(ast: MdDocument, ctx: RenderContext): Promise<Document> {
  const children = await renderBlocks(ast.children, ctx)
  // 脚注正文：与 pandoc 一致用 Footnote Text 样式；列表/表格类块只保留段落
  const footnotes: Record<string, { children: Paragraph[] }> = {}
  for (const note of ast.footnotes ?? []) {
    ctx.firstPara = true
    const parts = await renderBlocks(note.blocks, ctx)
    const paras = parts.filter((part): part is Paragraph => part instanceof Paragraph)
    footnotes[String(note.id)] = {
      children: (paras.length ? paras : [new Paragraph({ children: [] })]).map((p) =>
        p.with({ style: 'FootnoteText' }),
      ),
    }
  }
  return new Document({
    externalStyles: stylesXml,
    ...(Object.keys(footnotes).length ? { footnotes } : {}),
    ...(ctx.numbering.length ? { numbering: { config: ctx.numbering } } : {}),
    sections: [
      {
        properties: {
          page: {
            size: { width: PAGE_CONTENT_WIDTH + 2880, height: 16838 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children,
      },
    ],
  })
}

/** 打包成 .docx 字节（Node 与浏览器通用：走 ArrayBuffer，不依赖 Buffer） */
export async function packDocx(doc: Document): Promise<Uint8Array> {
  const buf = await Packer.toArrayBuffer(doc)
  return new Uint8Array(buf)
}
