/**
 * KaTeX → MathML → OMML 映射。
 *
 * 独立实现：只用 KaTeX（MIT）的 MathML 与 docx 的 Math* API；不认识的节点退化为 MathRun，
 * 绝不抛错、绝不丢内容。mtable（矩阵）第一版降级为文本（TODO: dev.6 → MathMatrix）。
 */
import katex from 'katex'
import {
  Math as DocxMath,
  MathAngledBrackets,
  MathCurlyBrackets,
  MathFraction,
  MathIntegral,
  MathLimitLower,
  MathLimitUpper,
  MathRadical,
  MathRoundBrackets,
  MathRun,
  MathSquareBrackets,
  MathSubScript,
  MathSubSuperScript,
  MathSum,
  MathSuperScript,
  type MathComponent,
} from 'docx'

/** 极简 XML 节点（只保留 MathML 需要的部分） */
interface XmlNode {
  name: string
  attrs: Record<string, string>
  children: XmlNode[]
  text: string
}

/** 解析 XML 片段；坏输入不抛错，返回已有部分 */
export function parseXml(src: string): XmlNode {
  const root: XmlNode = { name: '#root', attrs: {}, children: [], text: '' }
  const stack: XmlNode[] = [root]
  const top = (): XmlNode => stack[stack.length - 1]
  let i = 0
  while (i < src.length) {
    const lt = src.indexOf('<', i)
    if (lt < 0) break
    if (lt > i) top().text += decode(src.slice(i, lt))
    if (src.startsWith('<!--', lt)) {
      const e = src.indexOf('-->', lt)
      i = e < 0 ? src.length : e + 3
      continue
    }
    if (src.startsWith('<![CDATA[', lt)) {
      const e = src.indexOf(']]>', lt)
      top().text += src.slice(lt + 9, e < 0 ? src.length : e)
      i = e < 0 ? src.length : e + 3
      continue
    }
    if (src.startsWith('<?', lt) || src.startsWith('<!', lt)) {
      const e = src.indexOf('>', lt)
      i = e < 0 ? src.length : e + 1
      continue
    }
    let gt = lt + 1
    let quote = ''
    while (gt < src.length) {
      const ch = src[gt]
      if (quote) {
        if (ch === quote) quote = ''
      } else if (ch === '"' || ch === "'") quote = ch
      else if (ch === '>') break
      gt++
    }
    const raw = src.slice(lt + 1, gt)
    i = gt + 1
    if (raw.startsWith('/')) {
      if (stack.length > 1) stack.pop()
      continue
    }
    const selfClose = raw.endsWith('/')
    const body = selfClose ? raw.slice(0, -1) : raw
    const m = /^([^\s/>]+)([\s\S]*)$/.exec(body)
    if (!m) continue
    const node: XmlNode = { name: m[1], attrs: parseAttrs(m[2]), children: [], text: '' }
    top().children.push(node)
    if (!selfClose) stack.push(node)
  }
  return root
}

function parseAttrs(src: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  const re = /([^\s=]+)\s*=\s*("([^"]*)"|'([^']*)')/g
  let m = re.exec(src)
  while (m) {
    attrs[m[1]] = decode(m[3] ?? m[4] ?? '')
    m = re.exec(src)
  }
  return attrs
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
}

function decode(text: string): string {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (all, ent: string) => {
    if (ent.startsWith('#')) {
      const code = ent[1] === 'x' || ent[1] === 'X'
        ? parseInt(ent.slice(2), 16)
        : parseInt(ent.slice(1), 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : all
    }
    return ENTITIES[ent] ?? all
  })
}

/** 递归取纯文本（跳过 TeX 源注解，避免重复内容） */
function textOf(node: XmlNode): string {
  if (node.name === 'annotation' || node.name === 'annotation-xml') return ''
  let out = node.text
  for (const child of node.children) out += textOf(child)
  return out
}

/** 找到第一个 <math> 节点 */
function findMath(node: XmlNode): XmlNode | null {
  if (node.name === 'math') return node
  for (const child of node.children) {
    const found = findMath(child)
    if (found) return found
  }
  return null
}

/** 只保留不是注解的子节点（KaTeX 在 semantics 里附 TeX 原文） */
function contentChildren(node: XmlNode): XmlNode[] {
  return node.children.filter((c) => c.name !== 'annotation' && c.name !== 'annotation-xml')
}

const NARY_SYMBOLS = new Set(['∑', '∏', '∐', '∫', '∬', '∭', '⋃', '⋂'])

/**
 * n-ary（∑ / ∫）上下限：KaTeX 对行内用 msubsup、对展示模式用 munderover。
 * 映射到 docx 的 MathSum / MathIntegral。
 */
function naryNode(node: XmlNode): MathComponent | null {
  if (node.name !== 'msubsup' && node.name !== 'munderover') return null
  const base = node.children[0]
  if (!base || (base.name !== 'mo' && base.name !== 'mi')) return null
  const symbol = textOf(base).trim()
  if (!NARY_SYMBOLS.has(symbol)) return null
  const lower = toComponents(node.children[1])
  const upper = toComponents(node.children[2])
  const limits = node.name === 'munderover' ? 'aboveBelow' : 'side'
  if (symbol === '∫' || symbol === '∬' || symbol === '∭') {
    return new MathIntegral({ children: [], subScript: lower, superScript: upper, limits })
  }
  return new MathSum({ children: [], subScript: lower, superScript: upper, limits })
}

