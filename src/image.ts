/**
 * 图片读取 / 尺寸推断 / ImageRun 构造。
 *
 * 本文件为独立实现：尺寸按 PNG/JPEG/GIF 文件头自行解析，
 * 未使用 pandoc 的 imageSize（其依赖外部工具与临时文件）。
 */
import { ImageRun } from 'docx'
import type { ImageNode } from './ast.js'

export type ReadFileFn = (path: string) => Promise<Uint8Array>
export type ImageLoader = (node: ImageNode) => Promise<ImageRun | null>

/** A4 版心可用宽度（像素，96dpi 下约 6.5 英寸） */
const MAX_WIDTH_PX = 624

interface Dim {
  width: number
  height: number
}

/** 解析 PNG / GIF / JPEG 的像素尺寸；无法识别返回 null */
export function imageSize(bytes: Uint8Array): Dim | null {
  if (bytes.length > 24 && bytes[0] === 0x89 && bytes[1] === 0x50) {
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    return { width: v.getUint32(16), height: v.getUint32(20) }
  }
  if (bytes.length > 10 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return { width: bytes[6] | (bytes[7] << 8), height: bytes[8] | (bytes[9] << 8) }
  }
  if (bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    return jpegSize(bytes)
  }
  return null
}

function jpegSize(b: Uint8Array): Dim | null {
  let i = 2
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) {
      i++
      continue
    }
    const marker = b[i + 1]
    const len = (b[i + 2] << 8) | b[i + 3]
    // SOF0..SOF15，排除 DHT(C4)/JPG(C8)/DAC(CC)
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8] }
    }
    i += 2 + len
  }
  return null
}

/** 由文件头判断 docx 需要的图片类型 */
export function imageType(bytes: Uint8Array): 'png' | 'jpg' | 'gif' | 'bmp' {
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return 'png'
  if (bytes[0] === 0x47 && bytes[1] === 0x49) return 'gif'
  if (bytes[0] === 0x42 && bytes[1] === 0x4d) return 'bmp'
  return 'jpg'
}

/**
 * 计算最终尺寸：先按原图比例，再按显式宽/高覆盖，最后限制版心宽度。
 * 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 desiredSizeInPoints 思路
 * （先取原图尺寸，再按显式宽高缩放、等比推算另一边，并受页面可用宽度约束）。
 */
export function fitSize(node: ImageNode, natural: Dim | null): Dim {
  const base = natural ?? { width: MAX_WIDTH_PX, height: 320 }
  let width = base.width
  let height = base.height
  if (node.width && node.height) {
    width = node.width
    height = node.height
  } else if (node.width) {
    width = node.width
    height = Math.round((node.width * base.height) / base.width)
  } else if (node.height) {
    height = node.height
    width = Math.round((node.height * base.width) / base.height)
  }
  if (width > MAX_WIDTH_PX) {
    const ratio = MAX_WIDTH_PX / width
    width = MAX_WIDTH_PX
    height = Math.max(1, Math.round(height * ratio))
  }
  return { width: Math.max(1, Math.round(width)), height: Math.max(1, Math.round(height)) }
}

/** 读文件并构造 ImageRun；读取失败返回 null（由调用方降级成文字） */
export async function loadImage(
  node: ImageNode,
  readFile: ReadFileFn,
): Promise<ImageRun | null> {
  try {
    const bytes = await readFile(node.src)
    const size = fitSize(node, imageSize(bytes))
    return new ImageRun({
      type: imageType(bytes),
      data: bytes,
      transformation: { width: size.width, height: size.height },
    })
  } catch {
    return null
  }
}
