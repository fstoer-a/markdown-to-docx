/** markdown-it-footnote 自带类型缺失时的最小声明（插件为 MIT） */
declare module 'markdown-it-footnote' {
  const plugin: (md: unknown) => void
  export default plugin
}
