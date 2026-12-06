/**
 * AST 行内节点 → docx 行内元素（TextRun / ExternalHyperlink / ImageRun）。
 *
 * 结构上对照了 pandoc 的 inlineToOpenXML 分派方式：
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 inlineToOpenXML / inlineToOpenXML'
 * （仅参考其「按行内类型分派、行内格式以文本属性叠加」的组织方式，OOXML 细节由 docx 库生成）。
 */
import {
  ExternalHyperlink,
  FootnoteReferenceRun,
  ImageRun,
  TextRun,
  type ParagraphChild,
} from 'docx'
import type { Inline } from './ast.js'
import type { ImageLoader } from './image.js'
import { createMath } from './math.js'

export interface InlineContext {
  loadImage: ImageLoader
  /** 嵌套样式：父级已加粗 / 斜体 / 删除线 */
  bold?: boolean
  italics?: boolean
  strike?: boolean
  /** 代码等宽字体 */
  font?: string
  /** 字符样式 ID（如 pandoc styles.xml 的 VerbatimChar / Hyperlink） */
  charStyle?: string
}

const MONO_FONT = 'Consolas'
const CODE_SIZE = 20 // 半磅：10pt

/**
 * 行内节点批量转换。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 inlinesToOpenXML（顺序 concat 各子节点）。
 */
export async function inlinesToRuns(
  nodes: Inline[],
  ctx: InlineContext,
): Promise<ParagraphChild[]> {
  const out: ParagraphChild[] = []
  for (const node of nodes) {
    out.push(...(await inlineToRuns(node, ctx)))
  }
  return out
}

/**
 * 单个行内节点转换。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 inlineToOpenXML'：
 * Strong→加粗、Emph→斜体、Strikeout→删除线、Code→等宽字体、Link→超链接。
 */
export async function inlineToRuns(
  node: Inline,
  ctx: InlineContext,
): Promise<ParagraphChild[]> {
  switch (node.type) {
    case 'text':
      return [run(node.value, ctx)]
    case 'break':
      return [new TextRun({ break: 1 })]
    case 'code':
      return [
        new TextRun({
          text: node.value,
          style: 'VerbatimChar',
          font: MONO_FONT,
          size: CODE_SIZE,
          bold: ctx.bold,
          italics: ctx.italics,
          strike: ctx.strike,
        }),
      ]
    case 'strong':
      return inlinesToRuns(node.children, { ...ctx, bold: true })
    case 'emph':
      return inlinesToRuns(node.children, { ...ctx, italics: true })
    case 'del':
      return inlinesToRuns(node.children, { ...ctx, strike: true })
    case 'link': {
      const linkCtx = { ...ctx, charStyle: 'Hyperlink' }
      const children = await inlinesToRuns(node.children, linkCtx)
      return [
        new ExternalHyperlink({
          link: node.href,
          children: children.length ? children : [run(node.href, linkCtx)],
        }),
      ]
    }
    case 'mathInline':
      // 行内公式：KaTeX → MathML → OMML，失败时降级为原始 TeX
      return [createMath(node.value)]
    case 'footnoteRef':
      // 脚注引用：id 已在 from-md 里按正文出现顺序重编号（从 1 开始）
      return [new FootnoteReferenceRun(node.id)]
    case 'image': {
      const image = await ctx.loadImage(node)
      if (!image) return [run(node.alt ? `[图片: ${node.alt}]` : '[图片]', ctx)]
      return [image]
    }
    default:
      return []
  }
}

/** 构造一个保留当前样式的 TextRun */
function run(text: string, ctx: InlineContext): TextRun {
  return new TextRun({
    text,
    style: ctx.charStyle,
    bold: ctx.bold,
    italics: ctx.italics,
    strike: ctx.strike,
    font: ctx.font,
  })
}

export { ImageRun }
