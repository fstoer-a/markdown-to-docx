# 第三方作品与许可声明（THIRD_PARTY）

本项目（markdown-to-docx）是 **GNU GPL-2.0-or-later** 作品。
按 GPL 第 2 节要求，随附以下第三方作品的版权与来源声明。

---

## 1. Pandoc —— 本项目的衍生来源

- **项目**：Pandoc（通用文档转换器）
- **作者／版权**：Copyright (C) 2006-2026 John MacFarlane and contributors
- **许可**：GNU General Public License v2.0 or later（GPL-2.0-or-later）
- **源码**：https://github.com/jgm/pandoc
- **本项目对其的使用方式**：**改编（derivative work）**，不是链接、不是调用。

### 具体改编点

| 本项目文件 | 改编自 Pandoc 的位置 | 改编内容 |
|---|---|---|
| `src/to-docx.ts` | `src/Text/Pandoc/Writers/Docx/OpenXML.hs` | 块级元素分派（`blockToOpenXML'`）、段落属性推导（`getParaProps`）、列表项首块编号与续块缩进（`listItemToOpenXML`）、列表层级缩进 720 twips（`mkLvl`） |
| `src/inline.ts` | `src/Text/Pandoc/Writers/Docx/OpenXML.hs` | 行内元素类型分派（`inlineToOpenXML'`）与行内样式叠加顺序 |
| `src/image.ts` | `src/Text/Pandoc/Writers/Docx/OpenXML.hs` | 图片尺寸推导（`desiredSizeInPoints`） |

上述改编处均已在源码内以注释标注：

```
// 改编自 pandoc src/Text/Pandoc/Writers/Docx/OpenXML.hs 的 <函数名>
```

### 未改编的部分

`src/ast.ts`、`src/from-md.ts`、`src/index.ts`、`src/plugin.ts` 及全部测试为**独立实现**，
依据 Markdown 语法与 OOXML（ECMA-376）公开规范编写，未参考 Pandoc 代码。

---

## 2. 运行时依赖（均为宽松许可，非 GPL）

| 依赖 | 许可 | 用途 |
|---|---|---|
| markdown-it | MIT | Markdown 解析（提供 token 流） |
| docx | MIT | 生成 OOXML（.docx）包 |
| jszip（docx 的间接依赖） | MIT / GPL-3.0 双许可（按 MIT 使用） | zip 打包 |

> 注：本项目**不包含**任何 GPL 之外的 copyleft 依赖；上述依赖的许可与 GPL-2.0-or-later 兼容。

---

## 3. 分发义务（GPL 合规说明）

依据 GPL-2.0 第 3 节，任何获得本插件二进制的人都有权获得完整源码：

- **源码地址**：https://github.com/fstoer-a/markdown-to-docx
- 若该地址失效，请通过子皿文档阅读器的「关于」页所列联系方式索取。

本声明随源码与二进制一同分发；修改本项目时**不得移除**本文件与 LICENSE 中的原始版权行。