/** 单个 MathML 节点 → OMML 组件数组 */
function toComponents(node: XmlNode | undefined): MathComponent[] {
  if (!node) return []
  const nary = naryNode(node)
  if (nary) return [nary]
  switch (node.name) {
    case 'math':
    case 'mrow':
    case 'mstyle':
    case 'mpadded':
    case 'mphantom':
    case 'menclose':
    case 'mtd':
      return node.children.flatMap((child) => toComponents(child))
    case 'semantics': {
      const first = contentChildren(node)[0]
      return toComponents(first)
    }
    case 'mi':
    case 'mn':
    case 'mo':
      return node.text ? [new MathRun(node.text)] : []
    case 'mtext':
      return node.text ? [new MathRun({ text: node.text, normalText: true })] : []
    case 'mspace':
      return [new MathRun('\u00a0')]
    case 'mfrac': {
      const [num, den] = node.children
      return [
        new MathFraction({
          numerator: toComponents(num),
          denominator: toComponents(den),
        }),
      ]
    }
    case 'msup': {
      const [base, sup] = node.children
      return [new MathSuperScript({ children: toComponents(base), superScript: toComponents(sup) })]
    }
    case 'msub': {
      const [base, sub] = node.children
      return [new MathSubScript({ children: toComponents(base), subScript: toComponents(sub) })]
    }
    case 'msubsup': {
      const [base, sub, sup] = node.children
      return [
        new MathSubSuperScript({
          children: toComponents(base),
          subScript: toComponents(sub),
          superScript: toComponents(sup),
        }),
      ]
    }
    case 'msqrt':
      return [new MathRadical({ children: node.children.flatMap((c) => toComponents(c)) })]
    case 'mroot': {
      const [base, degree] = node.children
      return [
        new MathRadical({
          children: toComponents(base),
          degree: toComponents(degree),
        }),
      ]
    }
    case 'mover': {
      const [base, over] = node.children
      return [new MathLimitUpper({ children: toComponents(base), limit: toComponents(over) })]
    }
    case 'munder': {
      const [base, under] = node.children
      return [new MathLimitLower({ children: toComponents(base), limit: toComponents(under) })]
    }
    case 'munderover': {
      const [base, under, over] = node.children
      const lower = new MathLimitLower({ children: toComponents(base), limit: toComponents(under) })
      return [new MathLimitUpper({ children: [lower], limit: toComponents(over) })]
    }
    case 'mfenced': {
      const inner = node.children.flatMap((c) => toComponents(c))
      const open = node.attrs.open ?? '('
      const close = node.attrs.close ?? ')'
      if (open === '[' || close === ']') return [new MathSquareBrackets({ children: inner })]
      if (open === '{' || close === '}') return [new MathCurlyBrackets({ children: inner })]
      if (open === '⟨' || open === '〈') return [new MathAngledBrackets({ children: inner })]
      return [new MathRoundBrackets({ children: inner })]
    }
    case 'mtable':
      // TODO(dev.6): 矩阵应映射为 MathMatrix；第一版降级为纯文本，保证内容不丢
      return [new MathRun({ text: tableText(node), normalText: true })]
    case 'mtr':
    case 'mlabeledtr':
      return node.children.flatMap((c) => toComponents(c))
    default: {
      // 未知节点：先尝试子节点；没有子节点则退化为文本
      if (node.children.length) return node.children.flatMap((child) => toComponents(child))
      const text = textOf(node)
      return text ? [new MathRun(text)] : []
    }
  }
}

/** 表格降级文本：行间用 '; ' 分隔 */
function tableText(node: XmlNode): string {
  return node.children
    .map((row) => contentChildren(row).map((cell) => textOf(cell)).join(' '))
    .join('; ')
}

/** MathML 字符串 → OMML 组件（找不到 <math> 时返回空数组） */
export function mathmlToOmml(mathml: string): MathComponent[] {
  const math = findMath(parseXml(mathml))
  return math ? toComponents(math) : []
}

/**
 * 渲染 TeX → OMML 组件。
 * 解析失败或 KaTeX 给不出 MathML 时，把原始 TeX 作为 MathRun 返回（内容不丢、不抛错）。
 */
export function mathToOmml(tex: string, display = false): MathComponent[] {
  try {
    const html = katex.renderToString(tex, {
      output: 'mathml',
      throwOnError: false,
      displayMode: display,
    })
    const components = mathmlToOmml(html)
    if (components.length) return components
  } catch {
    /* 走下面的降级 */
  }
  return tex.trim() ? [new MathRun(tex.trim())] : []
}

/** 行内 / 块级公式统一入口：TeX → docx Math 元素 */
export function createMath(tex: string, display = false): DocxMath {
  return new DocxMath({ children: mathToOmml(tex, display) })
}
