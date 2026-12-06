# markdown-to-docx

Markdown → Word `.docx` 转换器，打包为**子皿（zimin）插件**。

> **本项目是 [jgm/pandoc](https://github.com/jgm/pandoc) 的衍生作品。**
> 块级 / 行内 / 列表的转换逻辑是**基于 pandoc 的 docx writer 实现翻译 / 改编**而来
> （主要来源：`src/Text/Pandoc/Writers/Docx/OpenXML.hs`）。因此本项目**必须**以
> **GPL-2.0-or-later** 发布，而不是 MIT。

## 许可证与合规

- 本项目整体采用 **GNU General Public License v2.0 or later**，见 [LICENSE](LICENSE)。
- 完整源码在本仓库公开（GPL 要求）。
- 改编来源在源码里逐处标注，例如：
  `// 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 blockToOpenXML'`。

### 使用者须知

把本插件安装到子皿时：

1. **本插件自身仍然是 GPL-2.0-or-later**，不因为被加载而改变许可证；
2. **子皿主程序不包含本项目代码**：插件由用户**从插件商店手动下载**，主程序**不内置**；
3. 因此主程序本身不因本插件而受 GPL 传染（插件与宿主通过 `invoke` 的进程/接口边界交互，
   二者不是单一作品的结合）。

如果你不接受 GPL，请不要安装或分发本插件。

## 插件形态

| 文件 | 作用 |
|---|---|
| `plugin.json` | 插件元信息（`type: "renderer"`，`main: "main.js"`） |
| `main.js` | 构建产物：CJS，已内联 `docx` 与 `markdown-it`，宿主直接加载 |
| `src/plugin.ts` | 插件入口：暴露 `convert` / `export` 两个 API |

插件**不直接访问文件系统**。导出 .docx 时调用宿主提供的受控命令：

```js
await zimin.invoke('plugin_write_export', { filename: 'out.docx', bytes })
```

宿主未提供该命令时，`export` 会抛错，但 `convert`（只算字节）始终可用。

## API

```ts
export interface ConvertOptions {
  /** 解析图片相对路径的基准目录 */
  baseDir?: string
  /** 读取图片文件的回调（默认用 Node fs；浏览器环境由调用方注入） */
  readFile?: (path: string) => Promise<Uint8Array>
}

export function markdownToDocx(md: string, opts?: ConvertOptions): Promise<Uint8Array>
```

插件侧另有：

```ts
ziminDocx.convert(md, opts?)                 // → Uint8Array
ziminDocx.export(md, filename, opts?)        // → 宿主落盘
```

## 已支持

标题 h1–h6、段落、**粗体** / *斜体* / ~~删除线~~ / `行内代码` / [链接](https://example.com)、
无序 / 有序 / **嵌套**列表、图片（ImageRun）、引用、分割线、围栏代码块、
**表格**（列宽按内容分配、`:--`/`:-:`/`--:` 对齐、表头加粗、套 `Table` 样式）、
**脚注**（`[^a]` / `[^a]: …`，按正文首次引用顺序编号）。

### 样式表（dev.3 · F 批）

生成文档时用 pandoc 3.14 的 `styles.xml`（81 个样式）**整份替换** docx 的默认样式：

```ts
new Document({ externalStyles: stylesXml /* src/assets/styles.xml.ts */, ... })
```

docx 的 `Styles` 会按 `w:styleId` 去重并保留后者，所以同 id 的 pandoc 样式覆盖默认样式，不会重复。
段落改为**样式 ID 引用**：`Heading1`–`Heading6`、`BodyText`、`FirstParagraph`、`SourceCode`、
`BlockText`、`Compact`、`Table`，行内用 `VerbatimChar` / `Hyperlink`。

## 未支持（下一步）

脚注、数学公式（W4 接 `temml`）、书签、目录、页眉页脚、样式映射（`StyleMap`）。

## 开发

```bash
npm install
npx tsc --noEmit     # 类型检查
npx vitest run       # 测试
npm run build        # 产出 main.js
```

测试会生成 .docx 后解压 `word/document.xml`，直接断言 OOXML 结构与文本，不依赖 Word。
## 来源与改编标注（GPL 合规证据）

| 文件 | 性质 | 说明 |
|---|---|---|
| `src/ast.ts` | **独立实现** | 自定义中间表示，无 pandoc 对应物 |
| `src/from-md.ts` | **独立实现** | markdown-it token → AST，依据 markdown-it 公开 token 结构 |
| `src/inline.ts` | **改编自 pandoc** | `inlineToOpenXML` / `inlineToOpenXML'` 的类型分派与行内样式叠加方式 |
| `src/to-docx.ts` | **改编自 pandoc** | `blockToOpenXML'`（块分派）、`getParaProps`（列表项首块编号 / 续块仅缩进）、`listItemToOpenXML`（首子块为列表时补空段落）、`mkLvl`（层级缩进 720 twips 递增） |
| `src/image.ts` | **改编自 pandoc** | `desiredSizeInPoints`（原图尺寸 → 显式宽高缩放 → 版心宽度约束）；像素尺寸解析为独立实现 |
| `src/index.ts` | **独立实现** | 公开 API 与默认读文件策略 |
| `src/plugin.ts` | **独立实现** | 子皿插件协议适配 |
| `test/docx.test.ts` | **独立实现** | 端到端 OOXML 断言 |

每条改编在源码对应函数上方都有注释，例如：

```ts
// 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 blockToOpenXML'
```

### 与原实现的差异

- **分割线**：pandoc 输出 `w:pict` + `v:rect` 图形；本项目改用段落 `w:bottom` 边框（Word 原生横线，兼容性更好）。
- **引用块**：pandoc 用 `Block Text` 样式；本项目用左缩进 + 左边框，更接近 Word 用户习惯。
- **代码块**：pandoc 用 `Source Code` 样式；本项目用等宽字体 + 软换行。
