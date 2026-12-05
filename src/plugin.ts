/**
 * 子皿插件入口：把 Markdown 转成 .docx 字节，再交给宿主写入。
 *
 * 插件自身不碰 fs，只依赖宿主注入的 `zimin.invoke('plugin_write_export', ...)`。
 * 本文件为独立实现（插件协议适配），未改编自 pandoc。
 */
import { markdownToDocx, type ConvertOptions } from './index.js'

/** 宿主注入的命名空间（pluginLoader 的 CJS 形态会作为第三个参数传入） */
interface ZiminHost {
  apiVersion?: number
  invoke?: (command: string, payload: Record<string, unknown>) => Promise<unknown>
}

declare const zimin: ZiminHost | undefined

function host(): ZiminHost | undefined {
  try {
    if (typeof zimin !== 'undefined') return zimin
  } catch {
    /* 未定义时忽略 */
  }
  return (globalThis as unknown as { zimin?: ZiminHost }).zimin
}

export interface DocxPluginApi {
  /** 仅转换：返回 .docx 字节 */
  convert: (md: string, opts?: ConvertOptions) => Promise<Uint8Array>
  /** 转换并请求宿主落盘 */
  export: (md: string, filename: string, opts?: ConvertOptions) => Promise<unknown>
}

/**
 * markdown-it 插件函数（renderer 类型）。
 * 宿主调用本函数时把 API 挂到 md 实例上，UI 侧通过它触发导出。
 */
export default function markdownToDocxPlugin(md: unknown): void {
  const api: DocxPluginApi = {
    convert: (text, opts) => markdownToDocx(text, opts),
    export: async (text, filename, opts) => {
      const bytes = await markdownToDocx(text, opts)
      const invoke = host()?.invoke
      if (typeof invoke !== 'function') {
        throw new Error('宿主未提供 plugin_write_export 能力，无法写入 .docx')
      }
      return invoke('plugin_write_export', { filename, bytes })
    },
  }
  if (md && typeof md === 'object') {
    ;(md as Record<string, unknown>).ziminDocx = api
  }
  ;(globalThis as unknown as { ziminDocx?: DocxPluginApi }).ziminDocx = api
}

export { markdownToDocx }
