// 安卓 WebView 没有 Node 的 Buffer（docx 库有 32 处引用）。
// esbuild 的 inject 会把插件里所有自由变量 Buffer 改成本包导出的 Buffer，
// 于是 polyfill（buffer npm 包，MIT）直接打进 main.js —— 不依赖宿主或 WebView 的运行时全局。
export { Buffer } from 'buffer'
