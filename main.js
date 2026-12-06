"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/docx/dist/index.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (e.includes(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i = 0; i < str.length; ++i) ar_1[i] = str.charCodeAt(i);
    return ar_1;
  }
  if (te) return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i = 0; i < l; ++i) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i);
    if (c < 128 || latin1) w(c);
    else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344) c = 65536 + (c & 1047552) | str.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i = 0; i < dat.length; i += 16384) r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
    return r;
  } else if (td) return td.decode(dat);
  else {
    var _a3 = dutf8(dat), s = _a3.s, r = _a3.r;
    if (r.length) err(8);
    return s;
  }
}
function zipSync(data, opts) {
  if (!opts) opts = {};
  var r = {};
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a3 = r[fn], file = _a3[0], p = _a3[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m && m.length;
    var exl = exfl(p.extra);
    if (s > 65535) err(11);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u8(tot + 22), oe = o, cdl = tot - o;
  for (var i = 0; i < files.length; ++i) {
    var f = files[i];
    wzh(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl(f.extra);
    out.set(f.c, f.o + badd);
    wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe);
  return out;
}
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) if (!e || data.length - e > 65558) err(13);
  var c = b2(data, e + 8);
  if (!c) return {};
  var o = b4(data, e + 16);
  var z = b4(data, e - 20) == 117853008;
  if (z) {
    var ze = b4(data, e - 12);
    z = b4(data, ze) == 101075792;
    if (z) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i = 0; i < c; ++i) {
    var _a3 = zh(data, o, z), c_2 = _a3[0], sc = _a3[1], su = _a3[2], fn = _a3[3], no = _a3[4], off = _a3[5], b = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2) files[fn] = slc(data, b, b + sc);
      else if (c_2 == 8) files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    e(n2);
    return;
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
var __commonJSMin, BaseXmlComponent, isXmlComponent, elementOf, EMPTY_OBJECT, addChild, XmlComponent, IgnoreIfEmptyXmlComponent, XmlAttributeComponent, NextAttributeComponent, Attributes, _excluded$4, PREDEFINED_ENTITIES, ENTITY_REFERENCE, decodeEntities, isWhitespace, DECLARATION_ATTRIBUTE, parseDeclarationAttributes, parseXml, parseStartTag, ESCAPES, escapeAll, escapeText2, escapeValue, writeText, write, stringifyXmlable, stringifyAttributes, stringifyNode, stringifyElement, convertToXmlComponent, ImportedXmlComponentAttributes, ImportedXmlComponent, ImportedRootElementAttributes, InitializableXmlComponent, decimalNumber, unsignedDecimalNumber, hexBinary, uCharHexNumber, universalMeasureValue, TWIPS_PER_UNIT, universalMeasureToTwips, positiveUniversalMeasureValue, hexColorValue, signedTwipsMeasureValue, hpsMeasureValue, twipsMeasureValue, percentageValue, measurementOrPercentValue, eighthPointMeasureValue, pointMeasureValue, dateTimeValue, OnOffElement, HpsMeasureElement, EmptyElement, StringValueElement, createStringElement, NumberValueElement, StringContainer, BuilderElement, AlignmentType, createAlignment, COLOR_OOXML_NAMES, OFFICE_COLORS, OFFICE_SYSTEM_COLORS, rgbColorValue, themeColorValues, createRgbColor, createColor, createColorScheme, THEME_COLOR_NAMES, THEME_COLOR_SUGGESTIONS, changeValue, themeColorChange, toHsl, toHex, applyChange, hexByte, checkColor, colorValues, OFFICE_THEME_COLORS, ColorAttributeComponent, ColorElement, createColorElement, COLOR_ATTRIBUTES, createBorderElement, BorderStyle, Border, ThematicBreak, createIndent, createBreak, FieldCharacterType, createFieldChar, createBegin, dirtyWithoutPageNumbers, BeginDirtyWithoutPageNumbers, createBeginDirtyWithoutPageNumbers, isDirtyWithoutPageNumbers, createSeparate, createEnd, SpaceType, TextAttributes, Page, NumberOfPages, NumberOfPagesSection, CurrentSection, createShading, ShadingType, ChangeAttributes, DeletionTrackChange, InsertionTrackChange, createEastAsianLayout, EmphasisMarkType, createEmphasisMark, urlAlphabet, customAlphabet, nanoid, paddedWords, bytesOfWords, rotateLeft, rotateRight, SHA1_INITIAL_HASH, SHA1_ROUND_CONSTANTS, sha1Schedule, sha1, SHA256_ROUND_CONSTANTS, SHA256_INITIAL_HASH, sha256Schedule, sha256, convertInchesToTwip, uniqueNumericIdCreator, abstractNumUniqueNumericIdGen, concreteNumUniqueNumericIdGen, docPropertiesUniqueNumericIdGen, docPropertiesUniqueNumericId, bookmarkUniqueNumericIdGen, bookmarkUniqueNumericId, fitTextUniqueNumericIdGen, fitTextUniqueNumericId, uniqueId, hashedId, generateUuidPart, uniqueUuid, encodeUtf8, createFitText, CharacterSpacing, Color, Highlight, createLanguageComponent, createRunFonts, createVerticalAlignRun, createSuperScript, createSubScript, UnderlineType, createUnderline, RunProperties, ParagraphRunProperties, RunPropertiesChange, Text, PageNumber, pageNumberFieldOf, Run, TextRun, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, createSimplePos, createAlign, createPositionOffset, createHorizontalPosition, createVerticalPosition, ExtentsAttributes, Extents, OffsetAttributes, Offset, FormAttributes, Form, createNoFill, createSolidRgbColor, createSchemeColor, createSolidFill$1, LineCap, CompoundLine, PenAlignment, createOutline, AdjustmentValues, PresetGeometryAttributes, PresetGeometry, ShapePropertiesAttributes, ShapeProperties, createBodyProperties, createNonVisualShapeProperties, createTextBoxContent, createWpsTextBox, createWpsShape, GraphicDataAttributes, createSvgBlip, createExtention, createExtentionList, createBlip, SourceRectangleAttributes, cropValue, SourceRectangle, FillRectangle, Stretch, BlipFill, PicLocksAttributes, PicLocks, ChildNonVisualProperties, NonVisualPropertiesAttributes, NonVisualProperties, NonVisualPicProperties, PicAttributes, Pic, createGroupTransform, createNonVisualGroupProperties, createWpgGroup, GraphicData, GraphicAttributes, Graphic, TextWrappingType, TextWrappingSide, createWrapNone, createWrapSquare, WRAP_POLYGON_SIZE, createPoint, createWrapPolygon, createPolygonWrap, createWrapTight, createWrapThrough, createWrapTopAndBottom, TargetModeType, createRelationship, createHyperlinkClick, DECORATIVE_EXTENSION_URI, createDecorativeExtensionList, DrawingLink, DocProperties, createEffectExtent, MAX_EXTENT, EMUS_PER_PIXEL$1, checkExtent, createExtent, GraphicFrameLockAttributes, GraphicFrameLocks, createGraphicFrameProperties, AnchorAttributes, Anchor, createInline, Drawing, convertDataURIToBinary, standardizeData, SIGNATURES, imageTypeOf, createImageData, createRegularImageData, createDeletion, ImageRun, LARGEST_ROMAN, LARGEST_LETTERS, ROMAN, roman, letters, ordinal, numberWriterOf, PLAIN_FORMATS, CASE_FORMATS, isNumberPicture, inNumberPicture, inCapitals, numberFieldOf, prefixesPageNumbers, resultFrom, placeIn, fillFields, sectionPropertiesIn, endsSection, partPageCountsOf, fillBodyFields, fillPartFields, fillSequenceFields, FieldInstruction, StructuredDocumentTagContent, beginOf, writtenTables, HeadingBookmarkIds, nameOf$4, childrenOf$1, childOf$2, attributeOf, numberAttributeOf, BLOCK_CONTAINERS, blocksOf, TEXT_CONTAINERS, textOfRunContent, textOf$1, bookmarkMarksOf, bookmarksOf, paragraphDetailsOf, stylesOf, parseRange2, isWithin, headingLevelOf, styleOutlineLevelOf, headingLevels, outlineLevelOf, levelIn, titleRunsOf, numberRunsOf, numberTabStopOf, entryStyleOf, contentOf, bookmark, fillTablesOfContents, IDENTIFIER, sequenceOf, sequenceFieldOf, isSequenceField, identifiersIn, identifiersInCommentsOf, sequenceNumbering, nameOf$3, textElement, FORMATTED, estimates, fillSequenceNumbers, fillPageNumbers, fillPartPageNumbers, RelationshipsAttributes, Relationships, CommentAttributes, RootCommentsAttributes, Comment, commentIdToParaId, Comments, CommentsExtendedAttributes, CommentExAttributes, CommentEx, CommentsExtended, CommentIdAttributes, CommentId, CommentsIdsAttributes, CommentsIds, EndnoteReference, Tab, PageBreakBefore, LineRuleType, createSpacing, createParagraphStyle, TabStopType, createTabStopItem, createTabStop, NumberProperties, IndentLevel, NumberId, FileChild, HyperlinkAttributes, ConcreteHyperlink, InternalHyperlink, ExternalHyperlink, BookmarkStartAttributes, BookmarkEndAttributes, Bookmark, BookmarkStart, BookmarkEnd, createOutlineLevel, PageReferenceFieldInstruction, PageReference, MAX_ANCHOR_LENGTH, externalHyperlinkTarget, listKey, createFontRelationship, createFont, createEmbeddedFont, createFontTable, FACES, FontWrapper, createWordWrap, createFrameProperties, currentRestartedLists, restartedListIds, RIGHT_TO_LEFT_ALIGNMENTS, ParagraphProperties, ParagraphPropertiesChange, Paragraph, VerticalAlignTable, VerticalAlignSection, createVerticalAlign, createColumns, createDocumentGrid, HeaderFooterReferenceType, HeaderFooterType, createHeaderFooterReference, createLineNumberType, createNoteProperties, createFootnoteProperties, createEndnoteProperties, PageBordersAttributes, PageBorders, createPageMargin, PageNumberSeparator, createPageNumberType, PageOrientation, createPageSize, PageTextDirectionAttributes, PageTextDirection, createSectionType, sectionMarginDefaults, sectionPageSizeDefaults, SectionProperties, SectionPropertiesChange, Body, WidthType, createTableWidthElement, DEFAULT_AVAILABLE_WIDTH, columnSpanOf, resolvePreferredWidth, resolveTableWidth, countGridColumns, resolveColumnWidths, createGridCol, TableGrid, TableGridChangeAttributes, TableGridChange, InsertedTableRow, DeletedTableRow, InsertedTableCell, DeletedTableCell, CellMergeAttributes, CellMerge, buildMarginChildren, createTableCellMargin, createCellMargin, TableCellBorders, GridSpanAttributes, GridSpan, VerticalMergeType, VerticalMergeAttributes, VerticalMerge, TDirectionAttributes, TDirection, TableCellProperties, TableCellPropertiesChange, TableCell, createOnOffOnlyElement, CellSpacingType, createTableCellSpacing, NONE_BORDER, DEFAULT_BORDER, TableBorders, RelativeHorizontalPosition, RelativeVerticalPosition, createTableFloatProperties, createTableLayout, createTableLook, createTableOverlap, INLINE_ALIGNMENTS, TableProperties, TablePropertiesChange, createTableRowHeight, TableRowProperties, TableRowPropertiesChange, childrenOf, nameOf$2, withKeepNext, TableRow, Table, AppPropertiesAttributes, AppProperties, ContentTypeAttributes, createDefault, createOverride, ContentTypes, DocumentAttributeNamespaces, DocumentAttributes, CoreProperties, TimestampElementProperties, TimestampElement, CustomPropertiesAttributes, CustomPropertyAttributes, CustomProperty, CustomPropertyValue, CustomProperties, createSourcesProperties, EVENT_ELEMENTS, createMacroEvents, DocumentBackground, Document, DocumentWrapper, ContinuationSeperator, ContinuationSeperatorRun, Seperator, SeperatorRun, FirstNoteParagraph, EndnoteAttributes, EndnoteRefRun, EndnoteType, Endnote, EndnotesAttributes, Endnotes, EndnotesWrapper, FooterAttributes, Footer$1, FooterWrapper, FootnoteAttributes, FootnoteRef, FootnoteRefRun, FootnoteType, Footnote, FootnotesAttributes, FootNotes, FootnotesWrapper, HeaderAttributes, Header$1, HeaderWrapper, sequentialMediaPaths, Media, LevelFormat, LevelAttributes, NumberFormat$1, LevelText, levelAlignment, LevelJc, Suffix, IsLegalNumberingStyle, LevelBase, Level, MultiLevelType, AbstractNumberingAttributes, AbstractNumbering, AbstractNumId, NumAttributes, ConcreteNumbering, LevelOverrideAttributes, LevelOverride, StartOverrideAttributes, StartOverride, Numbering, PackageParts, createCompatibilitySetting, Compatibility, PROTECTION_PASSWORD_SPIN_COUNT, MAX_PASSWORD_LENGTH, INITIAL_CODES, ENCRYPTION_MATRIX, rotateLeft15, legacyPasswordKey, hashProtectionPassword, randomSalt, DocumentProtectionAttributes, toBase64, DocumentProtection, SettingsAttributes, Settings, ComponentAttributes, Name, UiPriority, StyleAttributes, Style, StyleForParagraph, StyleForCharacter, HeadingStyle, TitleStyle, Heading1Style, Heading2Style, Heading3Style, Heading4Style, Heading5Style, Heading6Style, StrongStyle, ListParagraph, CaptionStyle, BibliographyStyle, tableOfContentsStyles, isDefaultTableOfContentsStyle, TableOfContentsStyle, FootnoteText, FootnoteReferenceStyle, FootnoteTextChar, EndnoteText, EndnoteReferenceStyle, EndnoteTextChar, HyperlinkStyle, LineNumberStyle, NormalTableStyle, nameOf$1, attributesOf, styleIdOf, styleNameOf, isParagraphStyle, isDefaultParagraphStyle, markedAsDefault, Styles, ParagraphPropertiesDefaults, RunPropertiesDefaults, DocumentDefaults, ExternalStylesFactory, tableOfContentsLevelIndentOf, createTableOfContentsStyles, createDefaultStyles, DefaultStylesFactory, OFFICE_FONTS, OFFICE_SCRIPT_FONTS, createTextFont, themeLatinFont, themeScriptFonts, createFontCollection, createFontScheme, createStyleColor, createSolidFill, createGradientFill, createLine, createEffectStyle, createShadow, createFormatScheme, Theme, relationshipsPathOf, sourceOfRelationships, folderOf, resolveTarget, relativeTarget, isSamePart, u8, u16, i32, fleb, fdeb, clim, freb, _a2, fl, revfl, _b, fd, revfd, rev, x, i, hMap, flt, i, i, i, i, fdt, i, flm, flrm, fdm, fdrm, max, bits, bits16, shft, slc, ec, err, inflt, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, deo, et, dflt, crct, crc, dopt, mrg, b2, b4, b8, wbytes, fltn, te, td, dutf8, slzh, zh, z64hs, exfl, wzh, wzf, bytesOf$2, zipFiles, MAX_DEFLATE_RATIO, wrongSize, unzipFiles, binaryStringOf, unsupported, OUTPUTS, zipOutput, COLOR_NAMES, DEFAULT_SYSTEM_COLORS, THEME_TYPES, localName$1, childElements, child, attribute2, decode$1, relatedPart, themePathOf, colorValue, readColors, readThemeColorValues, COMPOUND_FILE_SIGNATURE, File, FootNoteReferenceRunAttributes, FootnoteReference, FootnoteReferenceRun, obfuscatedStartOffset, obfuscatedEndOffset, guidSize, obfuscate, Formatter, TAG$2, ID$2, createBookmarkNumbering, TAG$1, ID$1, createDrawingNumbering, TAG, ID, createFitTextNumbering, PLACEHOLDER, replacePlaceholders, findPlaceholders, ImageReplacer, NumberingReplacer, formatter$4, xmlifyPart, xmlifyPackagePart, xmlifyPackageParts, _excluded, Compiler, import_events, Stream, PrettifyType, convertPrettifyType, mimeTypeOf, Packer, bookmarkIdOf, findBookmarkIds, renumberBookmarksAvoiding, formatter$3, decodeUtf8, toJson, createTextElementContents, patchSpaceAttribute, getFirstLevelElements, checkPlaceholderDelimiters, appendContentType, appendContentTypeOverride, removeContentTypeOverride, getIdFromRelationshipId, getNextRelationshipIndex, appendRelationship, createRelationshipFile, CORE_PROPERTIES_RELATIONSHIP_TYPE, CORE_PROPERTIES_CONTENT_TYPE, PACKAGE_RELATIONSHIPS_PATH, CORE_PROPERTIES_PATH, NAMESPACES, ELEMENTS, textOf, localName, prefixOf, decode3, readPart, corePropertiesPathOf, patchCoreProperties, DRAWINGS, ID_ELEMENTS, REFERENCE_ELEMENTS, idOf$1, findDrawingIds, ownIdsOf, renumberDrawingsAvoiding, PatchType, DRAWING_PROPERTIES, findDrawings, altTextOf, CONTENT_TYPES$1, relationshipsIn, RELATIONSHIPS_NAMESPACE, relationshipPrefixesIn, relationshipIdsIn, contentsOf, createTemplatePackage, patchDrawings, fitTextIdOf, findFitTextIds, renumberFitTextAvoiding, isStream, isZipArchive, isBlob, readStream, bytesOf$1, loadZip, formatter$2, DOCUMENT_PATH$1, FOOTNOTES, ENDNOTES, formatElement$1, findIds, withMark, patchNotesOfKind, patchNotes, formatter$1, DOCUMENT_PATH, NUMBERING_PATH, NUMBERING_CONTENT_TYPE, NUMBERING_RELATIONSHIP, BULLET_REFERENCE, BULLET_NUM_ID, formatElement, highestOf, patchNumbering, PARSED, DOCUMENT, IMPORT, ZIP, readPackage, readImportedDocuments, rootOf, fillTemplatePageNumbers, RUN_CONTAINERS, runsIn, elementAtPath, renderParagraphNode, renderRunNode, buildNodePath, TokenNotFoundError, findRunElementPathWithToken, splitRunElement, ReplaceMode, replaceTokenInParagraphElement, patchTextElement, elementsToWrapper, traverse, findLocationOfText, SPLIT_TOKEN, replacer, formatChildren, replaceOccurrenceInParagraph, propertiesOfContentControl, isShowingPlaceholder, runPropertiesOfContentControl, PLAIN_TEXT_RUN_CONTENT, isPlainText, fillContentControl, NOT_IN_TRACKED_CHANGES, NOT_IN_CONTAINER, liftOutOfContainers, withRunPropertiesOnRuns, withRunProperties, RUN_PROPERTY_ORDER, runPropertyRank, childElementsOf, highestIdIn, isInsideElementAtPath, withoutNestedParagraphs, goToElementFromPath, goToParentElementFromPath, getLastElementIndexFromPath, formatter, STYLES_PATH, REFERENCES, idOf, nameOf, childOf$1, sizeIn, normalSizeOf, formatDefaultStyles, patchStyles, EMPTY, patchTableRows, findRowsToRepeat, rowHolding, isInside, hasRows, fieldsIn, copyOf, ATTRIBUTES_TO_REMOVE, ELEMENTS_TO_REMOVE, withoutIds, isUtf16, readThemeColors, findSpacedPlaceholder, trimInText, paragraphsIn, trimInParagraph, trimPlaceholders, shapeTypeIdOf, findShapeTypeIds, removeShapeTypesIn, assertValidPatch, imageReplacer, UTF16LE, UTF16BE, PATCHED_PART_ROOTS, compareByteArrays, patchDocument, isSearched, patchDetector, escapeRegExp, placeholderPattern;
var init_dist = __esm({
  "node_modules/docx/dist/index.mjs"() {
    __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
    BaseXmlComponent = class {
      /**
      * Creates a new BaseXmlComponent with the specified XML element name.
      *
      * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
      */
      constructor(rootKey) {
        _defineProperty(
          this,
          /** The XML element name for this component (e.g., "w:p" for paragraph). */
          "rootKey",
          void 0
        );
        this.rootKey = rootKey;
      }
      /**
      * The components written in this one's place, one after another, when it can't be written as a single element,
      * such as a run with another run in its children. Undefined when it is written as itself.
      *
      * @internal
      */
      get writtenAs() {
      }
    };
    isXmlComponent = (value) => value instanceof BaseXmlComponent || typeof value === "object" && value !== null && typeof value.prepForXml === "function";
    elementOf = (value) => isXmlComponent(value) ? value.rootKey : void 0;
    EMPTY_OBJECT = Object.seal({});
    addChild = (children, written) => {
      if (written !== void 0) children.push(written);
    };
    XmlComponent = class extends BaseXmlComponent {
      /**
      * Creates a new XmlComponent.
      *
      * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
      */
      constructor(rootKey) {
        super(rootKey);
        _defineProperty(
          this,
          /**
          * Array of child components, text nodes, and attributes.
          *
          * This array forms the content of the XML element. It can contain other
          * XmlComponents, string values (text nodes), or attribute components.
          */
          "root",
          void 0
        );
        this.root = new Array();
      }
      /**
      * Prepares this component and its children for XML serialization.
      *
      * This method is called by the Formatter to convert the component tree into
      * an object structure compatible with the xml library (https://www.npmjs.com/package/xml).
      * It recursively processes all children and handles special cases like
      * attribute-only elements and empty elements.
      *
      * The method can be overridden by subclasses to customize XML representation
      * or execute side effects during serialization (e.g., creating relationships).
      *
      * @param context - The serialization context containing document state
      * @returns The XML-serializable object, or undefined to exclude from output
      *
      * @example
      * ```typescript
      * // Override to add custom serialization logic
      * prepForXml(context: IContext): IXmlableObject | undefined {
      *   // Custom logic here
      *   return super.prepForXml(context);
      * }
      * ```
      */
      prepForXml(context) {
        var _children$;
        context.stack.push(this);
        const children = [];
        for (const comp of this.root) {
          const parts = isXmlComponent(comp) ? comp.writtenAs : void 0;
          const written = parts ? parts.map((part) => part.prepForXml(context)) : isXmlComponent(comp) ? comp.prepForXml(context) : comp;
          if (Array.isArray(written)) for (const item of written) addChild(children, item);
          else addChild(children, written);
        }
        context.stack.pop();
        return { [this.rootKey]: children.length ? children.length === 1 && ((_children$ = children[0]) === null || _children$ === void 0 ? void 0 : _children$._attr) ? children[0] : children : EMPTY_OBJECT };
      }
      /**
      * Adds a child element to this component.
      *
      * @deprecated Do not use this method. It is only used internally by the library. It will be removed in a future version.
      * @param child - The child component or text string to add
      * @returns This component (for chaining)
      */
      addChildElement(child2) {
        this.root.push(child2);
        return this;
      }
    };
    IgnoreIfEmptyXmlComponent = class extends XmlComponent {
      constructor(rootKey, includeIfEmpty) {
        super(rootKey);
        _defineProperty(this, "includeIfEmpty", void 0);
        this.includeIfEmpty = includeIfEmpty;
      }
      /**
      * Prepares the component for XML serialization, excluding it if empty.
      *
      * @param context - The serialization context
      * @returns The XML-serializable object, or undefined if empty
      */
      prepForXml(context) {
        const result = super.prepForXml(context);
        if (this.includeIfEmpty) return result;
        return result && (typeof result[this.rootKey] !== "object" || Object.keys(result[this.rootKey]).length) ? result : void 0;
      }
    };
    XmlAttributeComponent = class extends BaseXmlComponent {
      /**
      * Creates a new attribute component.
      *
      * @param root - The attribute data object
      */
      constructor(root) {
        super("_attr");
        _defineProperty(this, "root", void 0);
        _defineProperty(
          this,
          /** Optional mapping from property names to XML attribute names. */
          "xmlKeys",
          void 0
        );
        this.root = root;
      }
      /**
      * Converts the attribute data to an XML-serializable object.
      *
      * This method transforms the property names using xmlKeys (if defined)
      * and filters out undefined values.
      *
      * @param _ - Context (unused for attributes)
      * @returns Object with _attr key containing the mapped attributes
      */
      prepForXml(_) {
        const attrs = {};
        for (const key of Object.keys(this.root)) {
          const value = this.root[key];
          if (value !== void 0) {
            const newKey = this.xmlKeys && this.xmlKeys[key] || key;
            attrs[newKey] = value;
          }
        }
        return { _attr: attrs };
      }
    };
    NextAttributeComponent = class extends BaseXmlComponent {
      /**
      * Creates a new NextAttributeComponent.
      *
      * @param root - Attribute payload with explicit key-value mappings
      */
      constructor(root) {
        super("_attr");
        _defineProperty(this, "root", void 0);
        this.root = root;
      }
      /**
      * Converts the attribute payload to an XML-serializable object.
      *
      * Extracts the key and value from each property and filters out
      * undefined values.
      *
      * @param _ - Context (unused for attributes)
      * @returns Object with _attr key containing the attributes
      */
      prepForXml(_) {
        const attrs = {};
        for (const { key, value } of Object.values(this.root)) {
          if (value === void 0) continue;
          if (key === "__proto__") Object.defineProperty(attrs, key, {
            value,
            enumerable: true,
            writable: true,
            configurable: true
          });
          else attrs[key] = value;
        }
        return { _attr: attrs };
      }
    };
    Attributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          val: "w:val",
          color: "w:color",
          fill: "w:fill",
          space: "w:space",
          sz: "w:sz",
          type: "w:type",
          rsidR: "w:rsidR",
          rsidRPr: "w:rsidRPr",
          rsidSect: "w:rsidSect",
          w: "w:w",
          h: "w:h",
          top: "w:top",
          right: "w:right",
          bottom: "w:bottom",
          left: "w:left",
          header: "w:header",
          footer: "w:footer",
          gutter: "w:gutter",
          linePitch: "w:linePitch",
          pos: "w:pos"
        });
      }
    };
    _excluded$4 = ["elements"];
    PREDEFINED_ENTITIES = /* @__PURE__ */ new Map([
      ["amp", "&"],
      ["lt", "<"],
      ["gt", ">"],
      ["quot", '"'],
      ["apos", "'"]
    ]);
    ENTITY_REFERENCE = /&([^;]*);?/g;
    decodeEntities = (raw) => raw.indexOf("&") === -1 ? raw : raw.replace(ENTITY_REFERENCE, (reference2, name) => {
      if (!reference2.endsWith(";")) throw new Error(`Invalid XML: "&" that starts no entity, in "${raw}"`);
      const predefined = PREDEFINED_ENTITIES.get(name);
      if (predefined !== void 0) return predefined;
      const codePoint = /^#x[0-9a-f]+$/i.test(name) ? parseInt(name.slice(2), 16) : /^#[0-9]+$/.test(name) ? parseInt(name.slice(1), 10) : NaN;
      if (!(codePoint > 0 && codePoint <= 1114111)) throw new Error(`Invalid XML: unknown entity "${reference2}"`);
      return String.fromCodePoint(codePoint);
    });
    isWhitespace = (char) => char === " " || char === "\n" || char === "	" || char === "\r";
    DECLARATION_ATTRIBUTE = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    parseDeclarationAttributes = (body) => Object.fromEntries([...body.matchAll(DECLARATION_ATTRIBUTE)].map(([, name, doubleQuoted, singleQuoted]) => [name, doubleQuoted !== null && doubleQuoted !== void 0 ? doubleQuoted : singleQuoted]));
    parseXml = (text2, { keepWhitespaceText = false } = {}) => {
      const document = {};
      const open = [];
      let position = text2.charCodeAt(0) === 65279 ? 1 : 0;
      while (position < text2.length && isWhitespace(text2[position])) position++;
      const append = (node) => {
        var _parent$elements;
        const parent = open.length === 0 ? document : open[open.length - 1];
        ((_parent$elements = parent.elements) !== null && _parent$elements !== void 0 ? _parent$elements : parent.elements = []).push(node);
      };
      const appendText = (raw) => {
        if (raw.trim() === "") {
          if (raw !== "" && keepWhitespaceText) append({
            type: "text",
            text: raw
          });
          return;
        }
        if (open.length === 0) throw new Error(`Invalid XML: text outside of the root element, "${raw.trim()}"`);
        append({
          type: "text",
          text: decodeEntities(raw)
        });
      };
      const indexOfOrThrow = (search, from, what) => {
        const index = text2.indexOf(search, from);
        if (index === -1) throw new Error(`Invalid XML: ${what} that isn't closed`);
        return index;
      };
      while (position < text2.length) {
        const tagStart = text2.indexOf("<", position);
        appendText(text2.slice(position, tagStart === -1 ? text2.length : tagStart));
        if (tagStart === -1) break;
        if (text2.startsWith("<?", tagStart)) {
          const end = indexOfOrThrow("?>", tagStart + 2, "processing instruction");
          const content = text2.slice(tagStart + 2, end);
          const nameEnd = content.search(/\s/);
          const name = nameEnd === -1 ? content : content.slice(0, nameEnd);
          const body = nameEnd === -1 ? "" : content.slice(nameEnd).trimStart();
          if (name.toLowerCase() === "xml") {
            const attributes = parseDeclarationAttributes(body);
            document.declaration = Object.keys(attributes).length > 0 ? { attributes } : {};
          } else append({
            type: "instruction",
            name,
            instruction: body
          });
          position = end + 2;
        } else if (text2.startsWith("<!--", tagStart)) {
          const end = indexOfOrThrow("-->", tagStart + 4, "comment");
          const comment2 = text2.slice(tagStart + 4, end);
          if (comment2 !== "") append({
            type: "comment",
            comment: comment2
          });
          position = end + 3;
        } else if (text2.startsWith("<![CDATA[", tagStart)) {
          const end = indexOfOrThrow("]]>", tagStart + 9, "CDATA section");
          const cdata2 = text2.slice(tagStart + 9, end);
          if (cdata2 !== "") append({
            type: "cdata",
            cdata: cdata2
          });
          position = end + 3;
        } else if (text2.startsWith("<!DOCTYPE", tagStart)) {
          let end = tagStart + 9;
          let quote;
          let inSubset = false;
          for (; end < text2.length; end++) {
            const char = text2[end];
            if (quote !== void 0) quote = char === quote ? void 0 : quote;
            else if (char === '"' || char === "'") quote = char;
            else if (char === "[") inSubset = true;
            else if (char === "]") inSubset = false;
            else if (char === ">" && !inSubset) break;
          }
          if (end === text2.length) throw new Error("Invalid XML: DOCTYPE that isn't closed");
          append({
            type: "doctype",
            doctype: text2.slice(tagStart + 9, end).replace(/^ /, "")
          });
          position = end + 1;
        } else if (text2.startsWith("</", tagStart)) {
          const end = indexOfOrThrow(">", tagStart + 2, "closing tag");
          const name = text2.slice(tagStart + 2, end).trimEnd();
          const element = open.pop();
          if ((element === null || element === void 0 ? void 0 : element.name) !== name) {
            var _element$name;
            throw new Error(`Invalid XML: closing tag </${name}> doesn't match <${(_element$name = element === null || element === void 0 ? void 0 : element.name) !== null && _element$name !== void 0 ? _element$name : ""}>`);
          }
          position = end + 1;
        } else position = parseStartTag(text2, tagStart + 1, (element, selfClosing) => {
          append(element);
          if (!selfClosing) open.push(element);
        });
      }
      if (open.length > 0) throw new Error(`Invalid XML: <${open[open.length - 1].name}> isn't closed`);
      const { elements } = document, rest = _objectWithoutProperties(document, _excluded$4);
      return elements === void 0 ? rest : _objectSpread2(_objectSpread2({}, rest), {}, { elements });
    };
    parseStartTag = (text2, from, onElement) => {
      let nameEnd = from;
      while (nameEnd < text2.length && !isWhitespace(text2[nameEnd]) && text2[nameEnd] !== "/" && text2[nameEnd] !== ">") nameEnd++;
      const name = text2.slice(from, nameEnd);
      if (name === "") throw new Error("Invalid XML: tag without a name");
      const attributes = [];
      let position = nameEnd;
      for (; ; ) {
        while (position < text2.length && isWhitespace(text2[position])) position++;
        if (position >= text2.length) throw new Error(`Invalid XML: <${name}> that isn't closed`);
        if (text2[position] === ">" || text2.startsWith("/>", position)) {
          const selfClosing = text2[position] === "/";
          onElement(_objectSpread2({
            type: "element",
            name
          }, attributes.length > 0 ? { attributes: Object.fromEntries(attributes) } : {}), selfClosing);
          return position + (selfClosing ? 2 : 1);
        }
        const equals = text2.indexOf("=", position);
        const attributeName = text2.slice(position, equals === -1 ? text2.length : equals).trimEnd();
        if (equals === -1 || attributeName === "" || /[\s/>]/.test(attributeName)) throw new Error(`Invalid XML: attribute of <${name}> without a value`);
        let valueStart = equals + 1;
        while (valueStart < text2.length && isWhitespace(text2[valueStart])) valueStart++;
        const quote = text2[valueStart];
        if (quote !== '"' && quote !== "'") throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't quoted`);
        const valueEnd = text2.indexOf(quote, valueStart + 1);
        if (valueEnd === -1) throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't closed`);
        if (!attributes.some(([existing]) => existing === attributeName)) attributes.push([attributeName, decodeEntities(text2.slice(valueStart + 1, valueEnd))]);
        position = valueEnd + 1;
      }
    };
    ESCAPES = /* @__PURE__ */ new Map([
      ["&", "&amp;"],
      ['"', "&quot;"],
      ["'", "&apos;"],
      ["<", "&lt;"],
      [">", "&gt;"]
    ]);
    escapeAll = (value) => value.replace(/[&"'<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (char) => {
      var _ESCAPES$get;
      return (_ESCAPES$get = ESCAPES.get(char)) !== null && _ESCAPES$get !== void 0 ? _ESCAPES$get : "";
    });
    escapeText2 = (value) => value.replace(/[&<>\x00-\x08\x0B\x0C\x0E-\x1F]/g, (char) => {
      var _ESCAPES$get2;
      return (_ESCAPES$get2 = ESCAPES.get(char)) !== null && _ESCAPES$get2 !== void 0 ? _ESCAPES$get2 : "";
    });
    escapeValue = (value) => typeof value === "string" ? escapeAll(value) : value;
    writeText = (value) => value === void 0 ? "" : String(escapeValue(value));
    write = (data, indent, indents, isLast, out) => {
      const name = Object.keys(data)[0];
      const values = name === void 0 ? void 0 : data[name];
      const start = out.length;
      out.push("");
      let attributes = "";
      let length = 0;
      const addAttributes = (attr) => {
        for (const key of Object.keys(attr)) attributes += ` ${key}="${String(escapeValue(attr[key]))}"`;
      };
      if (typeof values === "object") {
        if (values !== null) {
          const { _attr: attr, _cdata: cdata2 } = values;
          if (attr) addAttributes(attr);
          if (cdata2) {
            out.push(`<![CDATA[${cdata2.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`);
            length++;
          }
          if (Array.isArray(values)) {
            let isStringContent = false;
            const childIndents = indents + indent;
            let lastStart = out.length;
            length++;
            for (const value of values) if (typeof value === "object") {
              if (Object.keys(value)[0] === "_attr") addAttributes(value._attr);
              else {
                lastStart = out.length;
                length++;
                write(value, indent, childIndents, false, out);
              }
            } else {
              out.length = lastStart;
              isStringContent = true;
              out.push(writeText(value));
            }
            if (!isStringContent) length++;
          }
        }
      } else {
        out.push(writeText(values));
        length++;
      }
      const open = indents + (name ? `<${name}` : "") + attributes + (length > 0 ? name ? ">" : "" : "/>") + (indent && length > 1 ? "\n" : "");
      if (length === 0) {
        out[start] = open + (indent ? "\n" : "");
        return;
      }
      out[start] = open;
      out.push((length > 1 ? indents : "") + (name ? `</${name}>` : "") + (indent && !isLast ? "\n" : ""));
    };
    stringifyXmlable = (input, { indent = "", declaration: declaration2 } = {}) => {
      const items = Array.isArray(input) ? input : [input];
      const standalone = (declaration2 === null || declaration2 === void 0 ? void 0 : declaration2.standalone) ? ` standalone="${escapeAll(declaration2.standalone)}"` : "";
      const out = [declaration2 === void 0 ? "" : `<?xml version="1.0" encoding="${escapeAll(declaration2.encoding || "UTF-8")}"${standalone}?>${indent ? "\n" : ""}`];
      items.forEach((item, i) => write(item, indent, "", i === items.length - 1, out));
      return out.join("");
    };
    stringifyAttributes = (attributes) => Object.entries(attributes !== null && attributes !== void 0 ? attributes : {}).flatMap(([key, value]) => value === void 0 || value === null ? [] : [` ${key}="${escapeAll(String(value))}"`]).join("");
    stringifyNode = (node) => {
      switch (node.type) {
        case "element": {
          var _node$elements, _node$attributes;
          const elements = (_node$elements = node.elements) !== null && _node$elements !== void 0 ? _node$elements : [];
          const open = `<${node.name}${stringifyAttributes(node.attributes)}`;
          return elements.length > 0 || ((_node$attributes = node.attributes) === null || _node$attributes === void 0 ? void 0 : _node$attributes["xml:space"]) === "preserve" ? `${open}>${elements.map(stringifyNode).join("")}</${node.name}>` : `${open}/>`;
        }
        case "text":
          return escapeText2(String(node.text));
        case "cdata":
          return `<![CDATA[${String(node.cdata).replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
        case "comment":
          return `<!--${node.comment}-->`;
        case "doctype":
          return `<!DOCTYPE ${node.doctype}>`;
        case "instruction":
          return `<?${node.name}${node.instruction ? ` ${node.instruction}` : ""}?>`;
        default:
          return "";
      }
    };
    stringifyElement = (document) => {
      var _document$elements;
      return (document.declaration ? `<?xml${stringifyAttributes(document.declaration.attributes)}?>` : "") + ((_document$elements = document.elements) !== null && _document$elements !== void 0 ? _document$elements : []).map(stringifyNode).join("");
    };
    convertToXmlComponent = (element) => {
      switch (element.type) {
        case void 0:
        case "element":
          const xmlComponent = new ImportedXmlComponent(element.name, element.attributes);
          const childElements2 = element.elements || [];
          for (const childElm of childElements2) {
            const child2 = convertToXmlComponent(childElm);
            if (child2 !== void 0) xmlComponent.push(child2);
          }
          return xmlComponent;
        case "text":
          return element.text;
        default:
          return;
      }
    };
    ImportedXmlComponentAttributes = class extends XmlAttributeComponent {
    };
    ImportedXmlComponent = class extends XmlComponent {
      /**
      * Parses an XML string and converts it to an ImportedXmlComponent tree.
      *
      * This static method is the primary way to import external XML content.
      * It parses the XML string into an {@link XmlElement} tree,
      * then converts that into a tree of XmlComponent objects.
      *
      * The component is for the parsed document, with the XML's element in it, and is written as that element, with no
      * element of its own around it.
      *
      * @param importedContent - The XML content as a string
      * @returns An ImportedXmlComponent representing the parsed XML
      *
      * @example
      * ```typescript
      * const xml = '<w:p><w:r><w:t>Hello</w:t></w:r></w:p>';
      * const component = ImportedXmlComponent.fromXmlString(xml);
      * ```
      */
      static fromXmlString(importedContent) {
        return convertToXmlComponent(parseXml(importedContent));
      }
      /**
      * Creates an ImportedXmlComponent.
      *
      * @param rootKey - The XML element name
      * @param _attr - Optional attributes for the root element
      */
      constructor(rootKey, _attr) {
        super(rootKey);
        if (_attr) this.root.push(new ImportedXmlComponentAttributes(_attr));
      }
      /**
      * Adds a child component or text to this element.
      *
      * @param xmlComponent - The child component or text string to add
      */
      push(xmlComponent) {
        this.root.push(xmlComponent);
      }
      /**
      * A component of no element, such as the one {@link fromXmlString} gives for the parsed document, is written as the
      * elements in it. Written as itself, it would be an `<undefined>` element, which Word can't open.
      *
      * The component itself is still returned, rather than its element, because code written for earlier versions takes
      * the element from its children.
      *
      * @internal
      */
      get writtenAs() {
        return this.rootKey === void 0 ? this.root.filter((child2) => typeof child2 !== "string") : void 0;
      }
      /**
      * Prepares this element for XML serialization. A component of no element written by itself, rather than among a
      * parent's children, such as by the formatter or by an earlier copy of docx, is written as the one element in it.
      *
      * @param context - The serialization context
      * @returns The XML-serializable object
      */
      prepForXml(context) {
        const parts = this.writtenAs;
        return (parts === null || parts === void 0 ? void 0 : parts.length) === 1 ? parts[0].prepForXml(context) : super.prepForXml(context);
      }
    };
    ImportedRootElementAttributes = class extends XmlComponent {
      /**
      * Creates an ImportedRootElementAttributes component.
      *
      * @param _attr - The attributes object to pass through
      */
      constructor(_attr) {
        super("");
        _defineProperty(this, "_attr", void 0);
        this._attr = _attr;
      }
      /**
      * Prepares the attributes for XML serialization.
      *
      * @param _ - Context (unused)
      * @returns Object with _attr key containing the raw attributes
      */
      prepForXml(_) {
        return { _attr: this._attr };
      }
    };
    InitializableXmlComponent = class extends XmlComponent {
      /**
      * Creates a new InitializableXmlComponent.
      *
      * @param rootKey - The XML element name
      * @param initComponent - Optional component to copy children from
      */
      constructor(rootKey, initComponent) {
        super(rootKey);
        if (initComponent) this.root = initComponent.root;
      }
    };
    decimalNumber = (val) => {
      if (!Number.isFinite(val)) throw new Error(`Invalid value '${val}' specified. Must be an integer.`);
      return Math.floor(val);
    };
    unsignedDecimalNumber = (val) => {
      const value = decimalNumber(val);
      if (value < 0) throw new Error(`Invalid value '${val}' specified. Must be a positive integer.`);
      return value;
    };
    hexBinary = (val, length) => {
      const expectedLength = length * 2;
      if (val.length !== expectedLength || isNaN(Number(`0x${val}`))) throw new Error(`Invalid hex value '${val}'. Expected ${expectedLength} digit hex value`);
      return val;
    };
    uCharHexNumber = (val) => hexBinary(val, 1);
    universalMeasureValue = (val) => {
      const unit = val.slice(-2);
      const amount = val.substring(0, val.length - 2);
      return `${Number(amount)}${unit}`;
    };
    TWIPS_PER_UNIT = {
      in: 1440,
      cm: 1440 / 2.54,
      mm: 1440 / 25.4,
      pt: 20,
      pc: 240,
      pi: 240
    };
    universalMeasureToTwips = (val) => {
      if (typeof val === "number") return val;
      const unit = val.slice(-2);
      const amount = Number(val.substring(0, val.length - 2));
      const twipsPerUnit = TWIPS_PER_UNIT[unit];
      if (twipsPerUnit === void 0 || Number.isNaN(amount)) throw new Error(`Invalid universal measure '${val}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
      return amount * twipsPerUnit;
    };
    positiveUniversalMeasureValue = (val) => {
      const value = universalMeasureValue(val);
      if (parseFloat(value) < 0) throw new Error(`Invalid value '${value}' specified. Expected a positive number.`);
      return value;
    };
    hexColorValue = (val) => {
      if (val === "auto") return val;
      return hexBinary(val.charAt(0) === "#" ? val.substring(1) : val, 3);
    };
    signedTwipsMeasureValue = (val) => typeof val === "string" ? universalMeasureValue(val) : decimalNumber(val);
    hpsMeasureValue = (val) => typeof val === "string" ? positiveUniversalMeasureValue(val) : unsignedDecimalNumber(val);
    twipsMeasureValue = (val) => typeof val === "string" ? positiveUniversalMeasureValue(val) : unsignedDecimalNumber(val);
    percentageValue = (val) => {
      const percent = val.substring(0, val.length - 1);
      return `${Number(percent)}%`;
    };
    measurementOrPercentValue = (val) => {
      if (typeof val === "number") return decimalNumber(val);
      return val.slice(-1) === "%" ? percentageValue(val) : universalMeasureValue(val);
    };
    eighthPointMeasureValue = unsignedDecimalNumber;
    pointMeasureValue = unsignedDecimalNumber;
    dateTimeValue = (val) => val.toISOString();
    OnOffElement = class extends XmlComponent {
      /**
      * Creates an OnOffElement.
      *
      * @param name - The XML element name (e.g., "w:b", "w:i")
      * @param val - The boolean value (defaults to true)
      */
      constructor(name, val = true) {
        super(name);
        if (val !== true) this.root.push(new Attributes({ val }));
      }
    };
    HpsMeasureElement = class extends XmlComponent {
      /**
      * Creates an HpsMeasureElement.
      *
      * @param name - The XML element name
      * @param val - The measurement value (number in half-points or string with units)
      */
      constructor(name, val) {
        super(name);
        this.root.push(new Attributes({ val: hpsMeasureValue(val) }));
      }
    };
    EmptyElement = class extends XmlComponent {
    };
    StringValueElement = class extends XmlComponent {
      /**
      * Creates a StringValueElement.
      *
      * @param name - The XML element name
      * @param val - The string value
      */
      constructor(name, val) {
        super(name);
        this.root.push(new Attributes({ val }));
      }
    };
    createStringElement = (name, value) => new BuilderElement({
      name,
      attributes: { value: {
        key: "w:val",
        value
      } }
    });
    NumberValueElement = class extends XmlComponent {
      /**
      * Creates a NumberValueElement.
      *
      * @param name - The XML element name
      * @param val - The numeric value
      */
      constructor(name, val) {
        super(name);
        this.root.push(new Attributes({ val }));
      }
    };
    StringContainer = class extends XmlComponent {
      /**
      * Creates a StringContainer.
      *
      * @param name - The XML element name
      * @param val - The text content
      */
      constructor(name, val) {
        super(name);
        this.root.push(val);
      }
    };
    BuilderElement = class extends XmlComponent {
      /**
      * Creates a BuilderElement with the specified configuration.
      *
      * @param config - Element configuration
      * @param config.name - The XML element name
      * @param config.attributes - Optional attributes with explicit key-value pairs
      * @param config.children - Optional child elements
      */
      constructor({ name, attributes, children }) {
        super(name);
        if (attributes) this.root.push(new NextAttributeComponent(attributes));
        if (children) this.root.push(...children);
      }
    };
    AlignmentType = {
      /** Align Start: the left in a left-to-right paragraph, and the right in a `bidirectional` (right-to-left) paragraph */
      START: "start",
      /** Align Center */
      CENTER: "center",
      /** Align End: the right in a left-to-right paragraph, and the left in a `bidirectional` (right-to-left) paragraph */
      END: "end",
      /** Justified */
      BOTH: "both",
      /** Medium Kashida Length */
      MEDIUM_KASHIDA: "mediumKashida",
      /** Distribute All Characters Equally */
      DISTRIBUTE: "distribute",
      /** Align to List Tab */
      NUM_TAB: "numTab",
      /** Widest Kashida Length */
      HIGH_KASHIDA: "highKashida",
      /** Low Kashida Length */
      LOW_KASHIDA: "lowKashida",
      /** Thai Language Justification */
      THAI_DISTRIBUTE: "thaiDistribute",
      /** Align Left: a paragraph stays on the left of the page even when it is `bidirectional` (right-to-left) */
      LEFT: "left",
      /** Align Right: a paragraph stays on the right of the page even when it is `bidirectional` (right-to-left) */
      RIGHT: "right",
      /** Justified */
      JUSTIFIED: "both"
    };
    createAlignment = (type) => new BuilderElement({
      name: "w:jc",
      attributes: { val: {
        key: "w:val",
        value: type
      } }
    });
    COLOR_OOXML_NAMES = {
      dark1: "dk1",
      light1: "lt1",
      dark2: "dk2",
      light2: "lt2",
      accent1: "accent1",
      accent2: "accent2",
      accent3: "accent3",
      accent4: "accent4",
      accent5: "accent5",
      accent6: "accent6",
      hyperlink: "hlink",
      followedHyperlink: "folHlink"
    };
    OFFICE_COLORS = {
      dark2: "44546A",
      light2: "E7E6E6",
      accent1: "4472C4",
      accent2: "ED7D31",
      accent3: "A5A5A5",
      accent4: "FFC000",
      accent5: "5B9BD5",
      accent6: "70AD47",
      hyperlink: "0563C1",
      followedHyperlink: "954F72"
    };
    OFFICE_SYSTEM_COLORS = {
      dark1: {
        value: "windowText",
        lastColor: "000000"
      },
      light1: {
        value: "window",
        lastColor: "FFFFFF"
      }
    };
    rgbColorValue = (name, color) => {
      if (color === "auto") throw new Error(`Invalid theme color ${name} 'auto'. Expected 6 digit hex value`);
      return hexColorValue(color);
    };
    themeColorValues = (colors = {}) => Object.fromEntries(Object.keys(COLOR_OOXML_NAMES).map((name) => {
      const color = colors[name];
      const office = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name].lastColor : OFFICE_COLORS[name];
      return [name, color === void 0 ? office : rgbColorValue(name, color)];
    }));
    createRgbColor = (name, color) => new BuilderElement({
      name: "a:srgbClr",
      attributes: { value: {
        key: "val",
        value: rgbColorValue(name, color)
      } }
    });
    createColor = (name, colors) => {
      const color = colors[name];
      const system = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name] : void 0;
      return new BuilderElement({
        name: `a:${COLOR_OOXML_NAMES[name]}`,
        children: [color === void 0 && system ? new BuilderElement({
          name: "a:sysClr",
          attributes: {
            value: {
              key: "val",
              value: system.value
            },
            lastColor: {
              key: "lastClr",
              value: system.lastColor
            }
          }
        }) : createRgbColor(name, color !== null && color !== void 0 ? color : OFFICE_COLORS[name])]
      });
    };
    createColorScheme = (name, colors = {}) => new BuilderElement({
      name: "a:clrScheme",
      attributes: { name: {
        key: "name",
        value: name
      } },
      children: Object.keys(COLOR_OOXML_NAMES).map((color) => createColor(color, colors))
    });
    THEME_COLOR_NAMES = /* @__PURE__ */ new Set([
      "dark1",
      "light1",
      "dark2",
      "light2",
      "accent1",
      "accent2",
      "accent3",
      "accent4",
      "accent5",
      "accent6",
      "hyperlink",
      "followedHyperlink"
    ]);
    THEME_COLOR_SUGGESTIONS = /* @__PURE__ */ new Map([
      ["dk1", "dark1"],
      ["lt1", "light1"],
      ["dk2", "dark2"],
      ["lt2", "light2"],
      ["hlink", "hyperlink"],
      ["folHlink", "followedHyperlink"],
      ["text1", "dark1"],
      ["background1", "light1"],
      ["text2", "dark2"],
      ["background2", "light2"]
    ]);
    changeValue = (value, option) => {
      if (!(value >= 0 && value <= 100)) throw new Error(`Invalid ${option} ${value}. Expected a number from 0 to 100`);
      return Math.round(255 * (1 - value / 100));
    };
    themeColorChange = ({ theme, lighter, darker }) => {
      if (!THEME_COLOR_NAMES.has(theme)) {
        const suggestion = THEME_COLOR_SUGGESTIONS.get(theme);
        throw new Error(`Invalid theme color "${theme}". ${suggestion ? `Did you mean "${suggestion}"?` : `Expected one of ${[...THEME_COLOR_NAMES].join(", ")}`}`);
      }
      if (lighter !== void 0 && darker !== void 0) throw new Error("Invalid theme color. Expected lighter or darker, not both");
      const tint = lighter === void 0 ? void 0 : changeValue(lighter, "lighter");
      const shade = darker === void 0 ? void 0 : changeValue(darker, "darker");
      return {
        tint: tint === 255 ? void 0 : tint,
        shade: shade === 255 ? void 0 : shade
      };
    };
    toHsl = (hex) => {
      const [red, green, blue] = [
        0,
        2,
        4
      ].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
      const max2 = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const lightness = (max2 + min) / 2;
      const range = max2 - min;
      if (range === 0) return {
        hue: 0,
        saturation: 0,
        lightness
      };
      return {
        hue: (max2 === red ? ((green - blue) / range + 6) % 6 : max2 === green ? (blue - red) / range + 2 : (red - green) / range + 4) * 60,
        saturation: range / (1 - Math.abs(2 * lightness - 1)),
        lightness
      };
    };
    toHex = ({ hue, saturation, lightness }) => {
      const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
      const second = chroma * (1 - Math.abs(hue / 60 % 2 - 1));
      const [red, green, blue] = hue < 60 ? [
        chroma,
        second,
        0
      ] : hue < 120 ? [
        second,
        chroma,
        0
      ] : hue < 180 ? [
        0,
        chroma,
        second
      ] : hue < 240 ? [
        0,
        second,
        chroma
      ] : hue < 300 ? [
        second,
        0,
        chroma
      ] : [
        chroma,
        0,
        second
      ];
      const lowest = lightness - chroma / 2;
      return [
        red,
        green,
        blue
      ].map((value) => Math.floor((value + lowest) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
    };
    applyChange = (hex, { tint, shade }) => {
      if (tint === void 0 && shade === void 0) return hex;
      const hsl = toHsl(hex);
      const lightness = tint === void 0 ? hsl.lightness * shade / 255 : hsl.lightness * tint / 255 + (1 - tint / 255);
      return toHex(_objectSpread2(_objectSpread2({}, hsl), {}, { lightness }));
    };
    hexByte = (value) => value === void 0 ? void 0 : value.toString(16).padStart(2, "0").toUpperCase();
    checkColor = (color) => typeof color === "string" ? {
      type: "hex",
      value: hexColorValue(color)
    } : {
      type: "theme",
      color,
      change: themeColorChange(color)
    };
    colorValues = (checked, colors) => checked.type === "hex" ? { color: checked.value } : {
      color: applyChange(colors[checked.color.theme], checked.change),
      theme: checked.color.theme,
      tint: hexByte(checked.change.tint),
      shade: hexByte(checked.change.shade)
    };
    OFFICE_THEME_COLORS = themeColorValues();
    ColorAttributeComponent = class extends BaseXmlComponent {
      /**
      * @throws If a color isn't valid
      */
      constructor(attributes) {
        super("_attr");
        _defineProperty(this, "attributes", void 0);
        this.attributes = attributes.map((attribute3) => "keys" in attribute3 ? {
          keys: attribute3.keys,
          color: attribute3.color === void 0 ? void 0 : checkColor(attribute3.color)
        } : attribute3);
      }
      prepForXml(context) {
        var _context$file$Theme$C, _context$file;
        const themeColors = (_context$file$Theme$C = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Theme) === null || _context$file === void 0 ? void 0 : _context$file.Colors) !== null && _context$file$Theme$C !== void 0 ? _context$file$Theme$C : OFFICE_THEME_COLORS;
        const entries = this.attributes.flatMap((attribute3) => {
          if (!("keys" in attribute3)) return [[attribute3.key, attribute3.value]];
          if (attribute3.color === void 0) return [];
          const { keys } = attribute3;
          const values = colorValues(attribute3.color, themeColors);
          return [
            [keys.color, values.color],
            [keys.theme, values.theme],
            [keys.tint, values.tint],
            [keys.shade, values.shade]
          ];
        });
        return { _attr: Object.fromEntries(entries.filter(([, value]) => value !== void 0)) };
      }
    };
    ColorElement = class extends XmlComponent {
      constructor(name, attributes) {
        super(name);
        this.root.push(new ColorAttributeComponent(attributes));
      }
    };
    createColorElement = (name, attributes) => new ColorElement(name, attributes);
    COLOR_ATTRIBUTES = {
      color: "w:color",
      theme: "w:themeColor",
      tint: "w:themeTint",
      shade: "w:themeShade"
    };
    createBorderElement = (elementName, { color, size, space, style }) => createColorElement(elementName, [
      {
        key: "w:val",
        value: style
      },
      {
        keys: COLOR_ATTRIBUTES,
        color
      },
      {
        key: "w:sz",
        value: size === void 0 ? void 0 : eighthPointMeasureValue(size)
      },
      {
        key: "w:space",
        value: space === void 0 ? void 0 : pointMeasureValue(space)
      }
    ]);
    BorderStyle = {
      /** a single line */
      SINGLE: "single",
      /** a line with a series of alternating thin and thick strokes */
      DASH_DOT_STROKED: "dashDotStroked",
      /** a dashed line */
      DASHED: "dashed",
      /** a dashed line with small gaps */
      DASH_SMALL_GAP: "dashSmallGap",
      /** a line with alternating dots and dashes */
      DOT_DASH: "dotDash",
      /** a line with a repeating dot - dot - dash sequence */
      DOT_DOT_DASH: "dotDotDash",
      /** a dotted line */
      DOTTED: "dotted",
      /** a double line */
      DOUBLE: "double",
      /** a double wavy line */
      DOUBLE_WAVE: "doubleWave",
      /** an inset set of lines */
      INSET: "inset",
      /** no border */
      NIL: "nil",
      /** no border */
      NONE: "none",
      /** an outset set of lines */
      OUTSET: "outset",
      /** a single line */
      THICK: "thick",
      /** a thick line contained within a thin line with a large-sized intermediate gap */
      THICK_THIN_LARGE_GAP: "thickThinLargeGap",
      /** a thick line contained within a thin line with a medium-sized intermediate gap */
      THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
      /** a thick line contained within a thin line with a small intermediate gap */
      THICK_THIN_SMALL_GAP: "thickThinSmallGap",
      /** a thin line contained within a thick line with a large-sized intermediate gap */
      THIN_THICK_LARGE_GAP: "thinThickLargeGap",
      /** a thick line contained within a thin line with a medium-sized intermediate gap */
      THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
      /** a thick line contained within a thin line with a small intermediate gap */
      THIN_THICK_SMALL_GAP: "thinThickSmallGap",
      /** a thin-thick-thin line with a large gap */
      THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
      /** a thin-thick-thin line with a medium gap */
      THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
      /** a thin-thick-thin line with a small gap */
      THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
      /** a three-staged gradient line, getting darker towards the paragraph */
      THREE_D_EMBOSS: "threeDEmboss",
      /** a three-staged gradient like, getting darker away from the paragraph */
      THREE_D_ENGRAVE: "threeDEngrave",
      /** a triple line */
      TRIPLE: "triple",
      /** a wavy line */
      WAVE: "wave"
    };
    Border = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:pBdr");
        if (options.top) this.root.push(createBorderElement("w:top", options.top));
        if (options.left) this.root.push(createBorderElement("w:left", options.left));
        if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
        if (options.right) this.root.push(createBorderElement("w:right", options.right));
        if (options.between) this.root.push(createBorderElement("w:between", options.between));
      }
    };
    ThematicBreak = class extends Border {
      /**
      * @param borders - The paragraph's other borders. A `bottom` among them, as in a paragraph's `border`, gives way to
      * the line
      */
      constructor(borders = {}) {
        super(_objectSpread2(_objectSpread2({}, borders), {}, { bottom: {
          color: "auto",
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6
        } }));
      }
    };
    createIndent = ({ start, end, left, right, hanging, firstLine, firstLineChars }) => new BuilderElement({
      name: "w:ind",
      attributes: {
        start: {
          key: "w:start",
          value: start === void 0 ? void 0 : signedTwipsMeasureValue(start)
        },
        end: {
          key: "w:end",
          value: end === void 0 ? void 0 : signedTwipsMeasureValue(end)
        },
        left: {
          key: "w:left",
          value: left === void 0 ? void 0 : signedTwipsMeasureValue(left)
        },
        right: {
          key: "w:right",
          value: right === void 0 ? void 0 : signedTwipsMeasureValue(right)
        },
        hanging: {
          key: "w:hanging",
          value: hanging === void 0 ? void 0 : twipsMeasureValue(hanging)
        },
        firstLine: {
          key: "w:firstLine",
          value: firstLine === void 0 ? void 0 : twipsMeasureValue(firstLine)
        },
        firstLineChars: {
          key: "w:firstLineChars",
          value: firstLineChars === void 0 ? void 0 : decimalNumber(firstLineChars)
        }
      }
    });
    createBreak = () => new BuilderElement({ name: "w:br" });
    FieldCharacterType = {
      BEGIN: "begin",
      END: "end",
      SEPARATE: "separate"
    };
    createFieldChar = (type, dirty, locked) => new BuilderElement({
      name: "w:fldChar",
      attributes: {
        type: {
          key: "w:fldCharType",
          value: type
        },
        dirty: {
          key: "w:dirty",
          value: dirty
        },
        locked: {
          key: "w:fldLock",
          value: locked
        }
      }
    });
    createBegin = (dirty, locked) => createFieldChar(FieldCharacterType.BEGIN, dirty, locked);
    dirtyWithoutPageNumbers = /* @__PURE__ */ new WeakSet();
    BeginDirtyWithoutPageNumbers = class extends BuilderElement {
      constructor() {
        super({
          name: "w:fldChar",
          attributes: {
            type: {
              key: "w:fldCharType",
              value: FieldCharacterType.BEGIN
            },
            dirty: {
              key: "w:dirty",
              value: true
            }
          }
        });
      }
      prepForXml(context) {
        const xml = super.prepForXml(context);
        dirtyWithoutPageNumbers.add(xml);
        return xml;
      }
    };
    createBeginDirtyWithoutPageNumbers = () => new BeginDirtyWithoutPageNumbers();
    isDirtyWithoutPageNumbers = (element) => typeof element === "object" && element !== null && dirtyWithoutPageNumbers.has(element);
    createSeparate = (dirty) => createFieldChar(FieldCharacterType.SEPARATE, dirty);
    createEnd = (dirty) => createFieldChar(FieldCharacterType.END, dirty);
    SpaceType = {
      DEFAULT: "default",
      PRESERVE: "preserve"
    };
    TextAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { space: "xml:space" });
      }
    };
    Page = class extends XmlComponent {
      constructor() {
        super("w:instrText");
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        this.root.push("PAGE");
      }
    };
    NumberOfPages = class extends XmlComponent {
      constructor() {
        super("w:instrText");
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        this.root.push("NUMPAGES");
      }
    };
    NumberOfPagesSection = class extends XmlComponent {
      constructor() {
        super("w:instrText");
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        this.root.push("SECTIONPAGES");
      }
    };
    CurrentSection = class extends XmlComponent {
      constructor() {
        super("w:instrText");
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        this.root.push("SECTION");
      }
    };
    createShading = ({ fill, color, type }) => createColorElement("w:shd", [
      {
        keys: {
          color: "w:fill",
          theme: "w:themeFill",
          tint: "w:themeFillTint",
          shade: "w:themeFillShade"
        },
        color: fill
      },
      {
        keys: COLOR_ATTRIBUTES,
        color
      },
      {
        key: "w:val",
        value: type !== null && type !== void 0 ? type : ShadingType.CLEAR
      }
    ]);
    ShadingType = {
      /** Clear shading - no pattern, fill color only */
      CLEAR: "clear",
      DIAGONAL_CROSS: "diagCross",
      DIAGONAL_STRIPE: "diagStripe",
      HORIZONTAL_CROSS: "horzCross",
      HORIZONTAL_STRIPE: "horzStripe",
      NIL: "nil",
      PERCENT_5: "pct5",
      PERCENT_10: "pct10",
      PERCENT_12: "pct12",
      PERCENT_15: "pct15",
      PERCENT_20: "pct20",
      PERCENT_25: "pct25",
      PERCENT_30: "pct30",
      PERCENT_35: "pct35",
      PERCENT_37: "pct37",
      PERCENT_40: "pct40",
      PERCENT_45: "pct45",
      PERCENT_50: "pct50",
      PERCENT_55: "pct55",
      PERCENT_60: "pct60",
      PERCENT_62: "pct62",
      PERCENT_65: "pct65",
      PERCENT_70: "pct70",
      PERCENT_75: "pct75",
      PERCENT_80: "pct80",
      PERCENT_85: "pct85",
      PERCENT_87: "pct87",
      PERCENT_90: "pct90",
      PERCENT_95: "pct95",
      REVERSE_DIAGONAL_STRIPE: "reverseDiagStripe",
      SOLID: "solid",
      THIN_DIAGONAL_CROSS: "thinDiagCross",
      THIN_DIAGONAL_STRIPE: "thinDiagStripe",
      THIN_HORIZONTAL_CROSS: "thinHorzCross",
      THIN_REVERSE_DIAGONAL_STRIPE: "thinReverseDiagStripe",
      THIN_VERTICAL_STRIPE: "thinVertStripe",
      VERTICAL_STRIPE: "vertStripe"
    };
    ChangeAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "w:id",
          author: "w:author",
          date: "w:date"
        });
      }
    };
    DeletionTrackChange = class extends XmlComponent {
      constructor(options) {
        super("w:del");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    InsertionTrackChange = class extends XmlComponent {
      constructor(options) {
        super("w:ins");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    createEastAsianLayout = ({ twoLinesInOne, brackets, horizontalInVertical, fitToLine, group }) => new BuilderElement({
      name: "w:eastAsianLayout",
      attributes: {
        id: {
          key: "w:id",
          value: group === void 0 ? void 0 : decimalNumber(group)
        },
        combine: {
          key: "w:combine",
          value: twoLinesInOne
        },
        combineBrackets: {
          key: "w:combineBrackets",
          value: brackets
        },
        vert: {
          key: "w:vert",
          value: horizontalInVertical
        },
        vertCompress: {
          key: "w:vertCompress",
          value: fitToLine
        }
      }
    });
    EmphasisMarkType = {
      /** Dot emphasis mark */
      DOT: "dot"
    };
    createEmphasisMark = (emphasisMarkType = EmphasisMarkType.DOT) => new BuilderElement({
      name: "w:em",
      attributes: { val: {
        key: "w:val",
        value: emphasisMarkType
      } }
    });
    urlAlphabet = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9";
    customAlphabet = (alphabet, defaultSize = 21) => {
      return (size = defaultSize) => {
        let id = "";
        let i = size | 0;
        while (i-- > 0) id += alphabet[Math.random() * alphabet.length | 0];
        return id;
      };
    };
    nanoid = (size = 21) => {
      let id = "";
      let i = size | 0;
      while (i-- > 0) id += urlAlphabet[Math.random() * 64 | 0];
      return id;
    };
    paddedWords = (data) => {
      const words = new Int32Array(Math.ceil((data.length + 9) / 64) * 16);
      for (let index = 0; index < data.length; index++) words[index >> 2] |= data[index] << 24 - (index & 3) * 8;
      words[data.length >> 2] |= 128 << 24 - (data.length & 3) * 8;
      words[words.length - 2] = Math.floor(data.length / 536870912);
      words[words.length - 1] = data.length * 8;
      return words;
    };
    bytesOfWords = (words) => {
      const bytes = new Uint8Array(words.length * 4);
      for (let index = 0; index < bytes.length; index++) bytes[index] = words[index >> 2] >>> 24 - (index & 3) * 8;
      return bytes;
    };
    rotateLeft = (word, bits2) => word << bits2 | word >>> 32 - bits2;
    rotateRight = (word, bits2) => word >>> bits2 | word << 32 - bits2;
    SHA1_INITIAL_HASH = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ];
    SHA1_ROUND_CONSTANTS = Int32Array.of(1518500249, 1859775393, 2400959708, 3395469782);
    sha1Schedule = /* @__PURE__ */ new Int32Array(80);
    sha1 = (data) => {
      const words = paddedWords(data);
      const schedule = sha1Schedule;
      let [h0, h1, h2, h3, h4] = SHA1_INITIAL_HASH;
      for (let block2 = 0; block2 < words.length; block2 += 16) {
        schedule.set(words.subarray(block2, block2 + 16));
        for (let t = 16; t < 80; t++) schedule[t] = rotateLeft(schedule[t - 3] ^ schedule[t - 8] ^ schedule[t - 14] ^ schedule[t - 16], 1);
        let [a, b, c, d, e] = [
          h0,
          h1,
          h2,
          h3,
          h4
        ];
        for (let t = 0; t < 80; t++) {
          const f = t < 20 ? b & c | ~b & d : t >= 40 && t < 60 ? b & c | b & d | c & d : b ^ c ^ d;
          const next = rotateLeft(a, 5) + f + e + SHA1_ROUND_CONSTANTS[Math.floor(t / 20)] + schedule[t] | 0;
          e = d;
          d = c;
          c = rotateLeft(b, 30);
          b = a;
          a = next;
        }
        [h0, h1, h2, h3, h4] = [
          h0 + a | 0,
          h1 + b | 0,
          h2 + c | 0,
          h3 + d | 0,
          h4 + e | 0
        ];
      }
      return bytesOfWords([
        h0,
        h1,
        h2,
        h3,
        h4
      ]);
    };
    SHA256_ROUND_CONSTANTS = Int32Array.of(1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298);
    SHA256_INITIAL_HASH = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ];
    sha256Schedule = /* @__PURE__ */ new Int32Array(64);
    sha256 = (data) => {
      const words = paddedWords(data);
      const schedule = sha256Schedule;
      let [h0, h1, h2, h3, h4, h5, h6, h7] = SHA256_INITIAL_HASH;
      for (let block2 = 0; block2 < words.length; block2 += 16) {
        schedule.set(words.subarray(block2, block2 + 16));
        for (let t = 16; t < 64; t++) {
          const early = schedule[t - 15];
          const late = schedule[t - 2];
          schedule[t] = schedule[t - 16] + (rotateRight(early, 7) ^ rotateRight(early, 18) ^ early >>> 3) + schedule[t - 7] + (rotateRight(late, 17) ^ rotateRight(late, 19) ^ late >>> 10);
        }
        let [a, b, c, d, e, f, g, h] = [
          h0,
          h1,
          h2,
          h3,
          h4,
          h5,
          h6,
          h7
        ];
        for (let t = 0; t < 64; t++) {
          const first = h + (rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25)) + (e & f ^ ~e & g) + SHA256_ROUND_CONSTANTS[t] + schedule[t] | 0;
          const second = (rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
          h = g;
          g = f;
          f = e;
          e = d + first | 0;
          d = c;
          c = b;
          b = a;
          a = first + second | 0;
        }
        [h0, h1, h2, h3, h4, h5, h6, h7] = [
          h0 + a | 0,
          h1 + b | 0,
          h2 + c | 0,
          h3 + d | 0,
          h4 + e | 0,
          h5 + f | 0,
          h6 + g | 0,
          h7 + h | 0
        ];
      }
      return bytesOfWords([
        h0,
        h1,
        h2,
        h3,
        h4,
        h5,
        h6,
        h7
      ]);
    };
    convertInchesToTwip = (inches) => Math.floor(inches * 72 * 20);
    uniqueNumericIdCreator = (initial = 0) => {
      let currentCount = initial;
      return () => ++currentCount;
    };
    abstractNumUniqueNumericIdGen = () => uniqueNumericIdCreator();
    concreteNumUniqueNumericIdGen = () => uniqueNumericIdCreator(1);
    docPropertiesUniqueNumericIdGen = () => uniqueNumericIdCreator();
    docPropertiesUniqueNumericId = docPropertiesUniqueNumericIdGen();
    bookmarkUniqueNumericIdGen = () => uniqueNumericIdCreator();
    bookmarkUniqueNumericId = bookmarkUniqueNumericIdGen();
    fitTextUniqueNumericIdGen = uniqueNumericIdCreator();
    fitTextUniqueNumericId = () => -fitTextUniqueNumericIdGen();
    uniqueId = () => nanoid().toLowerCase();
    hashedId = (data) => Array.from(sha1(typeof data === "string" ? encodeUtf8(data) : ArrayBuffer.isView(data) ? data : new Uint8Array(data)), (byte) => byte.toString(16).padStart(2, "0")).join("");
    generateUuidPart = (count) => customAlphabet("1234567890abcdef", count)();
    uniqueUuid = () => `${generateUuidPart(8)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(12)}`;
    encodeUtf8 = (str) => new Uint8Array(new TextEncoder().encode(str));
    createFitText = ({ width, group }) => new BuilderElement({
      name: "w:fitText",
      attributes: {
        val: {
          key: "w:val",
          value: Math.round(universalMeasureToTwips(twipsMeasureValue(width)))
        },
        id: {
          key: "w:id",
          value: group === void 0 ? fitTextUniqueNumericId() : decimalNumber(group)
        }
      }
    });
    CharacterSpacing = class extends XmlComponent {
      constructor(value) {
        super("w:spacing");
        this.root.push(new Attributes({ val: signedTwipsMeasureValue(value) }));
      }
    };
    Color = class extends XmlComponent {
      constructor(color) {
        super("w:color");
        this.root.push(new ColorAttributeComponent([{
          keys: _objectSpread2(_objectSpread2({}, COLOR_ATTRIBUTES), {}, { color: "w:val" }),
          color
        }]));
      }
    };
    Highlight = class extends XmlComponent {
      constructor(color) {
        super("w:highlight");
        this.root.push(new Attributes({ val: color }));
      }
    };
    createLanguageComponent = (options) => new BuilderElement({
      name: "w:lang",
      attributes: {
        value: {
          key: "w:val",
          value: options.value
        },
        eastAsia: {
          key: "w:eastAsia",
          value: options.eastAsia
        },
        bidirectional: {
          key: "w:bidi",
          value: options.bidirectional
        }
      }
    });
    createRunFonts = (nameOrAttrs, hint) => {
      if (typeof nameOrAttrs === "string") {
        const name = nameOrAttrs;
        return new BuilderElement({
          name: "w:rFonts",
          attributes: {
            ascii: {
              key: "w:ascii",
              value: name
            },
            cs: {
              key: "w:cs",
              value: name
            },
            eastAsia: {
              key: "w:eastAsia",
              value: name
            },
            hAnsi: {
              key: "w:hAnsi",
              value: name
            },
            hint: {
              key: "w:hint",
              value: hint
            }
          }
        });
      }
      if ("theme" in nameOrAttrs) {
        const theme = nameOrAttrs.theme === "headings" ? "major" : "minor";
        return new BuilderElement({
          name: "w:rFonts",
          attributes: {
            ascii: {
              key: "w:asciiTheme",
              value: `${theme}HAnsi`
            },
            eastAsia: {
              key: "w:eastAsiaTheme",
              value: `${theme}EastAsia`
            },
            hAnsi: {
              key: "w:hAnsiTheme",
              value: `${theme}HAnsi`
            },
            cs: {
              key: "w:cstheme",
              value: `${theme}Bidi`
            }
          }
        });
      }
      const attrs = nameOrAttrs;
      return new BuilderElement({
        name: "w:rFonts",
        attributes: {
          ascii: {
            key: "w:ascii",
            value: attrs.ascii
          },
          cs: {
            key: "w:cs",
            value: attrs.cs
          },
          eastAsia: {
            key: "w:eastAsia",
            value: attrs.eastAsia
          },
          hAnsi: {
            key: "w:hAnsi",
            value: attrs.hAnsi
          },
          hint: {
            key: "w:hint",
            value: attrs.hint
          }
        }
      });
    };
    createVerticalAlignRun = (type) => new BuilderElement({
      name: "w:vertAlign",
      attributes: { val: {
        key: "w:val",
        value: type
      } }
    });
    createSuperScript = () => createVerticalAlignRun("superscript");
    createSubScript = () => createVerticalAlignRun("subscript");
    UnderlineType = {
      /** Single underline */
      SINGLE: "single",
      /** Underline words only (not spaces) */
      WORDS: "words",
      /** Double underline */
      DOUBLE: "double",
      /** Thick single underline */
      THICK: "thick",
      /** Dotted underline */
      DOTTED: "dotted",
      /** Heavy dotted underline */
      DOTTEDHEAVY: "dottedHeavy",
      /** Dashed underline */
      DASH: "dash",
      /** Heavy dashed underline */
      DASHEDHEAVY: "dashedHeavy",
      /** Long dashed underline */
      DASHLONG: "dashLong",
      /** Heavy long dashed underline */
      DASHLONGHEAVY: "dashLongHeavy",
      /** Dot-dash underline */
      DOTDASH: "dotDash",
      /** Heavy dot-dash underline */
      DASHDOTHEAVY: "dashDotHeavy",
      /** Dot-dot-dash underline */
      DOTDOTDASH: "dotDotDash",
      /** Heavy dot-dot-dash underline */
      DASHDOTDOTHEAVY: "dashDotDotHeavy",
      /** Wave underline */
      WAVE: "wave",
      /** Heavy wave underline */
      WAVYHEAVY: "wavyHeavy",
      /** Double wave underline */
      WAVYDOUBLE: "wavyDouble",
      /** No underline */
      NONE: "none"
    };
    createUnderline = (underlineType = UnderlineType.SINGLE, color) => createColorElement("w:u", [{
      key: "w:val",
      value: underlineType
    }, {
      keys: COLOR_ATTRIBUTES,
      color
    }]);
    RunProperties = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:rPr");
        if (!options) return;
        if (options.style) this.push(new StringValueElement("w:rStyle", options.style));
        if (options.font) {
          if (typeof options.font === "string") this.push(createRunFonts(options.font));
          else if ("name" in options.font) this.push(createRunFonts(options.font.name, options.font.hint));
          else this.push(createRunFonts(options.font));
        }
        if (options.bold !== void 0) this.push(new OnOffElement("w:b", options.bold));
        if (options.boldComplexScript === void 0 && options.bold !== void 0 || options.boldComplexScript) {
          var _options$boldComplexS;
          this.push(new OnOffElement("w:bCs", (_options$boldComplexS = options.boldComplexScript) !== null && _options$boldComplexS !== void 0 ? _options$boldComplexS : options.bold));
        }
        if (options.italics !== void 0) this.push(new OnOffElement("w:i", options.italics));
        if (options.italicsComplexScript === void 0 && options.italics !== void 0 || options.italicsComplexScript) {
          var _options$italicsCompl;
          this.push(new OnOffElement("w:iCs", (_options$italicsCompl = options.italicsComplexScript) !== null && _options$italicsCompl !== void 0 ? _options$italicsCompl : options.italics));
        }
        if (options.smallCaps !== void 0) this.push(new OnOffElement("w:smallCaps", options.smallCaps));
        else if (options.allCaps !== void 0) this.push(new OnOffElement("w:caps", options.allCaps));
        if (options.strike !== void 0) this.push(new OnOffElement("w:strike", options.strike));
        if (options.doubleStrike !== void 0) this.push(new OnOffElement("w:dstrike", options.doubleStrike));
        if (options.emboss !== void 0) this.push(new OnOffElement("w:emboss", options.emboss));
        if (options.imprint !== void 0) this.push(new OnOffElement("w:imprint", options.imprint));
        if (options.noProof !== void 0) this.push(new OnOffElement("w:noProof", options.noProof));
        if (options.snapToGrid !== void 0) this.push(new OnOffElement("w:snapToGrid", options.snapToGrid));
        if (options.vanish !== void 0) this.push(new OnOffElement("w:vanish", options.vanish));
        if (options.color) this.push(new Color(options.color));
        if (options.characterSpacing) this.push(new CharacterSpacing(options.characterSpacing));
        if (options.scale !== void 0) this.push(new NumberValueElement("w:w", options.scale));
        if (options.kern) this.push(new HpsMeasureElement("w:kern", options.kern));
        if (options.position) this.push(new StringValueElement("w:position", options.position));
        if (options.size !== void 0) this.push(new HpsMeasureElement("w:sz", options.size));
        const szCs = options.sizeComplexScript === void 0 || options.sizeComplexScript === true ? options.size : options.sizeComplexScript;
        if (szCs) this.push(new HpsMeasureElement("w:szCs", szCs));
        if (options.highlight) this.push(new Highlight(options.highlight));
        if (options.underline) this.push(createUnderline(options.underline.type, options.underline.color));
        if (options.effect) this.push(new StringValueElement("w:effect", options.effect));
        if (options.border) this.push(createBorderElement("w:bdr", options.border));
        if (options.shading) this.push(createShading(options.shading));
        if (options.fitText) this.push(createFitText(options.fitText));
        if (options.subScript) this.push(createSubScript());
        if (options.superScript) this.push(createSuperScript());
        if (options.rightToLeft !== void 0) this.push(new OnOffElement("w:rtl", options.rightToLeft));
        if (options.emphasisMark) this.push(createEmphasisMark(options.emphasisMark.type));
        if (options.language) this.push(createLanguageComponent(options.language));
        if (options.eastAsianLayout) this.push(createEastAsianLayout(options.eastAsianLayout));
        if (options.specVanish !== void 0) this.push(new OnOffElement("w:specVanish", options.specVanish));
        if (options.math !== void 0) this.push(new OnOffElement("w:oMath", options.math));
        if (options.revision) this.push(new RunPropertiesChange(options.revision));
      }
      push(item) {
        this.root.push(item);
      }
    };
    ParagraphRunProperties = class extends RunProperties {
      constructor(options) {
        super(options);
        this.root.unshift(...(options === null || options === void 0 ? void 0 : options.insertion) ? [new InsertionTrackChange(options.insertion)] : [], ...(options === null || options === void 0 ? void 0 : options.deletion) ? [new DeletionTrackChange(options.deletion)] : []);
      }
    };
    RunPropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:rPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.addChildElement(new RunProperties(options));
      }
    };
    Text = class extends XmlComponent {
      constructor(options) {
        super("w:t");
        if (typeof options === "string") {
          this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
          this.root.push(options);
        } else {
          var _options$space;
          this.root.push(new TextAttributes({ space: (_options$space = options.space) !== null && _options$space !== void 0 ? _options$space : SpaceType.DEFAULT }));
          this.root.push(options.text);
        }
      }
    };
    PageNumber = {
      /** Inserts the current page number */
      CURRENT: "CURRENT",
      /** Inserts the total number of pages in the document */
      TOTAL_PAGES: "TOTAL_PAGES",
      /** Inserts the total number of pages in the current section */
      TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
      /** Inserts the current section number */
      CURRENT_SECTION: "SECTION"
    };
    pageNumberFieldOf = (child2) => {
      switch (child2) {
        case PageNumber.CURRENT:
          return [
            createBegin(),
            new Page(),
            createSeparate(),
            createEnd()
          ];
        case PageNumber.TOTAL_PAGES:
          return [
            createBegin(),
            new NumberOfPages(),
            createSeparate(),
            createEnd()
          ];
        case PageNumber.TOTAL_PAGES_IN_SECTION:
          return [
            createBegin(),
            new NumberOfPagesSection(),
            createSeparate(),
            createEnd()
          ];
        case PageNumber.CURRENT_SECTION:
          return [
            createBegin(),
            new CurrentSection(),
            createSeparate(),
            createEnd()
          ];
        default:
          return;
      }
    };
    Run = class Run2 extends XmlComponent {
      constructor(options) {
        super("w:r");
        _defineProperty(this, "properties", void 0);
        _defineProperty(this, "following", []);
        this.properties = new RunProperties(options);
        this.root.push(this.properties);
        if (options.break) for (let i = 0; i < options.break; i++) this.root.push(createBreak());
        if (options.children) for (const [index, child2] of options.children.entries()) {
          if (elementOf(child2) === "w:r") {
            const rest = options.children.slice(index + 1);
            this.following = [child2, ...rest.length > 0 ? [new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
              break: void 0,
              children: rest
            }))] : []];
            break;
          }
          if (typeof child2 === "string") {
            const field = pageNumberFieldOf(child2);
            if (field) {
              const rest = options.children.slice(index + 1);
              const runOf = (children) => new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
                break: void 0,
                children
              }));
              const beginsHere = this.root.length === 1;
              if (beginsHere) this.root.push(field[0]);
              const parts = beginsHere ? field.slice(1) : field;
              this.following = [...parts.map((part) => runOf([part])), ...rest.length > 0 ? [runOf(rest)] : []];
              break;
            }
            this.root.push(new Text(child2));
            continue;
          }
          this.root.push(child2);
        }
        else if (options.text !== void 0) this.root.push(new Text(options.text));
      }
      get writtenAs() {
        return this.following.length > 0 ? [this, ...this.following.flatMap((run2) => {
          var _run$writtenAs;
          return (_run$writtenAs = run2.writtenAs) !== null && _run$writtenAs !== void 0 ? _run$writtenAs : run2;
        })] : void 0;
      }
    };
    TextRun = class extends Run {
      constructor(options) {
        super(typeof options === "string" ? { text: options } : options);
      }
    };
    HorizontalPositionRelativeFrom = {
      /**
      * ## Character
      *
      * Specifies that the horizontal positioning shall be relative to the position of the anchor within its run content.
      */
      CHARACTER: "character",
      /**
      * ## Column
      *
      * Specifies that the horizontal positioning shall be relative to the extents of the column which contains its anchor.
      */
      COLUMN: "column",
      /**
      * ## Inside Margin
      *
      * Specifies that the horizontal positioning shall be relative to the inside margin of the current page (the left margin on odd pages, right on even pages).
      */
      INSIDE_MARGIN: "insideMargin",
      /**
      * ## Left Margin
      *
      * Specifies that the horizontal positioning shall be relative to the left margin of the page.
      */
      LEFT_MARGIN: "leftMargin",
      /**
      * ## Page Margin
      *
      * Specifies that the horizontal positioning shall be relative to the page margins.
      */
      MARGIN: "margin",
      /**
      * ## Outside Margin
      *
      * Specifies that the horizontal positioning shall be relative to the outside margin of the current page (the right margin on odd pages, left on even pages).
      */
      OUTSIDE_MARGIN: "outsideMargin",
      /**
      * ## Page Edge
      *
      * Specifies that the horizontal positioning shall be relative to the edge of the page.
      */
      PAGE: "page",
      /**
      * ## Right Margin
      *
      * Specifies that the horizontal positioning shall be relative to the right margin of the page.
      */
      RIGHT_MARGIN: "rightMargin"
    };
    VerticalPositionRelativeFrom = {
      /**
      * ## Bottom Margin
      *
      * Specifies that the vertical positioning shall be relative to the bottom margin of the current page.
      */
      BOTTOM_MARGIN: "bottomMargin",
      /**
      * ## Inside Margin
      *
      * Specifies that the vertical positioning shall be relative to the inside margin of the current page.
      */
      INSIDE_MARGIN: "insideMargin",
      /**
      * ## Line
      *
      * Specifies that the vertical positioning shall be relative to the line containing the anchor character.
      */
      LINE: "line",
      /**
      * ## Page Margin
      *
      * Specifies that the vertical positioning shall be relative to the page margins.
      */
      MARGIN: "margin",
      /**
      * ## Outside Margin
      *
      * Specifies that the vertical positioning shall be relative to the outside margin of the current page.
      */
      OUTSIDE_MARGIN: "outsideMargin",
      /**
      * ## Page Edge
      *
      * Specifies that the vertical positioning shall be relative to the edge of the page.
      */
      PAGE: "page",
      /**
      * ## Paragraph
      *
      * Specifies that the vertical positioning shall be relative to the paragraph which contains the drawing anchor.
      */
      PARAGRAPH: "paragraph",
      /**
      * ## Top Margin
      *
      * Specifies that the vertical positioning shall be relative to the top margin of the current page.
      */
      TOP_MARGIN: "topMargin"
    };
    createSimplePos = () => new BuilderElement({
      name: "wp:simplePos",
      attributes: {
        x: {
          key: "x",
          value: 0
        },
        y: {
          key: "y",
          value: 0
        }
      }
    });
    createAlign = (value) => new BuilderElement({
      name: "wp:align",
      children: [value]
    });
    createPositionOffset = (offsetValue) => new BuilderElement({
      name: "wp:posOffset",
      children: [offsetValue.toString()]
    });
    createHorizontalPosition = ({ relative, align, offset }) => new BuilderElement({
      name: "wp:positionH",
      attributes: { relativeFrom: {
        key: "relativeFrom",
        value: relative !== null && relative !== void 0 ? relative : HorizontalPositionRelativeFrom.PAGE
      } },
      children: [(() => {
        if (align) return createAlign(align);
        else if (offset !== void 0) return createPositionOffset(offset);
        else throw new Error("There is no configuration provided for floating position (Align or offset)");
      })()]
    });
    createVerticalPosition = ({ relative, align, offset }) => new BuilderElement({
      name: "wp:positionV",
      attributes: { relativeFrom: {
        key: "relativeFrom",
        value: relative !== null && relative !== void 0 ? relative : VerticalPositionRelativeFrom.PAGE
      } },
      children: [(() => {
        if (align) return createAlign(align);
        else if (offset !== void 0) return createPositionOffset(offset);
        else throw new Error("There is no configuration provided for floating position (Align or offset)");
      })()]
    });
    ExtentsAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          cx: "cx",
          cy: "cy"
        });
      }
    };
    Extents = class extends XmlComponent {
      constructor(x, y) {
        super("a:ext");
        _defineProperty(this, "attributes", void 0);
        this.attributes = new ExtentsAttributes({
          cx: x,
          cy: y
        });
        this.root.push(this.attributes);
      }
    };
    OffsetAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          x: "x",
          y: "y"
        });
      }
    };
    Offset = class extends XmlComponent {
      constructor(x, y) {
        super("a:off");
        this.root.push(new OffsetAttributes({
          x: x !== null && x !== void 0 ? x : 0,
          y: y !== null && y !== void 0 ? y : 0
        }));
      }
    };
    FormAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          flipVertical: "flipV",
          flipHorizontal: "flipH",
          rotation: "rot"
        });
      }
    };
    Form = class extends XmlComponent {
      constructor(options) {
        var _options$flip, _options$flip2, _options$offset, _options$offset2;
        super("a:xfrm");
        _defineProperty(this, "extents", void 0);
        _defineProperty(this, "offset", void 0);
        this.root.push(new FormAttributes({
          flipVertical: (_options$flip = options.flip) === null || _options$flip === void 0 ? void 0 : _options$flip.vertical,
          flipHorizontal: (_options$flip2 = options.flip) === null || _options$flip2 === void 0 ? void 0 : _options$flip2.horizontal,
          rotation: options.rotation
        }));
        this.offset = new Offset((_options$offset = options.offset) === null || _options$offset === void 0 || (_options$offset = _options$offset.emus) === null || _options$offset === void 0 ? void 0 : _options$offset.x, (_options$offset2 = options.offset) === null || _options$offset2 === void 0 || (_options$offset2 = _options$offset2.emus) === null || _options$offset2 === void 0 ? void 0 : _options$offset2.y);
        this.extents = new Extents(options.emus.x, options.emus.y);
        this.root.push(this.offset);
        this.root.push(this.extents);
      }
    };
    createNoFill = () => new BuilderElement({ name: "a:noFill" });
    createSolidRgbColor = (options) => new BuilderElement({
      name: "a:srgbClr",
      attributes: { value: {
        key: "val",
        value: options.value
      } }
    });
    createSchemeColor = (options) => new BuilderElement({
      name: "a:schemeClr",
      attributes: { value: {
        key: "val",
        value: options.value
      } }
    });
    createSolidFill$1 = (options) => new BuilderElement({
      name: "a:solidFill",
      children: [options.type === "rgb" ? createSolidRgbColor(options) : createSchemeColor(options)]
    });
    LineCap = {
      /** Round cap style */
      ROUND: "rnd",
      /** Square cap style */
      SQUARE: "sq",
      /** Flat cap style */
      FLAT: "flat"
    };
    CompoundLine = {
      /** Single line */
      SINGLE: "sng",
      /** Double line */
      DOUBLE: "dbl",
      /** Thick-thin double line */
      THICK_THIN: "thickThin",
      /** Thin-thick double line */
      THIN_THICK: "thinThick",
      /** Triple line */
      TRI: "tri"
    };
    PenAlignment = {
      /** Center alignment */
      CENTER: "ctr",
      /** Inset alignment */
      INSET: "in"
    };
    createOutline = (options) => new BuilderElement({
      name: "a:ln",
      attributes: {
        width: {
          key: "w",
          value: options.width
        },
        cap: {
          key: "cap",
          value: options.cap === void 0 ? void 0 : LineCap[options.cap]
        },
        compoundLine: {
          key: "cmpd",
          value: options.compoundLine === void 0 ? void 0 : CompoundLine[options.compoundLine]
        },
        align: {
          key: "algn",
          value: options.align === void 0 ? void 0 : PenAlignment[options.align]
        }
      },
      children: [options.type === "noFill" ? createNoFill() : options.solidFillType === "rgb" ? createSolidFill$1({
        type: "rgb",
        value: options.value
      }) : createSolidFill$1({
        type: "scheme",
        value: options.value
      })]
    });
    AdjustmentValues = class extends XmlComponent {
      constructor() {
        super("a:avLst");
      }
    };
    PresetGeometryAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { prst: "prst" });
      }
    };
    PresetGeometry = class extends XmlComponent {
      constructor() {
        super("a:prstGeom");
        this.root.push(new PresetGeometryAttributes({ prst: "rect" }));
        this.root.push(new AdjustmentValues());
      }
    };
    ShapePropertiesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { bwMode: "bwMode" });
      }
    };
    ShapeProperties = class extends XmlComponent {
      constructor({ element, outline, solidFill, transform }) {
        super(`${element}:spPr`);
        _defineProperty(this, "form", void 0);
        this.root.push(new ShapePropertiesAttributes({ bwMode: "auto" }));
        this.form = new Form(transform);
        this.root.push(this.form);
        this.root.push(new PresetGeometry());
        if (solidFill) this.root.push(createSolidFill$1(solidFill));
        else if (outline) this.root.push(createNoFill());
        if (outline) this.root.push(createOutline(outline));
      }
    };
    createBodyProperties = (options = {}) => {
      var _options$margins, _options$margins2, _options$margins3, _options$margins4;
      return new BuilderElement({
        name: "wps:bodyPr",
        attributes: {
          lIns: {
            key: "lIns",
            value: (_options$margins = options.margins) === null || _options$margins === void 0 ? void 0 : _options$margins.left
          },
          rIns: {
            key: "rIns",
            value: (_options$margins2 = options.margins) === null || _options$margins2 === void 0 ? void 0 : _options$margins2.right
          },
          tIns: {
            key: "tIns",
            value: (_options$margins3 = options.margins) === null || _options$margins3 === void 0 ? void 0 : _options$margins3.top
          },
          bIns: {
            key: "bIns",
            value: (_options$margins4 = options.margins) === null || _options$margins4 === void 0 ? void 0 : _options$margins4.bottom
          },
          anchor: {
            key: "anchor",
            value: options.verticalAnchor
          }
        },
        children: [...options.noAutoFit ? [new OnOffElement("a:noAutofit", options.noAutoFit)] : []]
      });
    };
    createNonVisualShapeProperties = (options = { txBox: "1" }) => new BuilderElement({
      name: "wps:cNvSpPr",
      attributes: { txBox: {
        key: "txBox",
        value: options.txBox
      } }
    });
    createTextBoxContent = (children) => new BuilderElement({
      name: "w:txbxContent",
      children: [...children]
    });
    createWpsTextBox = (children) => new BuilderElement({
      name: "wps:txbx",
      children: [createTextBoxContent(children)]
    });
    createWpsShape = (options) => new BuilderElement({
      name: "wps:wsp",
      children: [
        createNonVisualShapeProperties(options.nonVisualProperties),
        new ShapeProperties({
          element: "wps",
          transform: options.transformation,
          outline: options.outline,
          solidFill: options.solidFill
        }),
        createWpsTextBox(options.children),
        createBodyProperties(options.bodyProperties)
      ]
    });
    GraphicDataAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { uri: "uri" });
      }
    };
    createSvgBlip = (mediaData) => new BuilderElement({
      name: "asvg:svgBlip",
      attributes: {
        asvg: {
          key: "xmlns:asvg",
          value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
        },
        embed: {
          key: "r:embed",
          value: `rId{${mediaData.fileName}}`
        }
      }
    });
    createExtention = (mediaData) => new BuilderElement({
      name: "a:ext",
      attributes: { uri: {
        key: "uri",
        value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
      } },
      children: [createSvgBlip(mediaData)]
    });
    createExtentionList = (mediaData) => new BuilderElement({
      name: "a:extLst",
      children: [createExtention(mediaData)]
    });
    createBlip = (mediaData) => new BuilderElement({
      name: "a:blip",
      attributes: {
        embed: {
          key: "r:embed",
          value: `rId{${mediaData.type === "svg" ? mediaData.fallback.fileName : mediaData.fileName}}`
        },
        cstate: {
          key: "cstate",
          value: "none"
        }
      },
      children: mediaData.type === "svg" ? [createExtentionList(mediaData)] : []
    });
    SourceRectangleAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          left: "l",
          top: "t",
          right: "r",
          bottom: "b"
        });
      }
    };
    cropValue = (value, edge) => {
      if (value === void 0) return;
      if (!(value >= 0 && value <= 100)) throw new Error(`Invalid crop ${edge} ${value}. Expected a number from 0 to 100`);
      return Math.round(value * 1e3);
    };
    SourceRectangle = class extends XmlComponent {
      constructor(crop) {
        super("a:srcRect");
        if (crop) this.root.push(new SourceRectangleAttributes({
          left: cropValue(crop.left, "left"),
          top: cropValue(crop.top, "top"),
          right: cropValue(crop.right, "right"),
          bottom: cropValue(crop.bottom, "bottom")
        }));
      }
    };
    FillRectangle = class extends XmlComponent {
      constructor() {
        super("a:fillRect");
      }
    };
    Stretch = class extends XmlComponent {
      constructor() {
        super("a:stretch");
        this.root.push(new FillRectangle());
      }
    };
    BlipFill = class extends XmlComponent {
      constructor(mediaData, crop) {
        super("pic:blipFill");
        this.root.push(createBlip(mediaData));
        this.root.push(new SourceRectangle(crop));
        this.root.push(new Stretch());
      }
    };
    PicLocksAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          noChangeAspect: "noChangeAspect",
          noChangeArrowheads: "noChangeArrowheads"
        });
      }
    };
    PicLocks = class extends XmlComponent {
      constructor() {
        super("a:picLocks");
        this.root.push(new PicLocksAttributes({
          noChangeAspect: 1,
          noChangeArrowheads: 1
        }));
      }
    };
    ChildNonVisualProperties = class extends XmlComponent {
      constructor() {
        super("pic:cNvPicPr");
        this.root.push(new PicLocks());
      }
    };
    NonVisualPropertiesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "id",
          name: "name",
          descr: "descr"
        });
      }
    };
    NonVisualProperties = class extends XmlComponent {
      constructor() {
        super("pic:cNvPr");
        this.root.push(new NonVisualPropertiesAttributes({
          id: 0,
          name: "",
          descr: ""
        }));
      }
      prepForXml(context) {
        for (let i = context.stack.length - 1; i >= 0; i--) {
          const element = context.stack[i];
          if (!(element instanceof ConcreteHyperlink)) continue;
          this.root.push(element.createDrawingClick(context, false));
          break;
        }
        const result = super.prepForXml(context);
        this.root.splice(1);
        return result;
      }
    };
    NonVisualPicProperties = class extends XmlComponent {
      constructor() {
        super("pic:nvPicPr");
        this.root.push(new NonVisualProperties());
        this.root.push(new ChildNonVisualProperties());
      }
    };
    PicAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { xmlns: "xmlns:pic" });
      }
    };
    Pic = class extends XmlComponent {
      constructor({ mediaData, transform, outline, solidFill, crop }) {
        super("pic:pic");
        this.root.push(new PicAttributes({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
        this.root.push(new NonVisualPicProperties());
        this.root.push(new BlipFill(mediaData, crop));
        this.root.push(new ShapeProperties({
          element: "pic",
          transform,
          outline,
          solidFill
        }));
      }
    };
    createGroupTransform = (transformation) => {
      var _transformation$flip, _transformation$flip2, _transformation$offse, _transformation$offse2;
      return new BuilderElement({
        name: "a:xfrm",
        attributes: {
          flipVertical: {
            key: "flipV",
            value: (_transformation$flip = transformation.flip) === null || _transformation$flip === void 0 ? void 0 : _transformation$flip.vertical
          },
          flipHorizontal: {
            key: "flipH",
            value: (_transformation$flip2 = transformation.flip) === null || _transformation$flip2 === void 0 ? void 0 : _transformation$flip2.horizontal
          },
          rotation: {
            key: "rot",
            value: transformation.rotation
          }
        },
        children: [
          new Offset((_transformation$offse = transformation.offset) === null || _transformation$offse === void 0 || (_transformation$offse = _transformation$offse.emus) === null || _transformation$offse === void 0 ? void 0 : _transformation$offse.x, (_transformation$offse2 = transformation.offset) === null || _transformation$offse2 === void 0 || (_transformation$offse2 = _transformation$offse2.emus) === null || _transformation$offse2 === void 0 ? void 0 : _transformation$offse2.y),
          new Extents(transformation.emus.x, transformation.emus.y),
          new BuilderElement({
            name: "a:chOff",
            attributes: {
              x: {
                key: "x",
                value: 0
              },
              y: {
                key: "y",
                value: 0
              }
            }
          }),
          new BuilderElement({
            name: "a:chExt",
            attributes: {
              x: {
                key: "cx",
                value: transformation.emus.x
              },
              y: {
                key: "cy",
                value: transformation.emus.y
              }
            }
          })
        ]
      });
    };
    createNonVisualGroupProperties = () => new BuilderElement({ name: "wpg:cNvGrpSpPr" });
    createWpgGroup = (options) => new BuilderElement({
      name: "wpg:wgp",
      children: [
        createNonVisualGroupProperties(),
        new BuilderElement({
          name: "wpg:grpSpPr",
          children: [createGroupTransform(options.transformation)]
        }),
        ...options.children
      ]
    });
    GraphicData = class extends XmlComponent {
      constructor({ mediaData, transform, outline, solidFill, crop }) {
        super("a:graphicData");
        if (mediaData.type === "graphic") {
          this.root.push(new GraphicDataAttributes({ uri: mediaData.uri }));
          this.root.push(mediaData.content);
        } else if (mediaData.type === "wps") {
          this.root.push(new GraphicDataAttributes({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
          const wps = createWpsShape(_objectSpread2(_objectSpread2({}, mediaData.data), {}, {
            transformation: transform,
            outline,
            solidFill
          }));
          this.root.push(wps);
        } else if (mediaData.type === "wpg") {
          this.root.push(new GraphicDataAttributes({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
          const wpg = createWpgGroup({
            children: mediaData.children.map((child2) => {
              if (child2.type === "wps") return createWpsShape(_objectSpread2(_objectSpread2({}, child2.data), {}, {
                transformation: child2.transformation,
                outline: child2.outline,
                solidFill: child2.solidFill
              }));
              else return new Pic({
                mediaData: child2,
                transform: child2.transformation,
                outline: child2.outline,
                solidFill: child2.solidFill
              });
            }),
            transformation: transform
          });
          this.root.push(wpg);
        } else {
          this.root.push(new GraphicDataAttributes({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
          const pic = new Pic({
            mediaData,
            transform,
            outline,
            solidFill,
            crop
          });
          this.root.push(pic);
        }
      }
    };
    GraphicAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { a: "xmlns:a" });
      }
    };
    Graphic = class extends XmlComponent {
      constructor({ mediaData, transform, outline, solidFill, crop }) {
        super("a:graphic");
        _defineProperty(this, "data", void 0);
        this.root.push(new GraphicAttributes({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" }));
        this.data = new GraphicData({
          mediaData,
          transform,
          outline,
          solidFill,
          crop
        });
        this.root.push(this.data);
      }
    };
    TextWrappingType = {
      /** Text doesn't wrap around the drawing. It is drawn in front of or behind the text */
      NONE: 0,
      /** Text wraps around the drawing's box */
      SQUARE: 1,
      /** Text wraps closely around the drawing's outline */
      TIGHT: 2,
      /** Text sits above and below the drawing, not beside it */
      TOP_AND_BOTTOM: 3,
      /** Text wraps closely around the drawing's outline, and fills any open space inside it */
      THROUGH: 4
    };
    TextWrappingSide = {
      /** Text wraps on both sides of the drawing */
      BOTH_SIDES: "bothSides",
      /** Text wraps only on the left side */
      LEFT: "left",
      /** Text wraps only on the right side */
      RIGHT: "right",
      /** Text wraps on the side with more space */
      LARGEST: "largest"
    };
    createWrapNone = () => new BuilderElement({ name: "wp:wrapNone" });
    createWrapSquare = (textWrapping, margins = {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    }) => new BuilderElement({
      name: "wp:wrapSquare",
      attributes: {
        wrapText: {
          key: "wrapText",
          value: textWrapping.side || TextWrappingSide.BOTH_SIDES
        },
        distT: {
          key: "distT",
          value: margins.top
        },
        distB: {
          key: "distB",
          value: margins.bottom
        },
        distL: {
          key: "distL",
          value: margins.left
        },
        distR: {
          key: "distR",
          value: margins.right
        }
      }
    });
    WRAP_POLYGON_SIZE = 21600;
    createPoint = (name, { x, y }) => new BuilderElement({
      name,
      attributes: {
        x: {
          key: "x",
          value: x
        },
        y: {
          key: "y",
          value: y
        }
      }
    });
    createWrapPolygon = () => new BuilderElement({
      name: "wp:wrapPolygon",
      attributes: { edited: {
        key: "edited",
        value: false
      } },
      children: [
        createPoint("wp:start", {
          x: 0,
          y: 0
        }),
        createPoint("wp:lineTo", {
          x: 0,
          y: WRAP_POLYGON_SIZE
        }),
        createPoint("wp:lineTo", {
          x: WRAP_POLYGON_SIZE,
          y: WRAP_POLYGON_SIZE
        }),
        createPoint("wp:lineTo", {
          x: WRAP_POLYGON_SIZE,
          y: 0
        }),
        createPoint("wp:lineTo", {
          x: 0,
          y: 0
        })
      ]
    });
    createPolygonWrap = (name, margins = {}, textWrapping) => {
      var _textWrapping$side;
      return new BuilderElement({
        name,
        attributes: {
          wrapText: {
            key: "wrapText",
            value: (_textWrapping$side = textWrapping === null || textWrapping === void 0 ? void 0 : textWrapping.side) !== null && _textWrapping$side !== void 0 ? _textWrapping$side : TextWrappingSide.BOTH_SIDES
          },
          distL: {
            key: "distL",
            value: margins.left
          },
          distR: {
            key: "distR",
            value: margins.right
          }
        },
        children: [createWrapPolygon()]
      });
    };
    createWrapTight = (margins, textWrapping) => createPolygonWrap("wp:wrapTight", margins, textWrapping);
    createWrapThrough = (margins, textWrapping) => createPolygonWrap("wp:wrapThrough", margins, textWrapping);
    createWrapTopAndBottom = (margins = {
      top: 0,
      bottom: 0
    }) => new BuilderElement({
      name: "wp:wrapTopAndBottom",
      attributes: {
        distT: {
          key: "distT",
          value: margins.top
        },
        distB: {
          key: "distB",
          value: margins.bottom
        }
      }
    });
    TargetModeType = {
      /** Target is external to the package (e.g., hyperlink to a URL) */
      EXTERNAL: "External"
    };
    createRelationship = (id, type, target, targetMode) => new BuilderElement({
      name: "Relationship",
      attributes: {
        id: {
          key: "Id",
          value: id
        },
        type: {
          key: "Type",
          value: type
        },
        target: {
          key: "Target",
          value: target
        },
        targetMode: {
          key: "TargetMode",
          value: targetMode
        }
      }
    });
    createHyperlinkClick = (linkId, hasXmlNs) => new BuilderElement({
      name: "a:hlinkClick",
      attributes: _objectSpread2(_objectSpread2({}, hasXmlNs ? { xmlns: {
        key: "xmlns:a",
        value: "http://schemas.openxmlformats.org/drawingml/2006/main"
      } } : {}), {}, { id: {
        key: "r:id",
        value: `rId${linkId}`
      } })
    });
    DECORATIVE_EXTENSION_URI = "{C183D7F6-B498-43B3-948B-1728B52AA6E4}";
    createDecorativeExtensionList = (declareNamespace) => new BuilderElement({
      name: "a:extLst",
      attributes: { namespace: {
        key: "xmlns:a",
        value: declareNamespace ? "http://schemas.openxmlformats.org/drawingml/2006/main" : void 0
      } },
      children: [new BuilderElement({
        name: "a:ext",
        attributes: { uri: {
          key: "uri",
          value: DECORATIVE_EXTENSION_URI
        } },
        children: [new BuilderElement({
          name: "adec:decorative",
          attributes: {
            namespace: {
              key: "xmlns:adec",
              value: "http://schemas.microsoft.com/office/drawing/2017/decorative"
            },
            value: {
              key: "val",
              value: 1
            }
          }
        })]
      })]
    });
    DrawingLink = class {
      constructor(link2) {
        _defineProperty(this, "link", void 0);
        _defineProperty(this, "linkId", uniqueId());
        _defineProperty(this, "addedTo", /* @__PURE__ */ new WeakSet());
        this.link = link2;
      }
      createClick(declareNamespace) {
        return createHyperlinkClick(this.linkId, declareNamespace);
      }
      addRelationship(context) {
        const relationships = context.viewWrapper.Relationships;
        if (this.addedTo.has(relationships)) return;
        this.addedTo.add(relationships);
        relationships.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, TargetModeType.EXTERNAL);
      }
    };
    DocProperties = class extends XmlComponent {
      constructor({ name = "", description, title, id } = {}, { link: link2, decorative } = {}) {
        super("wp:docPr");
        _defineProperty(this, "link", void 0);
        _defineProperty(this, "decorative", void 0);
        const attributes = {
          id: {
            key: "id",
            value: id !== null && id !== void 0 ? id : docPropertiesUniqueNumericId()
          },
          name: {
            key: "name",
            value: name
          }
        };
        if (description) attributes.description = {
          key: "descr",
          value: description
        };
        if (title) attributes.title = {
          key: "title",
          value: title
        };
        this.root.push(new NextAttributeComponent(attributes));
        this.link = link2 === void 0 ? void 0 : new DrawingLink(link2);
        this.decorative = decorative;
      }
      prepForXml(context) {
        if (this.link) {
          this.link.addRelationship(context);
          this.root.push(this.link.createClick(true));
        } else for (let i = context.stack.length - 1; i >= 0; i--) {
          const element = context.stack[i];
          if (!(element instanceof ConcreteHyperlink)) continue;
          this.root.push(element.createDrawingClick(context, true));
          break;
        }
        if (this.decorative) this.root.push(createDecorativeExtensionList(true));
        const result = super.prepForXml(context);
        this.root.splice(1);
        return result;
      }
    };
    createEffectExtent = ({ top, right, bottom, left }) => new BuilderElement({
      name: "wp:effectExtent",
      attributes: {
        top: {
          key: "t",
          value: top
        },
        right: {
          key: "r",
          value: right
        },
        bottom: {
          key: "b",
          value: bottom
        },
        left: {
          key: "l",
          value: left
        }
      }
    });
    MAX_EXTENT = 2147483647;
    EMUS_PER_PIXEL$1 = 9525;
    checkExtent = (dimension, value) => {
      if (value !== void 0 && value > MAX_EXTENT) throw new Error(`Invalid drawing ${dimension} ${value} EMUs (${Math.round(value / EMUS_PER_PIXEL$1)} pixels). Word won't open a drawing with a ${dimension} over ${MAX_EXTENT} EMUs (${Math.floor(MAX_EXTENT / EMUS_PER_PIXEL$1)} pixels). Sizes such as an ImageRun's transformation are in pixels, not EMUs`);
      return value;
    };
    createExtent = ({ x, y }) => new BuilderElement({
      name: "wp:extent",
      attributes: {
        x: {
          key: "cx",
          value: checkExtent("width", x)
        },
        y: {
          key: "cy",
          value: checkExtent("height", y)
        }
      }
    });
    GraphicFrameLockAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          xmlns: "xmlns:a",
          noChangeAspect: "noChangeAspect"
        });
      }
    };
    GraphicFrameLocks = class extends XmlComponent {
      constructor() {
        super("a:graphicFrameLocks");
        this.root.push(new GraphicFrameLockAttributes({
          xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
          noChangeAspect: 1
        }));
      }
    };
    createGraphicFrameProperties = (lockAspectRatio = true) => new BuilderElement({
      name: "wp:cNvGraphicFramePr",
      children: lockAspectRatio ? [new GraphicFrameLocks()] : []
    });
    AnchorAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          distT: "distT",
          distB: "distB",
          distL: "distL",
          distR: "distR",
          allowOverlap: "allowOverlap",
          behindDoc: "behindDoc",
          layoutInCell: "layoutInCell",
          locked: "locked",
          relativeHeight: "relativeHeight",
          simplePos: "simplePos"
        });
      }
    };
    Anchor = class extends XmlComponent {
      constructor({ mediaData, transform, drawingOptions }) {
        var _drawingOptions$effec;
        super("wp:anchor");
        const floating = _objectSpread2({
          allowOverlap: true,
          behindDocument: false,
          lockAnchor: false,
          layoutInCell: true,
          verticalPosition: {},
          horizontalPosition: {}
        }, drawingOptions.floating);
        this.root.push(new AnchorAttributes({
          distT: floating.margins ? floating.margins.top || 0 : 0,
          distB: floating.margins ? floating.margins.bottom || 0 : 0,
          distL: floating.margins ? floating.margins.left || 0 : 0,
          distR: floating.margins ? floating.margins.right || 0 : 0,
          simplePos: "0",
          allowOverlap: floating.allowOverlap === true ? "1" : "0",
          behindDoc: floating.behindDocument === true ? "1" : "0",
          locked: floating.lockAnchor === true ? "1" : "0",
          layoutInCell: floating.layoutInCell === true ? "1" : "0",
          relativeHeight: floating.zIndex ? floating.zIndex : transform.emus.y
        }));
        this.root.push(createSimplePos());
        this.root.push(createHorizontalPosition(floating.horizontalPosition));
        this.root.push(createVerticalPosition(floating.verticalPosition));
        this.root.push(createExtent({
          x: transform.emus.x,
          y: transform.emus.y
        }));
        this.root.push(createEffectExtent((_drawingOptions$effec = drawingOptions.effectExtent) !== null && _drawingOptions$effec !== void 0 ? _drawingOptions$effec : {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        }));
        if (drawingOptions.floating !== void 0 && drawingOptions.floating.wrap !== void 0) switch (drawingOptions.floating.wrap.type) {
          case TextWrappingType.SQUARE:
            this.root.push(createWrapSquare(drawingOptions.floating.wrap, drawingOptions.floating.margins));
            break;
          case TextWrappingType.TIGHT:
            this.root.push(createWrapTight(drawingOptions.floating.margins, drawingOptions.floating.wrap));
            break;
          case TextWrappingType.THROUGH:
            this.root.push(createWrapThrough(drawingOptions.floating.margins, drawingOptions.floating.wrap));
            break;
          case TextWrappingType.TOP_AND_BOTTOM:
            this.root.push(createWrapTopAndBottom(drawingOptions.floating.margins));
            break;
          case TextWrappingType.NONE:
          default:
            this.root.push(createWrapNone());
        }
        else this.root.push(createWrapNone());
        this.root.push(new DocProperties(drawingOptions.docProperties, {
          link: drawingOptions.link,
          decorative: drawingOptions.decorative
        }));
        this.root.push(createGraphicFrameProperties(mediaData.type !== "graphic" || mediaData.lockAspectRatio !== false));
        this.root.push(new Graphic({
          mediaData,
          transform,
          outline: drawingOptions.outline,
          solidFill: drawingOptions.solidFill,
          crop: drawingOptions.crop
        }));
      }
    };
    createInline = ({ mediaData, transform, docProperties, outline, solidFill, crop, effectExtent, link: link2, decorative }) => {
      var _outline$width, _outline$width2, _outline$width3, _outline$width4;
      return new BuilderElement({
        name: "wp:inline",
        attributes: {
          distanceTop: {
            key: "distT",
            value: 0
          },
          distanceBottom: {
            key: "distB",
            value: 0
          },
          distanceLeft: {
            key: "distL",
            value: 0
          },
          distanceRight: {
            key: "distR",
            value: 0
          }
        },
        children: [
          createExtent({
            x: transform.emus.x,
            y: transform.emus.y
          }),
          createEffectExtent(effectExtent !== null && effectExtent !== void 0 ? effectExtent : outline ? {
            top: ((_outline$width = outline.width) !== null && _outline$width !== void 0 ? _outline$width : 9525) * 2,
            right: ((_outline$width2 = outline.width) !== null && _outline$width2 !== void 0 ? _outline$width2 : 9525) * 2,
            bottom: ((_outline$width3 = outline.width) !== null && _outline$width3 !== void 0 ? _outline$width3 : 9525) * 2,
            left: ((_outline$width4 = outline.width) !== null && _outline$width4 !== void 0 ? _outline$width4 : 9525) * 2
          } : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
          }),
          new DocProperties(docProperties, {
            link: link2,
            decorative
          }),
          createGraphicFrameProperties(mediaData.type !== "graphic" || mediaData.lockAspectRatio !== false),
          new Graphic({
            mediaData,
            transform,
            outline,
            solidFill,
            crop
          })
        ]
      });
    };
    Drawing = class extends XmlComponent {
      constructor(imageData, drawingOptions = {}) {
        super("w:drawing");
        if (!drawingOptions.floating) this.root.push(createInline({
          mediaData: imageData,
          transform: imageData.transformation,
          docProperties: drawingOptions.docProperties,
          outline: drawingOptions.outline,
          solidFill: drawingOptions.solidFill,
          crop: drawingOptions.crop,
          effectExtent: drawingOptions.effectExtent,
          link: drawingOptions.link,
          decorative: drawingOptions.decorative
        }));
        else this.root.push(new Anchor({
          mediaData: imageData,
          transform: imageData.transformation,
          drawingOptions
        }));
      }
    };
    convertDataURIToBinary = (dataURI) => {
      const base64Index = dataURI.indexOf(";base64,");
      const base64IndexWithOffset = base64Index === -1 ? 0 : base64Index + 8;
      return new Uint8Array(atob(dataURI.substring(base64IndexWithOffset)).split("").map((c) => c.charCodeAt(0)));
    };
    standardizeData = (data) => typeof data === "string" ? convertDataURIToBinary(data) : data;
    SIGNATURES = [
      ["png", [
        137,
        80,
        78,
        71,
        13,
        10,
        26,
        10
      ]],
      ["jpg", [
        255,
        216,
        255
      ]],
      ["gif", [
        71,
        73,
        70,
        56,
        55,
        97
      ]],
      ["gif", [
        71,
        73,
        70,
        56,
        57,
        97
      ]],
      ["bmp", [66, 77]]
    ];
    imageTypeOf = ({ type, data }, name) => {
      if (type !== void 0) return type;
      const standardized = standardizeData(data);
      const bytes = ArrayBuffer.isView(standardized) ? new Uint8Array(standardized.buffer, standardized.byteOffset, standardized.byteLength) : new Uint8Array(standardized);
      const signature = SIGNATURES.find(([, start]) => start.every((byte, index) => bytes[index] === byte));
      if (signature === void 0) throw new Error(`${name}: type isn't given, and data isn't a PNG, JPEG, GIF or BMP file to read it from. Give its type`);
      return signature[0];
    };
    createImageData = (options, key) => ({
      data: standardizeData(options.data),
      fileName: key,
      transformation: {
        pixels: {
          x: Math.round(options.transformation.width),
          y: Math.round(options.transformation.height)
        },
        emus: {
          x: Math.round(options.transformation.width * 9525),
          y: Math.round(options.transformation.height * 9525)
        },
        flip: options.transformation.flip,
        rotation: options.transformation.rotation ? options.transformation.rotation * 6e4 : void 0
      }
    });
    createRegularImageData = (options, transformation, name) => {
      const type = imageTypeOf(options, name);
      return _objectSpread2({ type }, createImageData(_objectSpread2(_objectSpread2({}, options), {}, { transformation }), `${hashedId(options.data)}.${type}`));
    };
    createDeletion = ({ id, author, date }, run2) => new BuilderElement({
      name: "w:del",
      attributes: {
        id: {
          key: "w:id",
          value: id
        },
        author: {
          key: "w:author",
          value: author
        },
        date: {
          key: "w:date",
          value: date
        }
      },
      children: [run2]
    });
    ImageRun = class extends XmlComponent {
      constructor(options) {
        var _options$insertion;
        const imageData = options.type === "svg" ? _objectSpread2(_objectSpread2({ type: options.type }, createImageData(options, `${hashedId(options.data)}.svg`)), {}, { fallback: createRegularImageData(options.fallback, options.transformation, "ImageRun fallback") }) : createRegularImageData(options, options.transformation, "ImageRun");
        const drawing = new Drawing(imageData, {
          floating: options.floating,
          docProperties: options.altText,
          outline: options.outline,
          solidFill: options.solidFill,
          crop: options.crop,
          link: options.link,
          decorative: options.decorative
        });
        const properties = new RunProperties(options.run);
        const revision = (_options$insertion = options.insertion) !== null && _options$insertion !== void 0 ? _options$insertion : options.deletion;
        const rootName = options.insertion ? "w:ins" : options.deletion ? "w:del" : "w:r";
        super(rootName);
        _defineProperty(this, "imageData", void 0);
        if (revision) {
          this.root.push(new ChangeAttributes({
            id: revision.id,
            author: revision.author,
            date: revision.date
          }));
          const run2 = new BuilderElement({
            name: "w:r",
            children: [properties, drawing]
          });
          this.addChildElement(options.insertion && options.deletion ? createDeletion(options.deletion, run2) : run2);
        } else {
          this.root.push(properties);
          this.root.push(drawing);
        }
        this.imageData = imageData;
      }
      prepForXml(context) {
        context.file.Media.addImage(this.imageData.fileName, this.imageData);
        if (this.imageData.type === "svg") context.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback);
        return super.prepForXml(context);
      }
    };
    LARGEST_ROMAN = 32767;
    LARGEST_LETTERS = 780;
    ROMAN = [
      [1e3, "M"],
      [900, "CM"],
      [500, "D"],
      [400, "CD"],
      [100, "C"],
      [90, "XC"],
      [50, "L"],
      [40, "XL"],
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];
    roman = (value) => value <= LARGEST_ROMAN ? ROMAN.reduce(({ rest, text: text2 }, [amount, numeral]) => ({
      rest: rest % amount,
      text: text2 + numeral.repeat(Math.floor(rest / amount))
    }), {
      rest: value,
      text: ""
    }).text : void 0;
    letters = (value) => value === 0 ? "" : value <= LARGEST_LETTERS ? String.fromCharCode(65 + (value - 1) % 26).repeat(Math.ceil(value / 26)) : void 0;
    ordinal = (value) => {
      var _ref;
      return `${value}${value % 100 >= 11 && value % 100 <= 13 ? "th" : (_ref = [
        "th",
        "st",
        "nd",
        "rd"
      ][value % 10]) !== null && _ref !== void 0 ? _ref : "th"}`;
    };
    numberWriterOf = (format2) => {
      const small = format2.charAt(0) !== format2.charAt(0).toUpperCase();
      const inCase = (write2) => (value) => {
        var _write;
        return small ? (_write = write2(value)) === null || _write === void 0 ? void 0 : _write.toLowerCase() : write2(value);
      };
      switch (format2.toLowerCase()) {
        case "arabic":
          return String;
        case "roman":
          return inCase(roman);
        case "alphabetic":
          return inCase(letters);
        case "ordinal":
          return (value) => value > 0 ? ordinal(value) : void 0;
        case "arabicdash":
          return (value) => `- ${value} -`;
        default:
          return;
      }
    };
    PLAIN_FORMATS = /* @__PURE__ */ new Set([
      "mergeformat",
      "charformat",
      "mergeformatinet"
    ]);
    CASE_FORMATS = /* @__PURE__ */ new Set([
      "upper",
      "lower",
      "firstcap",
      "caps"
    ]);
    isNumberPicture = (picture) => /^[#0,]*[#0][#0,]*$/.test(picture);
    inNumberPicture = (value, picture) => {
      const zeros = [...picture].filter((character) => character === "0").length;
      const places = zeros + [...picture].filter((character) => character === "#").length;
      const digits = String(value).padStart(zeros, "0");
      if (digits.length < places || zeros === 0 && value === 0) return;
      return picture.includes(",") ? digits.replace(/\B(?=(\d{3})+$)/g, ",") : digits;
    };
    inCapitals = (text2, capitals) => {
      switch (capitals) {
        case "upper":
          return text2.toUpperCase();
        case "lower":
          return text2.toLowerCase();
        case "firstcap":
          return text2.charAt(0).toUpperCase() + text2.slice(1);
        default:
          return text2;
      }
    };
    numberFieldOf = (instruction) => {
      var _match;
      const field = new RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is").exec(instruction);
      const reference2 = (field === null || field === void 0 ? void 0 : field[1].toUpperCase()) === "PAGEREF" ? new RegExp('^\\s*("?)([^\\s"\\\\]+)\\1(.*)$', "s").exec(field[2]) : void 0;
      if (!field || field[1].toUpperCase() === "PAGEREF" && !reference2) return;
      const parts = (_match = (reference2 ? reference2[3] : field[2]).match(/"[^"]*"|\S+/g)) !== null && _match !== void 0 ? _match : [];
      let numberFormat;
      let picture;
      const capitals = [];
      let relative = false;
      let written = true;
      for (let index = 0; index < parts.length; index++) {
        const part = parts[index];
        const argument = () => {
          var _parts$index;
          return (part.length > 2 ? part.slice(2) : (_parts$index = parts[++index]) !== null && _parts$index !== void 0 ? _parts$index : "").replace(/^"(.*)"$/, "$1");
        };
        if (/^\\p$/i.test(part)) relative = true;
        else if (part.startsWith("\\#")) {
          var _picture;
          const value = argument();
          written && (written = picture === void 0 && isNumberPicture(value));
          (_picture = picture) !== null && _picture !== void 0 || (picture = value);
        } else if (part.startsWith("\\*")) {
          const name = argument();
          const lower = name.toLowerCase();
          if (CASE_FORMATS.has(lower)) capitals.push(lower);
          else if (name !== "" && !PLAIN_FORMATS.has(lower)) {
            var _numberFormat;
            written && (written = numberFormat === void 0 && numberWriterOf(name) !== void 0);
            (_numberFormat = numberFormat) !== null && _numberFormat !== void 0 || (numberFormat = name);
          }
        }
      }
      const own = _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({}, numberFormat === void 0 ? {} : { numberFormat }), picture === void 0 ? {} : { picture }), capitals.length === 0 ? {} : { capitals: capitals[0] }), {}, { written: written && capitals.length <= 1 && capitals[0] !== "caps" && (numberFormat === void 0 || picture === void 0) });
      return reference2 ? _objectSpread2({
        type: "pageReference",
        bookmark: reference2[2],
        relative
      }, own) : _objectSpread2({
        type: "pageCount",
        scope: field[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
      }, own);
    };
    prefixesPageNumbers = (instruction) => new RegExp("^\\s*TOC\\b.*\\\\s\\b", "is").test(instruction);
    resultFrom = (instruction, { enclosing, within, inTextBox }, { estimate, sectionPageCount, blank, relativeTo }) => {
      const field = numberFieldOf(instruction);
      if (field === void 0) return;
      const { bookmarks, pageCount, bookmarkPageNumbers } = estimate;
      const { numberFormat, picture, capitals, written } = field;
      const writesNumber = numberFormat !== void 0 || picture !== void 0;
      const inFormat = (value) => value === void 0 ? void 0 : picture === void 0 ? numberWriterOf(numberFormat !== null && numberFormat !== void 0 ? numberFormat : "arabic")(value) : inNumberPicture(value, picture);
      const position = field.type === "pageReference" && field.relative && within === "counted" && !inTextBox ? relativeTo === null || relativeTo === void 0 ? void 0 : relativeTo(field.bookmark) : void 0;
      let result;
      if (!written) result = void 0;
      else if (field.type === "pageCount") result = inFormat(field.scope === "document" ? pageCount : sectionPageCount);
      else if (enclosing.some(prefixesPageNumbers)) result = void 0;
      else if (writesNumber) result = inFormat(bookmarkPageNumbers === null || bookmarkPageNumbers === void 0 ? void 0 : bookmarkPageNumbers.get(field.bookmark));
      else result = field.relative ? position : bookmarks.get(field.bookmark);
      return result === void 0 ? blank ? "" : void 0 : inCapitals(result, capitals);
    };
    placeIn = (name, within) => name === "mc:Fallback" || within === "fallback" ? "fallback" : name === "w:del" || name === "w:moveFrom" ? "deleted" : within;
    fillFields = (tree, elements, open, filling, within = "counted", inTextBox = false) => {
      for (let index = 0; index < elements.length; index++) {
        const element = elements[index];
        const name = tree.nameOf(element);
        if (name === void 0) continue;
        const current = open[open.length - 1];
        if (name === "w:fldChar") {
          const type = tree.attributeOf(element, "w:fldCharType");
          if (type === "begin") open.push({
            begin: element,
            instruction: "",
            inResult: false
          });
          else if (type === "separate" && current) {
            tree.writeClean(current.begin, current.instruction);
            current.inResult = true;
            current.result = filling.resultOf(current.instruction, {
              within,
              enclosing: open.slice(0, -1).map((field) => field.instruction),
              inTextBox
            });
            if (current.result !== void 0) {
              elements.splice(index + 1, 0, tree.textElement(current.result));
              index++;
            }
          } else if (type === "end") open.pop();
        } else if (name === "w:instrText" && current && !current.inResult) current.instruction += tree.textOf(element);
        else if ((name === "w:t" || name === "w:tab" || name === "w:br" || name === "w:cr") && (current === null || current === void 0 ? void 0 : current.result) !== void 0) {
          elements.splice(index, 1);
          index--;
        } else if (name === "w:fldSimple") {
          const result = filling.resultOf(String(tree.attributeOf(element, "w:instr")), {
            within,
            enclosing: open.map((field) => field.instruction),
            inTextBox
          });
          if (result === void 0) {
            var _tree$contentOf;
            fillFields(tree, (_tree$contentOf = tree.contentOf(element)) !== null && _tree$contentOf !== void 0 ? _tree$contentOf : [], [], filling, within, inTextBox);
          } else tree.setSimpleFieldResult(element, result);
        } else {
          var _tree$contentOf2;
          if (name === "w:p") {
            var _filling$beforeParagr;
            (_filling$beforeParagr = filling.beforeParagraph) === null || _filling$beforeParagr === void 0 || _filling$beforeParagr.call(filling, element);
          }
          fillFields(tree, (_tree$contentOf2 = tree.contentOf(element)) !== null && _tree$contentOf2 !== void 0 ? _tree$contentOf2 : [], open, filling, placeIn(name, within), inTextBox || name === "w:txbxContent");
          if (name === "w:p") filling.afterParagraph(element);
        }
      }
    };
    sectionPropertiesIn = (tree, elements) => elements.flatMap((element) => {
      var _tree$contentOf3;
      const name = tree.nameOf(element);
      if (name === void 0) return [];
      return name === "w:sectPr" ? [element] : sectionPropertiesIn(tree, (_tree$contentOf3 = tree.contentOf(element)) !== null && _tree$contentOf3 !== void 0 ? _tree$contentOf3 : []);
    });
    endsSection = (tree, paragraph2) => {
      var _tree$contentOf4;
      return ((_tree$contentOf4 = tree.contentOf(paragraph2)) !== null && _tree$contentOf4 !== void 0 ? _tree$contentOf4 : []).some((child2) => {
        var _tree$contentOf5;
        return tree.nameOf(child2) === "w:pPr" && ((_tree$contentOf5 = tree.contentOf(child2)) !== null && _tree$contentOf5 !== void 0 ? _tree$contentOf5 : []).some((part) => tree.nameOf(part) === "w:sectPr");
      });
    };
    partPageCountsOf = (tree, body, sectionPageCounts) => {
      const countsOfParts = sectionPropertiesIn(tree, [body]).reduce((all, properties) => {
        var _tree$contentOf6, _all;
        const references = ((_tree$contentOf6 = tree.contentOf(properties)) !== null && _tree$contentOf6 !== void 0 ? _tree$contentOf6 : []).flatMap((child2) => {
          const name = tree.nameOf(child2);
          return name === "w:headerReference" || name === "w:footerReference" ? [[`${name} ${String(tree.attributeOf(child2, "w:type"))}`, String(tree.attributeOf(child2, "r:id"))]] : [];
        });
        return [...all, new Map([...(_all = all[all.length - 1]) !== null && _all !== void 0 ? _all : [], ...references])];
      }, []).reduce((counts, parts, section) => {
        for (const id of parts.values()) {
          var _counts$get;
          counts.set(id, [...(_counts$get = counts.get(id)) !== null && _counts$get !== void 0 ? _counts$get : [], sectionPageCounts[section]]);
        }
        return counts;
      }, /* @__PURE__ */ new Map());
      return new Map([...countsOfParts].flatMap(([id, [first, ...rest]]) => first !== void 0 && rest.every((count) => count === first) ? [[id, first]] : []));
    };
    fillBodyFields = (tree, body, estimate, { blank }) => {
      const { sectionPageCounts = [], relativePositions } = estimate;
      let section = 0;
      const relativeCounts = /* @__PURE__ */ new Map();
      const relativeTo = (bookmark2) => {
        var _relativeCounts$get, _relativePositions$ge;
        const count = (_relativeCounts$get = relativeCounts.get(bookmark2)) !== null && _relativeCounts$get !== void 0 ? _relativeCounts$get : 0;
        relativeCounts.set(bookmark2, count + 1);
        return relativePositions === null || relativePositions === void 0 || (_relativePositions$ge = relativePositions.get(bookmark2)) === null || _relativePositions$ge === void 0 ? void 0 : _relativePositions$ge[count];
      };
      fillFields(tree, [body], [], {
        resultOf: (instruction, place) => resultFrom(instruction, place, {
          estimate,
          sectionPageCount: sectionPageCounts[section],
          blank,
          relativeTo
        }),
        afterParagraph: (paragraph2) => {
          section += endsSection(tree, paragraph2) ? 1 : 0;
        }
      });
      return partPageCountsOf(tree, body, sectionPageCounts);
    };
    fillPartFields = (tree, part, estimate, { blank, sectionPageCount, notes = false }) => {
      const onPage = (bookmark2) => {
        const page = estimate.bookmarks.get(bookmark2);
        return page === void 0 ? void 0 : `on page ${page}`;
      };
      fillFields(tree, [part], [], {
        resultOf: (instruction, place) => resultFrom(instruction, place, _objectSpread2({
          estimate,
          sectionPageCount,
          blank
        }, notes ? { relativeTo: onPage } : {})),
        afterParagraph: () => void 0
      });
    };
    fillSequenceFields = (tree, body, { beforeParagraph, resultOf }) => fillFields(tree, [body], [], {
      resultOf: (instruction, { within }) => resultOf(instruction, within),
      beforeParagraph,
      afterParagraph: () => void 0
    });
    FieldInstruction = class extends XmlComponent {
      constructor(properties = {}) {
        super("w:instrText");
        _defineProperty(this, "properties", void 0);
        this.properties = properties;
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        let instruction = "TOC";
        if (this.properties.captionLabel) instruction = `${instruction} \\a "${this.properties.captionLabel}"`;
        if (this.properties.entriesFromBookmark) instruction = `${instruction} \\b "${this.properties.entriesFromBookmark}"`;
        if (this.properties.captionLabelIncludingNumbers) instruction = `${instruction} \\c "${this.properties.captionLabelIncludingNumbers}"`;
        if (this.properties.sequenceAndPageNumbersSeparator) instruction = `${instruction} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`;
        if (this.properties.tcFieldIdentifier) instruction = `${instruction} \\f "${this.properties.tcFieldIdentifier}"`;
        if (this.properties.hyperlink) instruction = `${instruction} \\h`;
        if (this.properties.tcFieldLevelRange) instruction = `${instruction} \\l "${this.properties.tcFieldLevelRange}"`;
        if (this.properties.pageNumbersEntryLevelsRange) instruction = `${instruction} \\n "${this.properties.pageNumbersEntryLevelsRange}"`;
        if (this.properties.headingStyleRange) instruction = `${instruction} \\o "${this.properties.headingStyleRange}"`;
        if (this.properties.entryAndPageNumberSeparator) instruction = `${instruction} \\p "${this.properties.entryAndPageNumberSeparator}"`;
        if (this.properties.seqFieldIdentifierForPrefix) instruction = `${instruction} \\s "${this.properties.seqFieldIdentifierForPrefix}"`;
        if (this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
          const styles = this.properties.stylesWithLevels.map((sl) => `${sl.styleName},${sl.level}`).join(",");
          instruction = `${instruction} \\t "${styles}"`;
        }
        if (this.properties.useAppliedParagraphOutlineLevel) instruction = `${instruction} \\u`;
        if (this.properties.preserveTabInEntries) instruction = `${instruction} \\w`;
        if (this.properties.preserveNewLineInEntries) instruction = `${instruction} \\x`;
        if (this.properties.hideTabAndPageNumbersInWebView) instruction = `${instruction} \\z`;
        this.root.push(instruction);
      }
    };
    StructuredDocumentTagContent = class extends XmlComponent {
      constructor() {
        super("w:sdtContent");
      }
    };
    beginOf = (beginDirty) => beginDirty === void 0 ? createBeginDirtyWithoutPageNumbers() : createBegin(beginDirty);
    writtenTables = /* @__PURE__ */ new WeakMap();
    HeadingBookmarkIds = class {
      constructor() {
        _defineProperty(this, "ids", []);
      }
      get(index) {
        var _this$ids, _this$ids$index;
        (_this$ids$index = (_this$ids = this.ids)[index]) !== null && _this$ids$index !== void 0 || (_this$ids[index] = bookmarkUniqueNumericId());
        return this.ids[index];
      }
    };
    nameOf$4 = (element) => typeof element === "object" && element !== null ? Object.keys(element)[0] : void 0;
    childrenOf$1 = (element) => {
      const name = nameOf$4(element);
      const content = name === void 0 ? void 0 : element[name];
      return Array.isArray(content) ? content : content === void 0 ? [] : [content];
    };
    childOf$2 = (element, name) => childrenOf$1(element).find((child2) => nameOf$4(child2) === name);
    attributeOf = (element, attribute3) => {
      var _childOf;
      return (_childOf = childOf$2(element, "_attr")) === null || _childOf === void 0 || (_childOf = _childOf._attr) === null || _childOf === void 0 ? void 0 : _childOf[attribute3];
    };
    numberAttributeOf = (element, attribute3) => {
      const value = attributeOf(element, attribute3);
      return value === void 0 ? void 0 : Number(value);
    };
    BLOCK_CONTAINERS = /* @__PURE__ */ new Set([
      "w:tbl",
      "w:tr",
      "w:tc",
      "w:sdt",
      "w:sdtContent",
      "w:customXml"
    ]);
    blocksOf = (elements) => elements.flatMap((element) => {
      const name = nameOf$4(element);
      if (name === "w:p" || writtenTables.has(element)) return [element];
      return name !== void 0 && BLOCK_CONTAINERS.has(name) ? blocksOf(childrenOf$1(element)) : [];
    });
    TEXT_CONTAINERS = /* @__PURE__ */ new Set([
      "w:r",
      "w:hyperlink",
      "w:ins",
      "w:moveTo",
      "w:smartTag",
      "w:customXml",
      "w:sdt",
      "w:sdtContent",
      "w:fldSimple",
      "w:dir",
      "w:bdo"
    ]);
    textOfRunContent = (element) => {
      switch (nameOf$4(element)) {
        case "w:t":
          return childrenOf$1(element).filter((child2) => typeof child2 === "string").join("");
        case "w:tab":
          return "	";
        case "w:br":
          return [void 0, "textWrapping"].includes(attributeOf(element, "w:type")) ? "\n" : "";
        case "w:cr":
          return "\n";
        case "w:noBreakHyphen":
          return "-";
        default:
          return "";
      }
    };
    textOf$1 = (paragraph2) => {
      const fields = [];
      const read = (element) => {
        const name = nameOf$4(element);
        if (name !== void 0 && TEXT_CONTAINERS.has(name)) return childrenOf$1(element).map(read).join("");
        if (name === "w:fldChar") {
          const type = attributeOf(element, "w:fldCharType");
          if (type === "begin") fields.push(false);
          else if (type === "separate") fields[fields.length - 1] = true;
          else fields.pop();
          return "";
        }
        return fields.every(Boolean) ? textOfRunContent(element) : "";
      };
      return childrenOf$1(paragraph2).map(read).join("");
    };
    bookmarkMarksOf = (element) => {
      const name = nameOf$4(element);
      if (name === "w:bookmarkStart") return [{
        start: true,
        id: attributeOf(element, "w:id"),
        name: attributeOf(element, "w:name")
      }];
      if (name === "w:bookmarkEnd") return [{
        start: false,
        id: attributeOf(element, "w:id")
      }];
      return name === void 0 || name === "_attr" ? [] : childrenOf$1(element).flatMap(bookmarkMarksOf);
    };
    bookmarksOf = (paragraphs) => {
      const open = /* @__PURE__ */ new Map();
      return paragraphs.map((paragraph2) => {
        const marks = bookmarkMarksOf(paragraph2);
        const names = /* @__PURE__ */ new Set([...open.values(), ...marks.flatMap((mark) => mark.start ? [mark.name] : [])]);
        for (const mark of marks) if (mark.start) open.set(mark.id, mark.name);
        else open.delete(mark.id);
        return names;
      });
    };
    paragraphDetailsOf = (paragraphs, followBookmarks) => {
      const bookmarks = followBookmarks ? bookmarksOf(paragraphs) : [];
      return paragraphs.map((element, index) => {
        var _bookmarks$index;
        const properties = childOf$2(element, "w:pPr");
        return {
          element,
          styleId: attributeOf(childOf$2(properties, "w:pStyle"), "w:val"),
          outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val"),
          text: textOf$1(element),
          bookmarks: (_bookmarks$index = bookmarks[index]) !== null && _bookmarks$index !== void 0 ? _bookmarks$index : /* @__PURE__ */ new Set()
        };
      });
    };
    stylesOf = (context) => {
      var _context$file;
      const styles = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Styles) === null || _context$file === void 0 ? void 0 : _context$file.prepForXml(context);
      return new Map(childrenOf$1(styles).filter((style) => nameOf$4(style) === "w:style" && ["paragraph", void 0].includes(attributeOf(style, "w:type"))).map((style) => [attributeOf(style, "w:styleId"), {
        name: attributeOf(childOf$2(style, "w:name"), "w:val"),
        basedOn: attributeOf(childOf$2(style, "w:basedOn"), "w:val"),
        outlineLevel: numberAttributeOf(childOf$2(childOf$2(style, "w:pPr"), "w:outlineLvl"), "w:val")
      }]));
    };
    parseRange2 = (range) => {
      const match2 = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(range);
      return match2 ? [Number(match2[1]), Number(match2[2])] : void 0;
    };
    isWithin = (level, [from, to]) => level >= from && level <= to;
    headingLevelOf = (styleId, styles) => {
      var _styles$get$name, _styles$get;
      if (styleId === void 0) return;
      const match2 = /^heading ?([1-9])$/i.exec((_styles$get$name = (_styles$get = styles.get(styleId)) === null || _styles$get === void 0 ? void 0 : _styles$get.name) !== null && _styles$get$name !== void 0 ? _styles$get$name : styleId);
      return match2 ? Number(match2[1]) : void 0;
    };
    styleOutlineLevelOf = (styleId, styles, depth = 0) => {
      var _style$outlineLevel;
      if (styleId === void 0 || depth > styles.size) return;
      const style = styles.get(styleId);
      const heading2 = headingLevelOf(styleId, styles);
      return (_style$outlineLevel = style === null || style === void 0 ? void 0 : style.outlineLevel) !== null && _style$outlineLevel !== void 0 ? _style$outlineLevel : heading2 === void 0 ? styleOutlineLevelOf(style === null || style === void 0 ? void 0 : style.basedOn, styles, depth + 1) : heading2 - 1;
    };
    headingLevels = (context) => {
      const styles = stylesOf(context);
      return (paragraph2) => {
        const properties = childOf$2(paragraph2, "w:pPr");
        const styleId = attributeOf(childOf$2(properties, "w:pStyle"), "w:val");
        const heading2 = headingLevelOf(styleId, styles);
        const outlineLevel = outlineLevelOf({
          styleId,
          outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val")
        }, styles);
        const outline = outlineLevel === void 0 || outlineLevel >= 9 ? void 0 : outlineLevel + 1;
        if (heading2 !== void 0 && (outline === void 0 || outline === heading2)) return heading2;
        return outline === void 0 ? void 0 : "unclear";
      };
    };
    outlineLevelOf = (paragraph2, styles) => {
      var _paragraph$outlineLev;
      return (_paragraph$outlineLev = paragraph2.outlineLevel) !== null && _paragraph$outlineLev !== void 0 ? _paragraph$outlineLev : styleOutlineLevelOf(paragraph2.styleId, styles);
    };
    levelIn = (properties, paragraph2, styles) => {
      var _styles$get2;
      const { entriesFromBookmark, headingStyleRange, stylesWithLevels = [], useAppliedParagraphOutlineLevel } = properties;
      if (paragraph2.text.trim() === "" || entriesFromBookmark && !paragraph2.bookmarks.has(entriesFromBookmark)) return;
      const names = [paragraph2.styleId, paragraph2.styleId === void 0 ? void 0 : (_styles$get2 = styles.get(paragraph2.styleId)) === null || _styles$get2 === void 0 ? void 0 : _styles$get2.name].filter((name) => name !== void 0).map((name) => name.toLowerCase());
      const listed = stylesWithLevels.find((style) => names.includes(style.styleName.toLowerCase()));
      if (listed) return listed.level;
      const namesItsEntries = Boolean(headingStyleRange) || stylesWithLevels.length > 0 || Boolean(useAppliedParagraphOutlineLevel) || Boolean(properties.tcFieldIdentifier) || Boolean(properties.tcFieldLevelRange) || Boolean(properties.captionLabel) || Boolean(properties.captionLabelIncludingNumbers);
      const headingRange = headingStyleRange ? parseRange2(headingStyleRange) : namesItsEntries ? void 0 : [1, 9];
      const heading2 = headingLevelOf(paragraph2.styleId, styles);
      if (headingRange && heading2 !== void 0 && isWithin(heading2, headingRange)) return heading2;
      const outlineLevel = useAppliedParagraphOutlineLevel ? outlineLevelOf(paragraph2, styles) : void 0;
      return outlineLevel !== void 0 && isWithin(outlineLevel + 1, headingRange !== null && headingRange !== void 0 ? headingRange : [1, 9]) ? outlineLevel + 1 : void 0;
    };
    titleRunsOf = (title, properties) => {
      const text2 = properties.preserveTabInEntries ? title : title.replace(/\t/g, " ");
      return (properties.preserveNewLineInEntries ? text2.split("\n") : [text2.replace(/\n/g, " ")]).map((line, index) => new TextRun({
        break: index > 0 ? 1 : void 0,
        children: line.split("	").flatMap((part, partIndex) => [...partIndex > 0 ? [new Tab()] : [], ...part === "" ? [] : [part]])
      }));
    };
    numberRunsOf = ({ text: text2, separator }) => separator === "tab" ? [new TextRun(text2), new TextRun({ children: [new Tab()] })] : [new TextRun(`${text2} `)];
    numberTabStopOf = (level, width) => {
      const end = 240 * (level - 1) + width + 240;
      return end <= 1920 ? Math.ceil(end / 240) * 240 : Math.round(end);
    };
    entryStyleOf = (level, styles) => {
      var _find$, _find;
      return (_find$ = (_find = [...styles].find(([, style]) => {
        var _style$name;
        return ((_style$name = style.name) === null || _style$name === void 0 ? void 0 : _style$name.toLowerCase()) === `toc ${level}`;
      })) === null || _find === void 0 ? void 0 : _find[0]) !== null && _find$ !== void 0 ? _find$ : `TOC${level}`;
    };
    contentOf = ({ properties, beginDirty, textWidth, tabLeader }, entries, styles, context) => {
      var _parseRange;
      const withoutPageNumbers = properties.pageNumbersEntryLevelsRange ? (_parseRange = parseRange2(properties.pageNumbersEntryLevelsRange)) !== null && _parseRange !== void 0 ? _parseRange : [1, 9] : void 0;
      const content = new StructuredDocumentTagContent();
      entries.forEach((entry, index) => {
        var _entry$listNumber;
        const hasPageNumber = withoutPageNumbers === void 0 || !isWithin(entry.level, withoutPageNumbers);
        const children = [
          ...entry.listNumber ? numberRunsOf(entry.listNumber) : [],
          ...titleRunsOf(entry.title, properties),
          ...hasPageNumber ? [new TextRun({ children: [properties.entryAndPageNumberSeparator || new Tab()] }), new PageReference(entry.bookmark, { hyperlink: properties.hyperlink })] : []
        ];
        content.addChildElement(new Paragraph({
          style: entryStyleOf(entry.level, styles),
          tabStops: [...((_entry$listNumber = entry.listNumber) === null || _entry$listNumber === void 0 ? void 0 : _entry$listNumber.separator) === "tab" ? [{
            type: "left",
            position: numberTabStopOf(entry.level, entry.listNumber.width)
          }] : [], {
            type: "right",
            position: textWidth,
            leader: tabLeader
          }],
          children: [...index === 0 ? [new Run({ children: [
            beginOf(beginDirty),
            new FieldInstruction(properties),
            createSeparate()
          ] })] : [], ...properties.hyperlink ? [new InternalHyperlink({
            anchor: entry.bookmark,
            children
          })] : children]
        }));
      });
      content.addChildElement(new Paragraph({ children: [new Run({ children: [createEnd()] })] }));
      return content.prepForXml(context);
    };
    bookmark = (paragraph2, name, id, context) => {
      const children = childrenOf$1(paragraph2);
      const start = children.findIndex((child2) => nameOf$4(child2) === "w:pPr") + 1;
      paragraph2["w:p"] = [
        ...children.slice(0, start),
        new BookmarkStart(name, id).prepForXml(context),
        ...children.slice(start),
        new BookmarkEnd(id).prepForXml(context)
      ];
    };
    fillTablesOfContents = (body, context, bookmarkIds, listNumbersOf) => {
      const blocks = blocksOf(childrenOf$1(body));
      const tables = blocks.flatMap((block2) => {
        const options = writtenTables.get(block2);
        return options ? [[block2, options]] : [];
      });
      if (tables.length === 0) return;
      const styles = stylesOf(context);
      const followBookmarks = tables.some(([, { properties }]) => Boolean(properties.entriesFromBookmark));
      const paragraphs = paragraphDetailsOf(blocks.filter((block2) => nameOf$4(block2) === "w:p"), followBookmarks);
      const takenNames = new Set(bookmarkMarksOf(body).flatMap((mark) => mark.start ? [mark.name] : []));
      let place = 0;
      const nextName = () => {
        do
          place++;
        while (takenNames.has(`_Toc${place}`));
        return `_Toc${place}`;
      };
      const headings = paragraphs.map((paragraph2) => ({
        paragraph: paragraph2,
        levels: tables.map(([, { properties }]) => levelIn(properties, paragraph2, styles))
      })).filter(({ levels }) => levels.some((level) => level !== void 0)).map((heading2, index) => _objectSpread2(_objectSpread2({}, heading2), {}, {
        id: bookmarkIds.get(index),
        name: nextName()
      }));
      for (const { paragraph: paragraph2, id, name } of headings) bookmark(paragraph2.element, name, id, context);
      const listNumbers = headings.length > 0 ? listNumbersOf === null || listNumbersOf === void 0 ? void 0 : listNumbersOf(body) : void 0;
      tables.forEach(([table2, options], index) => {
        const entries = headings.flatMap(({ paragraph: paragraph2, levels, name }) => {
          const level = levels[index];
          const listNumber = listNumbers === null || listNumbers === void 0 ? void 0 : listNumbers.get(name);
          return level === void 0 ? [] : [_objectSpread2({
            title: paragraph2.text,
            level,
            bookmark: name
          }, listNumber ? { listNumber } : {})];
        });
        if (entries.length === 0) return;
        table2["w:sdt"] = childrenOf$1(table2).map((child2) => nameOf$4(child2) === "w:sdtContent" ? contentOf(options, entries, styles, context) : child2);
      });
    };
    IDENTIFIER = new RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u");
    sequenceOf = (switches) => {
      var _step, _format;
      let step;
      let hidden = false;
      let format2;
      let caseFormat = false;
      let picture = false;
      for (let index = 0; index < switches.length; index++) {
        var _switches, _next;
        const name = switches[index];
        const argument = (_switches = switches[index + 1]) !== null && _switches !== void 0 ? _switches : "";
        let next;
        if (index === 0 && !name.startsWith("\\")) next = { type: "bookmark" };
        else if (name === "\\c" || name === "\\n") next = { type: name === "\\c" ? "repeat" : "next" };
        else if ((name === "\\r" || name === "\\s") && /^\d+$/.test(argument)) {
          index++;
          next = name === "\\r" ? {
            type: "reset",
            to: Number(argument)
          } : {
            type: "heading",
            level: Number(argument)
          };
        } else if (name === "\\h") hidden = true;
        else if (name === "\\#" && index + 1 < switches.length) {
          index++;
          picture = true;
        } else if (name === "\\*" && index + 1 < switches.length) {
          const value = switches[++index];
          if (CASE_FORMATS.has(value.toLowerCase())) caseFormat = true;
          else if (!PLAIN_FORMATS.has(value.toLowerCase())) {
            if (format2 !== void 0) return;
            format2 = value;
          }
        } else return;
        if (next && step) return;
        step = (_next = next) !== null && _next !== void 0 ? _next : step;
      }
      if ((step === null || step === void 0 ? void 0 : step.type) === "bookmark" && switches.length > 1) return;
      const written = !picture && !(caseFormat && format2 !== void 0 && format2.toLowerCase() !== "arabic");
      return {
        step: (_step = step) !== null && _step !== void 0 ? _step : { type: "next" },
        hidden: hidden && format2 === void 0,
        format: written ? (_format = format2) !== null && _format !== void 0 ? _format : "ARABIC" : ""
      };
    };
    sequenceFieldOf = (instruction) => {
      var _match$1$match;
      const match2 = new RegExp("^\\s*SEQ\\b(.*)$", "is").exec(instruction);
      if (!match2) return;
      const [written, ...switches] = (_match$1$match = match2[1].match(/"[^"]*"|\S+/g)) !== null && _match$1$match !== void 0 ? _match$1$match : [];
      if (written === void 0) return {};
      const identifier = written.replace(/^"(.*)"$/, "$1");
      return IDENTIFIER.test(identifier) ? {
        identifier,
        sequence: sequenceOf(switches)
      } : { identifier };
    };
    isSequenceField = (instruction) => sequenceFieldOf(instruction) !== void 0;
    identifiersIn = (element) => {
      if (typeof element !== "object" || element === null) return [];
      if (Array.isArray(element)) return element.flatMap(identifiersIn);
      return Object.entries(element).flatMap(([name, content]) => {
        return [...(name === "w:instrText" && Array.isArray(content) ? content : name === "_attr" ? [content["w:instr"]] : []).flatMap((instruction) => {
          const field = typeof instruction === "string" ? sequenceFieldOf(instruction) : void 0;
          return (field === null || field === void 0 ? void 0 : field.identifier) === void 0 ? [] : [field.identifier.toLowerCase()];
        }), ...identifiersIn(content)];
      });
    };
    identifiersInCommentsOf = (context) => {
      var _context$file;
      const comments = (_context$file = context.file) === null || _context$file === void 0 ? void 0 : _context$file.Comments;
      if (!comments) return /* @__PURE__ */ new Set();
      const wrapper = {
        View: comments,
        Relationships: comments.Relationships
      };
      return new Set(identifiersIn(comments.prepForXml(_objectSpread2(_objectSpread2({}, context), {}, {
        viewWrapper: wrapper,
        stack: []
      }))));
    };
    sequenceNumbering = (context) => {
      const levelOf = headingLevels(context);
      const numbers = /* @__PURE__ */ new Map();
      const counted = /* @__PURE__ */ new Map();
      const headingsAt = [];
      let unclearAt = -1;
      let paragraph2 = -1;
      let unknown;
      const afterHeading = (key, level) => {
        var _counted$get;
        const headingAt = Math.max(-1, ...headingsAt.slice(1, level + 1).filter((at) => at !== void 0));
        const since = ((_counted$get = counted.get(key)) !== null && _counted$get !== void 0 ? _counted$get : []).filter((field) => field.paragraph >= headingAt);
        const followed = since.every(({ step }) => (step === null || step === void 0 ? void 0 : step.type) === "next" || (step === null || step === void 0 ? void 0 : step.type) === "heading" && step.level === level);
        return unclearAt > headingAt || !followed ? void 0 : since.length + 1;
      };
      return {
        startParagraph: (element) => {
          paragraph2++;
          const level = levelOf(element);
          if (level === "unclear") unclearAt = paragraph2;
          else if (level !== void 0) headingsAt[level] = paragraph2;
        },
        numberOf: (instruction, place) => {
          var _unknown, _counted$get2, _numberWriterOf;
          const { identifier, sequence } = sequenceFieldOf(instruction);
          if (identifier === void 0 || place === "fallback") return;
          (_unknown = unknown) !== null && _unknown !== void 0 || (unknown = identifiersInCommentsOf(context));
          const key = identifier.toLowerCase();
          if ((sequence === null || sequence === void 0 ? void 0 : sequence.step.type) === "bookmark" && place === "counted" && !unknown.has(key)) return;
          const before = numbers.has(key) ? numbers.get(key) : 0;
          const step = unknown.has(key) || place === "deleted" ? void 0 : sequence === null || sequence === void 0 ? void 0 : sequence.step;
          const value = (step === null || step === void 0 ? void 0 : step.type) === "reset" ? step.to : (step === null || step === void 0 ? void 0 : step.type) === "repeat" ? before : (step === null || step === void 0 ? void 0 : step.type) === "heading" ? afterHeading(key, step.level) : (step === null || step === void 0 ? void 0 : step.type) === "next" && before !== void 0 ? before + 1 : void 0;
          numbers.set(key, value);
          counted.set(key, [...(_counted$get2 = counted.get(key)) !== null && _counted$get2 !== void 0 ? _counted$get2 : [], _objectSpread2({ paragraph: paragraph2 }, value === void 0 ? {} : { step })]);
          return value === void 0 || sequence === void 0 ? void 0 : sequence.hidden ? "" : (_numberWriterOf = numberWriterOf(sequence.format)) === null || _numberWriterOf === void 0 ? void 0 : _numberWriterOf(value);
        }
      };
    };
    nameOf$3 = (element) => {
      const name = typeof element === "object" && element !== null && !Array.isArray(element) ? Object.keys(element)[0] : void 0;
      return name === "_attr" ? void 0 : name;
    };
    textElement = (text2) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, text2] });
    FORMATTED = {
      nameOf: nameOf$3,
      contentOf: (element) => {
        const content = element[nameOf$3(element)];
        return Array.isArray(content) ? content : void 0;
      },
      attributeOf: (element, attribute3) => {
        var _holder$_attr;
        const content = element[nameOf$3(element)];
        const holder = Array.isArray(content) ? content.find((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2) : content;
        return holder === null || holder === void 0 || (_holder$_attr = holder._attr) === null || _holder$_attr === void 0 ? void 0 : _holder$_attr[attribute3];
      },
      textOf: (element) => FORMATTED.contentOf(element).filter((part) => typeof part === "string").join(""),
      textElement,
      writeClean: (begin) => {
        if (isDirtyWithoutPageNumbers(begin)) {
          const attributes = begin["w:fldChar"]._attr;
          begin["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(attributes).filter(([key]) => key !== "w:dirty")) };
        }
      },
      setSimpleFieldResult: (element, text2) => {
        const content = element["w:fldSimple"];
        element["w:fldSimple"] = [...(Array.isArray(content) ? content : [content]).filter((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2), { "w:r": [textElement(text2)] }];
      }
    };
    estimates = /* @__PURE__ */ new WeakMap();
    fillSequenceNumbers = (body, context) => {
      const { startParagraph, numberOf } = sequenceNumbering(context);
      fillSequenceFields(FORMATTED, body, {
        beforeParagraph: (paragraph2) => startParagraph(paragraph2),
        resultOf: (instruction, within) => isSequenceField(instruction) ? numberOf(instruction, within) : void 0
      });
    };
    fillPageNumbers = (body, context, estimator) => {
      const estimate = estimator(body, context);
      const partPageCounts = fillBodyFields(FORMATTED, body, estimate, { blank: false });
      if (context.file) estimates.set(context.file, {
        estimate,
        partPageCounts
      });
    };
    fillPartPageNumbers = (part, context, referenceId) => {
      const written = context.file && estimates.get(context.file);
      if (!part || !written) return;
      const sectionPageCount = referenceId === void 0 ? void 0 : written.partPageCounts.get(`rId${referenceId}`);
      const notes = "w:footnotes" in part || "w:endnotes" in part;
      fillPartFields(FORMATTED, part, written.estimate, {
        blank: false,
        sectionPageCount,
        notes
      });
    };
    RelationshipsAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
      }
    };
    Relationships = class Relationships2 extends XmlComponent {
      constructor() {
        super("Relationships");
        this.root.push(new RelationshipsAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
      }
      /**
      * Creates a new relationship to another part in the package.
      *
      * @param id - Unique identifier for this relationship (will be prefixed with "rId")
      * @param type - Relationship type URI (e.g., image, header, hyperlink)
      * @param target - Path to the target part
      * @param targetMode - Optional mode indicating if target is external
      */
      addRelationship(id, type, target, targetMode) {
        this.root.push(createRelationship(`rId${id}`, type, target, targetMode));
      }
      /**
      * Creates a copy of the relationships given. Relationships added to the copy aren't added to them, so the compiler
      * adds the ones it writes for a part, such as to its images, to a copy, and packing a document again doesn't add
      * them a second time.
      *
      * Static, as `IContext` is public and has `Relationships`, so a new instance member would change the public API.
      *
      * @param relationships - The relationships to copy
      */
      static copy(relationships) {
        const copy = new Relationships2();
        copy.root.push(...relationships.root.slice(1));
        return copy;
      }
      /**
      * Gets the count of relationships in this collection.
      * Excludes the attributes element from the count.
      */
      get RelationshipCount() {
        return this.root.length - 1;
      }
    };
    CommentAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "w:id",
          initials: "w:initials",
          author: "w:author",
          date: "w:date"
        });
      }
    };
    RootCommentsAttributes = class extends XmlAttributeComponent {
      constructor(..._args3) {
        super(..._args3);
        _defineProperty(this, "xmlKeys", {
          "xmlns:wpc": "xmlns:wpc",
          "xmlns:cx": "xmlns:cx",
          "xmlns:cx1": "xmlns:cx1",
          "xmlns:cx2": "xmlns:cx2",
          "xmlns:cx3": "xmlns:cx3",
          "xmlns:cx4": "xmlns:cx4",
          "xmlns:cx5": "xmlns:cx5",
          "xmlns:cx6": "xmlns:cx6",
          "xmlns:cx7": "xmlns:cx7",
          "xmlns:cx8": "xmlns:cx8",
          "xmlns:mc": "xmlns:mc",
          "xmlns:aink": "xmlns:aink",
          "xmlns:am3d": "xmlns:am3d",
          "xmlns:o": "xmlns:o",
          "xmlns:r": "xmlns:r",
          "xmlns:m": "xmlns:m",
          "xmlns:v": "xmlns:v",
          "xmlns:wp14": "xmlns:wp14",
          "xmlns:wp": "xmlns:wp",
          "xmlns:w10": "xmlns:w10",
          "xmlns:w": "xmlns:w",
          "xmlns:w14": "xmlns:w14",
          "xmlns:w15": "xmlns:w15",
          "xmlns:w16cex": "xmlns:w16cex",
          "xmlns:w16cid": "xmlns:w16cid",
          "xmlns:w16": "xmlns:w16",
          "xmlns:w16sdtdh": "xmlns:w16sdtdh",
          "xmlns:w16se": "xmlns:w16se",
          "xmlns:wpg": "xmlns:wpg",
          "xmlns:wpi": "xmlns:wpi",
          "xmlns:wne": "xmlns:wne",
          "xmlns:wps": "xmlns:wps",
          "mc:Ignorable": "mc:Ignorable"
        });
      }
    };
    Comment = class extends XmlComponent {
      constructor({ id, initials, author, date = /* @__PURE__ */ new Date(), children }, paraId) {
        super("w:comment");
        _defineProperty(this, "paraId", void 0);
        this.paraId = paraId;
        this.root.push(new CommentAttributes({
          id,
          initials,
          author,
          date: date.toISOString()
        }));
        for (const child2 of children) this.root.push(child2);
      }
      /**
      * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
      * paragraph when threading is active. These attributes link the comment to its
      * corresponding w15:commentEx entry in commentsExtended.xml.
      */
      prepForXml(context) {
        const result = super.prepForXml(context);
        if (!result || !this.paraId) return result;
        const commentChildren = result["w:comment"];
        if (!Array.isArray(commentChildren)) return result;
        for (let i = commentChildren.length - 1; i >= 0; i--) {
          const child2 = commentChildren[i];
          if (child2 && typeof child2 === "object" && "w:p" in child2) {
            const pChildren = child2["w:p"];
            if (Array.isArray(pChildren)) pChildren.unshift({ _attr: {
              "w14:paraId": this.paraId,
              "w14:textId": this.paraId
            } });
            break;
          }
        }
        return result;
      }
    };
    commentIdToParaId = (id) => (id + 1).toString(16).toUpperCase().padStart(8, "0");
    Comments = class extends XmlComponent {
      constructor({ children }) {
        super("w:comments");
        _defineProperty(this, "relationships", void 0);
        _defineProperty(this, "threadData", void 0);
        _defineProperty(this, "commentIdsData", void 0);
        _defineProperty(this, "isEmpty", void 0);
        this.isEmpty = children.length === 0;
        this.root.push(new RootCommentsAttributes({
          "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
          "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
          "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
          "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
          "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
          "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
          "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
          "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
          "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
          "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
          "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
          "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
          "xmlns:o": "urn:schemas-microsoft-com:office:office",
          "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
          "xmlns:v": "urn:schemas-microsoft-com:vml",
          "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          "xmlns:w10": "urn:schemas-microsoft-com:office:word",
          "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
          "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
          "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
          "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
          "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
          "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
          "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
          "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
          "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
          "mc:Ignorable": "w14 w15 wp14"
        }));
        const hasThreading = children.some((child2) => child2.parentId !== void 0);
        const hasDurableIds = children.some((child2) => child2.durableId !== void 0);
        if (hasThreading || hasDurableIds) {
          const idToParaId = new Map(children.map((child2) => [child2.id, commentIdToParaId(child2.id)]));
          for (const child2 of children) this.root.push(new Comment(child2, idToParaId.get(child2.id)));
          if (hasThreading) this.threadData = children.map((child2) => ({
            paraId: idToParaId.get(child2.id),
            parentParaId: child2.parentId !== void 0 ? idToParaId.get(child2.parentId) : void 0,
            done: child2.resolved
          }));
          if (hasDurableIds) this.commentIdsData = children.map((child2) => {
            var _child$durableId;
            return {
              paraId: idToParaId.get(child2.id),
              durableId: (_child$durableId = child2.durableId) !== null && _child$durableId !== void 0 ? _child$durableId : idToParaId.get(child2.id)
            };
          });
        } else for (const child2 of children) this.root.push(new Comment(child2));
        this.relationships = new Relationships();
      }
      get Relationships() {
        return this.relationships;
      }
      /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
      get ThreadData() {
        return this.threadData;
      }
      /** Comment id data for commentsIds.xml, or undefined when no comments carry a durableId. */
      get CommentIdsData() {
        return this.commentIdsData;
      }
      /** Whether there are no comments, in which case the document has no comments.xml part. */
      get IsEmpty() {
        return this.isEmpty;
      }
      /**
      * Formats the comments, with the page numbers worked out for their document written into their fields, when the
      * document's body is written with an estimate of its pages.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        fillPartPageNumbers(xml, context);
        return xml;
      }
    };
    CommentsExtendedAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          "xmlns:wpc": "xmlns:wpc",
          "xmlns:mc": "xmlns:mc",
          "xmlns:w15": "xmlns:w15",
          "mc:Ignorable": "mc:Ignorable"
        });
      }
    };
    CommentExAttributes = class extends XmlAttributeComponent {
      constructor(..._args2) {
        super(..._args2);
        _defineProperty(this, "xmlKeys", {
          paraId: "w15:paraId",
          paraIdParent: "w15:paraIdParent",
          done: "w15:done"
        });
      }
    };
    CommentEx = class extends XmlComponent {
      constructor(options) {
        super("w15:commentEx");
        this.root.push(new CommentExAttributes({
          paraId: options.paraId,
          paraIdParent: options.parentParaId,
          done: options.done !== void 0 ? options.done ? "1" : "0" : void 0
        }));
      }
    };
    CommentsExtended = class extends XmlComponent {
      constructor(threadData) {
        super("w15:commentsEx");
        this.root.push(new CommentsExtendedAttributes({
          "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
          "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
          "mc:Ignorable": "w15"
        }));
        for (const data of threadData) this.root.push(new CommentEx(data));
      }
    };
    CommentIdAttributes = class extends XmlAttributeComponent {
      constructor(..._args3) {
        super(..._args3);
        _defineProperty(this, "xmlKeys", {
          paraId: "w16cid:paraId",
          durableId: "w16cid:durableId"
        });
      }
    };
    CommentId = class extends XmlComponent {
      constructor(options) {
        super("w16cid:commentId");
        this.root.push(new CommentIdAttributes({
          paraId: options.paraId,
          durableId: options.durableId
        }));
      }
    };
    CommentsIdsAttributes = class extends XmlAttributeComponent {
      constructor(..._args4) {
        super(..._args4);
        _defineProperty(this, "xmlKeys", {
          "xmlns:w16cid": "xmlns:w16cid",
          "xmlns:mc": "xmlns:mc",
          "mc:Ignorable": "mc:Ignorable"
        });
      }
    };
    CommentsIds = class extends XmlComponent {
      constructor(commentIdsData) {
        super("w16cid:commentsIds");
        this.root.push(new CommentsIdsAttributes({
          "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
          "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
          "mc:Ignorable": "w16cid"
        }));
        for (const data of commentIdsData) this.root.push(new CommentId(data));
      }
    };
    EndnoteReference = class extends EmptyElement {
      constructor() {
        super("w:endnoteRef");
      }
    };
    Tab = class extends EmptyElement {
      constructor() {
        super("w:tab");
      }
    };
    PageBreakBefore = class extends XmlComponent {
      constructor() {
        super("w:pageBreakBefore");
      }
    };
    LineRuleType = {
      /** Line spacing is at least the specified value */
      AT_LEAST: "atLeast",
      /** Writes `exactly`, which isn't a value the schema allows, so Word ignores it. Use {@link LineRuleType.EXACT} for an exact line height. */
      EXACTLY: "exactly",
      /** Line spacing is exactly the specified value */
      EXACT: "exact",
      /** Line spacing is automatically determined based on content */
      AUTO: "auto"
    };
    createSpacing = ({ after, before, line, lineRule, beforeAutoSpacing, afterAutoSpacing }) => new BuilderElement({
      name: "w:spacing",
      attributes: {
        after: {
          key: "w:after",
          value: after
        },
        before: {
          key: "w:before",
          value: before
        },
        line: {
          key: "w:line",
          value: line
        },
        lineRule: {
          key: "w:lineRule",
          value: lineRule
        },
        beforeAutoSpacing: {
          key: "w:beforeAutospacing",
          value: beforeAutoSpacing
        },
        afterAutoSpacing: {
          key: "w:afterAutospacing",
          value: afterAutoSpacing
        }
      }
    });
    createParagraphStyle = (styleId) => new BuilderElement({
      name: "w:pStyle",
      attributes: { val: {
        key: "w:val",
        value: styleId
      } }
    });
    TabStopType = {
      /** Left-aligned tab stop */
      LEFT: "left",
      /** Right-aligned tab stop */
      RIGHT: "right",
      /** Center-aligned tab stop */
      CENTER: "center",
      /** Bar tab stop - inserts a vertical bar at the position */
      BAR: "bar",
      /** Clears a tab stop at the specified position */
      CLEAR: "clear",
      /** Decimal-aligned tab stop - aligns on decimal point */
      DECIMAL: "decimal",
      /** End-aligned tab stop (right-to-left equivalent) */
      END: "end",
      /** List tab stop for numbered lists */
      NUM: "num",
      /** Start-aligned tab stop (left-to-right equivalent) */
      START: "start"
    };
    createTabStopItem = ({ type, position, leader }) => new BuilderElement({
      name: "w:tab",
      attributes: {
        val: {
          key: "w:val",
          value: type
        },
        pos: {
          key: "w:pos",
          value: signedTwipsMeasureValue(position)
        },
        leader: {
          key: "w:leader",
          value: leader
        }
      }
    });
    createTabStop = (tabDefinitions) => new BuilderElement({
      name: "w:tabs",
      children: tabDefinitions.map((tabDefinition) => createTabStopItem(tabDefinition))
    });
    NumberProperties = class extends XmlComponent {
      constructor(numberId, indentLevel) {
        super("w:numPr");
        this.root.push(new IndentLevel(indentLevel));
        this.root.push(new NumberId(numberId));
      }
    };
    IndentLevel = class extends XmlComponent {
      constructor(level) {
        super("w:ilvl");
        if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
        this.root.push(new Attributes({ val: level }));
      }
    };
    NumberId = class extends XmlComponent {
      constructor(id) {
        super("w:numId");
        this.root.push(new Attributes({ val: typeof id === "string" ? `{${id}}` : id }));
      }
    };
    FileChild = class extends XmlComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(
          this,
          /** Marker property identifying this as a FileChild */
          "fileChild",
          Symbol()
        );
      }
    };
    HyperlinkAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "r:id",
          history: "w:history",
          anchor: "w:anchor"
        });
      }
    };
    ConcreteHyperlink = class extends XmlComponent {
      /**
      * @param children - Inline content of the hyperlink
      * @param relationshipId - Id of the external relationship, without the rId prefix
      * @param anchor - Bookmark name or external URL fragment
      * @param externalLink - The full address of an external hyperlink, so the relationship id is kept alongside its anchor
      */
      constructor(children, relationshipId, anchor, externalLink) {
        super("w:hyperlink");
        _defineProperty(this, "linkId", void 0);
        _defineProperty(this, "drawingLink", void 0);
        this.linkId = relationshipId;
        this.drawingLink = anchor && externalLink !== void 0 ? new DrawingLink(externalLink) : void 0;
        const attributes = new HyperlinkAttributes({
          history: 1,
          anchor: anchor ? anchor : void 0,
          id: !anchor || externalLink !== void 0 ? `rId${this.linkId}` : void 0
        });
        this.root.push(attributes);
        children.forEach((child2) => {
          this.root.push(child2);
        });
      }
      /**
      * Creates the `a:hlinkClick` of a picture in the hyperlink, which links to the same address.
      *
      * The hyperlink decides which relationship its pictures use, rather than the pictures reading `linkId`, because only it
      * knows whether that relationship has lost the fragment to `w:anchor`. The picture's relationship is added as the
      * picture is written, through the context's relationships, so it lands in the part the picture is in, both when
      * packing and when patching.
      *
      * @param context - The context the picture is written in, whose relationships get the picture's link if it has its own
      * @param declareNamespace - Declares the DrawingML namespace, for elements outside `a:graphic` such as `wp:docPr`
      */
      createDrawingClick(context, declareNamespace) {
        if (!this.drawingLink) return createHyperlinkClick(this.linkId, declareNamespace);
        this.drawingLink.addRelationship(context);
        return this.drawingLink.createClick(declareNamespace);
      }
    };
    InternalHyperlink = class extends ConcreteHyperlink {
      constructor(options) {
        super(options.children, uniqueId(), options.anchor);
      }
    };
    ExternalHyperlink = class extends XmlComponent {
      constructor(options) {
        super("w:externalHyperlink");
        _defineProperty(this, "options", void 0);
        this.options = options;
      }
    };
    BookmarkStartAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "w:id",
          name: "w:name"
        });
      }
    };
    BookmarkEndAttributes = class extends XmlAttributeComponent {
      constructor(..._args2) {
        super(..._args2);
        _defineProperty(this, "xmlKeys", { id: "w:id" });
      }
    };
    Bookmark = class Bookmark2 {
      constructor(options) {
        _defineProperty(this, "start", void 0);
        _defineProperty(this, "children", void 0);
        _defineProperty(this, "end", void 0);
        const linkId = bookmarkUniqueNumericId();
        this.start = new BookmarkStart(options.id, linkId);
        this.children = options.children;
        this.end = new BookmarkEnd(linkId);
      }
      /**
      * The components written in this bookmark's place: its start, its children and its end. A bookmark in its
      * children is written the same way, so one bookmark can hold another.
      *
      * @internal
      */
      get writtenAs() {
        return [
          this.start,
          ...this.children.flatMap((child2) => child2 instanceof Bookmark2 ? child2.writtenAs : [child2]),
          this.end
        ];
      }
    };
    BookmarkStart = class extends XmlComponent {
      constructor(id, linkId) {
        super("w:bookmarkStart");
        const attributes = new BookmarkStartAttributes({
          name: id,
          id: linkId
        });
        this.root.push(attributes);
      }
    };
    BookmarkEnd = class extends XmlComponent {
      constructor(linkId) {
        super("w:bookmarkEnd");
        const attributes = new BookmarkEndAttributes({ id: linkId });
        this.root.push(attributes);
      }
    };
    createOutlineLevel = (level) => new BuilderElement({
      name: "w:outlineLvl",
      attributes: { val: {
        key: "w:val",
        value: level
      } }
    });
    PageReferenceFieldInstruction = class extends XmlComponent {
      constructor(bookmarkId, options = {}) {
        super("w:instrText");
        this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
        let instruction = `PAGEREF ${bookmarkId}`;
        if (options.hyperlink) instruction = `${instruction} \\h`;
        if (options.useRelativePosition) instruction = `${instruction} \\p`;
        this.root.push(instruction);
      }
    };
    PageReference = class extends Run {
      constructor(bookmarkId, options = {}) {
        super({ children: [
          createBeginDirtyWithoutPageNumbers(),
          new PageReferenceFieldInstruction(bookmarkId, options),
          createSeparate(),
          createEnd()
        ] });
      }
    };
    MAX_ANCHOR_LENGTH = 255;
    externalHyperlinkTarget = (link2) => {
      const index = link2.indexOf("#");
      const fragmentLength = link2.length - index - 1;
      return index > 0 && fragmentLength > 0 && fragmentLength <= MAX_ANCHOR_LENGTH ? {
        target: link2.slice(0, index),
        anchor: link2.slice(index + 1)
      } : { target: link2 };
    };
    listKey = (reference2, instance, restartedListId) => restartedListId === void 0 ? `${reference2}-${instance}` : `${reference2}-restart ${restartedListId}`;
    createFontRelationship = ({ id, fontKey, subsetted }, name) => new BuilderElement({
      name,
      attributes: _objectSpread2({ id: {
        key: "r:id",
        value: id
      } }, fontKey ? { fontKey: {
        key: "w:fontKey",
        value: `{${fontKey.toUpperCase()}}`
      } } : {}),
      children: [...subsetted ? [new OnOffElement("w:subsetted", subsetted)] : []]
    });
    createFont = ({ name, altName, panose1, charset, family, notTrueType, pitch, sig, embedRegular, embedBold, embedItalic, embedBoldItalic }) => new BuilderElement({
      name: "w:font",
      attributes: { name: {
        key: "w:name",
        value: name
      } },
      children: [
        ...altName ? [createStringElement("w:altName", altName)] : [],
        ...panose1 ? [createStringElement("w:panose1", panose1)] : [],
        ...charset ? [createStringElement("w:charset", charset)] : [],
        ...family ? [createStringElement("w:family", family)] : [],
        ...notTrueType ? [new OnOffElement("w:notTrueType", notTrueType)] : [],
        ...pitch ? [createStringElement("w:pitch", pitch)] : [],
        ...sig ? [new BuilderElement({
          name: "w:sig",
          attributes: {
            usb0: {
              key: "w:usb0",
              value: sig.usb0
            },
            usb1: {
              key: "w:usb1",
              value: sig.usb1
            },
            usb2: {
              key: "w:usb2",
              value: sig.usb2
            },
            usb3: {
              key: "w:usb3",
              value: sig.usb3
            },
            csb0: {
              key: "w:csb0",
              value: sig.csb0
            },
            csb1: {
              key: "w:csb1",
              value: sig.csb1
            }
          }
        })] : [],
        ...embedRegular ? [createFontRelationship(embedRegular, "w:embedRegular")] : [],
        ...embedBold ? [createFontRelationship(embedBold, "w:embedBold")] : [],
        ...embedItalic ? [createFontRelationship(embedItalic, "w:embedItalic")] : [],
        ...embedBoldItalic ? [createFontRelationship(embedBoldItalic, "w:embedBoldItalic")] : []
      ]
    });
    createEmbeddedFont = ({ name, characterSet, embedRegular, embedBold, embedItalic, embedBoldItalic }) => createFont({
      name,
      sig: {
        usb0: "E0002AFF",
        usb1: "C000247B",
        usb2: "00000009",
        usb3: "00000000",
        csb0: "000001FF",
        csb1: "00000000"
      },
      charset: characterSet,
      family: "auto",
      pitch: "variable",
      embedRegular,
      embedBold,
      embedItalic,
      embedBoldItalic
    });
    createFontTable = (fonts) => new BuilderElement({
      name: "w:fonts",
      attributes: {
        mc: {
          key: "xmlns:mc",
          value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
        },
        r: {
          key: "xmlns:r",
          value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        },
        w: {
          key: "xmlns:w",
          value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
        },
        w14: {
          key: "xmlns:w14",
          value: "http://schemas.microsoft.com/office/word/2010/wordml"
        },
        w15: {
          key: "xmlns:w15",
          value: "http://schemas.microsoft.com/office/word/2012/wordml"
        },
        w16cex: {
          key: "xmlns:w16cex",
          value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
        },
        w16cid: {
          key: "xmlns:w16cid",
          value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
        },
        w16: {
          key: "xmlns:w16",
          value: "http://schemas.microsoft.com/office/word/2018/wordml"
        },
        w16sdtdh: {
          key: "xmlns:w16sdtdh",
          value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
        },
        w16se: {
          key: "xmlns:w16se",
          value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
        },
        Ignorable: {
          key: "mc:Ignorable",
          value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
        }
      },
      children: fonts.map(createEmbeddedFont)
    });
    FACES = [
      {
        option: "data",
        element: "embedRegular",
        bold: false,
        italic: false
      },
      {
        option: "bold",
        element: "embedBold",
        bold: true,
        italic: false
      },
      {
        option: "italic",
        element: "embedItalic",
        bold: false,
        italic: true
      },
      {
        option: "boldItalic",
        element: "embedBoldItalic",
        bold: true,
        italic: true
      }
    ];
    FontWrapper = class {
      constructor(options) {
        _defineProperty(this, "options", void 0);
        _defineProperty(this, "fontTable", void 0);
        _defineProperty(this, "relationships", void 0);
        _defineProperty(
          this,
          /** @deprecated Use `files`, which has the file and key of each face a font embeds, not only the regular face's key */
          "fontOptionsWithKey",
          []
        );
        _defineProperty(
          this,
          /** The files of the faces the fonts embed, in order: the Nth is `fonts/font<N>.odttf`, with the relationship `rId<N>` */
          "files",
          []
        );
        this.options = options;
        const faces = options.map((font) => FACES.flatMap(({ option, element, bold, italic }) => {
          const data = font[option];
          return data ? [{
            element,
            file: {
              name: font.name,
              data,
              bold,
              italic,
              fontKey: uniqueUuid()
            }
          }] : [];
        }));
        this.files = faces.flatMap((ofFont) => ofFont.map(({ file }) => file));
        this.fontOptionsWithKey = options.map((font, index) => _objectSpread2(_objectSpread2({}, font), {}, { fontKey: faces[index][0].file.fontKey }));
        this.fontTable = createFontTable(options.map((font, index) => _objectSpread2({
          name: font.name,
          characterSet: font.characterSet
        }, Object.fromEntries(faces[index].map(({ element, file }) => [element, {
          id: `rId${this.files.indexOf(file) + 1}`,
          fontKey: file.fontKey
        }])))));
        this.relationships = new Relationships();
        for (let i = 0; i < this.files.length; i++) this.relationships.addRelationship(i + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${i + 1}.odttf`);
      }
      get View() {
        return this.fontTable;
      }
      get Relationships() {
        return this.relationships;
      }
    };
    createWordWrap = () => new BuilderElement({
      name: "w:wordWrap",
      attributes: { val: {
        key: "w:val",
        value: 0
      } }
    });
    createFrameProperties = (options) => {
      var _options$space, _options$space2;
      return new BuilderElement({
        name: "w:framePr",
        attributes: {
          anchorLock: {
            key: "w:anchorLock",
            value: options.anchorLock
          },
          dropCap: {
            key: "w:dropCap",
            value: options.dropCap
          },
          width: {
            key: "w:w",
            value: options.width
          },
          height: {
            key: "w:h",
            value: options.height
          },
          x: {
            key: "w:x",
            value: options.position ? options.position.x : void 0
          },
          y: {
            key: "w:y",
            value: options.position ? options.position.y : void 0
          },
          anchorHorizontal: {
            key: "w:hAnchor",
            value: options.anchor.horizontal
          },
          anchorVertical: {
            key: "w:vAnchor",
            value: options.anchor.vertical
          },
          spaceHorizontal: {
            key: "w:hSpace",
            value: (_options$space = options.space) === null || _options$space === void 0 ? void 0 : _options$space.horizontal
          },
          spaceVertical: {
            key: "w:vSpace",
            value: (_options$space2 = options.space) === null || _options$space2 === void 0 ? void 0 : _options$space2.vertical
          },
          rule: {
            key: "w:hRule",
            value: options.rule
          },
          alignmentX: {
            key: "w:xAlign",
            value: options.alignment ? options.alignment.x : void 0
          },
          alignmentY: {
            key: "w:yAlign",
            value: options.alignment ? options.alignment.y : void 0
          },
          lines: {
            key: "w:lines",
            value: options.lines
          },
          wrap: {
            key: "w:wrap",
            value: options.wrap
          }
        }
      });
    };
    currentRestartedLists = /* @__PURE__ */ new WeakMap();
    restartedListIds = uniqueNumericIdCreator();
    RIGHT_TO_LEFT_ALIGNMENTS = {
      left: "right",
      right: "left"
    };
    ParagraphProperties = class extends IgnoreIfEmptyXmlComponent {
      /**
      * Creates paragraph properties.
      *
      * @param options - The paragraph formatting to emit
      * @param config - Controls how the element is assembled; see {@link IParagraphPropertiesConfig}
      */
      constructor(options, { implicitListParagraphStyle = true, inListOrder = true } = {}) {
        super("w:pPr", options === null || options === void 0 ? void 0 : options.includeIfEmpty);
        _defineProperty(this, "numbering", void 0);
        _defineProperty(
          this,
          /** The paragraph's `w:numPr`, which is written again with its list's id each time the paragraph is written */
          "numberProperties",
          void 0
        );
        if (!options) return this;
        if (options.style) this.push(createParagraphStyle(options.style));
        else if (options.heading) this.push(createParagraphStyle(options.heading));
        else if (implicitListParagraphStyle && (options.bullet || options.numbering && !options.numbering.custom)) this.push(createParagraphStyle("ListParagraph"));
        if (options.keepNext !== void 0) this.push(new OnOffElement("w:keepNext", options.keepNext));
        if (options.keepLines !== void 0) this.push(new OnOffElement("w:keepLines", options.keepLines));
        if (options.pageBreakBefore) this.push(new PageBreakBefore());
        if (options.frame) this.push(createFrameProperties(options.frame));
        if (options.widowControl !== void 0) this.push(new OnOffElement("w:widowControl", options.widowControl));
        if (options.bullet) this.push(new NumberProperties(1, options.bullet.level));
        if (options.numbering) {
          const { reference: list2, instance, level, restart } = options.numbering;
          const reference2 = typeof list2 === "string" ? list2 : list2.reference;
          const numberProperties = new NumberProperties(listKey(reference2, instance !== null && instance !== void 0 ? instance : 0), level);
          this.numbering = {
            reference: reference2,
            level,
            instance,
            restartedListId: restart && inListOrder && instance === void 0 ? restartedListIds() : void 0,
            definition: typeof list2 === "string" ? void 0 : list2
          };
          this.numberProperties = numberProperties;
          this.push(numberProperties);
        } else if (options.numbering === false) this.push(new NumberProperties(0, 0));
        if (options.suppressLineNumbers !== void 0) this.push(new OnOffElement("w:suppressLineNumbers", options.suppressLineNumbers));
        if (options.thematicBreak) this.push(new ThematicBreak(options.border));
        else if (options.border) this.push(new Border(options.border));
        if (options.shading) this.push(createShading(options.shading));
        const tabDefinitions = [
          ...options.rightTabStop !== void 0 ? [{
            type: TabStopType.RIGHT,
            position: options.rightTabStop
          }] : [],
          ...options.tabStops ? options.tabStops : [],
          ...options.leftTabStop !== void 0 ? [{
            type: TabStopType.LEFT,
            position: options.leftTabStop
          }] : []
        ];
        if (tabDefinitions.length > 0) this.push(createTabStop(tabDefinitions));
        if (options.wordWrap) this.push(createWordWrap());
        if (options.overflowPunctuation) this.push(new OnOffElement("w:overflowPunct", options.overflowPunctuation));
        if (options.autoSpaceLatinAndEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDE", options.autoSpaceLatinAndEastAsianText));
        if (options.autoSpaceEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDN", options.autoSpaceEastAsianText));
        if (options.bidirectional !== void 0) this.push(new OnOffElement("w:bidi", options.bidirectional));
        if (options.spacing) this.push(createSpacing(options.spacing));
        if (options.indent) this.push(createIndent(options.indent));
        if (options.contextualSpacing !== void 0) this.push(new OnOffElement("w:contextualSpacing", options.contextualSpacing));
        if (options.alignment) this.push(createAlignment(options.bidirectional && RIGHT_TO_LEFT_ALIGNMENTS[options.alignment] || options.alignment));
        if (options.outlineLevel !== void 0) this.push(createOutlineLevel(options.outlineLevel));
        if (options.run) this.push(new ParagraphRunProperties(options.run));
        if (options.revision) this.push(new ParagraphPropertiesChange(options.revision));
      }
      /**
      * Adds a property element to the paragraph properties.
      *
      * @param item - The XML component to add to the paragraph properties
      */
      push(item) {
        this.root.push(item);
      }
      /**
      * Adds the section properties (`w:sectPr`) of the section this paragraph ends.
      *
      * They go after the paragraph's run properties and before its revision (`w:pPrChange`),
      * the order CT_PPr gives them.
      *
      * @param sectionProperties - The properties of the section the paragraph ends
      */
      addSectionProperties(sectionProperties) {
        const revisionIndex = this.root.findIndex((item) => item instanceof ParagraphPropertiesChange);
        if (revisionIndex === -1) {
          this.root.push(sectionProperties);
          return;
        }
        this.root.splice(revisionIndex, 0, sectionProperties);
      }
      /**
      * Removes the section properties added with {@link addSectionProperties}.
      *
      * @param sectionProperties - The properties of the section to remove
      */
      removeSectionProperties(sectionProperties) {
        const index = this.root.indexOf(sectionProperties);
        if (index !== -1) this.root.splice(index, 1);
      }
      /**
      * Prepares the paragraph properties for XML serialization.
      *
      * This method works out which list instance a numbered paragraph is in, from where it is in its part when it
      * leaves out `instance`, and creates the concrete numbering instance for it before the properties are converted to XML.
      *
      * @param context - The XML context containing document and file information
      * @returns The prepared XML object, or undefined if the component should be ignored
      */
      prepForXml(context) {
        var _this$numbering;
        if (this.numbering) {
          var _this$numbering$resta, _currentRestartedList;
          const { reference: reference2, level, instance = 0, definition } = this.numbering;
          const restartedListId = this.numbering.instance === void 0 ? (_this$numbering$resta = this.numbering.restartedListId) !== null && _this$numbering$resta !== void 0 ? _this$numbering$resta : (_currentRestartedList = currentRestartedLists.get(context)) === null || _currentRestartedList === void 0 ? void 0 : _currentRestartedList.get(reference2) : void 0;
          if (!(context.viewWrapper instanceof FontWrapper)) context.file.Numbering.createConcreteNumberingInstance(reference2, instance, definition, restartedListId);
          const numberProperties = new NumberProperties(listKey(reference2, instance, restartedListId), level);
          this.root.splice(this.root.indexOf(this.numberProperties), 1, numberProperties);
          this.numberProperties = numberProperties;
        }
        const result = super.prepForXml(context);
        if (((_this$numbering = this.numbering) === null || _this$numbering === void 0 ? void 0 : _this$numbering.restartedListId) !== void 0) {
          var _currentRestartedList2;
          currentRestartedLists.set(context, new Map([...(_currentRestartedList2 = currentRestartedLists.get(context)) !== null && _currentRestartedList2 !== void 0 ? _currentRestartedList2 : [], [this.numbering.reference, this.numbering.restartedListId]]));
        }
        return result;
      }
    };
    ParagraphPropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:pPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.root.push(new ParagraphProperties(_objectSpread2(_objectSpread2({}, options), {}, {
          run: void 0,
          includeIfEmpty: true
        }), { inListOrder: false }));
      }
    };
    Paragraph = class Paragraph2 extends FileChild {
      constructor(options) {
        super("w:p");
        _defineProperty(
          this,
          /** The options the paragraph was made with. A paragraph made from a string has it as its `text` */
          "options",
          void 0
        );
        _defineProperty(this, "properties", void 0);
        _defineProperty(this, "alignment", void 0);
        this.options = typeof options === "string" ? { text: options } : options;
        if (typeof options === "string") {
          this.alignment = {};
          this.properties = new ParagraphProperties({});
          this.root.push(this.properties);
          this.root.push(new TextRun(options));
          return this;
        }
        this.alignment = {
          alignment: options.alignment,
          bidirectional: options.bidirectional
        };
        this.properties = new ParagraphProperties(options);
        this.root.push(this.properties);
        if (options.text) this.root.push(new TextRun(options.text));
        if (options.children) for (const child2 of options.children) {
          if (child2 instanceof Bookmark) {
            this.root.push(...child2.writtenAs);
            continue;
          }
          this.root.push(child2);
        }
      }
      prepForXml(context) {
        for (const element of this.root) if (elementOf(element) === "w:externalHyperlink") {
          const index = this.root.indexOf(element);
          const { options } = element;
          const { target, anchor } = externalHyperlinkTarget(options.link);
          const concreteHyperlink = new ConcreteHyperlink(options.children, uniqueId(), anchor, options.link);
          context.viewWrapper.Relationships.addRelationship(concreteHyperlink.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", target, TargetModeType.EXTERNAL);
          this.root[index] = concreteHyperlink;
        }
        return super.prepForXml(context);
      }
      /**
      * Ends a section at this paragraph by adding the section's properties to the paragraph's properties,
      * as Word does with the last paragraph of each section but the last.
      *
      * The body adds them only while it is written and removes them afterwards with
      * {@link removeSectionProperties}, so the same paragraph can be used in other documents.
      *
      * @internal
      * @param sectionProperties - The properties of the section the paragraph ends
      */
      addSectionProperties(sectionProperties) {
        this.properties.addSectionProperties(sectionProperties);
      }
      /**
      * Removes the section properties added with {@link addSectionProperties}.
      *
      * @internal
      * @param sectionProperties - The properties of the section to remove
      */
      removeSectionProperties(sectionProperties) {
        this.properties.removeSectionProperties(sectionProperties);
      }
      /**
      * The paragraph's alignment and direction, which a table gives the empty paragraphs of the cells it adds below a
      * cell merged down rows (`rowSpan`), so that the merged cell is aligned as one.
      *
      * @internal
      */
      get Alignment() {
        return this.alignment;
      }
      /**
      * Makes a new paragraph with the paragraph's options and these, which take the place of its own, such as to indent
      * the paragraphs a parser made. The paragraph itself is left as it is, and the new one has the same children.
      *
      * Each option given replaces the paragraph's whole option: to keep the rest of its spacing, give
      * `spacing: { ...paragraph.options.spacing, before: 240 }`. An option given as `undefined` is removed.
      *
      * @example
      * ```typescript
      * const indented = paragraphs.map((paragraph) => paragraph.with({ indent: { left: 720, right: 720 } }));
      * ```
      */
      with(options) {
        return new Paragraph2(_objectSpread2(_objectSpread2({}, this.options), options));
      }
      addRunToFront(run2) {
        this.root.splice(1, 0, run2);
        return this;
      }
    };
    VerticalAlignTable = {
      TOP: "top",
      CENTER: "center",
      BOTTOM: "bottom"
    };
    VerticalAlignSection = _objectSpread2(_objectSpread2({}, VerticalAlignTable), {}, { BOTH: "both" });
    createVerticalAlign = (value) => new BuilderElement({
      name: "w:vAlign",
      attributes: { verticalAlign: {
        key: "w:val",
        value
      } }
    });
    createColumns = ({ space, count, separate, equalWidth, children }) => new BuilderElement({
      name: "w:cols",
      attributes: {
        space: {
          key: "w:space",
          value: space === void 0 ? void 0 : twipsMeasureValue(space)
        },
        count: {
          key: "w:num",
          value: count === void 0 ? void 0 : decimalNumber(count)
        },
        separate: {
          key: "w:sep",
          value: separate
        },
        equalWidth: {
          key: "w:equalWidth",
          value: equalWidth
        }
      },
      children: !equalWidth && children ? children : void 0
    });
    createDocumentGrid = ({ type, linePitch, charSpace }) => new BuilderElement({
      name: "w:docGrid",
      attributes: {
        type: {
          key: "w:type",
          value: type
        },
        linePitch: {
          key: "w:linePitch",
          value: decimalNumber(linePitch)
        },
        charSpace: {
          key: "w:charSpace",
          value: charSpace ? decimalNumber(charSpace) : void 0
        }
      }
    });
    HeaderFooterReferenceType = {
      /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
      DEFAULT: "default",
      /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
      FIRST: "first",
      /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
      EVEN: "even"
    };
    HeaderFooterType = {
      HEADER: "w:headerReference",
      FOOTER: "w:footerReference"
    };
    createHeaderFooterReference = (type, options) => new BuilderElement({
      name: type,
      attributes: {
        type: {
          key: "w:type",
          value: options.type || HeaderFooterReferenceType.DEFAULT
        },
        id: {
          key: "r:id",
          value: `rId${options.id}`
        }
      }
    });
    createLineNumberType = ({ countBy, start, restart, distance }) => new BuilderElement({
      name: "w:lnNumType",
      attributes: {
        countBy: {
          key: "w:countBy",
          value: countBy === void 0 ? void 0 : decimalNumber(countBy)
        },
        start: {
          key: "w:start",
          value: start === void 0 ? void 0 : decimalNumber(start)
        },
        restart: {
          key: "w:restart",
          value: restart
        },
        distance: {
          key: "w:distance",
          value: distance === void 0 ? void 0 : twipsMeasureValue(distance)
        }
      }
    });
    createNoteProperties = ({ name, position, numberFormat, start, restart }) => new BuilderElement({
      name,
      children: [
        ...position === void 0 ? [] : [new BuilderElement({
          name: "w:pos",
          attributes: { val: {
            key: "w:val",
            value: position
          } }
        })],
        ...numberFormat ? [new BuilderElement({
          name: "w:numFmt",
          attributes: {
            val: {
              key: "w:val",
              value: numberFormat.type
            },
            format: {
              key: "w:format",
              value: numberFormat.format
            }
          }
        })] : [],
        ...start === void 0 ? [] : [new BuilderElement({
          name: "w:numStart",
          attributes: { val: {
            key: "w:val",
            value: decimalNumber(start)
          } }
        })],
        ...restart === void 0 ? [] : [new BuilderElement({
          name: "w:numRestart",
          attributes: { val: {
            key: "w:val",
            value: restart
          } }
        })]
      ]
    });
    createFootnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:footnotePr" }, options));
    createEndnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:endnotePr" }, options));
    PageBordersAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          display: "w:display",
          offsetFrom: "w:offsetFrom",
          zOrder: "w:zOrder"
        });
      }
    };
    PageBorders = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:pgBorders");
        if (!options) return this;
        if (options.pageBorders) this.root.push(new PageBordersAttributes({
          display: options.pageBorders.display,
          offsetFrom: options.pageBorders.offsetFrom,
          zOrder: options.pageBorders.zOrder
        }));
        else this.root.push(new PageBordersAttributes({}));
        if (options.pageBorderTop) this.root.push(createBorderElement("w:top", options.pageBorderTop));
        if (options.pageBorderLeft) this.root.push(createBorderElement("w:left", options.pageBorderLeft));
        if (options.pageBorderBottom) this.root.push(createBorderElement("w:bottom", options.pageBorderBottom));
        if (options.pageBorderRight) this.root.push(createBorderElement("w:right", options.pageBorderRight));
      }
    };
    createPageMargin = (top, right, bottom, left, header, footer, gutter) => new BuilderElement({
      name: "w:pgMar",
      attributes: {
        top: {
          key: "w:top",
          value: signedTwipsMeasureValue(top)
        },
        right: {
          key: "w:right",
          value: twipsMeasureValue(right)
        },
        bottom: {
          key: "w:bottom",
          value: signedTwipsMeasureValue(bottom)
        },
        left: {
          key: "w:left",
          value: twipsMeasureValue(left)
        },
        header: {
          key: "w:header",
          value: twipsMeasureValue(header)
        },
        footer: {
          key: "w:footer",
          value: twipsMeasureValue(footer)
        },
        gutter: {
          key: "w:gutter",
          value: twipsMeasureValue(gutter)
        }
      }
    });
    PageNumberSeparator = {
      /** Hyphen separator (-) */
      HYPHEN: "hyphen",
      /** Period separator (.) */
      PERIOD: "period",
      /** Colon separator (:) */
      COLON: "colon",
      /** Em dash separator (—) */
      EM_DASH: "emDash",
      /** En dash separator (–), written as `enDash` */
      EN_DASH: "endash"
    };
    createPageNumberType = ({ start, formatType, separator, chapterHeadingLevel }) => new BuilderElement({
      name: "w:pgNumType",
      attributes: {
        start: {
          key: "w:start",
          value: start === void 0 ? void 0 : decimalNumber(start)
        },
        formatType: {
          key: "w:fmt",
          value: formatType
        },
        separator: {
          key: "w:chapSep",
          value: separator === PageNumberSeparator.EN_DASH ? "enDash" : separator
        },
        chapterHeadingLevel: {
          key: "w:chapStyle",
          value: chapterHeadingLevel === void 0 ? void 0 : decimalNumber(chapterHeadingLevel)
        }
      }
    });
    PageOrientation = {
      /**
      * ## Portrait Mode
      *
      * Specifies that pages in this section shall be printed in portrait mode.
      */
      PORTRAIT: "portrait",
      /**
      * ## Landscape Mode
      *
      * Specifies that pages in this section shall be printed in landscape mode, which prints the page contents with a 90 degree rotation with respect to the normal page orientation.
      */
      LANDSCAPE: "landscape"
    };
    createPageSize = ({ width, height, orientation, code: code2 }) => {
      const widthTwips = twipsMeasureValue(width);
      const heightTwips = twipsMeasureValue(height);
      return new BuilderElement({
        name: "w:pgSz",
        attributes: {
          width: {
            key: "w:w",
            value: orientation === PageOrientation.LANDSCAPE ? heightTwips : widthTwips
          },
          height: {
            key: "w:h",
            value: orientation === PageOrientation.LANDSCAPE ? widthTwips : heightTwips
          },
          orientation: {
            key: "w:orient",
            value: orientation
          },
          code: {
            key: "w:code",
            value: code2
          }
        }
      });
    };
    PageTextDirectionAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    PageTextDirection = class extends XmlComponent {
      constructor(value) {
        super("w:textDirection");
        this.root.push(new PageTextDirectionAttributes({ val: value }));
      }
    };
    createSectionType = (value) => new BuilderElement({
      name: "w:type",
      attributes: { val: {
        key: "w:val",
        value
      } }
    });
    sectionMarginDefaults = {
      /** Top margin: 1440 twips (1 inch) */
      TOP: 1440,
      /** Right margin: 1440 twips (1 inch) */
      RIGHT: 1440,
      /** Bottom margin: 1440 twips (1 inch) */
      BOTTOM: 1440,
      /** Left margin: 1440 twips (1 inch) */
      LEFT: 1440,
      /** Header margin from top: 708 twips (0.5 inches) */
      HEADER: 708,
      /** Footer margin from bottom: 708 twips (0.5 inches) */
      FOOTER: 708,
      /** Gutter margin for binding: 0 twips */
      GUTTER: 0
    };
    sectionPageSizeDefaults = {
      /** Page width: 11906 twips (8.27 inches, 210mm) */
      WIDTH: 11906,
      /** Page height: 16838 twips (11.69 inches, 297mm) */
      HEIGHT: 16838,
      /** Page orientation: portrait */
      ORIENTATION: PageOrientation.PORTRAIT
    };
    SectionProperties = class SectionProperties2 extends XmlComponent {
      constructor({ page: { size: { width = sectionPageSizeDefaults.WIDTH, height = sectionPageSizeDefaults.HEIGHT, orientation = sectionPageSizeDefaults.ORIENTATION, code: code2 } = {}, margin: { top = sectionMarginDefaults.TOP, right = sectionMarginDefaults.RIGHT, bottom = sectionMarginDefaults.BOTTOM, left = sectionMarginDefaults.LEFT, header = sectionMarginDefaults.HEADER, footer = sectionMarginDefaults.FOOTER, gutter = sectionMarginDefaults.GUTTER } = {}, pageNumbers = {}, borders, textDirection } = {}, grid: { linePitch = 360, charSpace, type: gridType } = {}, headerWrapperGroup = {}, footerWrapperGroup = {}, lineNumbers, titlePage, verticalAlign, column, type, footnoteProperties, endnoteProperties, revision } = {}) {
        super("w:sectPr");
        _defineProperty(
          this,
          /**
          * Width, in twips, available to block-level content in this section.
          *
          * This is the page width (accounting for orientation) minus the left and right
          * margins and the gutter. When the section is laid out in several columns, it is
          * the width of a single column. Percentage table widths are resolved against it.
          */
          "availableTextWidth",
          void 0
        );
        this.availableTextWidth = SectionProperties2.calculateAvailableTextWidth({
          pageWidth: orientation === PageOrientation.LANDSCAPE ? height : width,
          left,
          right,
          gutter,
          column
        });
        this.addHeaderFooterGroup(HeaderFooterType.HEADER, headerWrapperGroup);
        this.addHeaderFooterGroup(HeaderFooterType.FOOTER, footerWrapperGroup);
        if (footnoteProperties) this.root.push(createFootnoteProperties(footnoteProperties));
        if (endnoteProperties) this.root.push(createEndnoteProperties(endnoteProperties));
        if (type) this.root.push(createSectionType(type));
        this.root.push(createPageSize({
          width,
          height,
          orientation,
          code: code2
        }));
        this.root.push(createPageMargin(top, right, bottom, left, header, footer, gutter));
        if (borders) this.root.push(new PageBorders(borders));
        if (lineNumbers) this.root.push(createLineNumberType(lineNumbers));
        this.root.push(createPageNumberType(pageNumbers));
        if (column) this.root.push(createColumns(column));
        if (verticalAlign) this.root.push(createVerticalAlign(verticalAlign));
        if (titlePage !== void 0) this.root.push(new OnOffElement("w:titlePg", titlePage));
        if (textDirection) this.root.push(new PageTextDirection(textDirection));
        this.root.push(createDocumentGrid({
          linePitch,
          charSpace,
          type: gridType
        }));
        if (revision) this.root.push(new SectionPropertiesChange(revision));
      }
      /**
      * Width, in twips, available to block-level content (paragraphs and tables) in this section.
      *
      * Page width minus the left and right margins and the gutter, divided among the
      * section's columns when there is more than one. Tables use this to resolve
      * percentage widths into the absolute twip grid that Google Docs, Apple Pages and
      * other consumers lay tables out from.
      *
      * @example
      * ```typescript
      * // A4 portrait with 1 inch margins
      * new SectionProperties().AvailableTextWidth; // 11906 - 1440 - 1440 = 9026
      * ```
      */
      get AvailableTextWidth() {
        return this.availableTextWidth;
      }
      static calculateAvailableTextWidth({ pageWidth, left, right, gutter, column }) {
        var _column$count, _column$space;
        const textWidth = universalMeasureToTwips(pageWidth) - universalMeasureToTwips(left) - universalMeasureToTwips(right) - universalMeasureToTwips(gutter);
        const columnCount = (_column$count = column === null || column === void 0 ? void 0 : column.count) !== null && _column$count !== void 0 ? _column$count : 1;
        if (columnCount <= 1) return textWidth;
        return (textWidth - universalMeasureToTwips((_column$space = column === null || column === void 0 ? void 0 : column.space) !== null && _column$space !== void 0 ? _column$space : 720) * (columnCount - 1)) / columnCount;
      }
      addHeaderFooterGroup(type, group) {
        if (group.default) this.root.push(createHeaderFooterReference(type, {
          type: HeaderFooterReferenceType.DEFAULT,
          id: group.default.View.ReferenceId
        }));
        if (group.first) this.root.push(createHeaderFooterReference(type, {
          type: HeaderFooterReferenceType.FIRST,
          id: group.first.View.ReferenceId
        }));
        if (group.even) this.root.push(createHeaderFooterReference(type, {
          type: HeaderFooterReferenceType.EVEN,
          id: group.even.View.ReferenceId
        }));
      }
    };
    SectionPropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:sectPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.root.push(new SectionProperties(options));
      }
    };
    Body = class extends XmlComponent {
      constructor({ pageNumbers } = {}) {
        super("w:body");
        _defineProperty(this, "sections", []);
        _defineProperty(
          this,
          /**
          * Section properties that were moved into a paragraph at the end of their section
          * by {@link addSection}, keyed by that paragraph. Used to find the section that
          * governs a given child of the body, and to write each section's properties into
          * its paragraph while the body is written.
          */
          "sectionParagraphs",
          /* @__PURE__ */ new Map()
        );
        _defineProperty(this, "headingBookmarkIds", new HeadingBookmarkIds());
        _defineProperty(this, "pageNumbers", void 0);
        this.pageNumbers = pageNumbers;
      }
      /**
      * Finds the section properties that govern a top-level child of the body.
      *
      * A section's properties are stored after its content (either in the closing
      * paragraph of the section or, for the last section, at the end of the body), so
      * the governing section is the first one found at or after the child. When no
      * child is given (or it is not a direct child of the body), the first section is
      * returned.
      *
      * @param child - A direct child of the body (paragraph, table, etc.)
      * @returns The governing section properties, or undefined if the body has no sections
      */
      getSectionPropertiesFor(child2) {
        const start = child2 ? Math.max(this.root.indexOf(child2), 0) : 0;
        for (let i = start; i < this.root.length; i++) {
          const component = this.root[i];
          if (component instanceof SectionProperties) return component;
          const section = this.sectionParagraphs.get(component);
          if (section) return section;
        }
        return this.sections[this.sections.length - 1];
      }
      /**
      * Adds new section properties to the document body.
      *
      * Creates a new section by moving the previous section's properties into the last
      * paragraph of that section, and then adding the new section as the current section.
      * When that section doesn't end with a paragraph of its own (it ends with a table, or
      * it is empty), an empty paragraph is added to hold its properties.
      *
      * According to the OOXML specification:
      * - Section properties for all sections except the last must be stored in a paragraph's
      *   properties (pPr/sectPr) at the end of each section
      * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
      *
      * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
      */
      addSection(options) {
        const currentSection = this.sections.pop();
        const lastParagraph = this.lastParagraphOfSection();
        if (currentSection && lastParagraph) this.sectionParagraphs.set(lastParagraph, currentSection);
        else {
          const sectionParagraph = this.createSectionParagraph();
          this.root.push(sectionParagraph);
          if (currentSection) this.sectionParagraphs.set(sectionParagraph, currentSection);
        }
        this.sections.push(new SectionProperties(options));
      }
      /**
      * Prepares the body element for XML serialization.
      *
      * Ensures that the last section's properties are placed as a direct child of the body
      * element, as required by the OOXML specification. Once the body is written, its tables
      * of contents are filled in from its headings, and, when the body has a page number
      * estimator, its page references are given their page numbers. Its SEQ fields are given
      * their numbers after the tables of contents are filled in, as Word leaves a heading's SEQ
      * number out of its entry.
      *
      * @param context - The XML serialization context
      * @returns The prepared XML object or undefined
      */
      prepForXml(context) {
        var _this$pageNumbers;
        if (this.sections.length === 1) {
          this.root.splice(0, 1);
          this.root.push(this.sections.pop());
        }
        for (const [paragraph2, section] of this.sectionParagraphs) paragraph2.addSectionProperties(section);
        let xml;
        try {
          xml = super.prepForXml(context);
        } finally {
          for (const [paragraph2, section] of this.sectionParagraphs) paragraph2.removeSectionProperties(section);
        }
        const listNumbers = (_this$pageNumbers = this.pageNumbers) === null || _this$pageNumbers === void 0 ? void 0 : _this$pageNumbers.listNumbers;
        fillTablesOfContents(xml, context, this.headingBookmarkIds, listNumbers && ((body) => listNumbers(body, context)));
        if (this.pageNumbers) {
          fillSequenceNumbers(xml, context);
          fillPageNumbers(xml, context, this.pageNumbers);
        }
        return xml;
      }
      /**
      * Adds a block-level component to the body.
      *
      * This method is used internally by the Document class to add paragraphs,
      * tables, and other block-level elements to the document body.
      *
      * @param component - The XML component to add (paragraph, table, etc.)
      */
      push(component) {
        const section = component instanceof Paragraph ? this.sectionParagraphs.get(component) : void 0;
        if (section) {
          const sectionParagraph = this.createSectionParagraph();
          this.root.splice(this.root.indexOf(component) + 1, 0, sectionParagraph);
          this.sectionParagraphs.delete(component);
          this.sectionParagraphs.set(sectionParagraph, section);
        }
        this.root.push(component);
      }
      /**
      * The paragraph the current section ends with, which can hold its properties.
      *
      * There is none when the section ends with something other than a paragraph, or is empty:
      * its last child is then the placeholder at the start of the body (removed when the body is
      * written) or the paragraph that ends the section before, which has properties of its own.
      */
      lastParagraphOfSection() {
        const last = this.root[this.root.length - 1];
        return last instanceof Paragraph && last !== this.root[0] && !this.sectionParagraphs.has(last) && this.root.indexOf(last) === this.root.length - 1 ? last : void 0;
      }
      /**
      * An empty paragraph to end a section that has no paragraph of its own to end it. The section's
      * properties are written into it with the others, when the body is written.
      */
      createSectionParagraph() {
        return new Paragraph({});
      }
    };
    WidthType = {
      /** Auto. */
      AUTO: "auto",
      /** Value is in twentieths of a point */
      DXA: "dxa",
      /** No (empty) value. */
      NIL: "nil",
      /** Value is in percentage. */
      PERCENTAGE: "pct"
    };
    createTableWidthElement = (name, { type = WidthType.AUTO, size }) => {
      let tableWidthValue = size;
      if (type === WidthType.PERCENTAGE && typeof size === "number") tableWidthValue = Math.round(size * 50);
      return new BuilderElement({
        name,
        attributes: {
          type: {
            key: "w:type",
            value: type
          },
          size: {
            key: "w:w",
            value: measurementOrPercentValue(tableWidthValue)
          }
        }
      });
    };
    DEFAULT_AVAILABLE_WIDTH = sectionPageSizeDefaults.WIDTH - sectionMarginDefaults.LEFT - sectionMarginDefaults.RIGHT - sectionMarginDefaults.GUTTER;
    columnSpanOf = (cell) => cell.options.columnSpan || 1;
    resolvePreferredWidth = (width, referenceWidth) => {
      if (!width) return;
      const { type = WidthType.AUTO, size } = width;
      if (type !== WidthType.PERCENTAGE && type !== WidthType.DXA) return;
      const twips = typeof size === "number" ? type === WidthType.PERCENTAGE ? size / 100 * referenceWidth : size : size.endsWith("%") ? Number(size.slice(0, -1)) / 100 * referenceWidth : universalMeasureToTwips(size);
      return twips > 0 ? twips : void 0;
    };
    resolveTableWidth = (width, availableWidth) => {
      var _resolvePreferredWidt;
      return (_resolvePreferredWidt = resolvePreferredWidth(width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : availableWidth;
    };
    countGridColumns = (rows) => Math.max(0, ...rows.map((row) => row.cells.reduce((count, cell) => count + columnSpanOf(cell), 0)));
    resolveColumnWidths = ({ rows, width, availableWidth }) => {
      const columnCount = countGridColumns(rows);
      if (columnCount === 0) return [];
      const tableWidth = resolveTableWidth(width, availableWidth);
      const widths = Array.from({ length: columnCount }, () => void 0);
      const spanningCells = [];
      for (const row of rows) {
        let column = 0;
        for (const cell of row.cells) {
          const span = columnSpanOf(cell);
          const cellWidth = resolvePreferredWidth(cell.options.width, tableWidth);
          if (cellWidth !== void 0) {
            if (span === 1) {
              var _column, _widths$_column;
              (_widths$_column = widths[_column = column]) !== null && _widths$_column !== void 0 || (widths[_column] = cellWidth);
            } else spanningCells.push({
              start: column,
              span,
              width: cellWidth
            });
          }
          column += span;
        }
      }
      for (const { start, span, width: cellWidth } of spanningCells) {
        const columns = Array.from({ length: span }, (_, i) => start + i).filter((column) => column < columnCount);
        const unresolvedSpanColumns = columns.filter((column) => widths[column] === void 0);
        const remaining = cellWidth - columns.reduce((sum, column) => {
          var _widths$column;
          return sum + ((_widths$column = widths[column]) !== null && _widths$column !== void 0 ? _widths$column : 0);
        }, 0);
        if (unresolvedSpanColumns.length > 0 && remaining > 0) for (const column of unresolvedSpanColumns) widths[column] = remaining / unresolvedSpanColumns.length;
      }
      const unresolvedColumns = widths.flatMap((columnWidth, column) => columnWidth === void 0 ? [column] : []);
      if (unresolvedColumns.length > 0) {
        const remaining = tableWidth - widths.reduce((sum, columnWidth) => sum + (columnWidth !== null && columnWidth !== void 0 ? columnWidth : 0), 0);
        const share = remaining > 0 ? remaining / unresolvedColumns.length : tableWidth / columnCount;
        for (const column of unresolvedColumns) widths[column] = share;
      }
      return widths.map((columnWidth) => Math.round(columnWidth));
    };
    createGridCol = (width) => new BuilderElement({
      name: "w:gridCol",
      attributes: width !== void 0 ? { width: {
        key: "w:w",
        value: twipsMeasureValue(width)
      } } : void 0
    });
    TableGrid = class extends XmlComponent {
      constructor(widths, revision) {
        super("w:tblGrid");
        for (const width of widths) this.root.push(createGridCol(width));
        if (revision) this.root.push(new TableGridChange(revision));
      }
    };
    TableGridChangeAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { id: "w:id" });
      }
    };
    TableGridChange = class extends XmlComponent {
      constructor(options) {
        super("w:tblGridChange");
        this.root.push(new TableGridChangeAttributes({ id: options.id }));
        this.root.push(new TableGrid(options.columnWidths));
      }
    };
    InsertedTableRow = class extends XmlComponent {
      constructor(options) {
        super("w:ins");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    DeletedTableRow = class extends XmlComponent {
      constructor(options) {
        super("w:del");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    InsertedTableCell = class extends XmlComponent {
      constructor(options) {
        super("w:cellIns");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    DeletedTableCell = class extends XmlComponent {
      constructor(options) {
        super("w:cellDel");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
      }
    };
    CellMergeAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          id: "w:id",
          author: "w:author",
          date: "w:date",
          verticalMerge: "w:vMerge",
          verticalMergeOriginal: "w:vMergeOrig"
        });
      }
    };
    CellMerge = class extends XmlComponent {
      constructor(options) {
        super("w:cellMerge");
        this.root.push(new CellMergeAttributes(options));
      }
    };
    buildMarginChildren = ({ marginUnitType = WidthType.DXA, top, left, bottom, right }) => [
      {
        name: "w:top",
        size: top
      },
      {
        name: "w:left",
        size: left
      },
      {
        name: "w:bottom",
        size: bottom
      },
      {
        name: "w:right",
        size: right
      }
    ].filter((entry) => entry.size !== void 0).map(({ name, size }) => createTableWidthElement(name, {
      type: marginUnitType,
      size
    }));
    createTableCellMargin = (options) => {
      const children = buildMarginChildren(options);
      if (children.length === 0) return;
      return new BuilderElement({
        name: "w:tblCellMar",
        children
      });
    };
    createCellMargin = (options) => {
      const children = buildMarginChildren(options);
      if (children.length === 0) return;
      return new BuilderElement({
        name: "w:tcMar",
        children
      });
    };
    TableCellBorders = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:tcBorders");
        if (options.top) this.root.push(createBorderElement("w:top", options.top));
        if (options.start) this.root.push(createBorderElement("w:start", options.start));
        if (options.left) this.root.push(createBorderElement("w:left", options.left));
        if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
        if (options.end) this.root.push(createBorderElement("w:end", options.end));
        if (options.right) this.root.push(createBorderElement("w:right", options.right));
        if (options.diagonalDown) this.root.push(createBorderElement("w:tl2br", options.diagonalDown));
        if (options.diagonalUp) this.root.push(createBorderElement("w:tr2bl", options.diagonalUp));
      }
    };
    GridSpanAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    GridSpan = class extends XmlComponent {
      constructor(value) {
        super("w:gridSpan");
        this.root.push(new GridSpanAttributes({ val: decimalNumber(value) }));
      }
    };
    VerticalMergeType = {
      /**
      * Cell that is merged with upper one.
      * This cell continues a vertical merge started by a cell above it.
      */
      CONTINUE: "continue",
      /**
      * Cell that is starting the vertical merge.
      * This cell begins a new vertical merge region.
      */
      RESTART: "restart"
    };
    VerticalMergeAttributes = class extends XmlAttributeComponent {
      constructor(..._args2) {
        super(..._args2);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    VerticalMerge = class extends XmlComponent {
      constructor(value) {
        super("w:vMerge");
        this.root.push(new VerticalMergeAttributes({ val: value }));
      }
    };
    TDirectionAttributes = class extends XmlAttributeComponent {
      constructor(..._args3) {
        super(..._args3);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    TDirection = class extends XmlComponent {
      constructor(value) {
        super("w:textDirection");
        this.root.push(new TDirectionAttributes({ val: value }));
      }
    };
    TableCellProperties = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:tcPr", options.includeIfEmpty);
        _defineProperty(this, "hasWidth", void 0);
        _defineProperty(this, "hasColumnWidth", false);
        this.hasWidth = options.width !== void 0;
        if (options.width) this.root.push(createTableWidthElement("w:tcW", options.width));
        if (options.columnSpan) this.root.push(new GridSpan(options.columnSpan));
        if (options.verticalMerge) this.root.push(new VerticalMerge(options.verticalMerge));
        else if (options.rowSpan && options.rowSpan > 1) this.root.push(new VerticalMerge(VerticalMergeType.RESTART));
        if (options.borders) this.root.push(new TableCellBorders(options.borders));
        if (options.shading) this.root.push(createShading(options.shading));
        if (options.margins) {
          const cellMargin = createCellMargin(options.margins);
          if (cellMargin) this.root.push(cellMargin);
        }
        if (options.textDirection) this.root.push(new TDirection(options.textDirection));
        if (options.verticalAlign) this.root.push(createVerticalAlign(options.verticalAlign));
        if (options.insertion) this.root.push(new InsertedTableCell(options.insertion));
        if (options.deletion) this.root.push(new DeletedTableCell(options.deletion));
        if (options.cellMerge) this.root.push(new CellMerge(options.cellMerge));
        if (options.revision) this.root.push(new TableCellPropertiesChange(options.revision));
      }
      /**
      * Gives a cell without a width of its own the width of the table's columns it spans, in twips.
      *
      * @internal
      */
      setColumnWidth(twips) {
        if (this.hasWidth) return;
        this.root.splice(0, this.hasColumnWidth ? 1 : 0, createTableWidthElement("w:tcW", {
          size: twips,
          type: WidthType.DXA
        }));
        this.hasColumnWidth = true;
      }
    };
    TableCellPropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:tcPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.root.push(new TableCellProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
      }
    };
    TableCell = class extends XmlComponent {
      constructor(options) {
        super("w:tc");
        _defineProperty(
          this,
          /**
          * The options the cell was created with.
          *
          * Its borders and shading are declared with hex colors, as they were before they took colors of the document's
          * theme, so that code reading them still compiles. A cell given a theme color has it here as it was given.
          */
          "options",
          void 0
        );
        _defineProperty(this, "properties", void 0);
        this.options = options;
        this.properties = new TableCellProperties(options);
        this.root.push(this.properties);
        for (const child2 of options.children) this.root.push(child2);
      }
      /**
      * Gives the cell, unless it has a width of its own, the width of the table's columns it spans, in twips.
      *
      * @internal
      */
      setColumnWidth(twips) {
        this.properties.setColumnWidth(twips);
      }
      prepForXml(context) {
        if (elementOf(this.root[this.root.length - 1]) !== "w:p") this.root.push(new Paragraph({}));
        return super.prepForXml(context);
      }
    };
    createOnOffOnlyElement = (name, value) => value ? new OnOffElement(name) : new StringValueElement(name, "off");
    CellSpacingType = {
      /** Value is in twentieths of a point */
      DXA: "dxa",
      /** No (empty) value. */
      NIL: "nil"
    };
    createTableCellSpacing = ({ type = CellSpacingType.DXA, value }) => new BuilderElement({
      name: "w:tblCellSpacing",
      attributes: {
        type: {
          key: "w:type",
          value: type
        },
        value: {
          key: "w:w",
          value: measurementOrPercentValue(value)
        }
      }
    });
    NONE_BORDER = {
      style: BorderStyle.NONE,
      size: 0,
      color: "auto"
    };
    DEFAULT_BORDER = {
      style: BorderStyle.SINGLE,
      size: 4,
      color: "auto"
    };
    TableBorders = class extends IgnoreIfEmptyXmlComponent {
      constructor(options, { fillMissingSides = true } = {}) {
        super("w:tblBorders");
        const sides = [
          ["w:top", options.top],
          ["w:left", options.left],
          ["w:bottom", options.bottom],
          ["w:right", options.right],
          ["w:insideH", options.insideHorizontal],
          ["w:insideV", options.insideVertical]
        ];
        for (const [elementName, border] of sides) {
          const resolved = border !== null && border !== void 0 ? border : fillMissingSides ? DEFAULT_BORDER : void 0;
          if (resolved) this.root.push(createBorderElement(elementName, resolved));
        }
      }
    };
    _defineProperty(TableBorders, "NONE", {
      top: NONE_BORDER,
      bottom: NONE_BORDER,
      left: NONE_BORDER,
      right: NONE_BORDER,
      insideHorizontal: NONE_BORDER,
      insideVertical: NONE_BORDER
    });
    RelativeHorizontalPosition = {
      CENTER: "center",
      INSIDE: "inside",
      LEFT: "left",
      OUTSIDE: "outside",
      RIGHT: "right"
    };
    RelativeVerticalPosition = {
      CENTER: "center",
      INSIDE: "inside",
      BOTTOM: "bottom",
      OUTSIDE: "outside",
      /**
      * In line with the text, with no text beside it. Word places a floating table lined up inline at the top of the
      * paragraph after it, with text beside it, so the table is written in line with the text instead.
      */
      INLINE: "inline",
      TOP: "top"
    };
    createTableFloatProperties = ({ horizontalAnchor, verticalAnchor, absoluteHorizontalPosition, relativeHorizontalPosition, absoluteVerticalPosition, relativeVerticalPosition, bottomFromText, topFromText, leftFromText, rightFromText }) => new BuilderElement({
      name: "w:tblpPr",
      attributes: {
        leftFromText: {
          key: "w:leftFromText",
          value: leftFromText === void 0 ? void 0 : twipsMeasureValue(leftFromText)
        },
        rightFromText: {
          key: "w:rightFromText",
          value: rightFromText === void 0 ? void 0 : twipsMeasureValue(rightFromText)
        },
        topFromText: {
          key: "w:topFromText",
          value: topFromText === void 0 ? void 0 : twipsMeasureValue(topFromText)
        },
        bottomFromText: {
          key: "w:bottomFromText",
          value: bottomFromText === void 0 ? void 0 : twipsMeasureValue(bottomFromText)
        },
        absoluteHorizontalPosition: {
          key: "w:tblpX",
          value: absoluteHorizontalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteHorizontalPosition)
        },
        absoluteVerticalPosition: {
          key: "w:tblpY",
          value: absoluteVerticalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteVerticalPosition)
        },
        horizontalAnchor: {
          key: "w:horzAnchor",
          value: horizontalAnchor
        },
        relativeHorizontalPosition: {
          key: "w:tblpXSpec",
          value: relativeHorizontalPosition
        },
        relativeVerticalPosition: {
          key: "w:tblpYSpec",
          value: relativeVerticalPosition
        },
        verticalAnchor: {
          key: "w:vertAnchor",
          value: verticalAnchor
        }
      }
    });
    createTableLayout = (type) => new BuilderElement({
      name: "w:tblLayout",
      attributes: { type: {
        key: "w:type",
        value: type
      } }
    });
    createTableLook = ({ firstRow, lastRow, firstColumn, lastColumn, noHBand, noVBand }) => new BuilderElement({
      name: "w:tblLook",
      attributes: {
        firstRow: {
          key: "w:firstRow",
          value: firstRow
        },
        lastRow: {
          key: "w:lastRow",
          value: lastRow
        },
        firstColumn: {
          key: "w:firstColumn",
          value: firstColumn
        },
        lastColumn: {
          key: "w:lastColumn",
          value: lastColumn
        },
        noHBand: {
          key: "w:noHBand",
          value: noHBand
        },
        noVBand: {
          key: "w:noVBand",
          value: noVBand
        }
      }
    });
    createTableOverlap = (overlap) => new BuilderElement({
      name: "w:tblOverlap",
      attributes: { val: {
        key: "w:val",
        value: overlap
      } }
    });
    INLINE_ALIGNMENTS = {
      [RelativeHorizontalPosition.LEFT]: AlignmentType.LEFT,
      [RelativeHorizontalPosition.CENTER]: AlignmentType.CENTER,
      [RelativeHorizontalPosition.RIGHT]: AlignmentType.RIGHT
    };
    TableProperties = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        var _options$float, _options$alignment, _options$float2;
        super("w:tblPr", options.includeIfEmpty);
        if (options.style) this.root.push(new StringValueElement("w:tblStyle", options.style));
        const inline2 = ((_options$float = options.float) === null || _options$float === void 0 ? void 0 : _options$float.relativeVerticalPosition) === RelativeVerticalPosition.INLINE;
        const float = inline2 ? void 0 : options.float;
        if (float) this.root.push(createTableFloatProperties(float));
        if (float === null || float === void 0 ? void 0 : float.overlap) this.root.push(createTableOverlap(float.overlap));
        if (options.visuallyRightToLeft !== void 0) this.root.push(createOnOffOnlyElement("w:bidiVisual", options.visuallyRightToLeft));
        if (options.width) this.root.push(createTableWidthElement("w:tblW", options.width));
        const alignment = (_options$alignment = options.alignment) !== null && _options$alignment !== void 0 ? _options$alignment : inline2 && ((_options$float2 = options.float) === null || _options$float2 === void 0 ? void 0 : _options$float2.relativeHorizontalPosition) ? INLINE_ALIGNMENTS[options.float.relativeHorizontalPosition] : void 0;
        if (alignment) this.root.push(createAlignment(alignment));
        if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
        if (options.indent) this.root.push(createTableWidthElement("w:tblInd", options.indent));
        if (options.borders) this.root.push(new TableBorders(options.borders, { fillMissingSides: !options.style }));
        if (options.shading) this.root.push(createShading(options.shading));
        if (options.layout) this.root.push(createTableLayout(options.layout));
        if (options.cellMargin) {
          const cellMargin = createTableCellMargin(options.cellMargin);
          if (cellMargin) this.root.push(cellMargin);
        }
        if (options.tableLook) this.root.push(createTableLook(options.tableLook));
        if (options.revision) this.root.push(new TablePropertiesChange(options.revision));
      }
    };
    TablePropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:tblPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.root.push(new TableProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
      }
    };
    createTableRowHeight = (value, rule2) => new BuilderElement({
      name: "w:trHeight",
      attributes: {
        value: {
          key: "w:val",
          value: twipsMeasureValue(value)
        },
        rule: {
          key: "w:hRule",
          value: rule2
        }
      }
    });
    TableRowProperties = class extends IgnoreIfEmptyXmlComponent {
      constructor(options) {
        super("w:trPr", options.includeIfEmpty);
        if (options.cantSplit !== void 0) this.root.push(createOnOffOnlyElement("w:cantSplit", options.cantSplit));
        if (options.tableHeader !== void 0) this.root.push(createOnOffOnlyElement("w:tblHeader", options.tableHeader));
        if (options.height) this.root.push(createTableRowHeight(options.height.value, options.height.rule));
        if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
        if (options.insertion) this.root.push(new InsertedTableRow(options.insertion));
        if (options.deletion) this.root.push(new DeletedTableRow(options.deletion));
        if (options.revision) this.root.push(new TableRowPropertiesChange(options.revision));
      }
    };
    TableRowPropertiesChange = class extends XmlComponent {
      constructor(options) {
        super("w:trPrChange");
        this.root.push(new ChangeAttributes({
          id: options.id,
          author: options.author,
          date: options.date
        }));
        this.root.push(new TableRowProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
      }
    };
    childrenOf = (element, name) => {
      const content = element[name];
      return Array.isArray(content) ? content : [];
    };
    nameOf$2 = (element) => Object.keys(element)[0];
    withKeepNext = (paragraph2, keepNext) => {
      const children = childrenOf(paragraph2, "w:p");
      const properties = children.find((child2) => nameOf$2(child2) === "w:pPr");
      if (!properties) return { "w:p": [{ "w:pPr": [keepNext] }, ...children] };
      const settings = childrenOf(properties, "w:pPr");
      if (settings.some((setting) => nameOf$2(setting) === "w:keepNext")) return paragraph2;
      const before = settings.filter((setting) => nameOf$2(setting) === "w:pStyle").length;
      const newProperties = { "w:pPr": [
        ...settings.slice(0, before),
        keepNext,
        ...settings.slice(before)
      ] };
      return { "w:p": children.map((child2) => child2 === properties ? newProperties : child2) };
    };
    TableRow = class extends XmlComponent {
      constructor(options) {
        super("w:tr");
        _defineProperty(this, "options", void 0);
        this.options = options;
        this.root.push(new TableRowProperties(options));
        for (const child2 of options.children) this.root.push(child2);
      }
      prepForXml(context) {
        if (this.cells.length === 0) return;
        const xml = super.prepForXml(context);
        if (!xml || this.options.keepNext === void 0) return xml;
        const keepNext = new OnOffElement("w:keepNext", this.options.keepNext).prepForXml(context);
        return { "w:tr": childrenOf(xml, "w:tr").map((child2) => nameOf$2(child2) === "w:tc" ? { "w:tc": childrenOf(child2, "w:tc").map((content) => nameOf$2(content) === "w:p" ? withKeepNext(content, keepNext) : content) } : child2) };
      }
      get CellCount() {
        return this.options.children.length;
      }
      get cells() {
        return this.root.filter((xmlComponent) => elementOf(xmlComponent) === "w:tc");
      }
      addCellToIndex(cell, index) {
        this.root.splice(index + 1, 0, cell);
      }
      addCellToColumnIndex(cell, columnIndex) {
        const rootIndex = this.columnIndexToRootIndex(columnIndex, true);
        this.addCellToIndex(cell, rootIndex - 1);
      }
      rootIndexToColumnIndex(rootIndex) {
        if (rootIndex < 1 || rootIndex >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
        let colIdx = 0;
        for (let rootIdx = 1; rootIdx < rootIndex; rootIdx++) {
          const cell = this.root[rootIdx];
          colIdx += cell.options.columnSpan || 1;
        }
        return colIdx;
      }
      columnIndexToRootIndex(columnIndex, allowEndNewCell = false) {
        if (columnIndex < 0) throw new Error(`cell 'columnIndex' should not less than zero`);
        let colIdx = 0;
        let rootIdx = 1;
        while (colIdx <= columnIndex) {
          if (rootIdx >= this.root.length) {
            if (allowEndNewCell) return this.root.length;
            else throw new Error(`cell 'columnIndex' should not great than ${colIdx - 1}`);
          }
          const cell = this.root[rootIdx];
          rootIdx += 1;
          colIdx += cell && cell.options.columnSpan || 1;
        }
        return rootIdx - 1;
      }
    };
    Table = class Table2 extends FileChild {
      constructor({ rows, width, columnWidths: columnWidths2, columnWidthsRevision, margins, indent, float, layout, style, borders, alignment, visuallyRightToLeft, tableLook, cellSpacing, revision }) {
        super("w:tbl");
        _defineProperty(this, "rows", void 0);
        _defineProperty(this, "width", void 0);
        _defineProperty(this, "columnWidths", void 0);
        _defineProperty(this, "columnWidthsRevision", void 0);
        _defineProperty(
          this,
          /**
          * Grid column widths in twips: the explicit `columnWidths`, or the widths derived
          * from the table and cell widths (re-resolved against the actual page or parent
          * cell every time the table is serialized).
          */
          "resolvedColumnWidths",
          void 0
        );
        this.rows = rows;
        this.width = width !== null && width !== void 0 ? width : { size: 100 };
        this.columnWidths = columnWidths2;
        this.columnWidthsRevision = columnWidthsRevision;
        rows.forEach((row, rowIndex) => {
          if (rowIndex === rows.length - 1) return;
          let columnIndex = 0;
          row.cells.forEach((cell) => {
            if (cell.options.rowSpan && cell.options.rowSpan > 1) {
              const lastChild = cell.options.children[cell.options.children.length - 1];
              const continueCell = new TableCell({
                rowSpan: cell.options.rowSpan - 1,
                columnSpan: cell.options.columnSpan,
                width: cell.options.width,
                borders: cell.options.borders,
                shading: cell.options.shading,
                margins: cell.options.margins,
                textDirection: cell.options.textDirection,
                verticalAlign: cell.options.verticalAlign,
                children: lastChild instanceof Paragraph ? [new Paragraph(lastChild.Alignment)] : [],
                verticalMerge: VerticalMergeType.CONTINUE
              });
              rows[rowIndex + 1].addCellToColumnIndex(continueCell, columnIndex);
            }
            columnIndex += cell.options.columnSpan || 1;
          });
        });
        this.setCellWidths(DEFAULT_AVAILABLE_WIDTH);
        this.resolvedColumnWidths = columnWidths2 !== null && columnWidths2 !== void 0 ? columnWidths2 : resolveColumnWidths({
          rows,
          width: this.width,
          availableWidth: DEFAULT_AVAILABLE_WIDTH
        });
        this.root.push(new TableProperties({
          borders: style ? borders : borders !== null && borders !== void 0 ? borders : {},
          width: this.width,
          indent,
          float,
          layout,
          style,
          alignment,
          cellMargin: margins,
          visuallyRightToLeft,
          tableLook,
          cellSpacing,
          revision
        }));
        this.root.push(new TableGrid(this.resolvedColumnWidths, columnWidthsRevision));
        for (const row of rows) this.root.push(row);
      }
      /**
      * Widths of the grid columns in twips, as they will be written to `w:tblGrid`.
      *
      * These are the explicit `columnWidths` when given, otherwise the widths derived
      * from the table and cell widths. Derived widths are resolved against the page (or
      * the parent cell for nested tables) during serialization, so before that they
      * reflect the default page size.
      */
      get ColumnWidths() {
        return this.resolvedColumnWidths;
      }
      /**
      * Width in twips, according to the grid, of a cell in one of this table's rows.
      *
      * Used by nested tables to resolve their own widths against the cell they sit in.
      *
      * @param row - A row of this table
      * @param cell - A cell of that row
      * @returns The summed width of the grid columns the cell spans, or undefined if the cell cannot be located on the grid
      */
      getCellWidth(row, cell) {
        const { cells } = row;
        const cellIndex = cells.indexOf(cell);
        if (cellIndex === -1) return;
        const start = cells.slice(0, cellIndex).reduce((column, previous) => column + (previous.options.columnSpan || 1), 0);
        const columns = this.resolvedColumnWidths.slice(start, start + (cell.options.columnSpan || 1));
        return columns.length === 0 ? void 0 : columns.reduce((sum, columnWidth) => sum + columnWidth, 0);
      }
      /**
      * Resolves derived grid column widths against the width actually available to the
      * table (the section's text width, or the parent cell for nested tables) before
      * serializing.
      */
      prepForXml(context) {
        this.setCellWidths(this.resolveAvailableWidth(context));
        if (this.columnWidths === void 0) {
          this.resolvedColumnWidths = resolveColumnWidths({
            rows: this.rows,
            width: this.width,
            availableWidth: this.resolveAvailableWidth(context)
          });
          const gridIndex = this.root.findIndex((component) => component instanceof TableGrid);
          this.root[gridIndex] = new TableGrid(this.resolvedColumnWidths, this.columnWidthsRevision);
        }
        return super.prepForXml(context);
      }
      /**
      * Gives each cell without a width of its own the width of the `columnWidths` it spans, as Word sizes the columns of
      * cells without a width to their content, whatever the grid says. When the table's width is wider than the columns
      * add up to, they are scaled up to fill it, as Word and LibreOffice lay them out, so columns given as proportions
      * keep them.
      */
      setCellWidths(availableWidth) {
        var _resolvePreferredWidt;
        if (this.columnWidths === void 0) return;
        const total = this.columnWidths.reduce((sum, columnWidth) => sum + columnWidth, 0);
        const tableWidth = (_resolvePreferredWidt = resolvePreferredWidth(this.width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : 0;
        const scale = total > 0 && tableWidth > total ? tableWidth / total : 1;
        for (const row of this.rows) {
          let column = 0;
          for (const cell of row.cells) {
            const span = cell.options.columnSpan || 1;
            const spanned = this.columnWidths.slice(column, column + span);
            const cellWidth = Math.round(spanned.reduce((sum, columnWidth) => sum + columnWidth, 0) * scale);
            if (spanned.length === span && cellWidth > 0) cell.setColumnWidth(cellWidth);
            column += span;
          }
        }
      }
      /**
      * Finds the width in twips available to this table from the serialization context:
      * the parent cell for a nested table, otherwise the text width of the section the
      * table belongs to (the first section for headers, footers and other parts). Falls
      * back to the default page when the context carries no document.
      */
      resolveAvailableWidth(context) {
        var _context$file, _stack, _section$AvailableTex;
        const { stack } = context;
        const cell = stack[stack.length - 1];
        const row = stack[stack.length - 2];
        const parentTable = stack[stack.length - 3];
        if (cell instanceof TableCell && row instanceof TableRow && parentTable instanceof Table2) {
          const cellWidth = parentTable.getCellWidth(row, cell);
          if (cellWidth !== void 0) return cellWidth;
        }
        const bodyIndex = stack.findIndex((component) => component instanceof Body);
        const documentBody = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Document) === null || _context$file === void 0 ? void 0 : _context$file.View.Body;
        const section = bodyIndex >= 0 ? stack[bodyIndex].getSectionPropertiesFor((_stack = stack[bodyIndex + 1]) !== null && _stack !== void 0 ? _stack : this) : documentBody === null || documentBody === void 0 ? void 0 : documentBody.getSectionPropertiesFor();
        return (_section$AvailableTex = section === null || section === void 0 ? void 0 : section.AvailableTextWidth) !== null && _section$AvailableTex !== void 0 ? _section$AvailableTex : DEFAULT_AVAILABLE_WIDTH;
      }
    };
    AppPropertiesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          xmlns: "xmlns",
          vt: "xmlns:vt"
        });
      }
    };
    AppProperties = class extends XmlComponent {
      constructor() {
        super("Properties");
        this.root.push(new AppPropertiesAttributes({
          xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
          vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
        }));
      }
    };
    ContentTypeAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
      }
    };
    createDefault = (contentType, extension) => new BuilderElement({
      name: "Default",
      attributes: {
        contentType: {
          key: "ContentType",
          value: contentType
        },
        extension: {
          key: "Extension",
          value: extension
        }
      }
    });
    createOverride = (contentType, partName) => new BuilderElement({
      name: "Override",
      attributes: {
        contentType: {
          key: "ContentType",
          value: contentType
        },
        partName: {
          key: "PartName",
          value: partName
        }
      }
    });
    ContentTypes = class extends XmlComponent {
      /**
      * @param options.macros - Whether the document has VBA macros, which makes its main part a macro-enabled document
      * and adds the VBA project (word/vbaProject.bin)
      */
      constructor({ macros = false } = {}) {
        super("Types");
        this.root.push(new ContentTypeAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" }));
        this.root.push(createDefault("image/png", "png"));
        this.root.push(createDefault("image/jpeg", "jpeg"));
        this.root.push(createDefault("image/jpeg", "jpg"));
        this.root.push(createDefault("image/bmp", "bmp"));
        this.root.push(createDefault("image/gif", "gif"));
        this.root.push(createDefault("image/svg+xml", "svg"));
        this.root.push(createDefault("application/vnd.openxmlformats-package.relationships+xml", "rels"));
        this.root.push(createDefault("application/xml", "xml"));
        this.root.push(createDefault("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf"));
        this.root.push(createOverride(macros ? "application/vnd.ms-word.document.macroEnabled.main+xml" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml"));
        if (macros) this.root.push(createOverride("application/vnd.ms-office.vbaProject", "/word/vbaProject.bin"));
      }
      /**
      * Registers the comments part in the content types.
      */
      addComments() {
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
      }
      /**
      * Registers the commentsExtended part in the content types.
      */
      addCommentsExtended() {
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
      }
      /**
      * Registers the commentsIds part in the content types.
      */
      addCommentsIds() {
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
      }
      /**
      * Registers a footer part in the content types.
      *
      * @param index - Footer index number (e.g., 1 for footer1.xml)
      */
      addFooter(index) {
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${index}.xml`));
      }
      /**
      * Registers a part by its name, such as a chart or an embedded workbook that a drawing adds to the package.
      *
      * @param contentType - The part's content type
      * @param partName - The part's name, from the root of the package, such as "/word/charts/chart1.xml"
      */
      addOverride(contentType, partName) {
        this.root.push(createOverride(contentType, partName));
      }
      /**
      * Registers a header part in the content types.
      *
      * @param index - Header index number (e.g., 1 for header1.xml)
      */
      addHeader(index) {
        this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${index}.xml`));
      }
    };
    DocumentAttributeNamespaces = {
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
      dc: "http://purl.org/dc/elements/1.1/",
      dcterms: "http://purl.org/dc/terms/",
      dcmitype: "http://purl.org/dc/dcmitype/",
      xsi: "http://www.w3.org/2001/XMLSchema-instance",
      cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
      cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
      am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
      w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
      w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      w16: "http://schemas.microsoft.com/office/word/2018/wordml",
      w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
      w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    };
    DocumentAttributes = class extends XmlAttributeComponent {
      constructor(ns, Ignorable) {
        super(_objectSpread2({ Ignorable }, Object.fromEntries(ns.map((n) => [n, DocumentAttributeNamespaces[n]]))));
        _defineProperty(this, "xmlKeys", _objectSpread2({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(DocumentAttributeNamespaces).map((key) => [key, `xmlns:${key}`]))));
      }
    };
    CoreProperties = class extends XmlComponent {
      constructor(options) {
        super("cp:coreProperties");
        this.root.push(new DocumentAttributes([
          "cp",
          "dc",
          "dcterms",
          "dcmitype",
          "xsi"
        ]));
        if (options.title) this.root.push(new StringContainer("dc:title", options.title));
        if (options.subject) this.root.push(new StringContainer("dc:subject", options.subject));
        if (options.creator) this.root.push(new StringContainer("dc:creator", options.creator));
        if (options.keywords) this.root.push(new StringContainer("cp:keywords", options.keywords));
        if (options.description) this.root.push(new StringContainer("dc:description", options.description));
        if (options.lastModifiedBy) this.root.push(new StringContainer("cp:lastModifiedBy", options.lastModifiedBy));
        if (options.revision) this.root.push(new StringContainer("cp:revision", String(options.revision)));
        this.root.push(new TimestampElement("dcterms:created"));
        this.root.push(new TimestampElement("dcterms:modified"));
      }
    };
    TimestampElementProperties = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { type: "xsi:type" });
      }
    };
    TimestampElement = class extends XmlComponent {
      constructor(name) {
        super(name);
        this.root.push(new TimestampElementProperties({ type: "dcterms:W3CDTF" }));
        this.root.push(dateTimeValue(/* @__PURE__ */ new Date()));
      }
    };
    CustomPropertiesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          xmlns: "xmlns",
          vt: "xmlns:vt"
        });
      }
    };
    CustomPropertyAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          formatId: "fmtid",
          pid: "pid",
          name: "name"
        });
      }
    };
    CustomProperty = class extends XmlComponent {
      constructor(id, properties) {
        super("property");
        this.root.push(new CustomPropertyAttributes({
          formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
          pid: id.toString(),
          name: properties.name
        }));
        this.root.push(new CustomPropertyValue(properties.value));
      }
    };
    CustomPropertyValue = class extends XmlComponent {
      constructor(value) {
        super("vt:lpwstr");
        this.root.push(value);
      }
    };
    CustomProperties = class extends XmlComponent {
      constructor(properties) {
        super("Properties");
        _defineProperty(this, "nextId", void 0);
        _defineProperty(this, "properties", []);
        this.root.push(new CustomPropertiesAttributes({
          xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
          vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
        }));
        this.nextId = 2;
        for (const property of properties) this.addCustomProperty(property);
      }
      prepForXml(context) {
        this.root.splice(1, this.root.length - 1, ...this.properties);
        return super.prepForXml(context);
      }
      addCustomProperty(property) {
        this.properties.push(new CustomProperty(this.nextId++, property));
      }
    };
    createSourcesProperties = (itemId) => new BuilderElement({
      name: "ds:datastoreItem",
      attributes: {
        itemId: {
          key: "ds:itemID",
          value: itemId
        },
        namespace: {
          key: "xmlns:ds",
          value: "http://schemas.openxmlformats.org/officeDocument/2006/customXml"
        }
      },
      children: [new BuilderElement({
        name: "ds:schemaRefs",
        children: [new BuilderElement({
          name: "ds:schemaRef",
          attributes: { uri: {
            key: "ds:uri",
            value: "http://schemas.openxmlformats.org/officeDocument/2006/bibliography"
          } }
        })]
      })]
    });
    EVENT_ELEMENTS = {
      new: "wne:eventDocNew",
      open: "wne:eventDocOpen",
      close: "wne:eventDocClose",
      sync: "wne:eventDocSync",
      xmlAfterInsert: "wne:eventDocXmlAfterInsert",
      xmlBeforeDelete: "wne:eventDocXmlBeforeDelete",
      contentControlAfterAdd: "wne:eventDocContentControlAfterInsert",
      contentControlBeforeDelete: "wne:eventDocContentControlBeforeDelete",
      contentControlOnExit: "wne:eventDocContentControlOnExit",
      contentControlOnEnter: "wne:eventDocContentControlOnEnter",
      contentControlBeforeStoreUpdate: "wne:eventDocStoreUpdate",
      contentControlBeforeContentUpdate: "wne:eventDocContentControlContentUpdate",
      buildingBlockInsert: "wne:eventDocBuildingBlockAfterInsert"
    };
    createMacroEvents = (events) => new BuilderElement({
      name: "wne:vbaSuppData",
      attributes: { namespace: {
        key: "xmlns:wne",
        value: "http://schemas.microsoft.com/office/word/2006/wordml"
      } },
      children: [new BuilderElement({
        name: "wne:docEvents",
        children: Object.entries(EVENT_ELEMENTS).filter(([event]) => events.includes(event)).map(([, name]) => new BuilderElement({ name }))
      })]
    });
    DocumentBackground = class extends XmlComponent {
      /**
      * @throws If a color isn't valid, or `color` is a theme color and `themeColor`, `themeShade` or `themeTint` is given
      */
      constructor({ color, themeColor, themeShade, themeTint }) {
        super("w:background");
        if (typeof color === "object" && (themeColor !== void 0 || themeShade !== void 0 || themeTint !== void 0)) throw new Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
        this.root.push(new ColorAttributeComponent([
          {
            keys: COLOR_ATTRIBUTES,
            color
          },
          {
            key: "w:themeColor",
            value: themeColor
          },
          {
            key: "w:themeShade",
            value: themeShade === void 0 ? void 0 : uCharHexNumber(themeShade)
          },
          {
            key: "w:themeTint",
            value: themeTint === void 0 ? void 0 : uCharHexNumber(themeTint)
          }
        ]));
      }
    };
    Document = class extends XmlComponent {
      constructor(options) {
        super("w:document");
        _defineProperty(this, "body", void 0);
        this.root.push(new DocumentAttributes([
          "wpc",
          "mc",
          "o",
          "r",
          "m",
          "v",
          "wp14",
          "wp",
          "w10",
          "w",
          "w14",
          "w15",
          "wpg",
          "wpi",
          "wne",
          "wps",
          "cx",
          "cx1",
          "cx2",
          "cx3",
          "cx4",
          "cx5",
          "cx6",
          "cx7",
          "cx8",
          "aink",
          "am3d",
          "w16cex",
          "w16cid",
          "w16",
          "w16sdtdh",
          "w16se"
        ], "w14 w15 wp14"));
        this.body = new Body({ pageNumbers: options.pageNumbers });
        if (options.background) this.root.push(new DocumentBackground(options.background));
        this.root.push(this.body);
      }
      /**
      * Adds a block-level element to the document body.
      *
      * @param item - The element to add (paragraph, table, table of contents, hyperlink, or any other file child)
      * @returns The Document instance for method chaining
      */
      add(item) {
        this.body.push(item);
        return this;
      }
      /**
      * Gets the document body element.
      *
      * @returns The Body instance containing all document content
      */
      get Body() {
        return this.body;
      }
    };
    DocumentWrapper = class {
      constructor(options) {
        _defineProperty(this, "document", void 0);
        _defineProperty(this, "relationships", void 0);
        this.document = new Document(options);
        this.relationships = new Relationships();
      }
      get View() {
        return this.document;
      }
      get Relationships() {
        return this.relationships;
      }
    };
    ContinuationSeperator = class extends XmlComponent {
      constructor() {
        super("w:continuationSeparator");
      }
    };
    ContinuationSeperatorRun = class extends Run {
      constructor() {
        super({});
        this.root.push(new ContinuationSeperator());
      }
    };
    Seperator = class extends XmlComponent {
      constructor() {
        super("w:separator");
      }
    };
    SeperatorRun = class extends Run {
      constructor() {
        super({});
        this.root.push(new Seperator());
      }
    };
    FirstNoteParagraph = class extends XmlComponent {
      constructor(paragraph2, mark) {
        super("w:p");
        _defineProperty(this, "paragraph", void 0);
        _defineProperty(this, "mark", void 0);
        this.paragraph = paragraph2;
        this.mark = mark;
      }
      prepForXml(context) {
        const content = this.paragraph.prepForXml(context)["w:p"];
        const children = Array.isArray(content) ? content : [];
        const index = children.length > 0 && "w:pPr" in children[0] ? 1 : 0;
        return { "w:p": [
          ...children.slice(0, index),
          this.mark.prepForXml(context),
          ...children.slice(index)
        ] };
      }
    };
    EndnoteAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          type: "w:type",
          id: "w:id"
        });
      }
    };
    EndnoteRefRun = class extends Run {
      constructor() {
        super({ style: "EndnoteReference" });
        this.root.push(new EndnoteReference());
      }
    };
    EndnoteType = {
      SEPARATOR: "separator",
      CONTINUATION_SEPARATOR: "continuationSeparator"
    };
    Endnote = class extends XmlComponent {
      constructor(options) {
        super("w:endnote");
        this.root.push(new EndnoteAttributes({
          type: options.type,
          id: options.id
        }));
        for (const [index, child2] of options.children.entries()) this.root.push(index === 0 ? new FirstNoteParagraph(child2, new EndnoteRefRun()) : child2);
      }
    };
    EndnotesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          wpc: "xmlns:wpc",
          mc: "xmlns:mc",
          o: "xmlns:o",
          r: "xmlns:r",
          m: "xmlns:m",
          v: "xmlns:v",
          wp14: "xmlns:wp14",
          wp: "xmlns:wp",
          w10: "xmlns:w10",
          w: "xmlns:w",
          w14: "xmlns:w14",
          w15: "xmlns:w15",
          wpg: "xmlns:wpg",
          wpi: "xmlns:wpi",
          wne: "xmlns:wne",
          wps: "xmlns:wps",
          Ignorable: "mc:Ignorable"
        });
      }
    };
    Endnotes = class extends XmlComponent {
      constructor() {
        super("w:endnotes");
        _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
        _defineProperty(this, "highestId", 0);
        this.root.push(new EndnotesAttributes({
          wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
          o: "urn:schemas-microsoft-com:office:office",
          r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
          v: "urn:schemas-microsoft-com:vml",
          wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          w10: "urn:schemas-microsoft-com:office:word",
          w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          w14: "http://schemas.microsoft.com/office/word/2010/wordml",
          w15: "http://schemas.microsoft.com/office/word/2012/wordml",
          wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          wne: "http://schemas.microsoft.com/office/word/2006/wordml",
          wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
          Ignorable: "w14 w15 wp14"
        }));
        const begin = new Endnote({
          id: -1,
          type: EndnoteType.SEPARATOR,
          children: [new Paragraph({
            spacing: {
              after: 0,
              line: 240,
              lineRule: LineRuleType.AUTO
            },
            children: [new SeperatorRun()]
          })]
        });
        this.root.push(begin);
        const spacing = new Endnote({
          id: 0,
          type: EndnoteType.CONTINUATION_SEPARATOR,
          children: [new Paragraph({
            spacing: {
              after: 0,
              line: 240,
              lineRule: LineRuleType.AUTO
            },
            children: [new ContinuationSeperatorRun()]
          })]
        });
        this.root.push(spacing);
      }
      createEndnote(id, paragraph2) {
        const endnote = new Endnote({
          id,
          children: paragraph2
        });
        this.root.push(endnote);
        if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
      }
      /**
      * The id of the endnote that a reference run brings with it, which is added to the endnotes the first time the run
      * is written, with an id no other endnote has. Word has endnotes only in a document's body, so a run written
      * anywhere else, such as in a header, has none, and its endnote isn't added.
      *
      * @internal
      * @param reference - The run, which has the same endnote each time it is written
      * @param endnote - The endnote's content
      * @param context - The context the run is written in
      * @returns The endnote's id, or undefined outside the document's body
      */
      idOf(reference2, endnote, context) {
        if (context.viewWrapper !== context.file.Document) return;
        const existing = this.ownNotes.get(reference2);
        if (existing !== void 0) return existing;
        const id = this.highestId + 1;
        this.createEndnote(id, endnote.children);
        this.ownNotes.set(reference2, id);
        return id;
      }
      /**
      * Formats the endnotes, with the page numbers worked out for their document written into their fields, when the
      * document's body is written with an estimate of its pages.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        fillPartPageNumbers(xml, context);
        return xml;
      }
    };
    EndnotesWrapper = class {
      constructor() {
        _defineProperty(this, "endnotes", void 0);
        _defineProperty(this, "relationships", void 0);
        this.endnotes = new Endnotes();
        this.relationships = new Relationships();
      }
      get View() {
        return this.endnotes;
      }
      get Relationships() {
        return this.relationships;
      }
    };
    FooterAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          wpc: "xmlns:wpc",
          mc: "xmlns:mc",
          o: "xmlns:o",
          r: "xmlns:r",
          m: "xmlns:m",
          v: "xmlns:v",
          wp14: "xmlns:wp14",
          wp: "xmlns:wp",
          w10: "xmlns:w10",
          w: "xmlns:w",
          w14: "xmlns:w14",
          w15: "xmlns:w15",
          wpg: "xmlns:wpg",
          wpi: "xmlns:wpi",
          wne: "xmlns:wne",
          wps: "xmlns:wps",
          cp: "xmlns:cp",
          dc: "xmlns:dc",
          dcterms: "xmlns:dcterms",
          dcmitype: "xmlns:dcmitype",
          xsi: "xmlns:xsi",
          type: "xsi:type"
        });
      }
    };
    Footer$1 = class extends InitializableXmlComponent {
      constructor(referenceNumber, initContent) {
        super("w:ftr", initContent);
        _defineProperty(this, "refId", void 0);
        this.refId = referenceNumber;
        if (!initContent) this.root.push(new FooterAttributes({
          wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
          o: "urn:schemas-microsoft-com:office:office",
          r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
          v: "urn:schemas-microsoft-com:vml",
          wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          w10: "urn:schemas-microsoft-com:office:word",
          w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          w14: "http://schemas.microsoft.com/office/word/2010/wordml",
          w15: "http://schemas.microsoft.com/office/word/2012/wordml",
          wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          wne: "http://schemas.microsoft.com/office/word/2006/wordml",
          wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
        }));
      }
      get ReferenceId() {
        return this.refId;
      }
      add(item) {
        this.root.push(item);
      }
      /**
      * Formats the footer, with the page numbers worked out for its document written into its fields, when the document's
      * body is written with an estimate of its pages.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        fillPartPageNumbers(xml, context, this.refId);
        return xml;
      }
    };
    FooterWrapper = class {
      constructor(media, referenceId, initContent) {
        _defineProperty(this, "media", void 0);
        _defineProperty(this, "footer", void 0);
        _defineProperty(this, "relationships", void 0);
        this.media = media;
        this.footer = new Footer$1(referenceId, initContent);
        this.relationships = new Relationships();
      }
      add(item) {
        this.footer.add(item);
      }
      addChildElement(childElement) {
        this.footer.addChildElement(childElement);
      }
      get View() {
        return this.footer;
      }
      get Relationships() {
        return this.relationships;
      }
      get Media() {
        return this.media;
      }
    };
    FootnoteAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          type: "w:type",
          id: "w:id"
        });
      }
    };
    FootnoteRef = class extends XmlComponent {
      constructor() {
        super("w:footnoteRef");
      }
    };
    FootnoteRefRun = class extends Run {
      constructor() {
        super({ style: "FootnoteReference" });
        this.root.push(new FootnoteRef());
      }
    };
    FootnoteType = {
      /** Separator line between body text and footnotes */
      SEPERATOR: "separator",
      /** Continuation separator for footnotes spanning pages */
      CONTINUATION_SEPERATOR: "continuationSeparator"
    };
    Footnote = class extends XmlComponent {
      constructor(options) {
        super("w:footnote");
        this.root.push(new FootnoteAttributes({
          type: options.type,
          id: options.id
        }));
        for (const [index, child2] of options.children.entries()) this.root.push(index === 0 ? new FirstNoteParagraph(child2, new FootnoteRefRun()) : child2);
      }
    };
    FootnotesAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          wpc: "xmlns:wpc",
          mc: "xmlns:mc",
          o: "xmlns:o",
          r: "xmlns:r",
          m: "xmlns:m",
          v: "xmlns:v",
          wp14: "xmlns:wp14",
          wp: "xmlns:wp",
          w10: "xmlns:w10",
          w: "xmlns:w",
          w14: "xmlns:w14",
          w15: "xmlns:w15",
          wpg: "xmlns:wpg",
          wpi: "xmlns:wpi",
          wne: "xmlns:wne",
          wps: "xmlns:wps",
          Ignorable: "mc:Ignorable"
        });
      }
    };
    FootNotes = class extends XmlComponent {
      constructor() {
        super("w:footnotes");
        _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
        _defineProperty(this, "highestId", 0);
        this.root.push(new FootnotesAttributes({
          wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
          o: "urn:schemas-microsoft-com:office:office",
          r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
          v: "urn:schemas-microsoft-com:vml",
          wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          w10: "urn:schemas-microsoft-com:office:word",
          w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          w14: "http://schemas.microsoft.com/office/word/2010/wordml",
          w15: "http://schemas.microsoft.com/office/word/2012/wordml",
          wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          wne: "http://schemas.microsoft.com/office/word/2006/wordml",
          wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
          Ignorable: "w14 w15 wp14"
        }));
        const begin = new Footnote({
          id: -1,
          type: FootnoteType.SEPERATOR,
          children: [new Paragraph({
            spacing: {
              after: 0,
              line: 240,
              lineRule: LineRuleType.AUTO
            },
            children: [new SeperatorRun()]
          })]
        });
        this.root.push(begin);
        const spacing = new Footnote({
          id: 0,
          type: FootnoteType.CONTINUATION_SEPERATOR,
          children: [new Paragraph({
            spacing: {
              after: 0,
              line: 240,
              lineRule: LineRuleType.AUTO
            },
            children: [new ContinuationSeperatorRun()]
          })]
        });
        this.root.push(spacing);
      }
      /**
      * Creates and adds a new footnote to the collection.
      *
      * @param id - Unique numeric identifier for the footnote
      * @param paragraph - Array of paragraphs that make up the footnote content
      */
      createFootNote(id, paragraph2) {
        const footnote = new Footnote({
          id,
          children: paragraph2
        });
        this.root.push(footnote);
        if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
      }
      /**
      * The id of the footnote that a reference run brings with it, which is added to the footnotes the first time the
      * run is written, with an id no other footnote has. Word has footnotes only in a document's body, so a run written
      * anywhere else, such as in a header, has none, and its footnote isn't added.
      *
      * @internal
      * @param reference - The run, which has the same footnote each time it is written
      * @param footnote - The footnote's content
      * @param context - The context the run is written in
      * @returns The footnote's id, or undefined outside the document's body
      */
      idOf(reference2, footnote, context) {
        if (context.viewWrapper !== context.file.Document) return;
        const existing = this.ownNotes.get(reference2);
        if (existing !== void 0) return existing;
        const id = this.highestId + 1;
        this.createFootNote(id, footnote.children);
        this.ownNotes.set(reference2, id);
        return id;
      }
      /**
      * Formats the footnotes, with the page numbers worked out for their document written into their fields, when the
      * document's body is written with an estimate of its pages.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        fillPartPageNumbers(xml, context);
        return xml;
      }
    };
    FootnotesWrapper = class {
      constructor() {
        _defineProperty(this, "footnotess", void 0);
        _defineProperty(this, "relationships", void 0);
        this.footnotess = new FootNotes();
        this.relationships = new Relationships();
      }
      get View() {
        return this.footnotess;
      }
      get Relationships() {
        return this.relationships;
      }
    };
    HeaderAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          wpc: "xmlns:wpc",
          mc: "xmlns:mc",
          o: "xmlns:o",
          r: "xmlns:r",
          m: "xmlns:m",
          v: "xmlns:v",
          wp14: "xmlns:wp14",
          wp: "xmlns:wp",
          w10: "xmlns:w10",
          w: "xmlns:w",
          w14: "xmlns:w14",
          w15: "xmlns:w15",
          wpg: "xmlns:wpg",
          wpi: "xmlns:wpi",
          wne: "xmlns:wne",
          wps: "xmlns:wps",
          cp: "xmlns:cp",
          dc: "xmlns:dc",
          dcterms: "xmlns:dcterms",
          dcmitype: "xmlns:dcmitype",
          xsi: "xmlns:xsi",
          type: "xsi:type",
          cx: "xmlns:cx",
          cx1: "xmlns:cx1",
          cx2: "xmlns:cx2",
          cx3: "xmlns:cx3",
          cx4: "xmlns:cx4",
          cx5: "xmlns:cx5",
          cx6: "xmlns:cx6",
          cx7: "xmlns:cx7",
          cx8: "xmlns:cx8",
          w16cid: "xmlns:w16cid",
          w16se: "xmlns:w16se"
        });
      }
    };
    Header$1 = class extends InitializableXmlComponent {
      constructor(referenceNumber, initContent) {
        super("w:hdr", initContent);
        _defineProperty(this, "refId", void 0);
        this.refId = referenceNumber;
        if (!initContent) this.root.push(new HeaderAttributes({
          wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
          o: "urn:schemas-microsoft-com:office:office",
          r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
          v: "urn:schemas-microsoft-com:vml",
          wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          w10: "urn:schemas-microsoft-com:office:word",
          w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          w14: "http://schemas.microsoft.com/office/word/2010/wordml",
          w15: "http://schemas.microsoft.com/office/word/2012/wordml",
          wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          wne: "http://schemas.microsoft.com/office/word/2006/wordml",
          wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
          cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
          cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
          cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
          cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
          cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
          cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
          cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
          cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
          cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
          w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
          w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
        }));
      }
      get ReferenceId() {
        return this.refId;
      }
      add(item) {
        this.root.push(item);
      }
      /**
      * Formats the header, with the page numbers worked out for its document written into its fields, when the document's
      * body is written with an estimate of its pages.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        fillPartPageNumbers(xml, context, this.refId);
        return xml;
      }
    };
    HeaderWrapper = class {
      constructor(media, referenceId, initContent) {
        _defineProperty(this, "media", void 0);
        _defineProperty(this, "header", void 0);
        _defineProperty(this, "relationships", void 0);
        this.media = media;
        this.header = new Header$1(referenceId, initContent);
        this.relationships = new Relationships();
      }
      add(item) {
        this.header.add(item);
        return this;
      }
      addChildElement(childElement) {
        this.header.addChildElement(childElement);
      }
      get View() {
        return this.header;
      }
      get Relationships() {
        return this.relationships;
      }
      get Media() {
        return this.media;
      }
    };
    sequentialMediaPaths = () => {
      const counts = /* @__PURE__ */ new Map();
      return (extension) => {
        var _counts$get;
        const count = ((_counts$get = counts.get(extension)) !== null && _counts$get !== void 0 ? _counts$get : 0) + 1;
        counts.set(extension, count);
        return `media/image${count}.${extension}`;
      };
    };
    Media = class {
      /**
      * @param takePath - Gives each image its path under word/, by its extension, so that it doesn't take the path of
      * another part of the package, such as a template's image. Default numbers them by type, media/image1.png,
      * media/image2.png and so on
      */
      constructor(takePath = sequentialMediaPaths()) {
        _defineProperty(this, "map", /* @__PURE__ */ new Map());
        _defineProperty(this, "takePath", void 0);
        this.takePath = takePath;
      }
      /**
      * Adds an image to the media collection, once: an image added again under the same key, such as one used in the
      * body and in a header, keeps the file name it was given the first time.
      *
      * @param key - Unique identifier for this image, which the XML refers to it by until it is packed
      * @param mediaData - Complete image data including type, transformation, and raw data
      */
      addImage(key, mediaData) {
        if (this.map.has(key)) return;
        const path = this.takePath(mediaData.type);
        this.map.set(key, _objectSpread2(_objectSpread2({}, mediaData), {}, { fileName: path.slice(path.lastIndexOf("/") + 1) }));
      }
      /**
      * Gets all images as an array, in the order they were added, each with the file name it is written with.
      *
      * @returns Read-only array of all media data in the collection
      */
      get Array() {
        return Array.from(this.map.values());
      }
      /**
      * Gets all images with the keys they were added under, in the order they were added.
      *
      * @returns Read-only array of each image's key and media data, whose file name is the one it is written with
      */
      get Entries() {
        return Array.from(this.map.entries());
      }
    };
    LevelFormat = {
      /** Decimal numbering (1, 2, 3...). */
      DECIMAL: "decimal",
      /** Uppercase roman numerals (I, II, III...). */
      UPPER_ROMAN: "upperRoman",
      /** Lowercase roman numerals (i, ii, iii...). */
      LOWER_ROMAN: "lowerRoman",
      /** Uppercase letters (A, B, C...). */
      UPPER_LETTER: "upperLetter",
      /** Lowercase letters (a, b, c...). */
      LOWER_LETTER: "lowerLetter",
      /** Ordinal numbers (1st, 2nd, 3rd...). */
      ORDINAL: "ordinal",
      /** Cardinal text (one, two, three...). */
      CARDINAL_TEXT: "cardinalText",
      /** Ordinal text (first, second, third...). */
      ORDINAL_TEXT: "ordinalText",
      /** Hexadecimal numbering. */
      HEX: "hex",
      /** Chicago Manual of Style numbering. */
      CHICAGO: "chicago",
      /** Ideograph digital numbering. */
      IDEOGRAPH__DIGITAL: "ideographDigital",
      /** Japanese counting system. */
      JAPANESE_COUNTING: "japaneseCounting",
      /** Japanese aiueo ordering. */
      AIUEO: "aiueo",
      /** Japanese iroha ordering. */
      IROHA: "iroha",
      /** Full-width decimal numbering. */
      DECIMAL_FULL_WIDTH: "decimalFullWidth",
      /** Half-width decimal numbering. */
      DECIMAL_HALF_WIDTH: "decimalHalfWidth",
      /** Japanese legal numbering. */
      JAPANESE_LEGAL: "japaneseLegal",
      /** Japanese digital ten thousand numbering. */
      JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
      /** Decimal numbers enclosed in circles. */
      DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
      /** Full-width decimal numbering variant 2. */
      DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
      /** Full-width aiueo ordering. */
      AIUEO_FULL_WIDTH: "aiueoFullWidth",
      /** Full-width iroha ordering. */
      IROHA_FULL_WIDTH: "irohaFullWidth",
      /** Decimal with leading zeros. */
      DECIMAL_ZERO: "decimalZero",
      /** Bullet points. */
      BULLET: "bullet",
      /** Korean ganada ordering. */
      GANADA: "ganada",
      /** Korean chosung ordering. */
      CHOSUNG: "chosung",
      /** Decimal enclosed with fullstop. */
      DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
      /** Decimal enclosed in parentheses. */
      DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
      /** Decimal enclosed in circles (Chinese). */
      DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
      /** Ideograph enclosed in circles. */
      IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
      /** Traditional ideograph numbering. */
      IDEOGRAPH_TRADITIONAL: "ideographTraditional",
      /** Ideograph zodiac numbering. */
      IDEOGRAPH_ZODIAC: "ideographZodiac",
      /** Traditional ideograph zodiac numbering. */
      IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
      /** Taiwanese counting system. */
      TAIWANESE_COUNTING: "taiwaneseCounting",
      /** Traditional ideograph legal numbering. */
      IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
      /** Taiwanese counting thousand system. */
      TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
      /** Taiwanese digital numbering. */
      TAIWANESE_DIGITAL: "taiwaneseDigital",
      /** Chinese counting system. */
      CHINESE_COUNTING: "chineseCounting",
      /** Simplified Chinese legal numbering. */
      CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
      /** Chinese counting thousand system. */
      CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
      /** Korean digital numbering. */
      KOREAN_DIGITAL: "koreanDigital",
      /** Korean counting system. */
      KOREAN_COUNTING: "koreanCounting",
      /** Korean legal numbering. */
      KOREAN_LEGAL: "koreanLegal",
      /** Korean digital numbering variant 2. */
      KOREAN_DIGITAL2: "koreanDigital2",
      /** Vietnamese counting system. */
      VIETNAMESE_COUNTING: "vietnameseCounting",
      /** Russian lowercase numbering. */
      RUSSIAN_LOWER: "russianLower",
      /** Russian uppercase numbering. */
      RUSSIAN_UPPER: "russianUpper",
      /** No numbering. */
      NONE: "none",
      /** Number enclosed in dashes. */
      NUMBER_IN_DASH: "numberInDash",
      /** Hebrew numbering variant 1. */
      HEBREW1: "hebrew1",
      /** Hebrew numbering variant 2. */
      HEBREW2: "hebrew2",
      /** Arabic alpha numbering. */
      ARABIC_ALPHA: "arabicAlpha",
      /** Arabic abjad numbering. */
      ARABIC_ABJAD: "arabicAbjad",
      /** Hindi vowels. */
      HINDI_VOWELS: "hindiVowels",
      /** Hindi consonants. */
      HINDI_CONSONANTS: "hindiConsonants",
      /** Hindi numbers. */
      HINDI_NUMBERS: "hindiNumbers",
      /** Hindi counting system. */
      HINDI_COUNTING: "hindiCounting",
      /** Thai letters. */
      THAI_LETTERS: "thaiLetters",
      /** Thai numbers. */
      THAI_NUMBERS: "thaiNumbers",
      /** Thai counting system. */
      THAI_COUNTING: "thaiCounting",
      /** Thai Baht text. */
      BAHT_TEXT: "bahtText",
      /** Dollar text. */
      DOLLAR_TEXT: "dollarText",
      /** Custom numbering format. */
      CUSTOM: "custom"
    };
    LevelAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          ilvl: "w:ilvl",
          tentative: "w:tentative"
        });
      }
    };
    NumberFormat$1 = class extends XmlComponent {
      constructor(value) {
        super("w:numFmt");
        this.root.push(new Attributes({ val: value }));
      }
    };
    LevelText = class extends XmlComponent {
      constructor(value) {
        super("w:lvlText");
        this.root.push(new Attributes({ val: value }));
      }
    };
    levelAlignment = (value) => {
      switch (value) {
        case AlignmentType.CENTER:
          return "center";
        case AlignmentType.END:
        case AlignmentType.RIGHT:
          return "right";
        default:
          return "left";
      }
    };
    LevelJc = class extends XmlComponent {
      constructor(value) {
        super("w:lvlJc");
        this.root.push(new Attributes({ val: levelAlignment(value) }));
      }
    };
    Suffix = class extends XmlComponent {
      constructor(value) {
        super("w:suff");
        this.root.push(new Attributes({ val: value }));
      }
    };
    IsLegalNumberingStyle = class extends XmlComponent {
      constructor() {
        super("w:isLgl");
      }
    };
    LevelBase = class extends XmlComponent {
      /**
      * Creates a new numbering level.
      *
      * @param options - Level configuration options
      * @throws Error if level is greater than 9 (Word limitation)
      */
      constructor({ level, format: format2, text: text2, alignment = AlignmentType.START, start = 1, style, suffix, isLegalNumberingStyle }) {
        super("w:lvl");
        _defineProperty(this, "paragraphProperties", void 0);
        _defineProperty(this, "runProperties", void 0);
        this.root.push(new NumberValueElement("w:start", decimalNumber(start)));
        if (format2) this.root.push(new NumberFormat$1(format2));
        if (style === null || style === void 0 ? void 0 : style.style) this.root.push(createParagraphStyle(style.style));
        if (isLegalNumberingStyle) this.root.push(new IsLegalNumberingStyle());
        if (suffix) this.root.push(new Suffix(suffix));
        if (text2) this.root.push(new LevelText(text2));
        this.root.push(new LevelJc(alignment));
        this.paragraphProperties = new ParagraphProperties(style && style.paragraph, {
          implicitListParagraphStyle: false,
          inListOrder: false
        });
        this.runProperties = new RunProperties((style === null || style === void 0 ? void 0 : style.run) && _objectSpread2(_objectSpread2({}, style.run), {}, {
          highlight: void 0,
          math: void 0,
          revision: void 0
        }));
        this.root.push(this.paragraphProperties);
        this.root.push(this.runProperties);
        if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
        this.root.push(new LevelAttributes({
          ilvl: decimalNumber(level),
          tentative: 1
        }));
      }
    };
    Level = class extends LevelBase {
    };
    MultiLevelType = class extends XmlComponent {
      /**
      * Creates a new multi-level type specification.
      *
      * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
      */
      constructor(value) {
        super("w:multiLevelType");
        this.root.push(new Attributes({ val: value }));
      }
    };
    AbstractNumberingAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          abstractNumId: "w:abstractNumId",
          restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
        });
      }
    };
    AbstractNumbering = class extends XmlComponent {
      /**
      * Creates a new abstract numbering definition.
      *
      * @param id - Unique identifier for this abstract numbering definition
      * @param levelOptions - Array of level definitions (up to 9 levels)
      */
      constructor(id, levelOptions) {
        super("w:abstractNum");
        _defineProperty(
          this,
          /** The unique identifier for this abstract numbering definition. */
          "id",
          void 0
        );
        this.root.push(new AbstractNumberingAttributes({
          abstractNumId: decimalNumber(id),
          restartNumberingAfterBreak: 0
        }));
        this.root.push(new MultiLevelType("hybridMultilevel"));
        this.id = id;
        for (const option of levelOptions) this.root.push(new Level(option));
      }
    };
    AbstractNumId = class extends XmlComponent {
      constructor(value) {
        super("w:abstractNumId");
        this.root.push(new Attributes({ val: value }));
      }
    };
    NumAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { numId: "w:numId" });
      }
    };
    ConcreteNumbering = class extends XmlComponent {
      /**
      * Creates a new concrete numbering instance.
      *
      * @param options - Configuration options for the numbering instance
      */
      constructor(options) {
        super("w:num");
        _defineProperty(
          this,
          /** The unique identifier for this numbering instance. */
          "numId",
          void 0
        );
        _defineProperty(
          this,
          /** The reference name for this numbering instance. */
          "reference",
          void 0
        );
        _defineProperty(
          this,
          /** The instance number for tracking multiple uses. */
          "instance",
          void 0
        );
        _defineProperty(
          this,
          /** For a list a paragraph restarts, the id of that restart, as {@link IConcreteNumberingOptions.restartedListId} describes. */
          "restartedListId",
          void 0
        );
        this.numId = options.numId;
        this.reference = options.reference;
        this.instance = options.instance;
        this.restartedListId = options.restartedListId;
        this.root.push(new NumAttributes({ numId: decimalNumber(options.numId) }));
        this.root.push(new AbstractNumId(decimalNumber(options.abstractNumId)));
        if (options.overrideLevels && options.overrideLevels.length) for (const level of options.overrideLevels) this.root.push(new LevelOverride(level.num, level.start));
      }
    };
    LevelOverrideAttributes = class extends XmlAttributeComponent {
      constructor(..._args2) {
        super(..._args2);
        _defineProperty(this, "xmlKeys", { ilvl: "w:ilvl" });
      }
    };
    LevelOverride = class extends XmlComponent {
      /**
      * Creates a new level override.
      *
      * @param levelNum - The level number to override (0-8)
      * @param start - Optional starting number for the level
      */
      constructor(levelNum, start) {
        super("w:lvlOverride");
        this.root.push(new LevelOverrideAttributes({ ilvl: levelNum }));
        if (start !== void 0) this.root.push(new StartOverride(start));
      }
    };
    StartOverrideAttributes = class extends XmlAttributeComponent {
      constructor(..._args3) {
        super(..._args3);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    StartOverride = class extends XmlComponent {
      /**
      * Creates a new start override.
      *
      * @param start - The starting number
      */
      constructor(start) {
        super("w:startOverride");
        this.root.push(new StartOverrideAttributes({ val: start }));
      }
    };
    Numbering = class extends XmlComponent {
      /**
      * Creates a new numbering definition collection.
      *
      * Initializes the numbering with a default bullet list configuration and
      * any custom numbering configurations provided in the options.
      *
      * @param options - Configuration options for numbering definitions
      */
      constructor(options) {
        super("w:numbering");
        _defineProperty(this, "abstractNumberingMap", /* @__PURE__ */ new Map());
        _defineProperty(this, "concreteNumberingMap", /* @__PURE__ */ new Map());
        _defineProperty(this, "referenceConfigMap", /* @__PURE__ */ new Map());
        _defineProperty(this, "abstractNumUniqueNumericId", abstractNumUniqueNumericIdGen());
        _defineProperty(this, "concreteNumUniqueNumericId", concreteNumUniqueNumericIdGen());
        this.root.push(new DocumentAttributes([
          "wpc",
          "mc",
          "o",
          "r",
          "m",
          "v",
          "wp14",
          "wp",
          "w10",
          "w",
          "w14",
          "w15",
          "wpg",
          "wpi",
          "wne",
          "wps"
        ], "w14 w15 wp14"));
        const abstractNumbering = new AbstractNumbering(this.abstractNumUniqueNumericId(), [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: convertInchesToTwip(0.5),
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 1,
            format: LevelFormat.BULLET,
            text: "\u25CB",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: convertInchesToTwip(1),
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 2,
            format: LevelFormat.BULLET,
            text: "\u25A0",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 2160,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 3,
            format: LevelFormat.BULLET,
            text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 2880,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 4,
            format: LevelFormat.BULLET,
            text: "\u25CB",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 3600,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 5,
            format: LevelFormat.BULLET,
            text: "\u25A0",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 4320,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 6,
            format: LevelFormat.BULLET,
            text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 5040,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 7,
            format: LevelFormat.BULLET,
            text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 5760,
              hanging: convertInchesToTwip(0.25)
            } } }
          },
          {
            level: 8,
            format: LevelFormat.BULLET,
            text: "\u25CF",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: {
              left: 6480,
              hanging: convertInchesToTwip(0.25)
            } } }
          }
        ]);
        this.concreteNumberingMap.set("default-bullet-numbering", new ConcreteNumbering({
          numId: 1,
          abstractNumId: abstractNumbering.id,
          reference: "default-bullet-numbering",
          instance: 0,
          overrideLevels: [{
            num: 0,
            start: 1
          }]
        }));
        this.abstractNumberingMap.set("default-bullet-numbering", abstractNumbering);
        for (const con of options.config) {
          this.abstractNumberingMap.set(con.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), con.levels));
          this.referenceConfigMap.set(con.reference, con.levels);
        }
      }
      /**
      * Prepares the numbering definitions for XML serialization.
      *
      * Adds all abstract and concrete numbering definitions to the XML tree.
      *
      * @param context - The XML context
      * @returns The prepared XML object
      */
      prepForXml(context) {
        this.root.splice(1, this.root.length - 1, ...this.abstractNumberingMap.values(), ...this.concreteNumberingMap.values());
        return super.prepForXml(context);
      }
      /**
      * Creates a concrete numbering instance from an abstract numbering definition.
      *
      * This method creates a new concrete numbering instance that references an
      * abstract numbering definition. It's used internally when paragraphs reference
      * numbering configurations.
      *
      * @param reference - The reference name of the abstract numbering definition
      * @param instance - The instance number for this concrete numbering
      * @param definition - The list's definition, for a list a paragraph gives its own definition of. It is added with
      * its reference, unless the numbering already has a list with that reference, such as one of the document's
      * `numbering` option, which is kept
      * @param restartedListId - For a list a paragraph starts again with `restart`, the id of that restart. The list is
      * then that restart's own, not the `instance`'s
      */
      createConcreteNumberingInstance(reference2, instance, definition, restartedListId) {
        var _this$referenceConfig;
        if (definition && !this.abstractNumberingMap.has(definition.reference)) {
          this.abstractNumberingMap.set(definition.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), definition.levels));
          this.referenceConfigMap.set(definition.reference, definition.levels);
        }
        const abstractNumbering = this.abstractNumberingMap.get(reference2);
        if (!abstractNumbering) return;
        const fullReference = listKey(reference2, instance, restartedListId);
        if (this.concreteNumberingMap.has(fullReference)) return;
        const referenceConfigLevels = (_this$referenceConfig = this.referenceConfigMap.get(reference2)) !== null && _this$referenceConfig !== void 0 ? _this$referenceConfig : [{ level: 0 }];
        const concreteNumberingSettings = {
          numId: this.concreteNumUniqueNumericId(),
          abstractNumId: abstractNumbering.id,
          reference: reference2,
          instance,
          restartedListId,
          overrideLevels: referenceConfigLevels.map(({ level, start = 1 }) => ({
            num: level,
            start: decimalNumber(start)
          }))
        };
        this.concreteNumberingMap.set(fullReference, new ConcreteNumbering(concreteNumberingSettings));
      }
      /**
      * Gets all concrete numbering instances.
      *
      * @returns An array of all concrete numbering instances
      */
      get ConcreteNumbering() {
        return Array.from(this.concreteNumberingMap.values());
      }
      /**
      * Gets all reference configurations.
      *
      * @returns An array of all numbering reference configurations
      */
      get ReferenceConfig() {
        return Array.from(this.referenceConfigMap.values());
      }
    };
    PackageParts = class {
      /**
      * @param contentTypes - Where each part's content type is added
      * @param existingPaths - The paths under word/ of the parts the package already has, such as a template's charts
      * and images, which new parts don't take
      */
      constructor(contentTypes, existingPaths = /* @__PURE__ */ new Set()) {
        _defineProperty(this, "contentTypes", void 0);
        _defineProperty(this, "paths", /* @__PURE__ */ new Map());
        _defineProperty(this, "taken", void 0);
        _defineProperty(this, "folders", /* @__PURE__ */ new WeakMap());
        this.contentTypes = contentTypes;
        this.taken = new Set(existingPaths);
      }
      /**
      * Adds a part, and its content type, once.
      *
      * @returns The part's path under word/, such as "charts/chart1.xml"
      */
      add(part) {
        const added = this.paths.get(part);
        if (added !== void 0) return added;
        const { folder, name, extension, contentType } = part.options;
        const path = this.takePath(folder, name, extension);
        this.paths.set(part, path);
        this.contentTypes.addOverride(contentType, `/word/${path}`);
        return path;
      }
      /**
      * Takes the lowest-numbered path in a folder that nothing has yet, so that nothing else is written there: the
      * package's own parts, the parts added, and the document's images, which `Media` names with this, as Word names
      * them: media/image1.png, media/image2.png and so on.
      *
      * @param folder - The folder under word/, such as "media"
      * @param name - The start of the file name, such as "image"
      * @param extension - The file name's extension, such as "png"
      * @returns The path under word/, such as "media/image1.png"
      */
      takePath(folder, name, extension) {
        let index = 1;
        while (this.taken.has(`${folder}/${name}${index}.${extension}`)) index++;
        const path = `${folder}/${name}${index}.${extension}`;
        this.taken.add(path);
        return path;
      }
      /**
      * Each part added, with its path under word/, in the order they were added.
      *
      * A part related as an OLE object is listed too, though the parts are typed as they were before a part could be:
      * `File`, whose type is public, has these parts, and the compiler only writes their content.
      */
      get Array() {
        return [...this.paths].map(([part, path]) => ({
          part,
          path
        }));
      }
      /**
      * Creates the relationships of a part whose XML is being written, so the parts its XML refers to are found from its
      * folder.
      *
      * @param path - The part's path under word/
      */
      createRelationships(path) {
        const relationships = new Relationships();
        this.folders.set(relationships, path.slice(0, path.indexOf("/")));
        return relationships;
      }
      /**
      * The target of a relationship to a part, relative to the part the relationships are from. The document, headers,
      * footers, footnotes, endnotes and comments are all in word/.
      *
      * @param path - The part's path under word/
      */
      getTarget(relationships, path) {
        const from = this.folders.get(relationships);
        if (from === void 0) return path;
        return path.startsWith(`${from}/`) ? path.slice(from.length + 1) : `../${path}`;
      }
    };
    createCompatibilitySetting = (version) => new BuilderElement({
      name: "w:compatSetting",
      attributes: {
        version: {
          key: "w:val",
          value: version
        },
        name: {
          key: "w:name",
          value: "compatibilityMode"
        },
        uri: {
          key: "w:uri",
          value: "http://schemas.microsoft.com/office/word"
        }
      }
    });
    Compatibility = class extends XmlComponent {
      constructor(options) {
        super("w:compat");
        if (options.useSingleBorderforContiguousCells) this.root.push(new OnOffElement("w:useSingleBorderforContiguousCells", options.useSingleBorderforContiguousCells));
        if (options.wordPerfectJustification) this.root.push(new OnOffElement("w:wpJustification", options.wordPerfectJustification));
        if (options.noTabStopForHangingIndent) this.root.push(new OnOffElement("w:noTabHangInd", options.noTabStopForHangingIndent));
        if (options.noLeading) this.root.push(new OnOffElement("w:noLeading", options.noLeading));
        if (options.spaceForUnderline) this.root.push(new OnOffElement("w:spaceForUL", options.spaceForUnderline));
        if (options.noColumnBalance) this.root.push(new OnOffElement("w:noColumnBalance", options.noColumnBalance));
        if (options.balanceSingleByteDoubleByteWidth) this.root.push(new OnOffElement("w:balanceSingleByteDoubleByteWidth", options.balanceSingleByteDoubleByteWidth));
        if (options.noExtraLineSpacing) this.root.push(new OnOffElement("w:noExtraLineSpacing", options.noExtraLineSpacing));
        if (options.doNotLeaveBackslashAlone) this.root.push(new OnOffElement("w:doNotLeaveBackslashAlone", options.doNotLeaveBackslashAlone));
        if (options.underlineTrailingSpaces) this.root.push(new OnOffElement("w:ulTrailSpace", options.underlineTrailingSpaces));
        if (options.doNotExpandShiftReturn) this.root.push(new OnOffElement("w:doNotExpandShiftReturn", options.doNotExpandShiftReturn));
        if (options.spacingInWholePoints) this.root.push(new OnOffElement("w:spacingInWholePoints", options.spacingInWholePoints));
        if (options.lineWrapLikeWord6) this.root.push(new OnOffElement("w:lineWrapLikeWord6", options.lineWrapLikeWord6));
        if (options.printBodyTextBeforeHeader) this.root.push(new OnOffElement("w:printBodyTextBeforeHeader", options.printBodyTextBeforeHeader));
        if (options.printColorsBlack) this.root.push(new OnOffElement("w:printColBlack", options.printColorsBlack));
        if (options.spaceWidth) this.root.push(new OnOffElement("w:wpSpaceWidth", options.spaceWidth));
        if (options.showBreaksInFrames) this.root.push(new OnOffElement("w:showBreaksInFrames", options.showBreaksInFrames));
        if (options.subFontBySize) this.root.push(new OnOffElement("w:subFontBySize", options.subFontBySize));
        if (options.suppressBottomSpacing) this.root.push(new OnOffElement("w:suppressBottomSpacing", options.suppressBottomSpacing));
        if (options.suppressTopSpacing) this.root.push(new OnOffElement("w:suppressTopSpacing", options.suppressTopSpacing));
        if (options.suppressSpacingAtTopOfPage) this.root.push(new OnOffElement("w:suppressSpacingAtTopOfPage", options.suppressSpacingAtTopOfPage));
        if (options.suppressTopSpacingWP) this.root.push(new OnOffElement("w:suppressTopSpacingWP", options.suppressTopSpacingWP));
        if (options.suppressSpBfAfterPgBrk) this.root.push(new OnOffElement("w:suppressSpBfAfterPgBrk", options.suppressSpBfAfterPgBrk));
        if (options.swapBordersFacingPages) this.root.push(new OnOffElement("w:swapBordersFacingPages", options.swapBordersFacingPages));
        if (options.convertMailMergeEsc) this.root.push(new OnOffElement("w:convMailMergeEsc", options.convertMailMergeEsc));
        if (options.truncateFontHeightsLikeWP6) this.root.push(new OnOffElement("w:truncateFontHeightsLikeWP6", options.truncateFontHeightsLikeWP6));
        if (options.macWordSmallCaps) this.root.push(new OnOffElement("w:mwSmallCaps", options.macWordSmallCaps));
        if (options.usePrinterMetrics) this.root.push(new OnOffElement("w:usePrinterMetrics", options.usePrinterMetrics));
        if (options.doNotSuppressParagraphBorders) this.root.push(new OnOffElement("w:doNotSuppressParagraphBorders", options.doNotSuppressParagraphBorders));
        if (options.wrapTrailSpaces) this.root.push(new OnOffElement("w:wrapTrailSpaces", options.wrapTrailSpaces));
        if (options.footnoteLayoutLikeWW8) this.root.push(new OnOffElement("w:footnoteLayoutLikeWW8", options.footnoteLayoutLikeWW8));
        if (options.shapeLayoutLikeWW8) this.root.push(new OnOffElement("w:shapeLayoutLikeWW8", options.shapeLayoutLikeWW8));
        if (options.alignTablesRowByRow) this.root.push(new OnOffElement("w:alignTablesRowByRow", options.alignTablesRowByRow));
        if (options.forgetLastTabAlignment) this.root.push(new OnOffElement("w:forgetLastTabAlignment", options.forgetLastTabAlignment));
        if (options.adjustLineHeightInTable) this.root.push(new OnOffElement("w:adjustLineHeightInTable", options.adjustLineHeightInTable));
        if (options.autoSpaceLikeWord95) this.root.push(new OnOffElement("w:autoSpaceLikeWord95", options.autoSpaceLikeWord95));
        if (options.noSpaceRaiseLower) this.root.push(new OnOffElement("w:noSpaceRaiseLower", options.noSpaceRaiseLower));
        if (options.doNotUseHTMLParagraphAutoSpacing) this.root.push(new OnOffElement("w:doNotUseHTMLParagraphAutoSpacing", options.doNotUseHTMLParagraphAutoSpacing));
        if (options.layoutRawTableWidth) this.root.push(new OnOffElement("w:layoutRawTableWidth", options.layoutRawTableWidth));
        if (options.layoutTableRowsApart) this.root.push(new OnOffElement("w:layoutTableRowsApart", options.layoutTableRowsApart));
        if (options.useWord97LineBreakRules) this.root.push(new OnOffElement("w:useWord97LineBreakRules", options.useWord97LineBreakRules));
        if (options.doNotBreakWrappedTables) this.root.push(new OnOffElement("w:doNotBreakWrappedTables", options.doNotBreakWrappedTables));
        if (options.doNotSnapToGridInCell) this.root.push(new OnOffElement("w:doNotSnapToGridInCell", options.doNotSnapToGridInCell));
        if (options.selectFieldWithFirstOrLastCharacter) this.root.push(new OnOffElement("w:selectFldWithFirstOrLastChar", options.selectFieldWithFirstOrLastCharacter));
        if (options.applyBreakingRules) this.root.push(new OnOffElement("w:applyBreakingRules", options.applyBreakingRules));
        if (options.doNotWrapTextWithPunctuation) this.root.push(new OnOffElement("w:doNotWrapTextWithPunct", options.doNotWrapTextWithPunctuation));
        if (options.doNotUseEastAsianBreakRules) this.root.push(new OnOffElement("w:doNotUseEastAsianBreakRules", options.doNotUseEastAsianBreakRules));
        if (options.useWord2002TableStyleRules) this.root.push(new OnOffElement("w:useWord2002TableStyleRules", options.useWord2002TableStyleRules));
        if (options.growAutofit) this.root.push(new OnOffElement("w:growAutofit", options.growAutofit));
        if (options.useFELayout) this.root.push(new OnOffElement("w:useFELayout", options.useFELayout));
        if (options.useNormalStyleForList) this.root.push(new OnOffElement("w:useNormalStyleForList", options.useNormalStyleForList));
        if (options.doNotUseIndentAsNumberingTabStop) this.root.push(new OnOffElement("w:doNotUseIndentAsNumberingTabStop", options.doNotUseIndentAsNumberingTabStop));
        if (options.useAlternateEastAsianLineBreakRules) this.root.push(new OnOffElement("w:useAltKinsokuLineBreakRules", options.useAlternateEastAsianLineBreakRules));
        if (options.allowSpaceOfSameStyleInTable) this.root.push(new OnOffElement("w:allowSpaceOfSameStyleInTable", options.allowSpaceOfSameStyleInTable));
        if (options.doNotSuppressIndentation) this.root.push(new OnOffElement("w:doNotSuppressIndentation", options.doNotSuppressIndentation));
        if (options.doNotAutofitConstrainedTables) this.root.push(new OnOffElement("w:doNotAutofitConstrainedTables", options.doNotAutofitConstrainedTables));
        if (options.autofitToFirstFixedWidthCell) this.root.push(new OnOffElement("w:autofitToFirstFixedWidthCell", options.autofitToFirstFixedWidthCell));
        if (options.underlineTabInNumberingList) this.root.push(new OnOffElement("w:underlineTabInNumList", options.underlineTabInNumberingList));
        if (options.displayHangulFixedWidth) this.root.push(new OnOffElement("w:displayHangulFixedWidth", options.displayHangulFixedWidth));
        if (options.splitPgBreakAndParaMark) this.root.push(new OnOffElement("w:splitPgBreakAndParaMark", options.splitPgBreakAndParaMark));
        if (options.doNotVerticallyAlignCellWithSp) this.root.push(new OnOffElement("w:doNotVertAlignCellWithSp", options.doNotVerticallyAlignCellWithSp));
        if (options.doNotBreakConstrainedForcedTable) this.root.push(new OnOffElement("w:doNotBreakConstrainedForcedTable", options.doNotBreakConstrainedForcedTable));
        if (options.ignoreVerticalAlignmentInTextboxes) this.root.push(new OnOffElement("w:doNotVertAlignInTxbx", options.ignoreVerticalAlignmentInTextboxes));
        if (options.useAnsiKerningPairs) this.root.push(new OnOffElement("w:useAnsiKerningPairs", options.useAnsiKerningPairs));
        if (options.cachedColumnBalance) this.root.push(new OnOffElement("w:cachedColBalance", options.cachedColumnBalance));
        if (options.version) this.root.push(createCompatibilitySetting(options.version));
      }
    };
    PROTECTION_PASSWORD_SPIN_COUNT = 1e5;
    MAX_PASSWORD_LENGTH = 15;
    INITIAL_CODES = [
      57840,
      7439,
      52380,
      33984,
      4364,
      3600,
      61902,
      12606,
      6258,
      57657,
      54287,
      34041,
      10252,
      43370,
      20163
    ];
    ENCRYPTION_MATRIX = [
      [
        44796,
        19929,
        39858,
        10053,
        20106,
        40212,
        10761
      ],
      [
        31585,
        63170,
        64933,
        60267,
        50935,
        40399,
        11199
      ],
      [
        17763,
        35526,
        1453,
        2906,
        5812,
        11624,
        23248
      ],
      [
        885,
        1770,
        3540,
        7080,
        14160,
        28320,
        56640
      ],
      [
        55369,
        41139,
        20807,
        41614,
        21821,
        43642,
        17621
      ],
      [
        28485,
        56970,
        44341,
        19019,
        38038,
        14605,
        29210
      ],
      [
        60195,
        50791,
        40175,
        10751,
        21502,
        43004,
        24537
      ],
      [
        18387,
        36774,
        3949,
        7898,
        15796,
        31592,
        63184
      ],
      [
        47201,
        24803,
        49606,
        37805,
        14203,
        28406,
        56812
      ],
      [
        17824,
        35648,
        1697,
        3394,
        6788,
        13576,
        27152
      ],
      [
        43601,
        17539,
        35078,
        557,
        1114,
        2228,
        4456
      ],
      [
        30388,
        60776,
        51953,
        34243,
        7079,
        14158,
        28316
      ],
      [
        14128,
        28256,
        56512,
        43425,
        17251,
        34502,
        7597
      ],
      [
        13105,
        26210,
        52420,
        35241,
        883,
        1766,
        3532
      ],
      [
        4129,
        8258,
        16516,
        33032,
        4657,
        9314,
        18628
      ]
    ];
    rotateLeft15 = (value) => value >> 14 & 1 | value << 1 & 32767;
    legacyPasswordKey = (password) => {
      const bytes = password.slice(0, MAX_PASSWORD_LENGTH).split("").map((character) => {
        const code2 = character.charCodeAt(0);
        return (code2 & 255) !== 0 ? code2 & 255 : code2 >> 8 & 255;
      });
      const highOrderWord = bytes.reduce((word, byte, index) => ENCRYPTION_MATRIX[MAX_PASSWORD_LENGTH - bytes.length + index].reduce((current, code2, bit) => byte >> bit & 1 ? current ^ code2 : current, word), INITIAL_CODES[bytes.length - 1]);
      const lowOrderWord = (rotateLeft15(bytes.reduceRight((word, byte) => rotateLeft15(word) ^ byte, 0)) ^ bytes.length ^ 52811) & 65535;
      return [
        lowOrderWord & 255,
        lowOrderWord >> 8,
        highOrderWord & 255,
        highOrderWord >> 8
      ].map((byte) => byte.toString(16).toUpperCase().padStart(2, "0")).join("");
    };
    hashProtectionPassword = (password, salt, spinCount) => {
      const key = [...legacyPasswordKey(password)].flatMap((character) => [character.charCodeAt(0), 0]);
      let digest = sha256(Uint8Array.from([...salt, ...key]));
      const block2 = new Uint8Array(digest.length + 4);
      const view = new DataView(block2.buffer);
      for (let iteration = 0; iteration < spinCount; iteration++) {
        block2.set(digest);
        view.setUint32(digest.length, iteration, true);
        digest = sha256(block2);
      }
      return Array.from(digest);
    };
    randomSalt = (length) => {
      var _globalThis$crypto;
      const bytes = new Uint8Array(length);
      if (typeof ((_globalThis$crypto = globalThis.crypto) === null || _globalThis$crypto === void 0 ? void 0 : _globalThis$crypto.getRandomValues) === "function") {
        globalThis.crypto.getRandomValues(bytes);
        return [...bytes];
      }
      return [...bytes].map(() => Math.floor(Math.random() * 256));
    };
    DocumentProtectionAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          edit: "w:edit",
          enforcement: "w:enforcement",
          cryptProviderType: "w:cryptProviderType",
          cryptAlgorithmClass: "w:cryptAlgorithmClass",
          cryptAlgorithmType: "w:cryptAlgorithmType",
          cryptAlgorithmSid: "w:cryptAlgorithmSid",
          cryptSpinCount: "w:cryptSpinCount",
          hash: "w:hash",
          salt: "w:salt"
        });
      }
    };
    toBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
    DocumentProtection = class extends XmlComponent {
      constructor({ type, password }) {
        super("w:documentProtection");
        if (password === void 0 || password === "") {
          this.root.push(new DocumentProtectionAttributes({
            edit: type,
            enforcement: true
          }));
          return;
        }
        const salt = randomSalt(16);
        this.root.push(new DocumentProtectionAttributes({
          edit: type,
          enforcement: true,
          cryptProviderType: "rsaAES",
          cryptAlgorithmClass: "hash",
          cryptAlgorithmType: "typeAny",
          cryptAlgorithmSid: 12,
          cryptSpinCount: PROTECTION_PASSWORD_SPIN_COUNT,
          hash: toBase64(hashProtectionPassword(password, salt, PROTECTION_PASSWORD_SPIN_COUNT)),
          salt: toBase64(salt)
        }));
      }
    };
    SettingsAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          wpc: "xmlns:wpc",
          mc: "xmlns:mc",
          o: "xmlns:o",
          r: "xmlns:r",
          m: "xmlns:m",
          v: "xmlns:v",
          wp14: "xmlns:wp14",
          wp: "xmlns:wp",
          w10: "xmlns:w10",
          w: "xmlns:w",
          w14: "xmlns:w14",
          w15: "xmlns:w15",
          wpg: "xmlns:wpg",
          wpi: "xmlns:wpi",
          wne: "xmlns:wne",
          wps: "xmlns:wps",
          Ignorable: "mc:Ignorable"
        });
      }
    };
    Settings = class extends XmlComponent {
      constructor(options) {
        var _options$defaultTabSt, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$compatibilit, _ref, _options$compatibilit2, _options$compatibilit3;
        super("w:settings");
        this.root.push(new SettingsAttributes({
          wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
          mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
          o: "urn:schemas-microsoft-com:office:office",
          r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
          m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
          v: "urn:schemas-microsoft-com:vml",
          wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
          wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
          w10: "urn:schemas-microsoft-com:office:word",
          w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          w14: "http://schemas.microsoft.com/office/word/2010/wordml",
          w15: "http://schemas.microsoft.com/office/word/2012/wordml",
          wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
          wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
          wne: "http://schemas.microsoft.com/office/word/2006/wordml",
          wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
          Ignorable: "w14 w15 wp14"
        }));
        this.root.push(new OnOffElement("w:displayBackgroundShape", true));
        if (options.embedFonts !== void 0) this.root.push(new OnOffElement("w:embedTrueTypeFonts", options.embedFonts));
        if (options.trackRevisions !== void 0) this.root.push(new OnOffElement("w:trackRevisions", options.trackRevisions));
        if (options.protection !== void 0) this.root.push(new DocumentProtection(options.protection));
        this.root.push(new NumberValueElement("w:defaultTabStop", (_options$defaultTabSt = options.defaultTabStop) !== null && _options$defaultTabSt !== void 0 ? _options$defaultTabSt : 720));
        if (((_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation) !== void 0) this.root.push(new OnOffElement("w:autoHyphenation", options.hyphenation.autoHyphenation));
        if (((_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.consecutiveHyphenLimit) !== void 0) this.root.push(new NumberValueElement("w:consecutiveHyphenLimit", options.hyphenation.consecutiveHyphenLimit));
        if (((_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.hyphenationZone) !== void 0) this.root.push(new NumberValueElement("w:hyphenationZone", options.hyphenation.hyphenationZone));
        if (((_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps) !== void 0) this.root.push(new OnOffElement("w:doNotHyphenateCaps", options.hyphenation.doNotHyphenateCaps));
        if (options.evenAndOddHeaders !== void 0) this.root.push(new OnOffElement("w:evenAndOddHeaders", options.evenAndOddHeaders));
        if (options.updateFields !== void 0) this.root.push(new OnOffElement("w:updateFields", options.updateFields));
        this.root.push(new Compatibility(_objectSpread2(_objectSpread2({}, (_options$compatibilit = options.compatibility) !== null && _options$compatibilit !== void 0 ? _options$compatibilit : {}), {}, { version: (_ref = (_options$compatibilit2 = (_options$compatibilit3 = options.compatibility) === null || _options$compatibilit3 === void 0 ? void 0 : _options$compatibilit3.version) !== null && _options$compatibilit2 !== void 0 ? _options$compatibilit2 : options.compatibilityModeVersion) !== null && _ref !== void 0 ? _ref : 15 })));
      }
    };
    ComponentAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { val: "w:val" });
      }
    };
    Name = class extends XmlComponent {
      constructor(value) {
        super("w:name");
        this.root.push(new ComponentAttributes({ val: value }));
      }
    };
    UiPriority = class extends XmlComponent {
      constructor(value) {
        super("w:uiPriority");
        this.root.push(new ComponentAttributes({ val: decimalNumber(value) }));
      }
    };
    StyleAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", {
          type: "w:type",
          styleId: "w:styleId",
          default: "w:default",
          customStyle: "w:customStyle"
        });
      }
    };
    Style = class extends XmlComponent {
      constructor(attributes, options) {
        super("w:style");
        this.root.push(new StyleAttributes(attributes));
        if (options.name) this.root.push(new Name(options.name));
        if (options.basedOn && options.basedOn !== attributes.styleId) this.root.push(new StringValueElement("w:basedOn", options.basedOn));
        if (options.next) this.root.push(new StringValueElement("w:next", options.next));
        if (options.link) this.root.push(new StringValueElement("w:link", options.link));
        if (options.uiPriority !== void 0) this.root.push(new UiPriority(options.uiPriority));
        if (options.semiHidden !== void 0) this.root.push(new OnOffElement("w:semiHidden", options.semiHidden));
        if (options.unhideWhenUsed !== void 0) this.root.push(new OnOffElement("w:unhideWhenUsed", options.unhideWhenUsed));
        if (options.quickFormat !== void 0) this.root.push(new OnOffElement("w:qFormat", options.quickFormat));
      }
    };
    StyleForParagraph = class extends Style {
      constructor(options) {
        super({
          type: "paragraph",
          styleId: options.id
        }, options);
        _defineProperty(this, "paragraphProperties", void 0);
        _defineProperty(this, "runProperties", void 0);
        this.paragraphProperties = new ParagraphProperties(options.paragraph, {
          implicitListParagraphStyle: false,
          inListOrder: false
        });
        this.runProperties = new RunProperties(options.run);
        this.root.push(this.paragraphProperties);
        this.root.push(this.runProperties);
      }
    };
    StyleForCharacter = class extends Style {
      constructor(options) {
        super({
          type: "character",
          styleId: options.id
        }, _objectSpread2({
          uiPriority: 99,
          unhideWhenUsed: true
        }, options));
        _defineProperty(this, "runProperties", void 0);
        this.runProperties = new RunProperties(options.run);
        this.root.push(this.runProperties);
      }
    };
    HeadingStyle = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true
        }, options));
      }
    };
    TitleStyle = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Title",
          name: "Title"
        }, options));
      }
    };
    Heading1Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading1",
          name: "Heading 1"
        }, options));
      }
    };
    Heading2Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading2",
          name: "Heading 2"
        }, options));
      }
    };
    Heading3Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading3",
          name: "Heading 3"
        }, options));
      }
    };
    Heading4Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading4",
          name: "Heading 4"
        }, options));
      }
    };
    Heading5Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading5",
          name: "Heading 5"
        }, options));
      }
    };
    Heading6Style = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Heading6",
          name: "Heading 6"
        }, options));
      }
    };
    StrongStyle = class extends HeadingStyle {
      constructor(options) {
        super(_objectSpread2({
          id: "Strong",
          name: "Strong"
        }, options));
      }
    };
    ListParagraph = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          id: "ListParagraph",
          name: "List Paragraph",
          basedOn: "Normal",
          quickFormat: true
        }, options));
      }
    };
    CaptionStyle = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          id: "Caption",
          name: "caption",
          basedOn: "Normal",
          next: "Normal",
          uiPriority: 35,
          semiHidden: true,
          unhideWhenUsed: true,
          quickFormat: true,
          paragraph: { spacing: { after: 200 } },
          run: {
            italics: true,
            color: { theme: "dark2" },
            size: 18
          }
        }, options));
      }
    };
    BibliographyStyle = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          id: "Bibliography",
          name: "Bibliography",
          basedOn: "Normal",
          next: "Normal",
          uiPriority: 37,
          unhideWhenUsed: true
        }, options));
      }
    };
    tableOfContentsStyles = /* @__PURE__ */ new WeakSet();
    isDefaultTableOfContentsStyle = (style) => tableOfContentsStyles.has(style);
    TableOfContentsStyle = class extends StyleForParagraph {
      /**
      * @param level - The level of the entries, 1 to 9
      * @param levelIndent - How much more each level is indented than the level above, in twips
      */
      constructor(level, levelIndent) {
        super({
          id: `TOC${level}`,
          name: `toc ${level}`,
          basedOn: "Normal",
          next: "Normal",
          uiPriority: 39,
          semiHidden: true,
          unhideWhenUsed: true,
          paragraph: _objectSpread2({ spacing: { after: 100 } }, level > 1 ? { indent: { left: (level - 1) * levelIndent } } : {})
        });
      }
      prepForXml(context) {
        const xml = super.prepForXml(context);
        tableOfContentsStyles.add(xml);
        return xml;
      }
    };
    FootnoteText = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          id: "FootnoteText",
          name: "footnote text",
          link: "FootnoteTextChar",
          basedOn: "Normal",
          uiPriority: 99,
          semiHidden: true,
          unhideWhenUsed: true,
          paragraph: { spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          } },
          run: { size: 20 }
        }, options));
      }
    };
    FootnoteReferenceStyle = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "FootnoteReference",
          name: "footnote reference",
          basedOn: "DefaultParagraphFont",
          semiHidden: true,
          run: { superScript: true }
        }, options));
      }
    };
    FootnoteTextChar = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "FootnoteTextChar",
          name: "Footnote Text Char",
          basedOn: "DefaultParagraphFont",
          link: "FootnoteText",
          semiHidden: true,
          run: { size: 20 }
        }, options));
      }
    };
    EndnoteText = class extends StyleForParagraph {
      constructor(options) {
        super(_objectSpread2({
          id: "EndnoteText",
          name: "endnote text",
          link: "EndnoteTextChar",
          basedOn: "Normal",
          uiPriority: 99,
          semiHidden: true,
          unhideWhenUsed: true,
          paragraph: { spacing: {
            after: 0,
            line: 240,
            lineRule: LineRuleType.AUTO
          } },
          run: { size: 20 }
        }, options));
      }
    };
    EndnoteReferenceStyle = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "EndnoteReference",
          name: "endnote reference",
          basedOn: "DefaultParagraphFont",
          semiHidden: true,
          run: { superScript: true }
        }, options));
      }
    };
    EndnoteTextChar = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "EndnoteTextChar",
          name: "Endnote Text Char",
          basedOn: "DefaultParagraphFont",
          link: "EndnoteText",
          semiHidden: true,
          run: { size: 20 }
        }, options));
      }
    };
    HyperlinkStyle = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "Hyperlink",
          name: "Hyperlink",
          basedOn: "DefaultParagraphFont",
          run: {
            color: "0563C1",
            underline: { type: UnderlineType.SINGLE }
          }
        }, options));
      }
    };
    LineNumberStyle = class extends StyleForCharacter {
      constructor(options) {
        super(_objectSpread2({
          id: "LineNumber",
          name: "line number",
          basedOn: "DefaultParagraphFont",
          semiHidden: true
        }, options));
      }
    };
    NormalTableStyle = class extends Style {
      constructor() {
        super({
          type: "table",
          styleId: "TableNormal",
          default: true
        }, {
          name: "Normal Table",
          uiPriority: 99,
          semiHidden: true,
          unhideWhenUsed: true
        });
        this.root.push(new TableProperties({
          indent: {
            size: 0,
            type: WidthType.DXA
          },
          cellMargin: {
            top: 0,
            left: 108,
            bottom: 0,
            right: 108
          }
        }));
      }
    };
    nameOf$1 = (child2) => typeof child2 === "object" ? Object.keys(child2)[0] : void 0;
    attributesOf = (style) => {
      var _flat$find;
      return (_flat$find = [style["w:style"]].flat().find((part) => part._attr)) === null || _flat$find === void 0 ? void 0 : _flat$find._attr;
    };
    styleIdOf = (style) => {
      var _attributesOf;
      return (_attributesOf = attributesOf(style)) === null || _attributesOf === void 0 ? void 0 : _attributesOf["w:styleId"];
    };
    styleNameOf = (style) => {
      var _flat$find2;
      const name = (_flat$find2 = [style["w:style"]].flat().find((part) => nameOf$1(part) === "w:name")) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2["w:name"]) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2._attr) === null || _flat$find2 === void 0 ? void 0 : _flat$find2["w:val"];
      return name === void 0 ? void 0 : String(name).toLowerCase();
    };
    isParagraphStyle = (child2) => {
      var _attributesOf$wType, _attributesOf2;
      return nameOf$1(child2) === "w:style" && ((_attributesOf$wType = (_attributesOf2 = attributesOf(child2)) === null || _attributesOf2 === void 0 ? void 0 : _attributesOf2["w:type"]) !== null && _attributesOf$wType !== void 0 ? _attributesOf$wType : "paragraph") === "paragraph";
    };
    isDefaultParagraphStyle = (child2) => {
      const attributes = isParagraphStyle(child2) ? attributesOf(child2) : void 0;
      return (attributes === null || attributes === void 0 ? void 0 : attributes["w:default"]) !== void 0 && ![
        "0",
        "false",
        "off"
      ].includes(String(attributes["w:default"]));
    };
    markedAsDefault = (style) => ({ "w:style": [style["w:style"]].flat().map((part) => part._attr ? { _attr: _objectSpread2(_objectSpread2({}, part._attr), {}, { "w:default": "1" }) } : part) });
    Styles = class extends XmlComponent {
      constructor(options) {
        super("w:styles");
        if (options.initialStyles) this.root.push(options.initialStyles);
        if (options.importedStyles) for (const style of options.importedStyles) this.root.push(style);
        if (options.paragraphStyles) for (const style of options.paragraphStyles) this.root.push(new StyleForParagraph(style));
        if (options.characterStyles) for (const style of options.characterStyles) this.root.push(new StyleForCharacter(style));
      }
      /**
      * Writes the styles in the schema's order: the document defaults, the latent styles, then the styles. A style id
      * can only be used once, so a style replaces an earlier one with its id. That way external styles replace docx's
      * default styles, and paragraph and character styles replace the default and imported ones. docx's TOC 1 to TOC 9
      * styles are also replaced by a paragraph style with their name, such as a template's in another language, with an id
      * of its own. Of several document defaults, or several latent styles, the last is kept. Normal is marked as the
      * default paragraph style when no style is.
      */
      prepForXml(context) {
        const xml = super.prepForXml(context);
        const children = xml["w:styles"];
        if (!Array.isArray(children)) return xml;
        const named = (name) => children.filter((child2) => nameOf$1(child2) === name);
        const ids = children.map((child2) => nameOf$1(child2) === "w:style" ? styleIdOf(child2) : void 0);
        const unique = children.filter((child2, index) => ![
          "_attr",
          "w:docDefaults",
          "w:latentStyles"
        ].includes(nameOf$1(child2)) && (ids[index] === void 0 || ids.lastIndexOf(ids[index]) === index));
        const otherNames = new Set(unique.filter((child2) => isParagraphStyle(child2) && !isDefaultTableOfContentsStyle(child2)).map(styleNameOf));
        const kept = unique.filter((child2) => !isDefaultTableOfContentsStyle(child2) || !otherNames.has(styleNameOf(child2)));
        const styles = kept.some(isDefaultParagraphStyle) ? kept : kept.map((child2) => isParagraphStyle(child2) && styleIdOf(child2) === "Normal" ? markedAsDefault(child2) : child2);
        return { "w:styles": [
          ...named("_attr"),
          ...named("w:docDefaults").slice(-1),
          ...named("w:latentStyles").slice(-1),
          ...styles
        ] };
      }
    };
    ParagraphPropertiesDefaults = class extends XmlComponent {
      constructor(options) {
        super("w:pPrDefault");
        this.root.push(new ParagraphProperties(options, {
          implicitListParagraphStyle: false,
          inListOrder: false
        }));
      }
    };
    RunPropertiesDefaults = class extends XmlComponent {
      constructor(options) {
        super("w:rPrDefault");
        this.root.push(new RunProperties(options));
      }
    };
    DocumentDefaults = class extends XmlComponent {
      constructor(options) {
        super("w:docDefaults");
        _defineProperty(this, "runPropertiesDefaults", void 0);
        _defineProperty(this, "paragraphPropertiesDefaults", void 0);
        this.runPropertiesDefaults = new RunPropertiesDefaults(options.run);
        this.paragraphPropertiesDefaults = new ParagraphPropertiesDefaults(options.paragraph);
        this.root.push(this.runPropertiesDefaults);
        this.root.push(this.paragraphPropertiesDefaults);
      }
    };
    ExternalStylesFactory = class {
      /**
      * Creates new Styles based on the given XML data.
      *
      * Parses the styles XML and converts them to XmlComponent instances.
      *
      * Example content from styles.xml:
      * ```xml
      * <?xml version="1.0"?>
      * <w:styles xmlns:mc="some schema" ...>
      *   <w:style w:type="paragraph" w:styleId="Heading1">
      *     <w:name w:val="heading 1"/>
      *     ...
      *   </w:style>
      *   <w:style w:type="paragraph" w:styleId="Heading2">
      *     <w:name w:val="heading 2"/>
      *     ...
      *   </w:style>
      *   <w:docDefaults>...</w:docDefaults>
      * </w:styles>
      * ```
      *
      * @param xmlData - XML string containing styles data from styles.xml
      * @returns Styles object containing all parsed styles
      * @throws Error if styles element cannot be found in the XML
      */
      newInstance(xmlData) {
        const xmlObj = parseXml(xmlData);
        let stylesXmlElement;
        for (const xmlElm of xmlObj.elements || []) if (xmlElm.name === "w:styles") stylesXmlElement = xmlElm;
        if (stylesXmlElement === void 0) throw new Error("can not find styles element");
        const stylesElements = stylesXmlElement.elements || [];
        return {
          initialStyles: new ImportedRootElementAttributes(stylesXmlElement.attributes),
          importedStyles: stylesElements.map((childElm) => convertToXmlComponent(childElm))
        };
      }
    };
    tableOfContentsLevelIndentOf = (options) => {
      var _options$document;
      const size = (_options$document = options.document) === null || _options$document === void 0 || (_options$document = _options$document.run) === null || _options$document === void 0 ? void 0 : _options$document.size;
      if (size === void 0) return 200;
      return Math.round(typeof size === "number" ? size * 10 : universalMeasureToTwips(size));
    };
    createTableOfContentsStyles = (levelIndent) => ({
      tableOfContents1: new TableOfContentsStyle(1, levelIndent),
      tableOfContents2: new TableOfContentsStyle(2, levelIndent),
      tableOfContents3: new TableOfContentsStyle(3, levelIndent),
      tableOfContents4: new TableOfContentsStyle(4, levelIndent),
      tableOfContents5: new TableOfContentsStyle(5, levelIndent),
      tableOfContents6: new TableOfContentsStyle(6, levelIndent),
      tableOfContents7: new TableOfContentsStyle(7, levelIndent),
      tableOfContents8: new TableOfContentsStyle(8, levelIndent),
      tableOfContents9: new TableOfContentsStyle(9, levelIndent)
    });
    createDefaultStyles = (options = {}) => {
      var _options$document2;
      return _objectSpread2(_objectSpread2({
        normal: new StyleForParagraph({
          id: "Normal",
          name: "Normal",
          quickFormat: true
        }),
        normalTable: new NormalTableStyle(),
        document: new DocumentDefaults((_options$document2 = options.document) !== null && _options$document2 !== void 0 ? _options$document2 : {}),
        title: new TitleStyle(_objectSpread2({ run: { size: 56 } }, options.title)),
        heading1: new Heading1Style(_objectSpread2({ run: {
          color: "2E74B5",
          size: 32
        } }, options.heading1)),
        heading2: new Heading2Style(_objectSpread2({ run: {
          color: "2E74B5",
          size: 26
        } }, options.heading2)),
        heading3: new Heading3Style(_objectSpread2({ run: {
          color: "1F4D78",
          size: 24
        } }, options.heading3)),
        heading4: new Heading4Style(_objectSpread2({ run: {
          color: "2E74B5",
          italics: true
        } }, options.heading4)),
        heading5: new Heading5Style(_objectSpread2({ run: { color: "2E74B5" } }, options.heading5)),
        heading6: new Heading6Style(_objectSpread2({ run: { color: "1F4D78" } }, options.heading6)),
        strong: new StrongStyle(_objectSpread2({ run: { bold: true } }, options.strong)),
        listParagraph: new ListParagraph(options.listParagraph || {}),
        caption: new CaptionStyle(options.caption || {}),
        bibliography: new BibliographyStyle(options.bibliography || {})
      }, createTableOfContentsStyles(tableOfContentsLevelIndentOf(options))), {}, {
        hyperlink: new HyperlinkStyle(options.hyperlink || {}),
        footnoteReference: new FootnoteReferenceStyle(options.footnoteReference || {}),
        footnoteText: new FootnoteText(options.footnoteText || {}),
        footnoteTextChar: new FootnoteTextChar(options.footnoteTextChar || {}),
        endnoteReference: new EndnoteReferenceStyle(options.endnoteReference || {}),
        endnoteText: new EndnoteText(options.endnoteText || {}),
        endnoteTextChar: new EndnoteTextChar(options.endnoteTextChar || {}),
        lineNumber: new LineNumberStyle(options.lineNumber || {})
      });
    };
    DefaultStylesFactory = class {
      newInstance(options = {}) {
        return {
          initialStyles: new DocumentAttributes([
            "mc",
            "r",
            "w",
            "w14",
            "w15"
          ], "w14 w15"),
          importedStyles: Object.values(createDefaultStyles(options))
        };
      }
    };
    OFFICE_FONTS = {
      headings: {
        latin: "Calibri Light",
        panose: "020F0302020204030204"
      },
      body: {
        latin: "Calibri",
        panose: "020F0502020204030204"
      }
    };
    OFFICE_SCRIPT_FONTS = [
      [
        "Jpan",
        "\u6E38\u30B4\u30B7\u30C3\u30AF Light",
        "\u6E38\u660E\u671D"
      ],
      ["Hang", "\uB9D1\uC740 \uACE0\uB515"],
      [
        "Hans",
        "\u7B49\u7EBF Light",
        "\u7B49\u7EBF"
      ],
      ["Hant", "\u65B0\u7D30\u660E\u9AD4"],
      [
        "Arab",
        "Times New Roman",
        "Arial"
      ],
      [
        "Hebr",
        "Times New Roman",
        "Arial"
      ],
      [
        "Thai",
        "Angsana New",
        "Cordia New"
      ],
      ["Ethi", "Nyala"],
      ["Beng", "Vrinda"],
      ["Gujr", "Shruti"],
      [
        "Khmr",
        "MoolBoran",
        "DaunPenh"
      ],
      ["Knda", "Tunga"],
      ["Guru", "Raavi"],
      ["Cans", "Euphemia"],
      ["Cher", "Plantagenet Cherokee"],
      ["Yiii", "Microsoft Yi Baiti"],
      ["Tibt", "Microsoft Himalaya"],
      ["Thaa", "MV Boli"],
      ["Deva", "Mangal"],
      ["Telu", "Gautami"],
      ["Taml", "Latha"],
      ["Syrc", "Estrangelo Edessa"],
      ["Orya", "Kalinga"],
      ["Mlym", "Kartika"],
      ["Laoo", "DokChampa"],
      ["Sinh", "Iskoola Pota"],
      ["Mong", "Mongolian Baiti"],
      [
        "Viet",
        "Times New Roman",
        "Arial"
      ],
      ["Uigh", "Microsoft Uighur"],
      ["Geor", "Sylfaen"],
      ["Armn", "Arial"],
      ["Bugi", "Leelawadee UI"],
      ["Bopo", "Microsoft JhengHei"],
      ["Java", "Javanese Text"],
      ["Lisu", "Segoe UI"],
      ["Mymr", "Myanmar Text"],
      ["Nkoo", "Ebrima"],
      ["Olck", "Nirmala UI"],
      ["Osma", "Ebrima"],
      ["Phag", "Phagspa"],
      ["Syrn", "Estrangelo Edessa"],
      ["Syrj", "Estrangelo Edessa"],
      ["Syre", "Estrangelo Edessa"],
      ["Sora", "Nirmala UI"],
      ["Tale", "Microsoft Tai Le"],
      ["Talu", "Microsoft New Tai Lue"],
      ["Tfng", "Ebrima"]
    ];
    createTextFont = (name, typeface, panose) => new BuilderElement({
      name,
      attributes: {
        typeface: {
          key: "typeface",
          value: typeface
        },
        panose: {
          key: "panose",
          value: panose
        }
      }
    });
    themeLatinFont = (use, fonts) => {
      const font = fonts[use];
      const latin = typeof font === "string" ? font : font === null || font === void 0 ? void 0 : font.latin;
      return latin !== null && latin !== void 0 ? latin : OFFICE_FONTS[use].latin;
    };
    themeScriptFonts = (use, scripts = {}) => {
      const office = OFFICE_SCRIPT_FONTS.map(([script, headings, body = headings]) => {
        var _scripts$script;
        return [script, (_scripts$script = scripts[script]) !== null && _scripts$script !== void 0 ? _scripts$script : use === "headings" ? headings : body];
      });
      const officeScripts = new Set(office.map(([script]) => script));
      return [...office, ...Object.entries(scripts).filter(([script]) => !officeScripts.has(script))];
    };
    createFontCollection = (use, fonts) => {
      const font = fonts[use];
      const { eastAsia = "", complexScript = "", scripts } = typeof font === "object" ? font : {};
      const latin = themeLatinFont(use, fonts);
      const office = OFFICE_FONTS[use];
      return new BuilderElement({
        name: use === "headings" ? "a:majorFont" : "a:minorFont",
        children: [
          createTextFont("a:latin", latin, latin === office.latin ? office.panose : void 0),
          createTextFont("a:ea", eastAsia),
          createTextFont("a:cs", complexScript),
          ...themeScriptFonts(use, scripts).map(([script, typeface]) => new BuilderElement({
            name: "a:font",
            attributes: {
              script: {
                key: "script",
                value: script
              },
              typeface: {
                key: "typeface",
                value: typeface
              }
            }
          }))
        ]
      });
    };
    createFontScheme = (name, fonts = {}) => new BuilderElement({
      name: "a:fontScheme",
      attributes: { name: {
        key: "name",
        value: name
      } },
      children: [createFontCollection("headings", fonts), createFontCollection("body", fonts)]
    });
    createStyleColor = (changes = []) => new BuilderElement({
      name: "a:schemeClr",
      attributes: { value: {
        key: "val",
        value: "phClr"
      } },
      children: changes.map(([name, value]) => new BuilderElement({
        name: `a:${name}`,
        attributes: { value: {
          key: "val",
          value
        } }
      }))
    });
    createSolidFill = (changes) => new BuilderElement({
      name: "a:solidFill",
      children: [createStyleColor(changes)]
    });
    createGradientFill = (stops) => new BuilderElement({
      name: "a:gradFill",
      attributes: { rotateWithShape: {
        key: "rotWithShape",
        value: true
      } },
      children: [new BuilderElement({
        name: "a:gsLst",
        children: stops.map((changes, index) => new BuilderElement({
          name: "a:gs",
          attributes: { position: {
            key: "pos",
            value: index * 5e4
          } },
          children: [createStyleColor(changes)]
        }))
      }), new BuilderElement({
        name: "a:lin",
        attributes: {
          angle: {
            key: "ang",
            value: 54e5
          },
          scaled: {
            key: "scaled",
            value: false
          }
        }
      })]
    });
    createLine = (width) => new BuilderElement({
      name: "a:ln",
      attributes: {
        width: {
          key: "w",
          value: width
        },
        cap: {
          key: "cap",
          value: "flat"
        },
        compound: {
          key: "cmpd",
          value: "sng"
        },
        alignment: {
          key: "algn",
          value: "ctr"
        }
      },
      children: [
        createSolidFill(),
        new BuilderElement({
          name: "a:prstDash",
          attributes: { value: {
            key: "val",
            value: "solid"
          } }
        }),
        new BuilderElement({
          name: "a:miter",
          attributes: { limit: {
            key: "lim",
            value: 8e5
          } }
        })
      ]
    });
    createEffectStyle = (effects) => new BuilderElement({
      name: "a:effectStyle",
      children: [new BuilderElement({
        name: "a:effectLst",
        children: effects
      })]
    });
    createShadow = () => new BuilderElement({
      name: "a:outerShdw",
      attributes: {
        blurRadius: {
          key: "blurRad",
          value: 57150
        },
        distance: {
          key: "dist",
          value: 19050
        },
        direction: {
          key: "dir",
          value: 54e5
        },
        alignment: {
          key: "algn",
          value: "ctr"
        },
        rotateWithShape: {
          key: "rotWithShape",
          value: false
        }
      },
      children: [new BuilderElement({
        name: "a:srgbClr",
        attributes: { value: {
          key: "val",
          value: "000000"
        } },
        children: [new BuilderElement({
          name: "a:alpha",
          attributes: { value: {
            key: "val",
            value: 63e3
          } }
        })]
      })]
    });
    createFormatScheme = () => new BuilderElement({
      name: "a:fmtScheme",
      attributes: { name: {
        key: "name",
        value: "Office"
      } },
      children: [
        new BuilderElement({
          name: "a:fillStyleLst",
          children: [
            createSolidFill(),
            createGradientFill([
              [
                ["lumMod", 11e4],
                ["satMod", 105e3],
                ["tint", 67e3]
              ],
              [
                ["lumMod", 105e3],
                ["satMod", 103e3],
                ["tint", 73e3]
              ],
              [
                ["lumMod", 105e3],
                ["satMod", 109e3],
                ["tint", 81e3]
              ]
            ]),
            createGradientFill([
              [
                ["satMod", 103e3],
                ["lumMod", 102e3],
                ["tint", 94e3]
              ],
              [
                ["satMod", 11e4],
                ["lumMod", 1e5],
                ["shade", 1e5]
              ],
              [
                ["lumMod", 99e3],
                ["satMod", 12e4],
                ["shade", 78e3]
              ]
            ])
          ]
        }),
        new BuilderElement({
          name: "a:lnStyleLst",
          children: [
            createLine(6350),
            createLine(12700),
            createLine(19050)
          ]
        }),
        new BuilderElement({
          name: "a:effectStyleLst",
          children: [
            createEffectStyle([]),
            createEffectStyle([]),
            createEffectStyle([createShadow()])
          ]
        }),
        new BuilderElement({
          name: "a:bgFillStyleLst",
          children: [
            createSolidFill(),
            createSolidFill([["tint", 95e3], ["satMod", 17e4]]),
            createGradientFill([
              [
                ["tint", 93e3],
                ["satMod", 15e4],
                ["shade", 98e3],
                ["lumMod", 102e3]
              ],
              [
                ["tint", 98e3],
                ["satMod", 13e4],
                ["shade", 9e4],
                ["lumMod", 103e3]
              ],
              [["shade", 63e3], ["satMod", 12e4]]
            ])
          ]
        })
      ]
    });
    Theme = class extends XmlComponent {
      constructor({ name = "Office Theme", colors, fonts } = {}) {
        super("a:theme");
        _defineProperty(this, "colors", void 0);
        this.colors = themeColorValues(colors);
        this.root.push(new NextAttributeComponent({
          namespace: {
            key: "xmlns:a",
            value: "http://schemas.openxmlformats.org/drawingml/2006/main"
          },
          name: {
            key: "name",
            value: name
          }
        }));
        this.root.push(new BuilderElement({
          name: "a:themeElements",
          children: [
            createColorScheme(colors ? name : "Office", colors),
            createFontScheme(fonts ? name : "Office", fonts),
            createFormatScheme()
          ]
        }));
        this.root.push(new BuilderElement({ name: "a:objectDefaults" }));
        this.root.push(new BuilderElement({ name: "a:extraClrSchemeLst" }));
      }
      /**
      * The hex color of each of the theme's colors. The system's window text and window colors are black and white.
      */
      get Colors() {
        return this.colors;
      }
    };
    relationshipsPathOf = (path) => {
      const slash = path.lastIndexOf("/");
      return `${path.slice(0, slash + 1)}_rels/${path.slice(slash + 1)}.rels`;
    };
    sourceOfRelationships = (path) => path.replace(/(^|\/)_rels\/([^/]*)\.rels$/, "$1$2");
    folderOf = (path) => path.slice(0, path.lastIndexOf("/") + 1);
    resolveTarget = (from, target) => {
      const normalized = target.replace(/\\/g, "/");
      return (normalized.startsWith("/") ? normalized : `${folderOf(from)}${normalized}`).split("/").reduce((segments, segment) => {
        if (segment === "" || segment === ".") return segments;
        return segment === ".." ? segments.slice(0, -1) : [...segments, segment];
      }, []).join("/");
    };
    relativeTarget = (from, to) => {
      const folders = folderOf(from).split("/").filter(Boolean);
      const segments = to.split("/");
      const common = folders.findIndex((folder, index) => index >= segments.length - 1 || segments[index] !== folder);
      const shared = common === -1 ? folders.length : common;
      return [...folders.slice(shared).map(() => ".."), ...segments.slice(shared)].join("/");
    };
    isSamePart = (path, other) => path.toLowerCase() === other.toLowerCase();
    u8 = Uint8Array;
    u16 = Uint16Array;
    i32 = Int32Array;
    fleb = new u8([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0,
      0,
      0,
      0
    ]);
    fdeb = new u8([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13,
      0,
      0
    ]);
    clim = new u8([
      16,
      17,
      18,
      0,
      8,
      7,
      9,
      6,
      10,
      5,
      11,
      4,
      12,
      3,
      13,
      2,
      14,
      1,
      15
    ]);
    freb = function(eb, start) {
      var b = new u16(31);
      for (var i = 0; i < 31; ++i) b[i] = start += 1 << eb[i - 1];
      var r = new i32(b[30]);
      for (var i = 1; i < 30; ++i) for (var j = b[i]; j < b[i + 1]; ++j) r[j] = j - b[i] << 5 | i;
      return {
        b,
        r
      };
    };
    _a2 = freb(fleb, 2);
    fl = _a2.b;
    revfl = _a2.r;
    fl[28] = 258, revfl[258] = 28;
    _b = freb(fdeb, 0);
    fd = _b.b;
    revfd = _b.r;
    rev = new u16(32768);
    for (i = 0; i < 32768; ++i) {
      x = (i & 43690) >> 1 | (i & 21845) << 1;
      x = (x & 52428) >> 2 | (x & 13107) << 2;
      x = (x & 61680) >> 4 | (x & 3855) << 4;
      rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
    }
    hMap = function(cd, mb, r) {
      var s = cd.length;
      var i = 0;
      var l = new u16(mb);
      for (; i < s; ++i) if (cd[i]) ++l[cd[i] - 1];
      var le = new u16(mb);
      for (i = 1; i < mb; ++i) le[i] = le[i - 1] + l[i - 1] << 1;
      var co;
      if (r) {
        co = new u16(1 << mb);
        var rvb = 15 - mb;
        for (i = 0; i < s; ++i) if (cd[i]) {
          var sv = i << 4 | cd[i];
          var r_1 = mb - cd[i];
          var v = le[cd[i] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
        }
      } else {
        co = new u16(s);
        for (i = 0; i < s; ++i) if (cd[i]) co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
      }
      return co;
    };
    flt = new u8(288);
    for (i = 0; i < 144; ++i) flt[i] = 8;
    for (i = 144; i < 256; ++i) flt[i] = 9;
    for (i = 256; i < 280; ++i) flt[i] = 7;
    for (i = 280; i < 288; ++i) flt[i] = 8;
    fdt = new u8(32);
    for (i = 0; i < 32; ++i) fdt[i] = 5;
    flm = /* @__PURE__ */ hMap(flt, 9, 0);
    flrm = /* @__PURE__ */ hMap(flt, 9, 1);
    fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
    fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
    max = function(a) {
      var m = a[0];
      for (var i = 1; i < a.length; ++i) if (a[i] > m) m = a[i];
      return m;
    };
    bits = function(d, p, m) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
    };
    bits16 = function(d, p) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
    };
    shft = function(p) {
      return (p + 7) / 8 | 0;
    };
    slc = function(v, s, e) {
      if (s == null || s < 0) s = 0;
      if (e == null || e > v.length) e = v.length;
      return new u8(v.subarray(s, e));
    };
    ec = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      "no callback",
      "invalid UTF-8 data",
      "extra field too long",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data"
    ];
    err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace) Error.captureStackTrace(e, err);
      if (!nt) throw e;
      return e;
    };
    inflt = function(dat, st, buf, dict) {
      var sl = dat.length, dl = dict ? dict.length : 0;
      if (!sl || st.f && !st.l) return buf || new u8(0);
      var noBuf = !buf;
      var resize = noBuf || st.i != 2;
      var noSt = st.i;
      if (noBuf) buf = new u8(sl * 3);
      var cbuf = function(l2) {
        var bl = buf.length;
        if (l2 > bl) {
          var nbuf = new u8(Math.max(bl * 2, l2));
          nbuf.set(buf);
          buf = nbuf;
        }
      };
      var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
      var tbts = sl * 8;
      do {
        if (!lm) {
          final = bits(dat, pos, 1);
          var type = bits(dat, pos + 1, 3);
          pos += 3;
          if (!type) {
            var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
            if (t > sl) {
              if (noSt) err(0);
              break;
            }
            if (resize) cbuf(bt + l);
            buf.set(dat.subarray(s, t), bt);
            st.b = bt += l, st.p = pos = t * 8, st.f = final;
            continue;
          } else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
            var tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            var ldt = new u8(tl);
            var clt = new u8(19);
            for (var i = 0; i < hcLen; ++i) clt[clim[i]] = bits(dat, pos + i * 3, 7);
            pos += hcLen * 3;
            var clb = max(clt), clbmsk = (1 << clb) - 1;
            var clm = hMap(clt, clb, 1);
            for (var i = 0; i < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16) ldt[i++] = s;
              else {
                var c = 0, n = 0;
                if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
                else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;
                else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
                while (n--) ldt[i++] = c;
              }
            }
            var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
            lbt = max(lt);
            dbt = max(dt);
            lm = hMap(lt, lbt, 1);
            dm = hMap(dt, dbt, 1);
          } else err(1);
          if (pos > tbts) {
            if (noSt) err(0);
            break;
          }
        }
        if (resize) cbuf(bt + 131072);
        var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
        var lpos = pos;
        for (; ; lpos = pos) {
          var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
          pos += c & 15;
          if (pos > tbts) {
            if (noSt) err(0);
            break;
          }
          if (!c) err(2);
          if (sym < 256) buf[bt++] = sym;
          else if (sym == 256) {
            lpos = pos, lm = null;
            break;
          } else {
            var add2 = sym - 254;
            if (sym > 264) {
              var i = sym - 257, b = fleb[i];
              add2 = bits(dat, pos, (1 << b) - 1) + fl[i];
              pos += b;
            }
            var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
            if (!d) err(3);
            pos += d & 15;
            var dt = fd[dsym];
            if (dsym > 3) {
              var b = fdeb[dsym];
              dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
            }
            if (pos > tbts) {
              if (noSt) err(0);
              break;
            }
            if (resize) cbuf(bt + 131072);
            var end = bt + add2;
            if (bt < dt) {
              var shift = dl - dt, dend = Math.min(dt, end);
              if (shift + bt < 0) err(3);
              for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
            }
            for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
          }
        }
        st.l = lm, st.p = lpos, st.b = bt, st.f = final;
        if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
      } while (!final);
      return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
    };
    wbits = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
    };
    wbits16 = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
      d[o + 2] |= v >> 16;
    };
    hTree = function(d, mb) {
      var t = [];
      for (var i = 0; i < d.length; ++i) if (d[i]) t.push({
        s: i,
        f: d[i]
      });
      var s = t.length;
      var t2 = t.slice();
      if (!s) return {
        t: et,
        l: 0
      };
      if (s == 1) {
        var v = new u8(t[0].s + 1);
        v[t[0].s] = 1;
        return {
          t: v,
          l: 1
        };
      }
      t.sort(function(a, b) {
        return a.f - b.f;
      });
      t.push({
        s: -1,
        f: 25001
      });
      var l = t[0], r = t[1], i0 = 0, i1 = 1, i2 = 2;
      t[0] = {
        s: -1,
        f: l.f + r.f,
        l,
        r
      };
      while (i1 != s - 1) {
        l = t[t[i0].f < t[i2].f ? i0++ : i2++];
        r = t[i0 != i1 && t[i0].f < t[i2].f ? i0++ : i2++];
        t[i1++] = {
          s: -1,
          f: l.f + r.f,
          l,
          r
        };
      }
      var maxSym = t2[0].s;
      for (var i = 1; i < s; ++i) if (t2[i].s > maxSym) maxSym = t2[i].s;
      var tr = new u16(maxSym + 1);
      var mbt = ln(t[i1 - 1], tr, 0);
      if (mbt > mb) {
        var i = 0, dt = 0;
        var lft = mbt - mb, cst = 1 << lft;
        t2.sort(function(a, b) {
          return tr[b.s] - tr[a.s] || a.f - b.f;
        });
        for (; i < s; ++i) {
          var i2_1 = t2[i].s;
          if (tr[i2_1] > mb) {
            dt += cst - (1 << mbt - tr[i2_1]);
            tr[i2_1] = mb;
          } else break;
        }
        dt >>= lft;
        while (dt > 0) {
          var i2_2 = t2[i].s;
          if (tr[i2_2] < mb) dt -= 1 << mb - tr[i2_2]++ - 1;
          else ++i;
        }
        for (; i >= 0 && dt; --i) {
          var i2_3 = t2[i].s;
          if (tr[i2_3] == mb) {
            --tr[i2_3];
            ++dt;
          }
        }
        mbt = mb;
      }
      return {
        t: new u8(tr),
        l: mbt
      };
    };
    ln = function(n, l, d) {
      return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
    };
    lc = function(c) {
      var s = c.length;
      while (s && !c[--s]) ;
      var cl = new u16(++s);
      var cli = 0, cln = c[0], cls = 1;
      var w = function(v) {
        cl[cli++] = v;
      };
      for (var i = 1; i <= s; ++i) if (c[i] == cln && i != s) ++cls;
      else {
        if (!cln && cls > 2) {
          for (; cls > 138; cls -= 138) w(32754);
          if (cls > 2) {
            w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
            cls = 0;
          }
        } else if (cls > 3) {
          w(cln), --cls;
          for (; cls > 6; cls -= 6) w(8304);
          if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
        }
        while (cls--) w(cln);
        cls = 1;
        cln = c[i];
      }
      return {
        c: cl.subarray(0, cli),
        n: s
      };
    };
    clen = function(cf, cl) {
      var l = 0;
      for (var i = 0; i < cl.length; ++i) l += cf[i] * cl[i];
      return l;
    };
    wfblk = function(out, pos, dat) {
      var s = dat.length;
      var o = shft(pos + 2);
      out[o] = s & 255;
      out[o + 1] = s >> 8;
      out[o + 2] = out[o] ^ 255;
      out[o + 3] = out[o + 1] ^ 255;
      for (var i = 0; i < s; ++i) out[o + i + 4] = dat[i];
      return (o + 4 + s) * 8;
    };
    wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
      wbits(out, p++, final);
      ++lf[256];
      var _a3 = hTree(lf, 15), dlt = _a3.t, mlb = _a3.l;
      var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
      var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
      var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
      var lcfreq = new u16(19);
      for (var i = 0; i < lclt.length; ++i) ++lcfreq[lclt[i] & 31];
      for (var i = 0; i < lcdt.length; ++i) ++lcfreq[lcdt[i] & 31];
      var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
      var nlcc = 19;
      for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc) ;
      var flen = bl + 5 << 3;
      var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
      var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
      if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
      var lm, ll, dm, dl;
      wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
      if (dtlen < ftlen) {
        lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
        var llm = hMap(lct, mlcb, 0);
        wbits(out, p, nlc - 257);
        wbits(out, p + 5, ndc - 1);
        wbits(out, p + 10, nlcc - 4);
        p += 14;
        for (var i = 0; i < nlcc; ++i) wbits(out, p + 3 * i, lct[clim[i]]);
        p += 3 * nlcc;
        var lcts = [lclt, lcdt];
        for (var it = 0; it < 2; ++it) {
          var clct = lcts[it];
          for (var i = 0; i < clct.length; ++i) {
            var len = clct[i] & 31;
            wbits(out, p, llm[len]), p += lct[len];
            if (len > 15) wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
          }
        }
      } else lm = flm, ll = flt, dm = fdm, dl = fdt;
      for (var i = 0; i < li; ++i) {
        var sym = syms[i];
        if (sym > 255) {
          var len = sym >> 18 & 31;
          wbits16(out, p, lm[len + 257]), p += ll[len + 257];
          if (len > 7) wbits(out, p, sym >> 23 & 31), p += fleb[len];
          var dst = sym & 31;
          wbits16(out, p, dm[dst]), p += dl[dst];
          if (dst > 3) wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
        } else wbits16(out, p, lm[sym]), p += ll[sym];
      }
      wbits16(out, p, lm[256]);
      return p + ll[256];
    };
    deo = /* @__PURE__ */ new i32([
      65540,
      131080,
      131088,
      131104,
      262176,
      1048704,
      1048832,
      2114560,
      2117632
    ]);
    et = /* @__PURE__ */ new u8(0);
    dflt = function(dat, lvl, plvl, pre, post, st) {
      var s = st.z || dat.length;
      var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
      var w = o.subarray(pre, o.length - post);
      var lst = st.l;
      var pos = (st.r || 0) & 7;
      if (lvl) {
        if (pos) w[0] = st.r >> 3;
        var opt = deo[lvl - 1];
        var n = opt >> 13, c = opt & 8191;
        var msk_1 = (1 << plvl) - 1;
        var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
        var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
        var hsh = function(i2) {
          return (dat[i2] ^ dat[i2 + 1] << bs1_1 ^ dat[i2 + 2] << bs2_1) & msk_1;
        };
        var syms = new i32(25e3);
        var lf = new u16(288), df = new u16(32);
        var lc_1 = 0, eb = 0, i = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
        for (; i + 2 < s; ++i) {
          var hv = hsh(i);
          var imod = i & 32767, pimod = head[hv];
          prev[imod] = pimod;
          head[hv] = imod;
          if (wi <= i) {
            var rem = s - i;
            if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
              pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i - bs, pos);
              li = lc_1 = eb = 0, bs = i;
              for (var j = 0; j < 286; ++j) lf[j] = 0;
              for (var j = 0; j < 30; ++j) df[j] = 0;
            }
            var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
            if (rem > 2 && hv == hsh(i - dif)) {
              var maxn = Math.min(n, rem) - 1;
              var maxd = Math.min(32767, i);
              var ml = Math.min(258, rem);
              while (dif <= maxd && --ch_1 && imod != pimod) {
                if (dat[i + l] == dat[i + l - dif]) {
                  var nl = 0;
                  for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl) ;
                  if (nl > l) {
                    l = nl, d = dif;
                    if (nl > maxn) break;
                    var mmd = Math.min(dif, nl - 2);
                    var md = 0;
                    for (var j = 0; j < mmd; ++j) {
                      var ti = i - dif + j & 32767;
                      var cd = ti - prev[ti] & 32767;
                      if (cd > md) md = cd, pimod = ti;
                    }
                  }
                }
                imod = pimod, pimod = prev[imod];
                dif += imod - pimod & 32767;
              }
            }
            if (d) {
              syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
              var lin = revfl[l] & 31, din = revfd[d] & 31;
              eb += fleb[lin] + fdeb[din];
              ++lf[257 + lin];
              ++df[din];
              wi = i + l;
              ++lc_1;
            } else {
              syms[li++] = dat[i];
              ++lf[dat[i]];
            }
          }
        }
        for (i = Math.max(i, wi); i < s; ++i) {
          syms[li++] = dat[i];
          ++lf[dat[i]];
        }
        pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i - bs, pos);
        if (!lst) {
          st.r = pos & 7 | w[pos / 8 | 0] << 3;
          pos -= 7;
          st.h = head, st.p = prev, st.i = i, st.w = wi;
        }
      } else {
        for (var i = st.w || 0; i < s + lst; i += 65535) {
          var e = i + 65535;
          if (e >= s) {
            w[pos / 8 | 0] = lst;
            e = s;
          }
          pos = wfblk(w, pos + 1, dat.subarray(i, e));
        }
        st.i = s;
      }
      return slc(o, 0, pre + shft(pos) + post);
    };
    crct = /* @__PURE__ */ function() {
      var t = /* @__PURE__ */ new Int32Array(256);
      for (var i = 0; i < 256; ++i) {
        var c = i, k = 9;
        while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
        t[i] = c;
      }
      return t;
    }();
    crc = function() {
      var c = -1;
      return {
        p: function(d) {
          var cr = c;
          for (var i = 0; i < d.length; ++i) cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
          c = cr;
        },
        d: function() {
          return ~c;
        }
      };
    };
    dopt = function(dat, opt, pre, post, st) {
      if (!st) {
        st = { l: 1 };
        if (opt.dictionary) {
          var dict = opt.dictionary.subarray(-32768);
          var newDat = new u8(dict.length + dat.length);
          newDat.set(dict);
          newDat.set(dat, dict.length);
          dat = newDat;
          st.w = dict.length;
        }
      }
      return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
    };
    mrg = function(a, b) {
      var o = {};
      for (var k in a) o[k] = a[k];
      for (var k in b) o[k] = b[k];
      return o;
    };
    b2 = function(d, b) {
      return d[b] | d[b + 1] << 8;
    };
    b4 = function(d, b) {
      return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
    };
    b8 = function(d, b) {
      return b4(d, b) + b4(d, b + 4) * 4294967296;
    };
    wbytes = function(d, b, v) {
      for (; v; ++b) d[b] = v, v >>>= 8;
    };
    fltn = function(d, p, t, o) {
      for (var k in d) {
        var val = d[k], n = p + k, op = o;
        if (Array.isArray(val)) op = mrg(o, val[1]), val = val[0];
        if (ArrayBuffer.isView(val)) t[n] = [val, op];
        else {
          t[n += "/"] = [new u8(0), op];
          fltn(val, n, t, o);
        }
      }
    };
    te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
    td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
    try {
      td.decode(et, { stream: true });
    } catch (e) {
    }
    dutf8 = function(d) {
      for (var r = "", i = 0; ; ) {
        var c = d[i++];
        var eb = (c > 127) + (c > 223) + (c > 239);
        if (i + eb > d.length) return {
          s: r,
          r: slc(d, i - 1)
        };
        if (!eb) r += String.fromCharCode(c);
        else if (eb == 3) c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
        else if (eb & 1) r += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
        else r += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
      }
    };
    slzh = function(d, b) {
      return b + 30 + b2(d, b + 26) + b2(d, b + 28);
    };
    zh = function(d, b, z) {
      var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
      var _a3 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a3[0], su = _a3[1], off = _a3[2];
      return [
        b2(d, b + 10),
        sc,
        su,
        fn,
        es + efl + b2(d, b + 32),
        off
      ];
    };
    z64hs = function(d, b, l, z, sc, su, off) {
      var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
      var nf = nsc + nsu + noff;
      if (z && nf) {
        for (; b + 4 < e; b += 4 + b2(d, b + 2)) if (b2(d, b) == 1) return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
        if (z < 2) err(13);
      }
      return [
        sc,
        su,
        off,
        0
      ];
    };
    exfl = function(ex) {
      var le = 0;
      if (ex) for (var k in ex) {
        var l = ex[k].length;
        if (l > 65535) err(9);
        le += l + 4;
      }
      return le;
    };
    wzh = function(d, b, f, fn, u, c, ce, co) {
      var fl2 = fn.length, ex = f.extra, col = co && co.length;
      var exl = exfl(ex);
      wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
      if (ce != null) d[b++] = 20, d[b++] = f.os;
      d[b] = 20, b += 2;
      d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
      d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
      var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
      if (y < 0 || y > 119) err(10);
      wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
      if (c != -1) {
        wbytes(d, b, f.crc);
        wbytes(d, b + 4, c < 0 ? -c - 2 : c);
        wbytes(d, b + 8, f.size);
      }
      wbytes(d, b + 12, fl2);
      wbytes(d, b + 14, exl), b += 16;
      if (ce != null) {
        wbytes(d, b, col);
        wbytes(d, b + 6, f.attrs);
        wbytes(d, b + 10, ce), b += 14;
      }
      d.set(fn, b);
      b += fl2;
      if (exl) for (var k in ex) {
        var exf = ex[k], l = exf.length;
        wbytes(d, b, +k);
        wbytes(d, b + 2, l);
        d.set(exf, b + 4), b += 4 + l;
      }
      if (col) d.set(co, b), b += col;
      return b;
    };
    wzf = function(o, b, c, d, e) {
      wbytes(o, b, 101010256);
      wbytes(o, b + 8, c);
      wbytes(o, b + 10, c);
      wbytes(o, b + 12, d);
      wbytes(o, b + 16, e);
    };
    bytesOf$2 = (data) => typeof data === "string" ? encodeUtf8(data) : ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
    zipFiles = (files) => zipSync(Object.fromEntries([...files].map(([path, data]) => [path, bytesOf$2(data)])));
    MAX_DEFLATE_RATIO = 1032;
    wrongSize = (path) => /* @__PURE__ */ new Error(`Corrupted zip: ${path} isn't the size the zip file gives it`);
    unzipFiles = (data, include = () => true) => {
      const sizes = /* @__PURE__ */ new Map();
      let compressed = 0;
      const files = unzipSync(data, { filter: ({ name, size, originalSize }) => {
        if (name.endsWith("/") || !include(name)) return false;
        compressed += size;
        if (compressed > data.length || originalSize > size * MAX_DEFLATE_RATIO) throw wrongSize(name);
        sizes.set(name, originalSize);
        return true;
      } });
      const wrong = Object.entries(files).find(([path, file]) => file.length !== sizes.get(path));
      if (wrong !== void 0) throw wrongSize(wrong[0]);
      return new Map(Object.entries(files));
    };
    binaryStringOf = (data) => {
      let text2 = "";
      for (let start = 0; start < data.length; start += 32768) text2 += String.fromCharCode(...data.subarray(start, start + 32768));
      return text2;
    };
    unsupported = (type) => /* @__PURE__ */ new Error(`${type} is not supported by this platform`);
    OUTPUTS = {
      uint8array: (data) => data,
      arraybuffer: (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
      array: (data) => Array.from(data),
      string: binaryStringOf,
      binarystring: binaryStringOf,
      base64: (data) => btoa(binaryStringOf(data)),
      blob: (data, mimeType) => {
        if (typeof Blob === "undefined") throw unsupported("blob");
        return new Blob([data], { type: mimeType });
      },
      nodebuffer: (data) => {
        if (typeof Buffer === "undefined") throw unsupported("nodebuffer");
        return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
      },
      text: () => {
        throw unsupported("text");
      }
    };
    zipOutput = (data, type, mimeType) => {
      const output = Object.prototype.hasOwnProperty.call(OUTPUTS, type.toLowerCase()) ? OUTPUTS[type.toLowerCase()] : void 0;
      if (output === void 0) throw unsupported(type);
      return output(data, mimeType);
    };
    COLOR_NAMES = /* @__PURE__ */ new Map([
      ["dk1", "dark1"],
      ["lt1", "light1"],
      ["dk2", "dark2"],
      ["lt2", "light2"],
      ["accent1", "accent1"],
      ["accent2", "accent2"],
      ["accent3", "accent3"],
      ["accent4", "accent4"],
      ["accent5", "accent5"],
      ["accent6", "accent6"],
      ["hlink", "hyperlink"],
      ["folHlink", "followedHyperlink"]
    ]);
    DEFAULT_SYSTEM_COLORS = /* @__PURE__ */ new Map([["dark1", "windowText"], ["light1", "window"]]);
    THEME_TYPES = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "http://purl.oclc.org/ooxml/officeDocument/relationships/theme"]);
    localName$1 = (element) => {
      var _element$name$slice, _element$name;
      return (_element$name$slice = element === null || element === void 0 || (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1)) !== null && _element$name$slice !== void 0 ? _element$name$slice : "";
    };
    childElements = (element) => {
      var _element$elements$fil, _element$elements;
      return (_element$elements$fil = element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.filter((item) => item.type === "element")) !== null && _element$elements$fil !== void 0 ? _element$elements$fil : [];
    };
    child = (element, name) => childElements(element).find((item) => localName$1(item) === name);
    attribute2 = (element, name) => {
      var _element$attributes;
      const value = element === null || element === void 0 || (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[name];
      return value === void 0 ? void 0 : String(value);
    };
    decode$1 = (bytes) => new TextDecoder(bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8").decode(bytes);
    relatedPart = (files, from, types) => {
      const relationships = files.get(relationshipsPathOf(from));
      const target = attribute2(relationships && childElements(child(parseXml(decode$1(relationships)), "Relationships")).find((item) => {
        var _attribute;
        return types.has((_attribute = attribute2(item, "Type")) !== null && _attribute !== void 0 ? _attribute : "");
      }), "Target");
      return target === void 0 ? void 0 : resolveTarget(from, target);
    };
    themePathOf = (files, part) => relatedPart(files, part, THEME_TYPES);
    colorValue = (name, color, withSystemColors) => {
      const [value] = childElements(color);
      const hex = localName$1(value) === "srgbClr" ? attribute2(value, "val") : localName$1(value) === "sysClr" && (withSystemColors || attribute2(value, "val") !== DEFAULT_SYSTEM_COLORS.get(name)) ? attribute2(value, "lastClr") : void 0;
      return hex !== void 0 && /^[0-9A-Fa-f]{6}$/.test(hex) ? hex.toUpperCase() : void 0;
    };
    readColors = (scheme, withSystemColors = false) => Object.fromEntries(childElements(scheme).flatMap((color) => {
      const name = COLOR_NAMES.get(localName$1(color));
      const value = name && colorValue(name, color, withSystemColors);
      return name && value ? [[name, value]] : [];
    }));
    readThemeColorValues = (xml) => {
      const [root] = childElements(parseXml(xml));
      const scheme = localName$1(root) === "theme" ? child(child(root, "themeElements"), "clrScheme") : void 0;
      return scheme ? readColors(scheme, true) : {};
    };
    COMPOUND_FILE_SIGNATURE = [
      208,
      207,
      17,
      224,
      161,
      177,
      26,
      225
    ];
    File = class {
      constructor(options) {
        var _options$creator, _options$revision, _options$lastModified, _options$comments, _options$customProper, _this$macros, _options$features, _options$features2, _options$fonts, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$fonts2;
        _defineProperty(this, "currentRelationshipId", 1);
        _defineProperty(this, "documentWrapper", void 0);
        _defineProperty(this, "headers", []);
        _defineProperty(this, "footers", []);
        _defineProperty(this, "coreProperties", void 0);
        _defineProperty(this, "numbering", void 0);
        _defineProperty(this, "media", void 0);
        _defineProperty(this, "fileRelationships", void 0);
        _defineProperty(this, "footnotesWrapper", void 0);
        _defineProperty(this, "endnotesWrapper", void 0);
        _defineProperty(this, "settings", void 0);
        _defineProperty(this, "contentTypes", void 0);
        _defineProperty(this, "customProperties", void 0);
        _defineProperty(this, "appProperties", void 0);
        _defineProperty(this, "styles", void 0);
        _defineProperty(this, "comments", void 0);
        _defineProperty(
          this,
          /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
          "commentsExtended",
          void 0
        );
        _defineProperty(
          this,
          /** Durable comment id mapping (word/commentsIds.xml). */
          "commentsIds",
          void 0
        );
        _defineProperty(this, "fontWrapper", void 0);
        _defineProperty(this, "theme", void 0);
        _defineProperty(this, "packageParts", void 0);
        _defineProperty(this, "macros", void 0);
        _defineProperty(this, "bibliography", void 0);
        if (options.macros !== void 0) {
          const { project, events = [] } = options.macros;
          const bytes = project instanceof Uint8Array ? project : new Uint8Array(project);
          if (!COMPOUND_FILE_SIGNATURE.every((byte, index) => bytes[index] === byte)) throw new Error("macros.project isn't a VBA project. Use createMacros from docx/macros, or the word/vbaProject.bin in a .docm rather than the .docm itself");
          const relationships = new Relationships();
          if (events.length > 0) relationships.addRelationship(1, "http://schemas.microsoft.com/office/2006/relationships/wordVbaData", "vbaData.xml");
          this.macros = {
            project: bytes,
            events: events.length > 0 ? createMacroEvents(events) : void 0,
            relationships
          };
        }
        this.coreProperties = new CoreProperties(_objectSpread2(_objectSpread2({}, options), {}, {
          creator: (_options$creator = options.creator) !== null && _options$creator !== void 0 ? _options$creator : "Un-named",
          revision: (_options$revision = options.revision) !== null && _options$revision !== void 0 ? _options$revision : 1,
          lastModifiedBy: (_options$lastModified = options.lastModifiedBy) !== null && _options$lastModified !== void 0 ? _options$lastModified : "Un-named"
        }));
        this.numbering = new Numbering(options.numbering ? options.numbering : { config: [] });
        this.comments = new Comments((_options$comments = options.comments) !== null && _options$comments !== void 0 ? _options$comments : { children: [] });
        if (this.comments.ThreadData) this.commentsExtended = new CommentsExtended(this.comments.ThreadData);
        if (this.comments.CommentIdsData) this.commentsIds = new CommentsIds(this.comments.CommentIdsData);
        this.fileRelationships = new Relationships();
        this.customProperties = new CustomProperties((_options$customProper = options.customProperties) !== null && _options$customProper !== void 0 ? _options$customProper : []);
        this.appProperties = new AppProperties();
        this.footnotesWrapper = new FootnotesWrapper();
        this.endnotesWrapper = new EndnotesWrapper();
        this.contentTypes = new ContentTypes({ macros: this.macros !== void 0 });
        if (((_this$macros = this.macros) === null || _this$macros === void 0 ? void 0 : _this$macros.events) !== void 0) this.contentTypes.addOverride("application/vnd.ms-word.vbaData+xml", "/word/vbaData.xml");
        if (options.bibliography !== void 0) {
          const relationships = new Relationships();
          relationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps", "itemProps1.xml");
          this.bibliography = {
            sources: options.bibliography.sources,
            properties: createSourcesProperties(`{${uniqueUuid().toUpperCase()}}`),
            relationships
          };
          this.contentTypes.addOverride("application/vnd.openxmlformats-officedocument.customXmlProperties+xml", "/customXml/itemProps1.xml");
        }
        this.packageParts = new PackageParts(this.contentTypes);
        this.documentWrapper = new DocumentWrapper({
          background: options.background,
          pageNumbers: options.pageNumbers
        });
        this.settings = new Settings({
          compatibilityModeVersion: options.compatabilityModeVersion,
          compatibility: options.compatibility,
          evenAndOddHeaders: options.evenAndOddHeaderAndFooters ? true : false,
          trackRevisions: (_options$features = options.features) === null || _options$features === void 0 ? void 0 : _options$features.trackRevisions,
          updateFields: (_options$features2 = options.features) === null || _options$features2 === void 0 ? void 0 : _options$features2.updateFields,
          embedFonts: ((_options$fonts = options.fonts) === null || _options$fonts === void 0 ? void 0 : _options$fonts.length) ? true : void 0,
          defaultTabStop: options.defaultTabStop,
          protection: options.protection,
          hyphenation: {
            autoHyphenation: (_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation,
            hyphenationZone: (_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.hyphenationZone,
            consecutiveHyphenLimit: (_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.consecutiveHyphenLimit,
            doNotHyphenateCaps: (_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps
          }
        });
        this.media = new Media((extension) => this.packageParts.takePath("media", "image", extension));
        if (options.externalStyles !== void 0) {
          var _options$styles$defau, _options$styles, _options$styles2, _options$styles3;
          const given = (_options$styles$defau = (_options$styles = options.styles) === null || _options$styles === void 0 ? void 0 : _options$styles.default) !== null && _options$styles$defau !== void 0 ? _options$styles$defau : {};
          const defaultStyles = Object.entries(createDefaultStyles(given));
          const isGiven = ([key]) => given[key] !== void 0;
          const externalStyles = new ExternalStylesFactory().newInstance(options.externalStyles);
          this.styles = new Styles(_objectSpread2(_objectSpread2({}, externalStyles), {}, {
            paragraphStyles: (_options$styles2 = options.styles) === null || _options$styles2 === void 0 ? void 0 : _options$styles2.paragraphStyles,
            characterStyles: (_options$styles3 = options.styles) === null || _options$styles3 === void 0 ? void 0 : _options$styles3.characterStyles,
            importedStyles: [
              ...defaultStyles.filter((entry) => !isGiven(entry)).map(([, style]) => style),
              ...externalStyles.importedStyles,
              ...defaultStyles.filter(isGiven).map(([, style]) => style)
            ]
          }));
        } else if (options.styles) {
          const defaultStyles = new DefaultStylesFactory().newInstance(options.styles.default);
          this.styles = new Styles(_objectSpread2(_objectSpread2({}, defaultStyles), options.styles));
        } else {
          const stylesFactory = new DefaultStylesFactory();
          this.styles = new Styles(stylesFactory.newInstance());
        }
        this.addDefaultRelationships();
        for (const section of options.sections) this.addSection(section);
        if (options.footnotes) for (const key in options.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(key), options.footnotes[key].children);
        if (options.endnotes) for (const key in options.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(key), options.endnotes[key].children);
        this.fontWrapper = new FontWrapper((_options$fonts2 = options.fonts) !== null && _options$fonts2 !== void 0 ? _options$fonts2 : []);
        this.theme = new Theme(options.theme);
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
        if (this.macros !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2006/relationships/vbaProject", "vbaProject.bin");
        if (this.bibliography !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml", "../customXml/item1.xml");
      }
      addSection({ headers = {}, footers = {}, children, properties }) {
        this.documentWrapper.View.Body.addSection(_objectSpread2(_objectSpread2({}, properties), {}, {
          headerWrapperGroup: {
            default: headers.default ? this.createHeader(headers.default) : void 0,
            first: headers.first ? this.createHeader(headers.first) : void 0,
            even: headers.even ? this.createHeader(headers.even) : void 0
          },
          footerWrapperGroup: {
            default: footers.default ? this.createFooter(footers.default) : void 0,
            first: footers.first ? this.createFooter(footers.first) : void 0,
            even: footers.even ? this.createFooter(footers.even) : void 0
          }
        }));
        for (const child2 of children) this.documentWrapper.View.add(child2);
      }
      createHeader(header) {
        const wrapper = new HeaderWrapper(this.media, this.currentRelationshipId++);
        for (const child2 of header.options.children) wrapper.add(child2);
        this.addHeaderToDocument(wrapper);
        return wrapper;
      }
      createFooter(footer) {
        const wrapper = new FooterWrapper(this.media, this.currentRelationshipId++);
        for (const child2 of footer.options.children) wrapper.add(child2);
        this.addFooterToDocument(wrapper);
        return wrapper;
      }
      addHeaderToDocument(header, type = HeaderFooterReferenceType.DEFAULT) {
        this.headers.push({
          header,
          type
        });
        this.documentWrapper.Relationships.addRelationship(header.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`);
        this.contentTypes.addHeader(this.headers.length);
      }
      addFooterToDocument(footer, type = HeaderFooterReferenceType.DEFAULT) {
        this.footers.push({
          footer,
          type
        });
        this.documentWrapper.Relationships.addRelationship(footer.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`);
        this.contentTypes.addFooter(this.footers.length);
      }
      addDefaultRelationships() {
        this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml");
        this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml");
        this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml");
        this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml");
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml");
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml");
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml");
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml");
        this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml");
        if (!this.comments.IsEmpty) {
          this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml");
          this.contentTypes.addComments();
        }
        if (this.commentsExtended) {
          this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml");
          this.contentTypes.addCommentsExtended();
        }
        if (this.commentsIds) {
          this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml");
          this.contentTypes.addCommentsIds();
        }
      }
      get Document() {
        return this.documentWrapper;
      }
      get Styles() {
        return this.styles;
      }
      get CoreProperties() {
        return this.coreProperties;
      }
      get Numbering() {
        return this.numbering;
      }
      get Media() {
        return this.media;
      }
      get FileRelationships() {
        return this.fileRelationships;
      }
      get Headers() {
        return this.headers.map((item) => item.header);
      }
      get Footers() {
        return this.footers.map((item) => item.footer);
      }
      get ContentTypes() {
        return this.contentTypes;
      }
      get CustomProperties() {
        return this.customProperties;
      }
      get AppProperties() {
        return this.appProperties;
      }
      get FootNotes() {
        return this.footnotesWrapper;
      }
      get Endnotes() {
        return this.endnotesWrapper;
      }
      get Settings() {
        return this.settings;
      }
      get Comments() {
        return this.comments;
      }
      /** Extended comments part for reply threading. Undefined when no comment threads exist. */
      get CommentsExtended() {
        return this.commentsExtended;
      }
      /** Durable comment id part. Undefined when no comment carries a durableId. */
      get CommentsIds() {
        return this.commentsIds;
      }
      get FontTable() {
        return this.fontWrapper;
      }
      /** The document's theme (word/theme/theme1.xml). */
      get Theme() {
        return this.theme;
      }
      /** The parts that drawings, such as charts, add to the package when it is written. */
      get PackageParts() {
        return this.packageParts;
      }
      /**
      * The document's macros, when it has any: its VBA project (word/vbaProject.bin), the events of the document it
      * handles (word/vbaData.xml), and the project's relationships, to the events.
      */
      get Macros() {
        return this.macros;
      }
      /**
      * The document's sources, when it has a bibliography: the part they're in (customXml/item1.xml), its properties
      * (customXml/itemProps1.xml), and its relationships, to its properties.
      */
      get Bibliography() {
        return this.bibliography;
      }
    };
    FootNoteReferenceRunAttributes = class extends XmlAttributeComponent {
      constructor(..._args) {
        super(..._args);
        _defineProperty(this, "xmlKeys", { id: "w:id" });
      }
    };
    FootnoteReference = class extends XmlComponent {
      constructor(id) {
        super("w:footnoteReference");
        this.root.push(new FootNoteReferenceRunAttributes({ id }));
      }
    };
    FootnoteReferenceRun = class extends Run {
      /**
      * Creates a new footnote reference run.
      *
      * @param footnote - The id of one of the document's `footnotes`, or the footnote's content, for a footnote of the
      * run's own. Word has footnotes only in a document's body, so a run with its footnote's content is left out of
      * headers, footers, comments and notes
      */
      constructor(footnote) {
        super({ style: "FootnoteReference" });
        _defineProperty(this, "footnote", void 0);
        if (typeof footnote === "number") this.root.push(new FootnoteReference(footnote));
        else this.footnote = footnote;
      }
      /**
      * Formats the run, with its own footnote added to the document's footnotes, and referred to by the id it has there.
      */
      prepForXml(context) {
        var _context$file;
        if (this.footnote === void 0) return super.prepForXml(context);
        const id = (_context$file = context.file) === null || _context$file === void 0 ? void 0 : _context$file.FootNotes.View.idOf(this, this.footnote, context);
        if (id === void 0) return;
        this.root.push(new FootnoteReference(id));
        try {
          return super.prepForXml(context);
        } finally {
          this.root.pop();
        }
      }
    };
    obfuscatedStartOffset = 0;
    obfuscatedEndOffset = 32;
    guidSize = 32;
    obfuscate = (buf, fontKey) => {
      const guid = fontKey.replace(/-/g, "");
      if (guid.length !== guidSize) throw new Error(`Error: Cannot extract GUID from font filename: ${fontKey}`);
      const hexNumbers = guid.replace(/(..)/g, "$1 ").trim().split(" ").map((hexString) => parseInt(hexString, 16));
      hexNumbers.reverse();
      const obfuscatedBytes = buf.slice(obfuscatedStartOffset, obfuscatedEndOffset).map((byte, i) => byte ^ hexNumbers[i % hexNumbers.length]);
      const out = new Uint8Array(obfuscatedStartOffset + obfuscatedBytes.length + Math.max(0, buf.length - obfuscatedEndOffset));
      out.set(buf.slice(0, obfuscatedStartOffset));
      out.set(obfuscatedBytes, obfuscatedStartOffset);
      out.set(buf.slice(obfuscatedEndOffset), obfuscatedStartOffset + obfuscatedBytes.length);
      return out;
    };
    Formatter = class {
      /**
      * Formats an XML component into a serializable object.
      *
      * @param input - The XML component to format
      * @param context - The context containing file state and relationships
      * @returns A serializable XML object structure
      * @throws Error if the component cannot be formatted correctly
      */
      format(input, context = { stack: [] }) {
        const output = input.prepForXml(context);
        if (output) return output;
        else throw Error("XMLComponent did not format correctly");
      }
    };
    TAG$2 = /<(w:bookmarkStart|w:bookmarkEnd)(?=[\s/>])[^>]*>/g;
    ID$2 = /(\sw:id=")(-?\d+)(")/;
    createBookmarkNumbering = () => {
      let lastId = 0;
      const open = /* @__PURE__ */ new Map();
      return (xml) => xml.replace(TAG$2, (tag, name) => {
        var _open$get;
        const match2 = ID$2.exec(tag);
        if (!match2) return tag;
        const id = Number(match2[2]);
        const started = (_open$get = open.get(id)) !== null && _open$get !== void 0 ? _open$get : [];
        if (name === "w:bookmarkEnd" && started.length > 0) {
          open.set(id, started.slice(0, -1));
          return tag.replace(ID$2, `$1${started[started.length - 1]}$3`);
        }
        lastId++;
        if (name === "w:bookmarkStart") open.set(id, [...started, lastId]);
        return tag.replace(ID$2, `$1${lastId}$3`);
      });
    };
    TAG$1 = /<(\/?)(wp:inline|wp:anchor|wp:docPr|wps:cNvPr|wpg:cNvPr|pic:cNvPr|a:stCxn|a:endCxn)(?=[\s/>])[^>]*>/g;
    ID$1 = /(\s)id="(\d+)"/;
    createDrawingNumbering = () => {
      let lastId = 0;
      return (xml) => {
        const newIds = /* @__PURE__ */ new Map();
        const drawings = [];
        const ends = [];
        for (const { 0: tag, 1: closing, 2: name, index: offset } of xml.matchAll(TAG$1)) {
          var _ID$exec;
          if (name === "wp:inline" || name === "wp:anchor") {
            if (closing) drawings.pop();
            else drawings.push(/* @__PURE__ */ new Map());
            continue;
          }
          const shapes = drawings[drawings.length - 1];
          const id = Number((_ID$exec = ID$1.exec(tag)) === null || _ID$exec === void 0 ? void 0 : _ID$exec[2]);
          if (closing || !shapes || !Number.isInteger(id) || name === "pic:cNvPr" && id === 0) continue;
          if (name === "a:stCxn" || name === "a:endCxn") {
            ends.push({
              offset,
              shapes,
              id
            });
            continue;
          }
          lastId++;
          newIds.set(offset, lastId);
          if (name !== "wp:docPr" && !shapes.has(id)) shapes.set(id, lastId);
        }
        for (const { offset, shapes, id } of ends) {
          const shape = shapes.get(id);
          if (shape !== void 0) newIds.set(offset, shape);
        }
        return newIds.size === 0 ? xml : xml.replace(TAG$1, (tag, _closing, _name, offset) => {
          const id = newIds.get(offset);
          return id === void 0 ? tag : tag.replace(ID$1, `$1id="${id}"`);
        });
      };
    };
    TAG = /<w:fitText(?=[\s/>])[^>]*>/g;
    ID = /(\sw:id=")(-\d+)(")/;
    createFitTextNumbering = () => {
      const newIds = /* @__PURE__ */ new Map();
      return (xml) => xml.replace(TAG, (tag) => tag.replace(ID, (_match, before, id, after) => {
        var _newIds$get;
        const newId = (_newIds$get = newIds.get(Number(id))) !== null && _newIds$get !== void 0 ? _newIds$get : -(newIds.size + 1);
        newIds.set(Number(id), newId);
        return `${before}${newId}${after}`;
      }));
    };
    PLACEHOLDER = /\{([^{}]+)\}/g;
    replacePlaceholders = (xmlData, values) => values.size === 0 ? xmlData : xmlData.replace(PLACEHOLDER, (placeholder, key) => {
      var _values$get;
      return (_values$get = values.get(key)) !== null && _values$get !== void 0 ? _values$get : placeholder;
    });
    findPlaceholders = (xmlData) => new Set(Array.from(xmlData.matchAll(PLACEHOLDER), ([, key]) => key));
    ImageReplacer = class {
      /**
      * Replaces image placeholder tokens with relationship IDs.
      *
      * @param xmlData - The XML string containing image placeholders
      * @param images - The images the XML refers to, in the order their relationships are numbered
      * @param offset - Starting offset for relationship IDs
      * @returns XML string with placeholders replaced by relationship IDs
      */
      replace(xmlData, images, offset) {
        return replacePlaceholders(xmlData, new Map(images.map((image2, i) => [image2.key, (offset + i).toString()])));
      }
      /**
      * Finds the images referenced in the XML content.
      *
      * @param xmlData - The XML string to search for image references
      * @param media - The media collection to search within
      * @returns The images found in the XML, in the order they were added to the media
      */
      getMediaData(xmlData, media) {
        const placeholders = findPlaceholders(xmlData);
        return media.Entries.filter(([key]) => placeholders.has(key)).map(([key, { fileName }]) => ({
          key,
          fileName
        }));
      }
    };
    NumberingReplacer = class {
      /**
      * Replaces numbering placeholder tokens with actual numbering IDs.
      *
      * Placeholder format: {reference-instance} where reference identifies the
      * numbering definition and instance is the specific usage.
      *
      * @param xmlData - The XML string containing numbering placeholders
      * @param concreteNumberings - Array of concrete numbering instances to replace
      * @returns XML string with placeholders replaced by numbering IDs
      */
      replace(xmlData, concreteNumberings) {
        return replacePlaceholders(xmlData, new Map(concreteNumberings.map(({ reference: reference2, instance, restartedListId, numId }) => [listKey(reference2, instance, restartedListId), numId.toString()])));
      }
    };
    formatter$4 = new Formatter();
    xmlifyPart = (file, content, prettify, relationships, standalone = true) => stringifyXmlable(formatter$4.format(content, {
      viewWrapper: {
        View: content,
        Relationships: relationships
      },
      file,
      stack: []
    }), {
      indent: prettify,
      declaration: standalone ? {
        standalone: "yes",
        encoding: "UTF-8"
      } : { encoding: "UTF-8" }
    });
    xmlifyPackagePart = (file, part, path, prettify) => {
      const { content } = part.options;
      if (content instanceof Uint8Array) return [{
        data: content,
        path: `word/${path}`
      }];
      if ("files" in content) return [{
        data: zipFiles(content.files.map(({ path: filePath, content: fileContent }) => [filePath, fileContent instanceof Uint8Array ? fileContent : xmlifyPart(file, fileContent, prettify, new Relationships())])),
        path: `word/${path}`
      }];
      const relationships = file.PackageParts.createRelationships(path);
      const data = xmlifyPart(file, content, prettify, relationships);
      const folder = path.slice(0, path.lastIndexOf("/"));
      const name = path.slice(path.lastIndexOf("/") + 1);
      return [{
        data,
        path: `word/${path}`
      }, ...relationships.RelationshipCount > 0 ? [{
        data: xmlifyPart(file, relationships, prettify, relationships, false),
        path: `word/${folder}/_rels/${name}.rels`
      }] : []];
    };
    xmlifyPackageParts = (file, prettify, from = 0) => {
      const parts = file.PackageParts.Array.slice(from);
      if (parts.length === 0) return [];
      return [...parts.flatMap(({ part, path }) => xmlifyPackagePart(file, part, path, prettify)), ...xmlifyPackageParts(file, prettify, from + parts.length)];
    };
    _excluded = ["PackageParts"];
    Compiler = class {
      /**
      * Creates a new Compiler instance.
      *
      * Initializes the formatter and replacer utilities used during compilation.
      */
      constructor() {
        _defineProperty(this, "formatter", void 0);
        _defineProperty(this, "imageReplacer", void 0);
        _defineProperty(this, "numberingReplacer", void 0);
        this.formatter = new Formatter();
        this.imageReplacer = new ImageReplacer();
        this.numberingReplacer = new NumberingReplacer();
      }
      /**
      * Compiles a File object into the files of the complete OOXML package, which the Packer zips.
      *
      * This method orchestrates the entire compilation process:
      * - Converts all document components to XML
      * - Manages image and numbering placeholder replacements
      * - Creates relationship files
      * - Packages fonts and media files
      *
      * @param file - The document to compile
      * @param prettifyXml - Optional XML formatting style
      * @param overrides - Optional custom XML file overrides
      * @returns The package's files by their paths, in the order they are zipped
      */
      compile(file, prettifyXml, overrides = []) {
        const _this$xmlifyFile = this.xmlifyFile(file, prettifyXml), { PackageParts: packageParts } = _this$xmlifyFile, xmlifiedFileMapping = _objectWithoutProperties(_this$xmlifyFile, _excluded);
        const xmlifiedFiles = Object.values(xmlifiedFileMapping).flatMap((obj) => Array.isArray(obj) ? obj : [obj]);
        return new Map([
          ...xmlifiedFiles.map(({ path, data }) => [path, data]),
          ...packageParts.map(({ path, data }) => [path, data]),
          ...overrides.map(({ path, data }) => [path, data]),
          ...file.Macros === void 0 ? [] : [["word/vbaProject.bin", file.Macros.project]],
          ...file.Media.Array.map((data) => [`word/media/${data.fileName}`, data.data]),
          ...file.FontTable.files.map(({ data: buffer, fontKey }, i) => [`word/fonts/font${i + 1}.odttf`, obfuscate(buffer, fontKey)])
        ]);
      }
      xmlifyFile(file, prettify) {
        var _file$Macros;
        const documentXmlData = stringifyXmlable(this.formatter.format(file.Document.View, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        });
        const commentXmlData = stringifyXmlable(this.formatter.format(file.Comments, {
          viewWrapper: {
            View: file.Comments,
            Relationships: file.Comments.Relationships
          },
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        });
        const footnoteXmlData = stringifyXmlable(this.formatter.format(file.FootNotes.View, {
          viewWrapper: file.FootNotes,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        });
        const endnoteXmlData = stringifyXmlable(this.formatter.format(file.Endnotes.View, {
          viewWrapper: file.Endnotes,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        });
        const documentRelationshipCount = file.Document.Relationships.RelationshipCount + 1;
        const commentRelationshipCount = file.Comments.Relationships.RelationshipCount + 1;
        const footnoteRelationshipCount = file.FootNotes.Relationships.RelationshipCount + 1;
        const endnoteRelationshipCount = file.Endnotes.Relationships.RelationshipCount + 1;
        const numberDrawings = createDrawingNumbering();
        const numberBookmarks = createBookmarkNumbering();
        const numberFitText = createFitTextNumbering();
        const numberIds = (xml) => numberFitText(numberBookmarks(numberDrawings(xml)));
        const documentMediaDatas = this.imageReplacer.getMediaData(documentXmlData, file.Media);
        const commentMediaDatas = this.imageReplacer.getMediaData(commentXmlData, file.Media);
        const footnoteMediaDatas = this.imageReplacer.getMediaData(footnoteXmlData, file.Media);
        const endnoteMediaDatas = this.imageReplacer.getMediaData(endnoteXmlData, file.Media);
        return _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({
          Relationships: {
            data: (() => {
              const relationships = Relationships.copy(file.Document.Relationships);
              documentMediaDatas.forEach((mediaData, i) => {
                relationships.addRelationship(documentRelationshipCount + i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
              });
              relationships.addRelationship(relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml");
              return stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: file.Document,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              });
            })(),
            path: "word/_rels/document.xml.rels"
          },
          Document: {
            data: (() => {
              const xmlData = this.imageReplacer.replace(numberIds(documentXmlData), documentMediaDatas, documentRelationshipCount);
              return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
            })(),
            path: "word/document.xml"
          },
          Styles: {
            data: (() => {
              const xmlStyles = stringifyXmlable(this.formatter.format(file.Styles, {
                viewWrapper: file.Document,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: {
                  standalone: "yes",
                  encoding: "UTF-8"
                }
              });
              return this.numberingReplacer.replace(numberFitText(xmlStyles), file.Numbering.ConcreteNumbering);
            })(),
            path: "word/styles.xml"
          },
          Properties: {
            data: stringifyXmlable(this.formatter.format(file.CoreProperties, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "docProps/core.xml"
          },
          FileRelationships: {
            data: stringifyXmlable(this.formatter.format(file.FileRelationships, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }),
            path: "_rels/.rels"
          },
          HeaderRelationships: file.Headers.map((headerWrapper, index) => {
            const xmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
              viewWrapper: headerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
            const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
            const relationships = Relationships.copy(headerWrapper.Relationships);
            mediaDatas.forEach((mediaData, i) => {
              relationships.addRelationship(i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            return {
              data: stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: headerWrapper,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              }),
              path: `word/_rels/header${index + 1}.xml.rels`
            };
          }),
          FooterRelationships: file.Footers.map((footerWrapper, index) => {
            const xmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
              viewWrapper: footerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
            const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
            const relationships = Relationships.copy(footerWrapper.Relationships);
            mediaDatas.forEach((mediaData, i) => {
              relationships.addRelationship(i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
            });
            return {
              data: stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: footerWrapper,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              }),
              path: `word/_rels/footer${index + 1}.xml.rels`
            };
          }),
          Headers: file.Headers.map((headerWrapper, index) => {
            const tempXmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
              viewWrapper: headerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
            const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
            const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
            return {
              data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
              path: `word/header${index + 1}.xml`
            };
          }),
          Footers: file.Footers.map((footerWrapper, index) => {
            const tempXmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
              viewWrapper: footerWrapper,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            });
            const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
            const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
            return {
              data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
              path: `word/footer${index + 1}.xml`
            };
          }),
          CustomProperties: {
            data: stringifyXmlable(this.formatter.format(file.CustomProperties, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "docProps/custom.xml"
          },
          AppProperties: {
            data: stringifyXmlable(this.formatter.format(file.AppProperties, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "docProps/app.xml"
          },
          FootNotes: {
            data: (() => {
              const xmlData = this.imageReplacer.replace(numberIds(footnoteXmlData), footnoteMediaDatas, footnoteRelationshipCount);
              return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
            })(),
            path: "word/footnotes.xml"
          },
          FootNotesRelationships: {
            data: (() => {
              const relationships = Relationships.copy(file.FootNotes.Relationships);
              footnoteMediaDatas.forEach((mediaData, i) => {
                relationships.addRelationship(footnoteRelationshipCount + i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
              });
              return stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: file.FootNotes,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              });
            })(),
            path: "word/_rels/footnotes.xml.rels"
          },
          Endnotes: {
            data: (() => {
              const xmlData = this.imageReplacer.replace(numberIds(endnoteXmlData), endnoteMediaDatas, endnoteRelationshipCount);
              return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
            })(),
            path: "word/endnotes.xml"
          },
          EndnotesRelationships: {
            data: (() => {
              const relationships = Relationships.copy(file.Endnotes.Relationships);
              endnoteMediaDatas.forEach((mediaData, i) => {
                relationships.addRelationship(endnoteRelationshipCount + i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
              });
              return stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: file.Endnotes,
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              });
            })(),
            path: "word/_rels/endnotes.xml.rels"
          },
          Settings: {
            data: stringifyXmlable(this.formatter.format(file.Settings, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "word/settings.xml"
          }
        }, file.Comments.IsEmpty ? {} : {
          Comments: {
            data: (() => {
              const xmlData = this.imageReplacer.replace(numberIds(commentXmlData), commentMediaDatas, commentRelationshipCount);
              return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
            })(),
            path: "word/comments.xml"
          },
          CommentsRelationships: {
            data: (() => {
              const relationships = Relationships.copy(file.Comments.Relationships);
              commentMediaDatas.forEach((mediaData, i) => {
                relationships.addRelationship(commentRelationshipCount + i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
              });
              return stringifyXmlable(this.formatter.format(relationships, {
                viewWrapper: {
                  View: file.Comments,
                  Relationships: file.Comments.Relationships
                },
                file,
                stack: []
              }), {
                indent: prettify,
                declaration: { encoding: "UTF-8" }
              });
            })(),
            path: "word/_rels/comments.xml.rels"
          }
        }), file.CommentsExtended ? { CommentsExtended: {
          data: stringifyXmlable(this.formatter.format(file.CommentsExtended, {
            viewWrapper: {
              View: file.CommentsExtended,
              Relationships: file.Comments.Relationships
            },
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/commentsExtended.xml"
        } } : {}), file.CommentsIds ? { CommentsIds: {
          data: stringifyXmlable(this.formatter.format(file.CommentsIds, {
            viewWrapper: {
              View: file.CommentsIds,
              Relationships: file.Comments.Relationships
            },
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          }),
          path: "word/commentsIds.xml"
        } } : {}), {}, {
          FontTable: {
            data: stringifyXmlable(this.formatter.format(file.FontTable.View, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "word/fontTable.xml"
          },
          FontTableRelationships: {
            data: (() => stringifyXmlable(this.formatter.format(file.FontTable.Relationships, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }))(),
            path: "word/_rels/fontTable.xml.rels"
          },
          Theme: {
            data: stringifyXmlable(this.formatter.format(file.Theme, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "word/theme/theme1.xml"
          }
        }, ((_file$Macros = file.Macros) === null || _file$Macros === void 0 ? void 0 : _file$Macros.events) ? {
          MacroEvents: {
            data: stringifyXmlable(this.formatter.format(file.Macros.events, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "word/vbaData.xml"
          },
          MacroRelationships: {
            data: stringifyXmlable(this.formatter.format(file.Macros.relationships, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }),
            path: "word/_rels/vbaProject.bin.rels"
          }
        } : {}), file.Bibliography ? {
          BibliographySources: {
            data: stringifyXmlable(this.formatter.format(file.Bibliography.sources, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "customXml/item1.xml"
          },
          BibliographySourcesProperties: {
            data: stringifyXmlable(this.formatter.format(file.Bibliography.properties, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "no",
                encoding: "UTF-8"
              }
            }),
            path: "customXml/itemProps1.xml"
          },
          BibliographySourcesRelationships: {
            data: stringifyXmlable(this.formatter.format(file.Bibliography.relationships, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            }),
            path: "customXml/_rels/item1.xml.rels"
          }
        } : {}), {}, {
          PackageParts: xmlifyPackageParts(file, prettify),
          Numbering: {
            data: numberFitText(stringifyXmlable(this.formatter.format(file.Numbering, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: {
                standalone: "yes",
                encoding: "UTF-8"
              }
            })),
            path: "word/numbering.xml"
          },
          ContentTypes: {
            data: stringifyXmlable(this.formatter.format(file.ContentTypes, {
              viewWrapper: file.Document,
              file,
              stack: []
            }), {
              indent: prettify,
              declaration: { encoding: "UTF-8" }
            }),
            path: "[Content_Types].xml"
          }
        });
      }
    };
    import_events = (/* @__PURE__ */ __commonJSMin((exports, module2) => {
      var R = typeof Reflect === "object" ? Reflect : null;
      var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
        return Function.prototype.apply.call(target, receiver, args);
      };
      var ReflectOwnKeys;
      if (R && typeof R.ownKeys === "function") ReflectOwnKeys = R.ownKeys;
      else if (Object.getOwnPropertySymbols) ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
      };
      else ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target);
      };
      function ProcessEmitWarning(warning) {
        if (console && console.warn) console.warn(warning);
      }
      var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
        return value !== value;
      };
      function EventEmitter() {
        EventEmitter.init.call(this);
      }
      module2.exports = EventEmitter;
      module2.exports.once = once;
      EventEmitter.EventEmitter = EventEmitter;
      EventEmitter.prototype._events = void 0;
      EventEmitter.prototype._eventsCount = 0;
      EventEmitter.prototype._maxListeners = void 0;
      var defaultMaxListeners = 10;
      function checkListener(listener) {
        if (typeof listener !== "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
      }
      Object.defineProperty(EventEmitter, "defaultMaxListeners", {
        enumerable: true,
        get: function() {
          return defaultMaxListeners;
        },
        set: function(arg) {
          if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
          defaultMaxListeners = arg;
        }
      });
      EventEmitter.init = function() {
        if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        }
        this._maxListeners = this._maxListeners || void 0;
      };
      EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
        if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
        this._maxListeners = n;
        return this;
      };
      function _getMaxListeners(that) {
        if (that._maxListeners === void 0) return EventEmitter.defaultMaxListeners;
        return that._maxListeners;
      }
      EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
        return _getMaxListeners(this);
      };
      EventEmitter.prototype.emit = function emit(type) {
        var args = [];
        for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
        var doError = type === "error";
        var events = this._events;
        if (events !== void 0) doError = doError && events.error === void 0;
        else if (!doError) return false;
        if (doError) {
          var er;
          if (args.length > 0) er = args[0];
          if (er instanceof Error) throw er;
          var err2 = /* @__PURE__ */ new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
          err2.context = er;
          throw err2;
        }
        var handler = events[type];
        if (handler === void 0) return false;
        if (typeof handler === "function") ReflectApply(handler, this, args);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i) ReflectApply(listeners[i], this, args);
        }
        return true;
      };
      function _addListener(target, type, listener, prepend) {
        var m;
        var events;
        var existing;
        checkListener(listener);
        events = target._events;
        if (events === void 0) {
          events = target._events = /* @__PURE__ */ Object.create(null);
          target._eventsCount = 0;
        } else {
          if (events.newListener !== void 0) {
            target.emit("newListener", type, listener.listener ? listener.listener : listener);
            events = target._events;
          }
          existing = events[type];
        }
        if (existing === void 0) {
          existing = events[type] = listener;
          ++target._eventsCount;
        } else {
          if (typeof existing === "function") existing = events[type] = prepend ? [listener, existing] : [existing, listener];
          else if (prepend) existing.unshift(listener);
          else existing.push(listener);
          m = _getMaxListeners(target);
          if (m > 0 && existing.length > m && !existing.warned) {
            existing.warned = true;
            var w = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
            w.name = "MaxListenersExceededWarning";
            w.emitter = target;
            w.type = type;
            w.count = existing.length;
            ProcessEmitWarning(w);
          }
        }
        return target;
      }
      EventEmitter.prototype.addListener = function addListener(type, listener) {
        return _addListener(this, type, listener, false);
      };
      EventEmitter.prototype.on = EventEmitter.prototype.addListener;
      EventEmitter.prototype.prependListener = function prependListener(type, listener) {
        return _addListener(this, type, listener, true);
      };
      function onceWrapper() {
        if (!this.fired) {
          this.target.removeListener(this.type, this.wrapFn);
          this.fired = true;
          if (arguments.length === 0) return this.listener.call(this.target);
          return this.listener.apply(this.target, arguments);
        }
      }
      function _onceWrap(target, type, listener) {
        var state = {
          fired: false,
          wrapFn: void 0,
          target,
          type,
          listener
        };
        var wrapped = onceWrapper.bind(state);
        wrapped.listener = listener;
        state.wrapFn = wrapped;
        return wrapped;
      }
      EventEmitter.prototype.once = function once2(type, listener) {
        checkListener(listener);
        this.on(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
        checkListener(listener);
        this.prependListener(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter.prototype.removeListener = function removeListener(type, listener) {
        var list2, events, position, i, originalListener;
        checkListener(listener);
        events = this._events;
        if (events === void 0) return this;
        list2 = events[type];
        if (list2 === void 0) return this;
        if (list2 === listener || list2.listener === listener) {
          if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
          else {
            delete events[type];
            if (events.removeListener) this.emit("removeListener", type, list2.listener || listener);
          }
        } else if (typeof list2 !== "function") {
          position = -1;
          for (i = list2.length - 1; i >= 0; i--) if (list2[i] === listener || list2[i].listener === listener) {
            originalListener = list2[i].listener;
            position = i;
            break;
          }
          if (position < 0) return this;
          if (position === 0) list2.shift();
          else spliceOne(list2, position);
          if (list2.length === 1) events[type] = list2[0];
          if (events.removeListener !== void 0) this.emit("removeListener", type, originalListener || listener);
        }
        return this;
      };
      EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
      EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
        var listeners, events = this._events, i;
        if (events === void 0) return this;
        if (events.removeListener === void 0) {
          if (arguments.length === 0) {
            this._events = /* @__PURE__ */ Object.create(null);
            this._eventsCount = 0;
          } else if (events[type] !== void 0) {
            if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
            else delete events[type];
          }
          return this;
        }
        if (arguments.length === 0) {
          var keys = Object.keys(events);
          var key;
          for (i = 0; i < keys.length; ++i) {
            key = keys[i];
            if (key === "removeListener") continue;
            this.removeAllListeners(key);
          }
          this.removeAllListeners("removeListener");
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
          return this;
        }
        listeners = events[type];
        if (typeof listeners === "function") this.removeListener(type, listeners);
        else if (listeners !== void 0) for (i = listeners.length - 1; i >= 0; i--) this.removeListener(type, listeners[i]);
        return this;
      };
      function _listeners(target, type, unwrap) {
        var events = target._events;
        if (events === void 0) return [];
        var evlistener = events[type];
        if (evlistener === void 0) return [];
        if (typeof evlistener === "function") return unwrap ? [evlistener.listener || evlistener] : [evlistener];
        return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
      }
      EventEmitter.prototype.listeners = function listeners(type) {
        return _listeners(this, type, true);
      };
      EventEmitter.prototype.rawListeners = function rawListeners(type) {
        return _listeners(this, type, false);
      };
      EventEmitter.listenerCount = function(emitter, type) {
        if (typeof emitter.listenerCount === "function") return emitter.listenerCount(type);
        else return listenerCount.call(emitter, type);
      };
      EventEmitter.prototype.listenerCount = listenerCount;
      function listenerCount(type) {
        var events = this._events;
        if (events !== void 0) {
          var evlistener = events[type];
          if (typeof evlistener === "function") return 1;
          else if (evlistener !== void 0) return evlistener.length;
        }
        return 0;
      }
      EventEmitter.prototype.eventNames = function eventNames() {
        return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
      };
      function arrayClone(arr, n) {
        var copy = new Array(n);
        for (var i = 0; i < n; ++i) copy[i] = arr[i];
        return copy;
      }
      function spliceOne(list2, index) {
        for (; index + 1 < list2.length; index++) list2[index] = list2[index + 1];
        list2.pop();
      }
      function unwrapListeners(arr) {
        var ret = new Array(arr.length);
        for (var i = 0; i < ret.length; ++i) ret[i] = arr[i].listener || arr[i];
        return ret;
      }
      function once(emitter, name) {
        return new Promise(function(resolve, reject) {
          function errorListener(err2) {
            emitter.removeListener(name, resolver);
            reject(err2);
          }
          function resolver() {
            if (typeof emitter.removeListener === "function") emitter.removeListener("error", errorListener);
            resolve([].slice.call(arguments));
          }
          eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
          if (name !== "error") addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
        });
      }
      function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
        if (typeof emitter.on === "function") eventTargetAgnosticAddListener(emitter, "error", handler, flags);
      }
      function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
        if (typeof emitter.on === "function") {
          if (flags.once) emitter.once(name, listener);
          else emitter.on(name, listener);
        } else if (typeof emitter.addEventListener === "function") emitter.addEventListener(name, function wrapListener(arg) {
          if (flags.once) emitter.removeEventListener(name, wrapListener);
          listener(arg);
        });
        else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
      }
    }))();
    /**
    * @license MIT
    * Adapted from stream-browserify 3.0.0's base Stream and pipe implementation (MIT).
    * Copyright Joyent, Inc. and other Node contributors.
    * Copyright (c) James Halliday
    *
    * Permission is hereby granted, free of charge, to any person obtaining a
    * copy of this software and associated documentation files (the
    * "Software"), to deal in the Software without restriction, including
    * without limitation the rights to use, copy, modify, merge, publish,
    * distribute, sublicense, and/or sell copies of the Software, and to permit
    * persons to whom the Software is furnished to do so, subject to the
    * following conditions:
    *
    * The above copyright notice and this permission notice shall be included
    * in all copies or substantial portions of the Software.
    *
    * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
    * OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
    * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
    * NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
    * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
    * OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
    * USE OR OTHER DEALINGS IN THE SOFTWARE.
    */
    Stream = class extends import_events.EventEmitter {
      pipe(destination, options) {
        const source = this;
        const dest = destination;
        const ondata = (chunk) => {
          if (dest.writable) {
            if (false === dest.write(chunk) && source.pause) source.pause();
          }
        };
        source.on("data", ondata);
        const ondrain = () => {
          if (source.readable && source.resume) source.resume();
        };
        dest.on("drain", ondrain);
        if (!dest._isStdio && (!options || options.end !== false)) {
          source.on("end", onend);
          source.on("close", onclose);
        }
        let didOnEnd = false;
        function onend() {
          if (didOnEnd) return;
          didOnEnd = true;
          dest.end();
        }
        function onclose() {
          if (didOnEnd) return;
          didOnEnd = true;
          if (typeof dest.destroy === "function") dest.destroy();
        }
        function onerror(error2) {
          cleanup();
          if (import_events.EventEmitter.listenerCount(this, "error") === 0) throw error2;
        }
        source.on("error", onerror);
        dest.on("error", onerror);
        function cleanup() {
          source.removeListener("data", ondata);
          dest.removeListener("drain", ondrain);
          source.removeListener("end", onend);
          source.removeListener("close", onclose);
          source.removeListener("error", onerror);
          dest.removeListener("error", onerror);
          source.removeListener("end", cleanup);
          source.removeListener("close", cleanup);
          dest.removeListener("close", cleanup);
        }
        source.on("end", cleanup);
        source.on("close", cleanup);
        dest.on("close", cleanup);
        dest.emit("pipe", source);
        return dest;
      }
    };
    PrettifyType = {
      /** No prettification (smallest file size) */
      NONE: "",
      /** Indent with 2 spaces */
      WITH_2_BLANKS: "  ",
      /** Indent with 4 spaces */
      WITH_4_BLANKS: "    ",
      /** Indent with tab character */
      WITH_TAB: "	"
    };
    convertPrettifyType = (prettify) => prettify === true ? PrettifyType.WITH_2_BLANKS : prettify === false ? void 0 : prettify;
    mimeTypeOf = (file) => file.Macros === void 0 ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/vnd.ms-word.document.macroEnabled.12";
    Packer = class Packer2 {
      /**
      * Exports a document to the specified output format.
      *
      * @param file - The document to export
      * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
      * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
      * @param overrides - Optional array of file overrides for custom XML content
      * @returns A promise resolving to the exported document in the specified format
      */
      static pack(_x, _x2, _x3) {
        var _this = this;
        return _asyncToGenerator(function* (file, type, prettify, overrides = []) {
          return zipOutput(zipFiles(_this.compiler.compile(file, convertPrettifyType(prettify), overrides)), type, mimeTypeOf(file));
        }).apply(this, arguments);
      }
      /**
      * Exports a document to a string representation.
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A promise resolving to the document as a string
      */
      static toString(file, prettify, overrides = []) {
        return Packer2.pack(file, "string", prettify, overrides);
      }
      /**
      * Exports a document to a Node.js Buffer.
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A promise resolving to the document as a Buffer
      */
      static toBuffer(file, prettify, overrides = []) {
        return Packer2.pack(file, "nodebuffer", prettify, overrides);
      }
      /**
      * Exports a document to a base64-encoded string.
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A promise resolving to the document as a base64 string
      */
      static toBase64String(file, prettify, overrides = []) {
        return Packer2.pack(file, "base64", prettify, overrides);
      }
      /**
      * Exports a document to a Blob (for browser environments).
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A promise resolving to the document as a Blob
      */
      static toBlob(file, prettify, overrides = []) {
        return Packer2.pack(file, "blob", prettify, overrides);
      }
      /**
      * Exports a document to an ArrayBuffer.
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A promise resolving to the document as an ArrayBuffer
      */
      static toArrayBuffer(file, prettify, overrides = []) {
        return Packer2.pack(file, "arraybuffer", prettify, overrides);
      }
      /**
      * Exports a document to a Node.js Stream.
      *
      * The stream gives the document as one Node.js Buffer, then ends. Where there's no Buffer, as in a browser, it
      * emits an `error` event instead, so use `toBlob` there.
      *
      * @param file - The document to export
      * @param prettify - Whether to prettify the XML output
      * @param overrides - Optional array of file overrides
      * @returns A readable stream containing the document data
      */
      static toStream(file, prettify, overrides = []) {
        const stream = new Stream();
        const files = this.compiler.compile(file, convertPrettifyType(prettify), overrides);
        new Promise((resolve) => setTimeout(resolve)).then(() => zipOutput(zipFiles(files), "nodebuffer", mimeTypeOf(file))).then((data) => {
          stream.emit("data", data);
          stream.emit("end");
        }, (error2) => stream.emit("error", error2));
        return stream;
      }
    };
    _defineProperty(Packer, "compiler", new Compiler());
    bookmarkIdOf = (element) => {
      var _element$attributes;
      if (element.name !== "w:bookmarkStart" && element.name !== "w:bookmarkEnd") return;
      const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
      return Number.isInteger(id) ? id : void 0;
    };
    findBookmarkIds = (element) => {
      var _element$elements;
      const id = bookmarkIdOf(element);
      return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findBookmarkIds)];
    };
    renumberBookmarksAvoiding = (idsInDocument) => {
      const newIds = /* @__PURE__ */ new Map();
      let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
      const newIdFor = (id) => {
        const knownId = newIds.get(id);
        if (knownId !== void 0) return knownId;
        highestId++;
        newIds.set(id, highestId);
        return highestId;
      };
      const renumber = (element) => {
        const id = bookmarkIdOf(element);
        return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
      };
      return (elements) => elements.map(renumber);
    };
    formatter$3 = new Formatter();
    decodeUtf8 = (bytes) => new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes);
    toJson = (xmlData) => {
      return parseXml(xmlData, { keepWhitespaceText: true });
    };
    createTextElementContents = (text2) => {
      var _textJson$elements$0$;
      return (_textJson$elements$0$ = toJson(stringifyXmlable(formatter$3.format(new Text({ text: text2 })))).elements[0].elements) !== null && _textJson$elements$0$ !== void 0 ? _textJson$elements$0$ : [];
    };
    patchSpaceAttribute = (element) => _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "xml:space": "preserve" } });
    getFirstLevelElements = (relationships, id) => {
      var _relationships$elemen, _parent$elements;
      const parent = (_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.find((e) => e.name === id);
      if (parent === void 0) return [];
      (_parent$elements = parent.elements) !== null && _parent$elements !== void 0 || (parent.elements = []);
      return parent.elements;
    };
    checkPlaceholderDelimiters = (delimiters) => {
      if (!(delimiters === null || delimiters === void 0 ? void 0 : delimiters.start.trim()) || !(delimiters === null || delimiters === void 0 ? void 0 : delimiters.end.trim())) throw new Error("Both start and end delimiters must be non-empty strings.");
    };
    appendContentType = (element, contentType, extension) => {
      const relationshipElements = getFirstLevelElements(element, "Types");
      if (relationshipElements.some((el) => {
        var _el$attributes, _el$attributes2;
        return el.type === "element" && el.name === "Default" && (el === null || el === void 0 || (_el$attributes = el.attributes) === null || _el$attributes === void 0 ? void 0 : _el$attributes.ContentType) === contentType && (el === null || el === void 0 || (_el$attributes2 = el.attributes) === null || _el$attributes2 === void 0 ? void 0 : _el$attributes2.Extension) === extension;
      })) return;
      relationshipElements.push({
        attributes: {
          ContentType: contentType,
          Extension: extension
        },
        name: "Default",
        type: "element"
      });
    };
    appendContentTypeOverride = (element, contentType, partName) => {
      const contentTypeElements = getFirstLevelElements(element, "Types");
      if (contentTypeElements.some((el) => {
        var _el$attributes3;
        return el.type === "element" && el.name === "Override" && ((_el$attributes3 = el.attributes) === null || _el$attributes3 === void 0 ? void 0 : _el$attributes3.PartName) === partName;
      })) return;
      contentTypeElements.push({
        attributes: {
          ContentType: contentType,
          PartName: partName
        },
        name: "Override",
        type: "element"
      });
    };
    removeContentTypeOverride = (element, partName) => {
      var _element$elements;
      const types = (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((el) => el.name === "Types");
      if ((types === null || types === void 0 ? void 0 : types.elements) === void 0) return;
      types.elements = types.elements.filter((el) => {
        var _el$attributes$PartNa, _el$attributes4;
        return !(el.name === "Override" && String((_el$attributes$PartNa = (_el$attributes4 = el.attributes) === null || _el$attributes4 === void 0 ? void 0 : _el$attributes4.PartName) !== null && _el$attributes$PartNa !== void 0 ? _el$attributes$PartNa : "").toLowerCase() === partName.toLowerCase());
      });
    };
    getIdFromRelationshipId = (relationshipId) => {
      const output = parseInt(relationshipId.substring(3), 10);
      return isNaN(output) ? 0 : output;
    };
    getNextRelationshipIndex = (relationships) => {
      return getFirstLevelElements(relationships, "Relationships").map((e) => {
        var _e$attributes$Id$toSt, _e$attributes;
        return getIdFromRelationshipId((_e$attributes$Id$toSt = (_e$attributes = e.attributes) === null || _e$attributes === void 0 || (_e$attributes = _e$attributes.Id) === null || _e$attributes === void 0 ? void 0 : _e$attributes.toString()) !== null && _e$attributes$Id$toSt !== void 0 ? _e$attributes$Id$toSt : "");
      }).reduce((acc, curr) => Math.max(acc, curr), 0) + 1;
    };
    appendRelationship = (relationships, id, type, target, targetMode) => {
      const relationshipElements = getFirstLevelElements(relationships, "Relationships");
      relationshipElements.push({
        attributes: {
          Id: `rId${id}`,
          Type: type,
          Target: target,
          TargetMode: targetMode
        },
        name: "Relationship",
        type: "element"
      });
      return relationshipElements;
    };
    createRelationshipFile = () => ({
      declaration: { attributes: {
        version: "1.0",
        encoding: "UTF-8",
        standalone: "yes"
      } },
      elements: [{
        type: "element",
        name: "Relationships",
        attributes: { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
        elements: []
      }]
    });
    CORE_PROPERTIES_RELATIONSHIP_TYPE = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties";
    CORE_PROPERTIES_CONTENT_TYPE = "application/vnd.openxmlformats-package.core-properties+xml";
    PACKAGE_RELATIONSHIPS_PATH = "_rels/.rels";
    CORE_PROPERTIES_PATH = "docProps/core.xml";
    NAMESPACES = {
      cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
      dc: "http://purl.org/dc/elements/1.1/"
    };
    ELEMENTS = {
      title: {
        namespace: "dc",
        name: "title"
      },
      subject: {
        namespace: "dc",
        name: "subject"
      },
      creator: {
        namespace: "dc",
        name: "creator"
      },
      keywords: {
        namespace: "cp",
        name: "keywords"
      },
      description: {
        namespace: "dc",
        name: "description"
      },
      lastModifiedBy: {
        namespace: "cp",
        name: "lastModifiedBy"
      },
      revision: {
        namespace: "cp",
        name: "revision"
      }
    };
    textOf = (value) => value === "" ? [] : [{
      type: "text",
      text: String(value)
    }];
    localName = (element) => {
      var _element$name;
      return (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1);
    };
    prefixOf = (root, namespace) => {
      var _Object$entries$find;
      const declaration2 = (_Object$entries$find = Object.entries(_objectSpread2({}, root.attributes)).find(([name, value]) => (name === "xmlns" || name.startsWith("xmlns:")) && value === NAMESPACES[namespace])) === null || _Object$entries$find === void 0 ? void 0 : _Object$entries$find[0];
      if (declaration2 === void 0) {
        root.attributes = _objectSpread2(_objectSpread2({}, root.attributes), {}, { [`xmlns:${namespace}`]: NAMESPACES[namespace] });
        return `${namespace}:`;
      }
      return declaration2 === "xmlns" ? "" : `${declaration2.slice(6)}:`;
    };
    decode3 = (bytes) => {
      const encoding = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8";
      return new TextDecoder(encoding).decode(bytes);
    };
    readPart = (parts, binaryParts, path) => {
      var _part$declaration;
      const bytes = binaryParts.get(path);
      if (bytes === void 0) return parts.get(path);
      const part = toJson(decode3(bytes));
      if ((_part$declaration = part.declaration) === null || _part$declaration === void 0 ? void 0 : _part$declaration.attributes) part.declaration.attributes.encoding = "UTF-8";
      binaryParts.delete(path);
      parts.set(path, part);
      return part;
    };
    corePropertiesPathOf = (parts) => {
      var _parts$get, _getFirstLevelElement;
      const relationships = (_parts$get = parts.get(PACKAGE_RELATIONSHIPS_PATH)) !== null && _parts$get !== void 0 ? _parts$get : createRelationshipFile();
      const target = (_getFirstLevelElement = getFirstLevelElements(relationships, "Relationships").find((relationship) => {
        var _relationship$attribu;
        return ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Type) === CORE_PROPERTIES_RELATIONSHIP_TYPE;
      })) === null || _getFirstLevelElement === void 0 || (_getFirstLevelElement = _getFirstLevelElement.attributes) === null || _getFirstLevelElement === void 0 ? void 0 : _getFirstLevelElement.Target;
      if (typeof target === "string") return resolveTarget("", target);
      appendRelationship(relationships, getNextRelationshipIndex(relationships), CORE_PROPERTIES_RELATIONSHIP_TYPE, CORE_PROPERTIES_PATH);
      parts.set(PACKAGE_RELATIONSHIPS_PATH, relationships);
      return CORE_PROPERTIES_PATH;
    };
    patchCoreProperties = (parts, binaryParts, properties, { addContentTypeOverride }) => {
      var _part$elements, _root$elements;
      const path = corePropertiesPathOf(parts);
      const existing = readPart(parts, binaryParts, path);
      const part = existing !== null && existing !== void 0 ? existing : {
        declaration: { attributes: {
          version: "1.0",
          encoding: "UTF-8",
          standalone: "yes"
        } },
        elements: [{
          type: "element",
          name: "cp:coreProperties",
          attributes: { "xmlns:cp": NAMESPACES.cp },
          elements: []
        }]
      };
      if (existing === void 0) {
        parts.set(path, part);
        addContentTypeOverride(CORE_PROPERTIES_CONTENT_TYPE, `/${path}`);
      }
      const root = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((element) => localName(element) === "coreProperties");
      if (root === void 0) throw new Error(`Could not find the core properties in ${path}`);
      (_root$elements = root.elements) !== null && _root$elements !== void 0 || (root.elements = []);
      for (const [key, { namespace, name }] of Object.entries(ELEMENTS)) {
        const value = properties[key];
        if (value === void 0) continue;
        const element = root.elements.find((item) => localName(item) === name);
        if (element) element.elements = textOf(value);
        else root.elements.push({
          type: "element",
          name: `${prefixOf(root, namespace)}${name}`,
          elements: textOf(value)
        });
      }
    };
    DRAWINGS = /* @__PURE__ */ new Set(["wp:inline", "wp:anchor"]);
    ID_ELEMENTS = /* @__PURE__ */ new Set([
      "wp:docPr",
      "wps:cNvPr",
      "wpg:cNvPr",
      "pic:cNvPr"
    ]);
    REFERENCE_ELEMENTS = /* @__PURE__ */ new Set(["a:stCxn", "a:endCxn"]);
    idOf$1 = (element, names) => {
      var _element$name, _element$attributes;
      if (!names.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return;
      const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id);
      return Number.isInteger(id) && !(element.name === "pic:cNvPr" && id === 0) ? id : void 0;
    };
    findDrawingIds = (element) => {
      var _element$elements;
      const id = idOf$1(element, ID_ELEMENTS);
      return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findDrawingIds)];
    };
    ownIdsOf = (drawing) => {
      const idsIn = (element) => {
        var _element$elements2;
        const id = idOf$1(element, ID_ELEMENTS);
        return [...id === void 0 ? [] : [id], ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => {
          var _child$name;
          return DRAWINGS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? [] : idsIn(child2);
        })];
      };
      return idsIn(drawing);
    };
    renumberDrawingsAvoiding = (idsInDocument) => {
      let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
      const renumberDrawing = (drawing) => {
        const newIds = new Map([...new Set(ownIdsOf(drawing))].map((id) => [id, ++highestId]));
        const renumberIn = (element) => {
          var _element$name2, _idOf;
          if (element !== drawing && DRAWINGS.has((_element$name2 = element.name) !== null && _element$name2 !== void 0 ? _element$name2 : "")) return renumberDrawing(element);
          const id = (_idOf = idOf$1(element, ID_ELEMENTS)) !== null && _idOf !== void 0 ? _idOf : idOf$1(element, REFERENCE_ELEMENTS);
          const newId = id === void 0 ? void 0 : newIds.get(id);
          return _objectSpread2(_objectSpread2(_objectSpread2({}, element), newId === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { id: String(newId) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumberIn) });
        };
        return renumberIn(drawing);
      };
      const renumber = (element) => {
        var _element$name3;
        return DRAWINGS.has((_element$name3 = element.name) !== null && _element$name3 !== void 0 ? _element$name3 : "") ? renumberDrawing(element) : _objectSpread2(_objectSpread2({}, element), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
      };
      return (elements) => elements.map(renumber);
    };
    PatchType = {
      /** Replace entire file-level elements (e.g., whole paragraphs) */
      DOCUMENT: "file",
      /** Replace content within paragraphs (inline replacement) */
      PARAGRAPH: "paragraph",
      /**
      * Repeat the rows of a table that hold the placeholder's fields, such as `{{items.name}}`, once for each row of
      * data. See {@link TableRowsPatch}
      */
      TABLE_ROWS: "tableRows",
      /**
      * Change a drawing whose alt text holds the placeholder, and the parts it refers to, such as the data of a chart made
      * in Word. See {@link DrawingPatch}
      */
      DRAWING: "drawing"
    };
    DRAWING_PROPERTIES = /* @__PURE__ */ new Map([
      ["wp:inline", "wp:docPr"],
      ["wp:anchor", "wp:docPr"],
      ["wpg:graphicFrame", "wpg:cNvPr"],
      ["wpc:graphicFrame", "wpg:cNvPr"]
    ]);
    findDrawings = (element) => {
      var _element$elements;
      return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => {
        var _child$elements;
        const name = child2.name === void 0 ? void 0 : DRAWING_PROPERTIES.get(child2.name);
        const properties = name === void 0 ? void 0 : (_child$elements = child2.elements) === null || _child$elements === void 0 ? void 0 : _child$elements.find((e) => e.name === name);
        return [...properties ? [{
          element: child2,
          properties
        }] : [], ...findDrawings(child2)];
      });
    };
    altTextOf = (properties) => {
      var _properties$attribute, _properties$attribute2;
      return [(_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute.descr, (_properties$attribute2 = properties.attributes) === null || _properties$attribute2 === void 0 ? void 0 : _properties$attribute2.title].flatMap((text2) => text2 === void 0 ? [] : [String(text2)]);
    };
    CONTENT_TYPES$1 = "[Content_Types].xml";
    relationshipsIn = (relationships) => {
      var _relationships$elemen;
      if (!((_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.some((element) => element.name === "Relationships"))) {
        var _relationships$elemen2;
        relationships.elements = [...(_relationships$elemen2 = relationships.elements) !== null && _relationships$elemen2 !== void 0 ? _relationships$elemen2 : [], ...createRelationshipFile().elements];
      }
      return getFirstLevelElements(relationships, "Relationships");
    };
    RELATIONSHIPS_NAMESPACE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    relationshipPrefixesIn = (element) => {
      var _element$attributes, _element$elements2;
      return /* @__PURE__ */ new Set([
        "r",
        ...Object.entries((_element$attributes = element.attributes) !== null && _element$attributes !== void 0 ? _element$attributes : {}).flatMap(([name, value]) => name.startsWith("xmlns:") && value === RELATIONSHIPS_NAMESPACE ? [name.slice(6)] : []),
        ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => [...relationshipPrefixesIn(child2)])
      ]);
    };
    relationshipIdsIn = (element, prefixes) => {
      var _element$attributes2, _element$elements3;
      return /* @__PURE__ */ new Set([...Object.entries((_element$attributes2 = element.attributes) !== null && _element$attributes2 !== void 0 ? _element$attributes2 : {}).flatMap(([name, value]) => name.includes(":") && prefixes.has(name.slice(0, name.indexOf(":"))) ? [String(value)] : []), ...((_element$elements3 = element.elements) !== null && _element$elements3 !== void 0 ? _element$elements3 : []).flatMap((child2) => [...relationshipIdsIn(child2, prefixes)])]);
    };
    contentsOf = (parts, binaryParts) => {
      const has2 = (path) => parts.has(path) || binaryParts.has(path);
      const findPath = (path) => {
        if (has2(path)) return path;
        const decoded = (() => {
          try {
            return decodeURI(path);
          } catch (_unused) {
            return;
          }
        })();
        if (decoded !== void 0 && has2(decoded)) return decoded;
        const lower = path.toLowerCase();
        return [...parts.keys(), ...binaryParts.keys()].find((key) => key.toLowerCase() === lower);
      };
      const findRelationship = (from, id) => {
        const relationships = parts.get(relationshipsPathOf(from));
        return relationships === void 0 ? void 0 : getFirstLevelElements(relationships, "Relationships").find((relationship) => {
          var _relationship$attribu;
          return relationship.name === "Relationship" && ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Id) === id;
        });
      };
      const pathOf = (from, relationship) => {
        var _relationship$attribu2, _relationship$attribu3;
        const target = (_relationship$attribu2 = relationship.attributes) === null || _relationship$attribu2 === void 0 ? void 0 : _relationship$attribu2.Target;
        return ((_relationship$attribu3 = relationship.attributes) === null || _relationship$attribu3 === void 0 ? void 0 : _relationship$attribu3.TargetMode) === "External" || target === void 0 ? void 0 : findPath(resolveTarget(from, String(target)));
      };
      const isReferenced = (path) => [...parts].some(([relationshipsPath, relationships]) => relationshipsPath.endsWith(".rels") && getFirstLevelElements(relationships, "Relationships").some((relationship) => pathOf(sourceOfRelationships(relationshipsPath), relationship) === path));
      const removeIfUnreferenced = (from, path) => {
        if (path === void 0 || path === from || path === CONTENT_TYPES$1 || path.endsWith(".rels") || isReferenced(path)) return;
        const relationships = parts.get(relationshipsPathOf(path));
        parts.delete(path);
        binaryParts.delete(path);
        parts.delete(relationshipsPathOf(path));
        const contentTypes = parts.get(CONTENT_TYPES$1);
        if (contentTypes !== void 0) removeContentTypeOverride(contentTypes, `/${path}`);
        for (const relationship of relationships === void 0 ? [] : getFirstLevelElements(relationships, "Relationships")) removeIfUnreferenced(path, pathOf(path, relationship));
      };
      const removeRelationships = (from, ids) => {
        var _parts$get, _relationships$elemen3;
        const relationships = (_parts$get = parts.get(relationshipsPathOf(from))) === null || _parts$get === void 0 || (_parts$get = _parts$get.elements) === null || _parts$get === void 0 ? void 0 : _parts$get.find((element) => element.name === "Relationships");
        const removed = ((_relationships$elemen3 = relationships === null || relationships === void 0 ? void 0 : relationships.elements) !== null && _relationships$elemen3 !== void 0 ? _relationships$elemen3 : []).filter((relationship) => {
          var _relationship$attribu4;
          return relationship.name === "Relationship" && ids.has(String((_relationship$attribu4 = relationship.attributes) === null || _relationship$attribu4 === void 0 ? void 0 : _relationship$attribu4.Id));
        });
        if (relationships === void 0 || removed.length === 0) return;
        relationships.elements = relationships.elements.filter((element) => !removed.includes(element));
        for (const relationship of removed) removeIfUnreferenced(from, pathOf(from, relationship));
      };
      return {
        findRelationship,
        pathOf,
        removeIfUnreferenced,
        removeRelationships
      };
    };
    createTemplatePackage = (parts, { findRelationship, pathOf, removeIfUnreferenced }, file, context) => {
      const formatter2 = new Formatter();
      return {
        getRelatedPart: (from, relationshipId) => {
          const relationship = findRelationship(from.path, relationshipId);
          const path = relationship === void 0 ? void 0 : pathOf(from.path, relationship);
          return path === void 0 ? void 0 : {
            path,
            xml: parts.get(path)
          };
        },
        replaceRelatedPart: (from, relationshipId, part) => {
          const path = `word/${file.PackageParts.add(part)}`;
          const { relationshipType } = part.options;
          const target = relativeTarget(from.path, path);
          const relationship = relationshipId === void 0 ? void 0 : findRelationship(from.path, relationshipId);
          if (relationship === void 0) {
            var _parts$get2;
            const relationshipsPath = relationshipsPathOf(from.path);
            const relationships = (_parts$get2 = parts.get(relationshipsPath)) !== null && _parts$get2 !== void 0 ? _parts$get2 : createRelationshipFile();
            parts.set(relationshipsPath, relationships);
            const id = relationshipId !== null && relationshipId !== void 0 ? relationshipId : `rId${getNextRelationshipIndex(relationships)}`;
            relationshipsIn(relationships).push({
              type: "element",
              name: "Relationship",
              attributes: {
                Id: id,
                Type: relationshipType,
                Target: target
              }
            });
            return id;
          }
          const previous = pathOf(from.path, relationship);
          relationship.attributes = _objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(relationship.attributes).filter(([name]) => name !== "TargetMode"))), {}, {
            Type: relationshipType,
            Target: target
          });
          removeIfUnreferenced(from.path, previous);
          return String(relationship.attributes.Id);
        },
        format: (content) => toJson(stringifyXmlable(formatter2.format(content, context))).elements[0]
      };
    };
    patchDrawings = ({ parts, binaryParts, file, patches, delimiters }, createContext2) => {
      const placeholders = patches.map(([key, patch]) => ({
        placeholder: `${delimiters.start}${key}${delimiters.end}`,
        patch
      }));
      const found = [...parts].filter(([path]) => path.startsWith("word/") && !path.endsWith(".rels")).flatMap(([path, xmlPart]) => findDrawings(xmlPart).flatMap((drawing) => {
        const altText = altTextOf(drawing.properties);
        const matches = placeholders.filter(({ placeholder }) => altText.some((text2) => text2.includes(placeholder)));
        if (matches.length > 1) {
          var _drawing$properties$a, _drawing$properties$a2;
          throw new Error(`The drawing "${(_drawing$properties$a = (_drawing$properties$a2 = drawing.properties.attributes) === null || _drawing$properties$a2 === void 0 ? void 0 : _drawing$properties$a2.name) !== null && _drawing$properties$a !== void 0 ? _drawing$properties$a : ""}" in ${path} has the placeholders ${matches.map(({ placeholder }) => placeholder).join(" and ")} in its alt text. A drawing can only be patched once`);
        }
        return matches.map(({ placeholder, patch }) => ({
          drawing: _objectSpread2(_objectSpread2({ placeholder }, drawing), {}, { part: {
            path,
            xml: xmlPart
          } }),
          patch
        }));
      }));
      const contents = contentsOf(parts, binaryParts);
      for (const { drawing, patch } of found) {
        const referenced = relationshipIdsIn(drawing.element, relationshipPrefixesIn(drawing.part.xml));
        patch.patch(drawing, createTemplatePackage(parts, contents, file, createContext2(drawing.part.path)));
        const used = relationshipIdsIn(drawing.part.xml, relationshipPrefixesIn(drawing.part.xml));
        contents.removeRelationships(drawing.part.path, new Set([...referenced].filter((id) => !used.has(id))));
      }
    };
    fitTextIdOf = (element) => {
      var _element$attributes;
      if (element.name !== "w:fitText") return;
      const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
      return Number.isInteger(id) && id < 0 ? id : void 0;
    };
    findFitTextIds = (element) => {
      var _element$elements;
      const id = fitTextIdOf(element);
      return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findFitTextIds)];
    };
    renumberFitTextAvoiding = (idsInDocument) => {
      const newIds = /* @__PURE__ */ new Map();
      let lowestId = idsInDocument.reduce((lowest, id) => Math.min(lowest, id), 0);
      const newIdFor = (id) => {
        const knownId = newIds.get(id);
        if (knownId !== void 0) return knownId;
        lowestId--;
        newIds.set(id, lowestId);
        return lowestId;
      };
      const renumber = (element) => {
        const id = fitTextIdOf(element);
        return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
      };
      return (elements) => elements.map(renumber);
    };
    isStream = (data) => typeof data === "object" && data !== null && "on" in data && typeof data.on === "function";
    isZipArchive = (data) => typeof data === "object" && data !== null && "generateAsync" in data && typeof data.generateAsync === "function";
    isBlob = (data) => ["[object Blob]", "[object File]"].includes(Object.prototype.toString.call(data));
    readStream = (stream) => new Promise((resolve, reject) => {
      const chunks = [];
      stream.on("data", (chunk) => {
        if (ArrayBuffer.isView(chunk)) chunks.push(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
        else if (typeof chunk === "number") chunks.push(chunk);
        else reject(/* @__PURE__ */ new TypeError(`A template stream must give bytes, but it gave a ${typeof chunk}. A stream with an encoding set gives text, so do not set one.`));
      });
      stream.on("error", reject);
      stream.on("end", () => {
        const bytes = new Uint8Array(chunks.reduce((length, chunk) => length + (typeof chunk === "number" ? 1 : chunk.length), 0));
        chunks.reduce((offset, chunk) => {
          if (typeof chunk === "number") {
            bytes[offset] = chunk;
            return offset + 1;
          }
          bytes.set(chunk, offset);
          return offset + chunk.length;
        }, 0);
        resolve(bytes);
      });
    });
    bytesOf$1 = function() {
      var _ref = _asyncToGenerator(function* (data) {
        if (isZipArchive(data)) return data.generateAsync({ type: "uint8array" });
        if (isStream(data)) return readStream(data);
        if (isBlob(data)) return new Uint8Array(yield data.arrayBuffer());
        if (typeof data === "string") return Uint8Array.from({ length: data.length }, (_, index) => data.charCodeAt(index));
        if (Array.isArray(data)) return Uint8Array.from(data);
        return ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
      });
      return function bytesOf(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    loadZip = function() {
      var _ref2 = _asyncToGenerator(function* (data, include) {
        return unzipFiles(yield bytesOf$1(data), include);
      });
      return function loadZip2(_x2, _x3) {
        return _ref2.apply(this, arguments);
      };
    }();
    formatter$2 = new Formatter();
    DOCUMENT_PATH$1 = "word/document.xml";
    FOOTNOTES = {
      path: "word/footnotes.xml",
      rootName: "w:footnotes",
      noteName: "w:footnote",
      referenceName: "w:footnoteReference",
      contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml",
      relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes",
      create: {
        part: () => new FootNotes(),
        mark: () => new FootnoteRefRun(),
        styles: () => [
          new FootnoteText({}),
          new FootnoteTextChar({}),
          new FootnoteReferenceStyle({})
        ]
      }
    };
    ENDNOTES = {
      path: "word/endnotes.xml",
      rootName: "w:endnotes",
      noteName: "w:endnote",
      referenceName: "w:endnoteReference",
      contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml",
      relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes",
      create: {
        part: () => new Endnotes(),
        mark: () => new EndnoteRefRun(),
        styles: () => [
          new EndnoteText({}),
          new EndnoteTextChar({}),
          new EndnoteReferenceStyle({})
        ]
      }
    };
    formatElement$1 = (component, context) => toJson(stringifyXmlable(formatter$2.format(component, context))).elements[0];
    findIds = (element, names) => {
      var _element$name, _element$attributes, _element$elements;
      const id = names.includes((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "") ? Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]) : NaN;
      return [...Number.isInteger(id) ? [id] : [], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => findIds(child2, names))];
    };
    withMark = (paragraph2, mark) => {
      var _paragraph$elements, _elements$;
      const elements = (_paragraph$elements = paragraph2.elements) !== null && _paragraph$elements !== void 0 ? _paragraph$elements : [];
      const index = ((_elements$ = elements[0]) === null || _elements$ === void 0 ? void 0 : _elements$.name) === "w:pPr" ? 1 : 0;
      return _objectSpread2(_objectSpread2({}, paragraph2), {}, { elements: [
        ...elements.slice(0, index),
        mark,
        ...elements.slice(index)
      ] });
    };
    patchNotesOfKind = (kind, notes, parts, { createContext: createContext2, addContentTypeOverride, renumberBookmarks, renumberDrawings, renumberFitText, renumberLists, useStyles }) => {
      const givenNotes = new Map(Object.entries(notes).map(([id, note]) => [Number(id), note]));
      const carriedIds = /* @__PURE__ */ new Map();
      let highestGivenId = [...givenNotes.keys()].filter(Number.isFinite).reduce((highest, id) => Math.max(highest, Math.floor(id)), 0);
      const noteOfId = /* @__PURE__ */ new Map();
      let highestId;
      const renumber = (element) => {
        var _element$attributes2, _highestId;
        const note = element.name === kind.referenceName ? givenNotes.get(Number((_element$attributes2 = element.attributes) === null || _element$attributes2 === void 0 ? void 0 : _element$attributes2["w:id"])) : void 0;
        if (note === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
        highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : [...parts.values()].flatMap((part) => findIds(part, [kind.noteName, kind.referenceName])).reduce((highest, id) => Math.max(highest, id), 0)) + 1;
        noteOfId.set(highestId, note);
        return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(highestId) }) });
      };
      const findOrAddPart = () => {
        var _parts$get;
        const relationship = getFirstLevelElements((_parts$get = parts.get(relationshipsPathOf(DOCUMENT_PATH$1))) !== null && _parts$get !== void 0 ? _parts$get : {}, "Relationships").find((element) => {
          var _element$attributes3;
          return ((_element$attributes3 = element.attributes) === null || _element$attributes3 === void 0 ? void 0 : _element$attributes3.Type) === kind.relationshipType;
        });
        const path = relationship ? resolveTarget(DOCUMENT_PATH$1, String(relationship.attributes.Target)) : kind.path;
        if (!parts.has(path)) {
          parts.set(path, {
            declaration: { attributes: {
              version: "1.0",
              encoding: "UTF-8",
              standalone: "yes"
            } },
            elements: [formatElement$1(kind.create.part(), createContext2(path))]
          });
          addContentTypeOverride(kind.contentType, `/${path}`);
        }
        if (!relationship) createContext2(DOCUMENT_PATH$1).viewWrapper.Relationships.addRelationship(uniqueId(), kind.relationshipType, relativeTarget(DOCUMENT_PATH$1, path));
        return path;
      };
      const write2 = () => {
        if (noteOfId.size === 0) return;
        const path = findOrAddPart();
        const context = createContext2(path);
        const contentOfNote = new Map([...new Set(noteOfId.values())].map((note) => {
          const mark = formatElement$1(kind.create.mark(), context);
          return [note, useStyles(renumberLists(renumberFitText(renumberBookmarks(note.children.map((paragraph2) => formatElement$1(paragraph2, context)).map((paragraph2, index) => index === 0 ? withMark(paragraph2, mark) : paragraph2)))))];
        }));
        getFirstLevelElements(parts.get(path), kind.rootName).push(...[...noteOfId].map(([id, note]) => ({
          type: "element",
          name: kind.noteName,
          attributes: { "w:id": String(id) },
          elements: [...renumberDrawings(contentOfNote.get(note))]
        })));
        const stylesPart = parts.get("word/styles.xml");
        if (stylesPart) {
          const styles = getFirstLevelElements(stylesPart, "w:styles");
          const styleIds = new Set(styles.map((style) => {
            var _style$attributes;
            return (_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"];
          }));
          styles.push(...kind.create.styles().map((style) => formatElement$1(style, context)).filter((style) => {
            var _style$attributes2;
            return !styleIds.has((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:styleId"]);
          }));
        }
      };
      const carry = (reference2, note) => {
        const existing = carriedIds.get(reference2);
        if (existing !== void 0) return existing;
        highestGivenId++;
        givenNotes.set(highestGivenId, note);
        carriedIds.set(reference2, highestGivenId);
        return highestGivenId;
      };
      return {
        renumber: (elements) => elements.map(renumber),
        write: write2,
        carry
      };
    };
    patchNotes = ({ footnotes = {}, endnotes = {} }, parts, helpers) => {
      const patchers = {
        footnotes: patchNotesOfKind(FOOTNOTES, footnotes, parts, helpers),
        endnotes: patchNotesOfKind(ENDNOTES, endnotes, parts, helpers)
      };
      return {
        carry: (kind, reference2, note) => patchers[kind].carry(reference2, note),
        renumber: (elements) => Object.values(patchers).reduce((renumbered, patcher) => patcher.renumber(renumbered), elements),
        write: () => {
          for (const patcher of Object.values(patchers)) patcher.write();
        }
      };
    };
    formatter$1 = new Formatter();
    DOCUMENT_PATH = "word/document.xml";
    NUMBERING_PATH = "word/numbering.xml";
    NUMBERING_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml";
    NUMBERING_RELATIONSHIP = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering";
    BULLET_REFERENCE = "default-bullet-numbering";
    BULLET_NUM_ID = "1";
    formatElement = (component, context) => toJson(stringifyXmlable(formatter$1.format(component, context))).elements[0];
    highestOf = (ids) => ids.reduce((highest, id) => Math.max(highest, id), 0);
    patchNumbering = (numbering, parts, { createContext: createContext2, addContentTypeOverride }) => {
      const newNumIds = /* @__PURE__ */ new Map();
      let highestNumId;
      const numberingRelationship = () => {
        var _parts$get;
        return getFirstLevelElements((_parts$get = parts.get(relationshipsPathOf(DOCUMENT_PATH))) !== null && _parts$get !== void 0 ? _parts$get : {}, "Relationships").find((element) => {
          var _element$attributes;
          return ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.Type) === NUMBERING_RELATIONSHIP;
        });
      };
      const numberingPath = (relationship = numberingRelationship()) => relationship ? resolveTarget(DOCUMENT_PATH, String(relationship.attributes.Target)) : NUMBERING_PATH;
      const idsInTemplate = (name, attribute3) => {
        var _parts$get2;
        return getFirstLevelElements((_parts$get2 = parts.get(numberingPath())) !== null && _parts$get2 !== void 0 ? _parts$get2 : {}, "w:numbering").filter((element) => element.name === name).map((element) => Number(element.attributes[attribute3]));
      };
      const listOf = (numId) => {
        if (numId === BULLET_NUM_ID) return numbering.ConcreteNumbering.find(({ reference: reference2 }) => reference2 === BULLET_REFERENCE);
        if (!numId.startsWith("{")) return;
        const list2 = numbering.ConcreteNumbering.find(({ reference: reference2, instance }) => numId === `{${reference2}-${instance}}`);
        if (!list2) {
          const reference2 = numId.slice(1, -1).replace(/-\d+$/, "");
          throw new Error(`A paragraph in a patch uses the numbering "${reference2}", which isn't in the numbering option of patchDocument. Add it there with its levels, as in a Document`);
        }
        return list2;
      };
      const newNumIdOf = (list2) => {
        var _highestNumId;
        const knownId = newNumIds.get(list2.numId);
        if (knownId !== void 0) return knownId;
        highestNumId = ((_highestNumId = highestNumId) !== null && _highestNumId !== void 0 ? _highestNumId : highestOf(idsInTemplate("w:num", "w:numId"))) + 1;
        newNumIds.set(list2.numId, highestNumId);
        return highestNumId;
      };
      const renumber = (element) => {
        const list2 = element.name === "w:numId" ? listOf(String(element.attributes["w:val"])) : void 0;
        if (list2 === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
        return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": String(newNumIdOf(list2)) }) });
      };
      const findOrAddPart = (written) => {
        const relationship = numberingRelationship();
        const path = numberingPath(relationship);
        if (!parts.has(path)) {
          parts.set(path, {
            declaration: { attributes: {
              version: "1.0",
              encoding: "UTF-8",
              standalone: "yes"
            } },
            elements: [_objectSpread2(_objectSpread2({}, written), {}, { elements: [] })]
          });
          addContentTypeOverride(NUMBERING_CONTENT_TYPE, `/${path}`);
        }
        if (!relationship) createContext2(DOCUMENT_PATH).viewWrapper.Relationships.addRelationship(uniqueId(), NUMBERING_RELATIONSHIP, relativeTarget(DOCUMENT_PATH, path));
        return path;
      };
      const write2 = () => {
        var _root$attributes$mcI, _root$attributes;
        if (newNumIds.size === 0) return;
        const written = formatElement(numbering, createContext2(numberingPath()));
        const abstractNumIdOf = (list2) => Number(list2.elements.find((element) => element.name === "w:abstractNumId").attributes["w:val"]);
        const lists = written.elements.filter((element) => element.name === "w:num" && newNumIds.has(Number(element.attributes["w:numId"])));
        const highestAbstractNumId = highestOf(idsInTemplate("w:abstractNum", "w:abstractNumId"));
        const newAbstractNumIds = new Map([...new Set(lists.map(abstractNumIdOf))].map((id, index) => [id, highestAbstractNumId + index + 1]));
        const abstractLists = written.elements.flatMap((element) => {
          const newId = element.name === "w:abstractNum" ? newAbstractNumIds.get(Number(element.attributes["w:abstractNumId"])) : void 0;
          return newId === void 0 ? [] : [_objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:abstractNumId": String(newId) }) })];
        });
        const path = findOrAddPart(written);
        const root = parts.get(path).elements.find((element) => element.name === "w:numbering");
        root.attributes = _objectSpread2(_objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(written.attributes).filter(([name]) => name.startsWith("xmlns:")))), root.attributes), {}, { "mc:Ignorable": [.../* @__PURE__ */ new Set([...String((_root$attributes$mcI = (_root$attributes = root.attributes) === null || _root$attributes === void 0 ? void 0 : _root$attributes["mc:Ignorable"]) !== null && _root$attributes$mcI !== void 0 ? _root$attributes$mcI : "").split(" "), ...String(written.attributes["mc:Ignorable"]).split(" ")])].filter((prefix) => prefix !== "").join(" ") });
        const elements = getFirstLevelElements(parts.get(path), "w:numbering");
        const firstIndexOf = (names) => {
          const index = elements.findIndex((element) => names.includes(element.name));
          return index === -1 ? elements.length : index;
        };
        elements.splice(firstIndexOf(["w:num", "w:numIdMacAtCleanup"]), 0, ...abstractLists);
        elements.splice(firstIndexOf(["w:numIdMacAtCleanup"]), 0, ...lists.map((list2) => _objectSpread2(_objectSpread2({}, list2), {}, {
          attributes: _objectSpread2(_objectSpread2({}, list2.attributes), {}, { "w:numId": String(newNumIds.get(Number(list2.attributes["w:numId"]))) }),
          elements: list2.elements.map((element) => element.name === "w:abstractNumId" ? _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "w:val": String(newAbstractNumIds.get(abstractNumIdOf(list2))) } }) : element)
        })));
      };
      return {
        renumber: (elements) => elements.map(renumber),
        write: write2
      };
    };
    PARSED = {
      nameOf: (element) => element.type === "element" ? element.name : void 0,
      contentOf: (element) => element.elements,
      attributeOf: (element, attribute3) => {
        var _element$attributes;
        return (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[attribute3];
      },
      textOf: (element) => {
        var _element$elements;
        return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).filter(({ type }) => type === "text").map(({ text: text2 }) => String(text2)).join("");
      },
      textElement: (text2) => ({
        type: "element",
        name: "w:t",
        attributes: { "xml:space": "preserve" },
        elements: [{
          type: "text",
          text: text2
        }]
      }),
      writeClean: (begin, instruction) => {
        var _begin$attributes;
        if (/^\s*(PAGEREF|TOC)\b/i.test(instruction) && ((_begin$attributes = begin.attributes) === null || _begin$attributes === void 0 ? void 0 : _begin$attributes["w:dirty"]) !== void 0) begin.attributes = Object.fromEntries(Object.entries(begin.attributes).filter(([key]) => key !== "w:dirty"));
      },
      setSimpleFieldResult: (element, text2) => {
        element.elements = [{
          type: "element",
          name: "w:r",
          elements: [PARSED.textElement(text2)]
        }];
      }
    };
    DOCUMENT = "word/document.xml";
    IMPORT = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk";
    ZIP = [
      80,
      75,
      3,
      4
    ];
    readPackage = function() {
      var _ref = _asyncToGenerator(function* (data) {
        if (!ZIP.every((byte, index) => data[index] === byte)) return;
        try {
          const parts = /* @__PURE__ */ new Map();
          const binaryParts = /* @__PURE__ */ new Map();
          for (const [path, file] of unzipFiles(data)) if (/\.(xml|rels)$/.test(path)) parts.set(path, toJson(decodeUtf8(file)));
          else binaryParts.set(path, file);
          const importedDocuments = yield readImportedDocuments(parts, binaryParts);
          return _objectSpread2({
            parts,
            binaryParts
          }, importedDocuments.size > 0 ? { importedDocuments } : {});
        } catch (_unused) {
          return;
        }
      });
      return function readPackage2(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    readImportedDocuments = function() {
      var _ref2 = _asyncToGenerator(function* (parts, binaryParts) {
        const imported = /* @__PURE__ */ new Map();
        for (const [path, relationships] of parts) {
          var _rootOf$elements, _rootOf;
          if (!path.endsWith(".rels")) continue;
          for (const { attributes = {} } of (_rootOf$elements = (_rootOf = rootOf(relationships)) === null || _rootOf === void 0 ? void 0 : _rootOf.elements) !== null && _rootOf$elements !== void 0 ? _rootOf$elements : []) {
            const target = resolveTarget(sourceOfRelationships(path), String(attributes.Target));
            const data = binaryParts.get(target);
            const read = attributes.Type === IMPORT && attributes.TargetMode !== "External" && data ? yield readPackage(data) : void 0;
            if (read) imported.set(target, read);
          }
        }
        return imported;
      });
      return function readImportedDocuments2(_x2, _x3) {
        return _ref2.apply(this, arguments);
      };
    }();
    rootOf = (part) => {
      var _part$elements;
      return part === null || part === void 0 || (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find(({ type }) => type === "element");
    };
    fillTemplatePageNumbers = function() {
      var _ref3 = _asyncToGenerator(function* (parts, estimator, binaryParts = /* @__PURE__ */ new Map()) {
        var _rootOf$elements2, _rootOf2;
        const document = rootOf(parts.get(DOCUMENT));
        if (!document) return;
        const importedDocuments = yield readImportedDocuments(parts, binaryParts);
        const estimate = estimator(_objectSpread2({
          parts,
          binaryParts
        }, importedDocuments.size > 0 ? { importedDocuments } : {}));
        const partPageCounts = fillBodyFields(PARSED, document, estimate, { blank: true });
        const relationships = (_rootOf$elements2 = (_rootOf2 = rootOf(parts.get(relationshipsPathOf(DOCUMENT)))) === null || _rootOf2 === void 0 ? void 0 : _rootOf2.elements) !== null && _rootOf$elements2 !== void 0 ? _rootOf$elements2 : [];
        for (const { attributes = {} } of relationships) {
          const part = /\/(header|footer)$/.test(String(attributes.Type)) ? rootOf(parts.get(resolveTarget(DOCUMENT, String(attributes.Target)))) : void 0;
          if (part) fillPartFields(PARSED, part, estimate, {
            blank: true,
            sectionPageCount: partPageCounts.get(String(attributes.Id))
          });
        }
      });
      return function fillTemplatePageNumbers2(_x4, _x5) {
        return _ref3.apply(this, arguments);
      };
    }();
    RUN_CONTAINERS = /* @__PURE__ */ new Set([
      "w:hyperlink",
      "w:sdt",
      "w:sdtContent",
      "w:ins",
      "w:moveTo",
      "w:smartTag",
      "w:customXml",
      "w:fldSimple",
      "w:dir",
      "w:bdo"
    ]);
    runsIn = (element, path) => {
      var _element$elements;
      return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2, i) => {
        var _child$name;
        if (child2.name === "w:r") return [{
          element: child2,
          path: [...path, i]
        }];
        return RUN_CONTAINERS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? runsIn(child2, [...path, i]) : [];
      });
    };
    elementAtPath = (element, path) => path.reduce((parent, index) => parent.elements[index], element);
    renderParagraphNode = (node) => {
      if (node.element.name !== "w:p") throw new Error(`Invalid node type: ${node.element.name}`);
      if (!node.element.elements) return {
        text: "",
        runs: [],
        index: -1,
        pathToParagraph: []
      };
      let currentRunStringLength = 0;
      const runs = runsIn(node.element, []).map(({ element, path }) => {
        const renderedRunNode = renderRunNode(element, path, currentRunStringLength);
        currentRunStringLength += renderedRunNode.text.length;
        return renderedRunNode;
      });
      return {
        text: runs.reduce((acc, curr) => acc + curr.text, ""),
        runs,
        index: node.index,
        pathToParagraph: buildNodePath(node)
      };
    };
    renderRunNode = (node, path, currentRunStringIndex) => {
      if (!node.elements) return {
        text: "",
        parts: [],
        path,
        start: currentRunStringIndex,
        end: currentRunStringIndex
      };
      let currentTextStringIndex = currentRunStringIndex;
      const parts = node.elements.map((element, i) => {
        var _element$elements$0$t, _element$elements$0$t2;
        if (element.name !== "w:t" || !element.elements || element.elements.length === 0) return;
        const partText = (_element$elements$0$t = (_element$elements$0$t2 = element.elements[0].text) === null || _element$elements$0$t2 === void 0 ? void 0 : _element$elements$0$t2.toString()) !== null && _element$elements$0$t !== void 0 ? _element$elements$0$t : "";
        const start = currentTextStringIndex;
        currentTextStringIndex += partText.length;
        return {
          text: partText,
          index: i,
          start,
          end: start + partText.length - 1
        };
      }).filter((e) => !!e).map((e) => e);
      return {
        text: parts.reduce((acc, curr) => acc + curr.text, ""),
        parts,
        path,
        start: currentRunStringIndex,
        end: parts.length > 0 ? parts[parts.length - 1].end : currentRunStringIndex
      };
    };
    buildNodePath = (node) => node.parent ? [...buildNodePath(node.parent), node.index] : [node.index];
    TokenNotFoundError = class extends Error {
      constructor(token) {
        super(`Token ${token} not found`);
        this.name = "TokenNotFoundError";
      }
    };
    findRunElementPathWithToken = (paragraphElement, token) => {
      const run2 = renderParagraphNode({
        element: paragraphElement,
        index: 0,
        parent: void 0
      }).runs.find(({ parts }) => parts.some(({ text: text2 }) => text2.includes(token)));
      if (!run2) throw new TokenNotFoundError(token);
      return run2.path;
    };
    splitRunElement = (runElement, token) => {
      var _runElement$elements$, _runElement$elements;
      let splitIndex = -1;
      const splitElements = (_runElement$elements$ = (_runElement$elements = runElement.elements) === null || _runElement$elements === void 0 ? void 0 : _runElement$elements.map((e, i) => {
        if (splitIndex !== -1) return e;
        if (e.type === "element" && e.name === "w:t") {
          var _e$elements$0$text, _e$elements;
          const splitText = ((_e$elements$0$text = (_e$elements = e.elements) === null || _e$elements === void 0 || (_e$elements = _e$elements[0]) === null || _e$elements === void 0 ? void 0 : _e$elements.text) !== null && _e$elements$0$text !== void 0 ? _e$elements$0$text : "").split(token);
          const newElements = splitText.map((t) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), patchSpaceAttribute(e)), {}, { elements: createTextElementContents(t) }));
          if (splitText.length > 1) splitIndex = i;
          return newElements;
        } else return e;
      }).flat()) !== null && _runElement$elements$ !== void 0 ? _runElement$elements$ : [];
      return {
        left: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(0, splitIndex + 1) }),
        right: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(splitIndex + 1) })
      };
    };
    ReplaceMode = {
      /** Looking for the start of the replacement text */
      START: 0,
      /** Processing runs in the middle of the replacement text */
      MIDDLE: 1,
      /** Reached the end of the replacement text */
      END: 2
    };
    replaceTokenInParagraphElement = ({ paragraphElement, renderedParagraph, originalText, replacementText, fromIndex = 0 }) => {
      const startIndex = renderedParagraph.text.indexOf(originalText, fromIndex);
      const endIndex = startIndex + originalText.length - 1;
      let replaceMode = ReplaceMode.START;
      for (const run2 of renderedParagraph.runs) {
        const runElement = elementAtPath(paragraphElement, run2.path);
        for (const { text: text2, index, start, end } of run2.parts) switch (replaceMode) {
          case ReplaceMode.START:
            if (startIndex >= start && startIndex <= end) {
              const offsetStartIndex = startIndex - start;
              const offsetEndIndex = Math.min(endIndex, end) - start;
              if (text2.substring(offsetStartIndex, offsetEndIndex + 1) === "") continue;
              const firstPart = text2.substring(0, offsetStartIndex) + replacementText + text2.substring(offsetEndIndex + 1);
              patchTextElement(runElement.elements[index], firstPart);
              replaceMode = ReplaceMode.MIDDLE;
              continue;
            }
            break;
          case ReplaceMode.MIDDLE:
            if (endIndex <= end) {
              const lastPart = text2.substring(endIndex - start + 1);
              patchTextElement(runElement.elements[index], lastPart);
              const currentElement = runElement.elements[index];
              runElement.elements[index] = patchSpaceAttribute(currentElement);
              replaceMode = ReplaceMode.END;
            } else patchTextElement(runElement.elements[index], "");
        }
      }
      return paragraphElement;
    };
    patchTextElement = (element, text2) => {
      element.elements = createTextElementContents(text2);
      return element;
    };
    elementsToWrapper = (wrapper) => {
      var _wrapper$element$elem, _wrapper$element$elem2;
      return (_wrapper$element$elem = (_wrapper$element$elem2 = wrapper.element.elements) === null || _wrapper$element$elem2 === void 0 ? void 0 : _wrapper$element$elem2.map((e, i) => ({
        element: e,
        index: i,
        parent: wrapper
      }))) !== null && _wrapper$element$elem !== void 0 ? _wrapper$element$elem : [];
    };
    traverse = (node) => {
      const renderedParagraphs = [];
      const queue = [...elementsToWrapper({
        element: node,
        index: 0,
        parent: void 0
      })];
      for (const currentNode of queue) {
        if (currentNode.element.name === "w:p") renderedParagraphs.push(renderParagraphNode(currentNode));
        for (const child2 of elementsToWrapper(currentNode)) queue.push(child2);
      }
      return renderedParagraphs;
    };
    findLocationOfText = (node, text2) => traverse(node).filter((p) => p.text.includes(text2));
    SPLIT_TOKEN = "\uFFFF";
    replacer = ({ json, patch, patchText, context, keepOriginalStyles = true, recursive = true, renumberIds = (elements) => elements }) => {
      const renderedParagraphs = findLocationOfText(json, patchText);
      if (renderedParagraphs.length === 0) return {
        element: json,
        didFindOccurrence: false
      };
      const paragraphsInPatchOrder = [...renderedParagraphs].reverse();
      const paragraphsToPatch = patch.type === PatchType.DOCUMENT ? withoutNestedParagraphs(paragraphsInPatchOrder) : paragraphsInPatchOrder;
      let highestId;
      const newTrackedChangeId = () => {
        var _highestId;
        highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : highestIdIn(json)) + 1;
        return String(highestId);
      };
      for (const renderedParagraph of paragraphsToPatch) switch (patch.type) {
        case PatchType.DOCUMENT: {
          var _children;
          const parentElement = goToParentElementFromPath(json, renderedParagraph.pathToParagraph);
          const elementIndex = getLastElementIndexFromPath(renderedParagraph.pathToParagraph);
          const children = formatChildren(patch, context, renumberIds);
          const endParagraph = parentElement.name === "w:tc" && elementIndex === parentElement.elements.length - 1 && ((_children = children[children.length - 1]) === null || _children === void 0 ? void 0 : _children.name) !== "w:p" ? [{
            type: "element",
            name: "w:p"
          }] : [];
          parentElement.elements.splice(elementIndex, 1, ...children, ...endParagraph);
          break;
        }
        case PatchType.PARAGRAPH:
        default: {
          const paragraphElement = goToElementFromPath(json, renderedParagraph.pathToParagraph);
          let paragraph2 = renderedParagraph;
          let fromIndex = 0;
          do {
            fromIndex = replaceOccurrenceInParagraph({
              paragraphElement,
              renderedParagraph: paragraph2,
              patchText,
              fromIndex,
              children: formatChildren(patch, context, renumberIds),
              keepOriginalStyles,
              newTrackedChangeId
            });
            paragraph2 = renderParagraphNode({
              element: paragraphElement,
              index: renderedParagraph.index,
              parent: void 0
            });
          } while (recursive && paragraph2.text.includes(patchText, fromIndex));
          break;
        }
      }
      return {
        element: json,
        didFindOccurrence: true
      };
    };
    formatChildren = (patch, context, renumberIds) => renumberIds(patch.children.flatMap((c) => {
      var _c$writtenAs;
      return (_c$writtenAs = c.writtenAs) !== null && _c$writtenAs !== void 0 ? _c$writtenAs : c;
    }).flatMap((c) => {
      const formatted = c.prepForXml(context);
      return formatted ? [toJson(stringifyXmlable(formatted)).elements[0]] : [];
    }));
    replaceOccurrenceInParagraph = ({ paragraphElement, renderedParagraph, patchText, fromIndex, children, keepOriginalStyles, newTrackedChangeId }) => {
      const start = renderedParagraph.text.indexOf(patchText, fromIndex);
      replaceTokenInParagraphElement({
        paragraphElement,
        renderedParagraph,
        originalText: patchText,
        replacementText: SPLIT_TOKEN,
        fromIndex
      });
      const runPath = findRunElementPathWithToken(paragraphElement, SPLIT_TOKEN);
      const containerPath = runPath.slice(0, -1);
      const container = elementAtPath(paragraphElement, containerPath);
      const index = runPath[runPath.length - 1];
      const contentControls = containerPath.map((_, depth) => elementAtPath(paragraphElement, containerPath.slice(0, depth + 1))).filter((e) => e.name === "w:sdt");
      const controlShowingPlaceholder = [...contentControls].reverse().find(isShowingPlaceholder);
      const runElementToBeReplaced = container.elements[index];
      const { left, right } = splitRunElement(runElementToBeReplaced, SPLIT_TOKEN);
      const runProperties = runElementToBeReplaced.elements.find((e) => e.type === "element" && e.name === "w:rPr");
      const contentRunProperties = controlShowingPlaceholder ? runPropertiesOfContentControl(controlShowingPlaceholder) : runProperties;
      const newRunElements = keepOriginalStyles && contentRunProperties ? children.map((e) => withRunPropertiesOnRuns(e, contentRunProperties)) : children;
      const patchedRightElement = runProperties ? _objectSpread2(_objectSpread2({}, right), {}, { elements: [runProperties, ...right.elements] }) : right;
      container.elements.splice(index, 1, left, ...newRunElements, patchedRightElement);
      contentControls.forEach((contentControl) => fillContentControl(contentControl, newRunElements));
      liftOutOfContainers(paragraphElement, containerPath, newTrackedChangeId);
      return start + renderParagraphNode({
        element: {
          name: "w:p",
          elements: [...newRunElements]
        },
        index: 0,
        parent: void 0
      }).text.length;
    };
    propertiesOfContentControl = (contentControl) => {
      var _contentControl$eleme;
      return (_contentControl$eleme = contentControl.elements) === null || _contentControl$eleme === void 0 ? void 0 : _contentControl$eleme.find((e) => e.name === "w:sdtPr");
    };
    isShowingPlaceholder = (contentControl) => {
      var _propertiesOfContentC;
      return !!((_propertiesOfContentC = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC === void 0 || (_propertiesOfContentC = _propertiesOfContentC.elements) === null || _propertiesOfContentC === void 0 ? void 0 : _propertiesOfContentC.some((e) => e.name === "w:showingPlcHdr"));
    };
    runPropertiesOfContentControl = (contentControl) => {
      var _propertiesOfContentC2;
      return (_propertiesOfContentC2 = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC2 === void 0 || (_propertiesOfContentC2 = _propertiesOfContentC2.elements) === null || _propertiesOfContentC2 === void 0 ? void 0 : _propertiesOfContentC2.find((e) => e.name === "w:rPr");
    };
    PLAIN_TEXT_RUN_CONTENT = /* @__PURE__ */ new Set([
      "w:rPr",
      "w:t",
      "w:tab",
      "w:br"
    ]);
    isPlainText = (element) => element.name === "w:bookmarkStart" || element.name === "w:bookmarkEnd" || element.name === "w:r" && childElementsOf(element).every((e) => PLAIN_TEXT_RUN_CONTENT.has(e.name));
    fillContentControl = (contentControl, insertedElements) => {
      const properties = propertiesOfContentControl(contentControl);
      if (!(properties === null || properties === void 0 ? void 0 : properties.elements)) return;
      const needsRichText = properties.elements.some((e) => e.name === "w:text") && !insertedElements.every(isPlainText);
      properties.elements = properties.elements.filter((e) => e.name !== "w:showingPlcHdr" && e.name !== "w:dataBinding" && !(needsRichText && e.name === "w:text"));
    };
    NOT_IN_TRACKED_CHANGES = /* @__PURE__ */ new Set([
      "w:hyperlink",
      "w:fldSimple",
      "w:subDoc"
    ]);
    NOT_IN_CONTAINER = /* @__PURE__ */ new Map([
      ["w:ins", NOT_IN_TRACKED_CHANGES],
      ["w:moveTo", NOT_IN_TRACKED_CHANGES],
      ["w:hyperlink", /* @__PURE__ */ new Set(["w:hyperlink"])]
    ]);
    liftOutOfContainers = (paragraphElement, containerPath, newTrackedChangeId) => {
      for (let depth = containerPath.length; depth > 0; depth--) {
        var _container$elements;
        const parent = elementAtPath(paragraphElement, containerPath.slice(0, depth - 1));
        const index = containerPath[depth - 1];
        const container = parent.elements[index];
        const cantHold = NOT_IN_CONTAINER.get(container.name);
        const isLifted = (element) => !!(cantHold === null || cantHold === void 0 ? void 0 : cantHold.has(element.name));
        if (!((_container$elements = container.elements) === null || _container$elements === void 0 ? void 0 : _container$elements.some(isLifted))) continue;
        const { elements } = container;
        const starts = elements.flatMap((element, i) => i === 0 || isLifted(element) || isLifted(elements[i - 1]) ? [i] : []);
        const stretches = starts.map((start, i) => elements.slice(start, starts[i + 1]));
        const isTrackedChange = cantHold === NOT_IN_TRACKED_CHANGES;
        let isFirstCopy = true;
        const pieces = stretches.map((stretch) => {
          if (isLifted(stretch[0])) return stretch[0];
          const attributes = isTrackedChange && !isFirstCopy ? _objectSpread2(_objectSpread2({}, container.attributes), {}, { "w:id": newTrackedChangeId() }) : container.attributes;
          isFirstCopy = false;
          return _objectSpread2(_objectSpread2({}, container), {}, {
            attributes,
            elements: [...stretch]
          });
        });
        parent.elements.splice(index, 1, ...pieces);
      }
    };
    withRunPropertiesOnRuns = (element, originalRunProperties) => {
      if (element.name === "w:r") return withRunProperties(element, originalRunProperties);
      return element.elements ? _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map((e) => withRunPropertiesOnRuns(e, originalRunProperties)) }) : element;
    };
    withRunProperties = (runElement, originalRunProperties) => {
      const ownRunProperties = childElementsOf(runElement).find((e) => e.type === "element" && e.name === "w:rPr");
      if (!ownRunProperties) return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: [originalRunProperties, ...childElementsOf(runElement)] });
      const ownPropertyNames = new Set(childElementsOf(ownRunProperties).map((e) => e.name));
      const properties = [...childElementsOf(originalRunProperties).filter((e) => !ownPropertyNames.has(e.name)), ...childElementsOf(ownRunProperties)];
      const mergedRunProperties = _objectSpread2(_objectSpread2({}, ownRunProperties), {}, { elements: [...properties].sort((a, b) => runPropertyRank(a) - runPropertyRank(b)) });
      return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: childElementsOf(runElement).map((e) => e === ownRunProperties ? mergedRunProperties : e) });
    };
    RUN_PROPERTY_ORDER = [
      "w:rStyle",
      "w:rFonts",
      "w:b",
      "w:bCs",
      "w:i",
      "w:iCs",
      "w:caps",
      "w:smallCaps",
      "w:strike",
      "w:dstrike",
      "w:outline",
      "w:shadow",
      "w:emboss",
      "w:imprint",
      "w:noProof",
      "w:snapToGrid",
      "w:vanish",
      "w:webHidden",
      "w:color",
      "w:spacing",
      "w:w",
      "w:kern",
      "w:position",
      "w:sz",
      "w:szCs",
      "w:highlight",
      "w:u",
      "w:effect",
      "w:bdr",
      "w:shd",
      "w:fitText",
      "w:vertAlign",
      "w:rtl",
      "w:cs",
      "w:em",
      "w:lang",
      "w:eastAsianLayout",
      "w:specVanish",
      "w:oMath",
      "w14:glow",
      "w14:shadow",
      "w14:reflection",
      "w14:textOutline",
      "w14:textFill",
      "w14:scene3d",
      "w14:props3d",
      "w14:ligatures",
      "w14:numForm",
      "w14:numSpacing",
      "w14:stylisticSets",
      "w14:cntxtAlts"
    ];
    runPropertyRank = (element) => {
      var _element$name;
      if (element.name === "w:rPrChange") return RUN_PROPERTY_ORDER.length + 1;
      const index = RUN_PROPERTY_ORDER.indexOf((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "");
      return index === -1 ? RUN_PROPERTY_ORDER.length : index;
    };
    childElementsOf = (element) => {
      var _element$elements;
      return (_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : [];
    };
    highestIdIn = (element) => {
      var _element$attributes, _element$elements2;
      const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
      return ((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).reduce((highest, child2) => Math.max(highest, highestIdIn(child2)), Number.isInteger(id) ? id : 0);
    };
    isInsideElementAtPath = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i) => path[i] === index);
    withoutNestedParagraphs = (paragraphs) => paragraphs.filter((paragraph2) => !paragraphs.some((other) => isInsideElementAtPath(paragraph2.pathToParagraph, other.pathToParagraph)));
    goToElementFromPath = (json, path) => {
      let element = json;
      for (let i = 1; i < path.length; i++) {
        const index = path[i];
        element = element.elements[index];
      }
      return element;
    };
    goToParentElementFromPath = (json, path) => goToElementFromPath(json, path.slice(0, path.length - 1));
    getLastElementIndexFromPath = (path) => path[path.length - 1];
    formatter = new Formatter();
    STYLES_PATH = "word/styles.xml";
    REFERENCES = /* @__PURE__ */ new Set([
      "w:pStyle",
      "w:rStyle",
      "w:tblStyle",
      "w:basedOn",
      "w:next",
      "w:link"
    ]);
    idOf = (style) => {
      var _style$attributes;
      return String((_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"]);
    };
    nameOf = (style) => {
      var _style$elements;
      const name = (_style$elements = style.elements) === null || _style$elements === void 0 || (_style$elements = _style$elements.find((element) => element.name === "w:name")) === null || _style$elements === void 0 || (_style$elements = _style$elements.attributes) === null || _style$elements === void 0 ? void 0 : _style$elements["w:val"];
      return name === void 0 ? void 0 : String(name).toLowerCase();
    };
    childOf$1 = (element, name) => {
      var _element$elements;
      return element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((child2) => child2.name === name);
    };
    sizeIn = (runProperties) => {
      var _childOf;
      const size = Number((_childOf = childOf$1(runProperties, "w:sz")) === null || _childOf === void 0 || (_childOf = _childOf.attributes) === null || _childOf === void 0 ? void 0 : _childOf["w:val"]);
      return Number.isNaN(size) ? void 0 : size;
    };
    normalSizeOf = (elements) => {
      var _styles$find, _sizeIn;
      const styles = elements.filter((element) => element.name === "w:style");
      const normal = (_styles$find = styles.find((style) => idOf(style) === "Normal")) !== null && _styles$find !== void 0 ? _styles$find : styles.find((style) => {
        var _style$attributes2;
        return ((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:type"]) === "paragraph" && nameOf(style) === "normal";
      });
      const defaults = elements.find((element) => element.name === "w:docDefaults");
      return (_sizeIn = sizeIn(childOf$1(normal, "w:rPr"))) !== null && _sizeIn !== void 0 ? _sizeIn : sizeIn(childOf$1(childOf$1(defaults, "w:rPrDefault"), "w:rPr"));
    };
    formatDefaultStyles = (context, normalSize) => new Map(Object.values(createDefaultStyles({ document: { run: { size: normalSize } } })).map((style) => toJson(stringifyXmlable(formatter.format(style, context))).elements[0]).filter((style) => style.name === "w:style").map((style) => [idOf(style), style]));
    patchStyles = (parts, createContext2) => {
      var _parts$get;
      const templateElements = getFirstLevelElements((_parts$get = parts.get(STYLES_PATH)) !== null && _parts$get !== void 0 ? _parts$get : {}, "w:styles");
      const templateStyles = templateElements.filter((element) => element.name === "w:style");
      const templateIds = new Set(templateStyles.map(idOf));
      let defaultStyles;
      const defaultStyleOf = (id) => {
        var _defaultStyles;
        (_defaultStyles = defaultStyles) !== null && _defaultStyles !== void 0 || (defaultStyles = formatDefaultStyles(createContext2(STYLES_PATH), normalSizeOf(templateElements)));
        return defaultStyles.get(id);
      };
      const missingIds = /* @__PURE__ */ new Set();
      const idsInDocument = /* @__PURE__ */ new Map();
      const findIdInDocument = (id) => {
        const style = templateIds.has(id) ? void 0 : defaultStyleOf(id);
        if (style === void 0) return id;
        const sameStyle = templateStyles.find((templateStyle) => {
          var _templateStyle$attrib, _style$attributes3;
          return ((_templateStyle$attrib = templateStyle.attributes) === null || _templateStyle$attrib === void 0 ? void 0 : _templateStyle$attrib["w:type"]) === ((_style$attributes3 = style.attributes) === null || _style$attributes3 === void 0 ? void 0 : _style$attributes3["w:type"]) && nameOf(templateStyle) === nameOf(style);
        });
        if (sameStyle !== void 0) return idOf(sameStyle);
        missingIds.add(id);
        return id;
      };
      const idInDocument = (id) => {
        if (!idsInDocument.has(id)) idsInDocument.set(id, findIdInDocument(id));
        return idsInDocument.get(id);
      };
      const withIdsInDocument = (element) => {
        var _element$name;
        if (REFERENCES.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": idInDocument(String(element.attributes["w:val"])) }) });
        return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(withIdsInDocument) });
      };
      const write2 = () => {
        const stylesPart = parts.get(STYLES_PATH);
        if (!stylesPart) return;
        const styles = getFirstLevelElements(stylesPart, "w:styles");
        const ids = new Set(styles.map(idOf));
        for (const id of missingIds) if (!ids.has(id)) {
          ids.add(id);
          styles.push(withIdsInDocument(defaultStyleOf(id)));
        }
      };
      return {
        use: (elements) => elements.map(withIdsInDocument),
        write: write2
      };
    };
    EMPTY = {
      type: PatchType.PARAGRAPH,
      children: []
    };
    patchTableRows = ({ json, key, patch, delimiters: { start, end }, patchPlaceholder, renumberDrawings }) => {
      const fieldStart = `${start}${key}.`;
      for (const rows of findRowsToRepeat(json, fieldStart)) {
        const fields = fieldsIn(rows.elements, fieldStart, end);
        const copies = patch.rows.flatMap((row, index) => {
          const copy = {
            type: "element",
            name: "w:tbl",
            elements: [...index === 0 ? rows.elements.map(copyOf) : renumberDrawings(withoutIds(rows.elements))]
          };
          const fieldPatches = new Map(Object.entries(row).flatMap(([field, p]) => p === void 0 ? [] : [[field, p]]));
          for (const [field, fieldPatch] of fieldPatches) patchPlaceholder(copy, `${key}.${field}`, fieldPatch);
          for (const field of fields.filter((f) => !fieldPatches.has(f))) patchPlaceholder(copy, `${key}.${field}`, EMPTY);
          return copy.elements;
        });
        rows.parent.elements.splice(rows.parent.elements.indexOf(rows.elements[0]), rows.elements.length, ...copies);
        if (rows.table && !hasRows(rows.table.element)) rows.table.parent.elements.splice(rows.table.parent.elements.indexOf(rows.table.element), 1);
      }
    };
    findRowsToRepeat = (json, fieldStart) => {
      const found = findLocationOfText(json, fieldStart).flatMap((paragraph2) => {
        const row = rowHolding(json, paragraph2.pathToParagraph);
        return row ? [row] : [];
      });
      const rows = found.filter((row) => !found.some((other) => isInside(row.path, other.path))).filter((row, index, all) => all.findIndex((other) => other.row === row.row) === index);
      return [...new Set(rows.map((row) => row.parent))].flatMap((parent) => {
        const siblingRows = parent.elements.filter((e) => e.name === "w:tr");
        const positions = rows.filter((row) => row.parent === parent).map((row) => siblingRows.indexOf(row.row)).sort((a, b) => a - b);
        const { table: table2 } = rows.find((row) => row.parent === parent);
        return positions.reduce((all, position) => {
          const previous = all[all.length - 1];
          return (previous === null || previous === void 0 ? void 0 : previous[previous.length - 1]) === position - 1 ? [...all.slice(0, -1), [...previous, position]] : [...all, [position]];
        }, []).map((group) => {
          const first = parent.elements.indexOf(siblingRows[group[0]]);
          const last = parent.elements.indexOf(siblingRows[group[group.length - 1]]);
          return {
            parent,
            table: table2,
            elements: parent.elements.slice(first, last + 1)
          };
        });
      });
    };
    rowHolding = (json, pathToParagraph) => {
      let element = json;
      let row;
      let table2;
      for (let i = 1; i < pathToParagraph.length; i++) {
        const child2 = element.elements[pathToParagraph[i]];
        if (child2.name === "w:tbl") table2 = {
          element: child2,
          parent: element
        };
        if (child2.name === "w:tr") row = {
          parent: element,
          table: table2,
          row: child2,
          path: pathToParagraph.slice(0, i + 1)
        };
        element = child2;
      }
      return row;
    };
    isInside = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i) => path[i] === index);
    hasRows = (table2) => {
      var _table$elements;
      return ((_table$elements = table2.elements) !== null && _table$elements !== void 0 ? _table$elements : []).some((e) => e.name === "w:tr" || e.name !== "w:tblPr" && e.name !== "w:tblGrid" && hasRows(e));
    };
    fieldsIn = (elements, fieldStart, end) => {
      const fields = findLocationOfText({ elements: [...elements] }, fieldStart).flatMap(({ text: text2 }) => text2.split(fieldStart).slice(1).flatMap((after) => {
        const fieldEnd = after.indexOf(end);
        return fieldEnd > 0 ? [after.slice(0, fieldEnd)] : [];
      }));
      return [...new Set(fields)];
    };
    copyOf = (element) => JSON.parse(JSON.stringify(element));
    ATTRIBUTES_TO_REMOVE = ["w14:paraId", "w14:textId"];
    ELEMENTS_TO_REMOVE = ["w:bookmarkStart", "w:bookmarkEnd"];
    withoutIds = (elements, parent) => elements.filter((e) => {
      var _e$name;
      return !ELEMENTS_TO_REMOVE.includes((_e$name = e.name) !== null && _e$name !== void 0 ? _e$name : "") && !((parent === null || parent === void 0 ? void 0 : parent.name) === "w:sdtPr" && e.name === "w:id");
    }).map((e) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), e.attributes === void 0 ? {} : { attributes: Object.fromEntries(Object.entries(e.attributes).filter(([name]) => !ATTRIBUTES_TO_REMOVE.includes(name))) }), e.elements === void 0 ? {} : { elements: [...withoutIds(e.elements, e)] }));
    isUtf16 = (bytes) => bytes[0] === 255 && bytes[1] === 254 || bytes[0] === 254 && bytes[1] === 255;
    readThemeColors = (files) => {
      var _find;
      const path = themePathOf(files, "word/document.xml");
      const theme = path === void 0 ? void 0 : (_find = [...files].find(([name]) => isSamePart(name, path))) === null || _find === void 0 ? void 0 : _find[1];
      return theme === void 0 || isUtf16(theme) ? void 0 : themeColorValues(readThemeColorValues(decodeUtf8(theme)));
    };
    findSpacedPlaceholder = (text2, from, { start, end }, isKey) => {
      for (let index = text2.indexOf(start, from); index !== -1; index = text2.indexOf(start, index + 1)) {
        const endIndex = text2.indexOf(end, index + start.length);
        if (endIndex === -1) return;
        const content = text2.slice(index + start.length, endIndex);
        const key = content.trim();
        if (key !== content && isKey(key)) return {
          index,
          placeholder: text2.slice(index, endIndex + end.length),
          trimmed: `${start}${key}${end}`
        };
      }
    };
    trimInText = (text2, delimiters, isKey) => {
      let trimmed = text2;
      for (let found = findSpacedPlaceholder(trimmed, 0, delimiters, isKey); found !== void 0; found = findSpacedPlaceholder(trimmed, found.index + found.trimmed.length, delimiters, isKey)) trimmed = `${trimmed.slice(0, found.index)}${found.trimmed}${trimmed.slice(found.index + found.placeholder.length)}`;
      return trimmed;
    };
    paragraphsIn = (element) => {
      var _element$elements;
      return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => [...child2.name === "w:p" ? [child2] : [], ...paragraphsIn(child2)]);
    };
    trimInParagraph = (paragraph2, delimiters, isKey) => {
      const render = () => renderParagraphNode({
        element: paragraph2,
        index: 0,
        parent: void 0
      });
      for (let rendered = render(), found = findSpacedPlaceholder(rendered.text, 0, delimiters, isKey); found !== void 0; rendered = render(), found = findSpacedPlaceholder(rendered.text, found.index + found.trimmed.length, delimiters, isKey)) replaceTokenInParagraphElement({
        paragraphElement: paragraph2,
        renderedParagraph: rendered,
        originalText: found.placeholder,
        replacementText: found.trimmed,
        fromIndex: found.index
      });
    };
    trimPlaceholders = (json, { delimiters, textKeys, tableRowsKeys, drawingKeys }) => {
      const isTextKey = (key) => textKeys.has(key) || tableRowsKeys.some((tableRowsKey) => key.startsWith(`${tableRowsKey}.`));
      for (const paragraph2 of paragraphsIn(json)) trimInParagraph(paragraph2, delimiters, isTextKey);
      const isDrawingKey = (key) => drawingKeys.has(key);
      for (const { properties } of findDrawings(json)) for (const name of ["descr", "title"]) {
        var _properties$attribute;
        const text2 = (_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute[name];
        if (text2 !== void 0) properties.attributes[name] = trimInText(String(text2), delimiters, isDrawingKey);
      }
    };
    shapeTypeIdOf = (element) => {
      var _element$attributes;
      return element.name === "v:shapetype" && ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id) !== void 0 ? String(element.attributes.id) : void 0;
    };
    findShapeTypeIds = (element) => {
      var _element$elements;
      const id = shapeTypeIdOf(element);
      return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findShapeTypeIds)];
    };
    removeShapeTypesIn = (part) => {
      const idsInPart = new Set(findShapeTypeIds(part));
      const remove = (element) => {
        const id = shapeTypeIdOf(element);
        if (id !== void 0) {
          if (idsInPart.has(id)) return [];
          idsInPart.add(id);
          return [element];
        }
        return [element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.flatMap(remove) })];
      };
      return (elements) => elements.flatMap(remove);
    };
    assertValidPatch = (key, patch, { inTableRow }) => {
      if ((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.TABLE_ROWS && Array.isArray(patch.rows)) {
        for (const row of patch.rows) {
          if (typeof row !== "object" || row === null) throw new Error(`Invalid patch "${key}". Expected each of its rows to be an object of patches, by the name of their field`);
          for (const [field, fieldPatch] of Object.entries(row)) if (fieldPatch !== void 0) assertValidPatch(`${key}.${field}`, fieldPatch, { inTableRow: true });
        }
        return;
      }
      if (!((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.DRAWING ? !inTableRow && typeof patch.patch === "function" : (patch === null || patch === void 0 ? void 0 : patch.type) !== PatchType.TABLE_ROWS && Array.isArray(patch === null || patch === void 0 ? void 0 : patch.children))) throw new Error(`Invalid patch "${key}". Expected { type: PatchType.PARAGRAPH or PatchType.DOCUMENT, children: [...] }, ${inTableRow ? "or { type: PatchType.TABLE_ROWS, rows: [...] }" : "{ type: PatchType.TABLE_ROWS, rows: [...] }, or a drawing patch such as ImagePatch, or ChartDataPatch from docx/charts"}`);
    };
    imageReplacer = new ImageReplacer();
    UTF16LE = new Uint8Array([255, 254]);
    UTF16BE = new Uint8Array([254, 255]);
    PATCHED_PART_ROOTS = /* @__PURE__ */ new Set([
      "w:document",
      "w:hdr",
      "w:ftr",
      "w:footnotes",
      "w:endnotes",
      "w:comments"
    ]);
    compareByteArrays = (a, b) => {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
      return true;
    };
    patchDocument = function() {
      var _ref = _asyncToGenerator(function* ({ outputType, data, patches, keepOriginalStyles, placeholderDelimiters = {
        start: "{{",
        end: "}}"
      }, recursive = true, trimPlaceholders: trimPlaceholders$1 = false, footnotes, endnotes, numbering = { config: [] }, pageNumbers, properties }) {
        const zipContent = yield loadZip(data);
        const contexts = /* @__PURE__ */ new Map();
        const themeColors = readThemeColors(zipContent);
        const contentTypeOverrides = [];
        const parts = new PackageParts({ addOverride: (contentType, partName) => contentTypeOverrides.push({
          contentType,
          partName
        }) }, new Set([...zipContent.keys()].filter((path) => path.startsWith("word/")).map((path) => path.slice(5))));
        const file = {
          Media: new Media((extension) => parts.takePath("media", "image", extension)),
          Numbering: new Numbering(numbering),
          Theme: themeColors && { Colors: themeColors },
          FootNotes: { View: { idOf: (reference2, note, context) => carryNote("footnotes", reference2, note, context) } },
          Endnotes: { View: { idOf: (reference2, note, context) => carryNote("endnotes", reference2, note, context) } },
          PackageParts: parts
        };
        const map2 = /* @__PURE__ */ new Map();
        const imageRelationshipAdditions = [];
        const relationshipAdditions = [];
        let hasMedia = false;
        const binaryContentMap = /* @__PURE__ */ new Map();
        checkPlaceholderDelimiters(placeholderDelimiters);
        const { start, end } = placeholderDelimiters;
        for (const [key, patch] of Object.entries(patches)) assertValidPatch(key, patch, { inTableRow: false });
        for (const [key, binaryValue] of zipContent) {
          var _json$elements;
          const startBytes = binaryValue.slice(0, 2);
          if (compareByteArrays(startBytes, UTF16LE) || compareByteArrays(startBytes, UTF16BE)) {
            binaryContentMap.set(key, binaryValue);
            continue;
          }
          if (!key.endsWith(".xml") && !key.endsWith(".rels")) {
            binaryContentMap.set(key, binaryValue);
            continue;
          }
          const json = toJson(decodeUtf8(binaryValue));
          const root = (_json$elements = json.elements) === null || _json$elements === void 0 ? void 0 : _json$elements.find((i) => {
            var _i$name;
            return PATCHED_PART_ROOTS.has((_i$name = i.name) !== null && _i$name !== void 0 ? _i$name : "");
          });
          if (root && root.attributes) {
            for (const ns of [
              "mc",
              "wp",
              "r",
              "w15",
              "m",
              "v",
              "o"
            ]) root.attributes[`xmlns:${ns}`] = DocumentAttributeNamespaces[ns];
            root.attributes["mc:Ignorable"] = `${root.attributes["mc:Ignorable"] || ""} w15`.trim();
          }
          map2.set(key, json);
        }
        const renumberBookmarks = renumberBookmarksAvoiding([...map2.values()].flatMap(findBookmarkIds));
        const renumberDrawings = renumberDrawingsAvoiding([...map2.values()].flatMap(findDrawingIds));
        const renumberFitText = renumberFitTextAvoiding([...map2.values()].flatMap(findFitTextIds));
        const viewWrappers = /* @__PURE__ */ new Map();
        const viewWrapperOf = (key) => {
          const existing = viewWrappers.get(key);
          if (existing) return existing;
          const viewWrapper = { Relationships: { addRelationship: (id, type, target, targetMode) => {
            relationshipAdditions.push({
              key,
              id,
              type,
              target,
              targetMode
            });
          } } };
          viewWrappers.set(key, viewWrapper);
          return viewWrapper;
        };
        const createContext2 = (key) => ({
          file,
          viewWrapper: viewWrapperOf(key),
          stack: []
        });
        const addContentTypeOverride = (contentType, partName) => {
          contentTypeOverrides.push({
            contentType,
            partName
          });
        };
        const styles = patchStyles(map2, createContext2);
        const lists = patchNumbering(file.Numbering, map2, {
          createContext: createContext2,
          addContentTypeOverride
        });
        const notes = patchNotes({
          footnotes,
          endnotes
        }, map2, {
          createContext: createContext2,
          addContentTypeOverride,
          renumberBookmarks,
          renumberDrawings,
          renumberFitText,
          renumberLists: lists.renumber,
          useStyles: styles.use
        });
        const carryNote = (kind, reference2, note, context) => context.viewWrapper === viewWrapperOf("word/document.xml") ? notes.carry(kind, reference2, note) : void 0;
        if (trimPlaceholders$1) {
          const keysWhere = (test2) => Object.entries(patches).flatMap(([key, patch]) => test2(patch.type) ? [key] : []);
          const keys = {
            delimiters: {
              start,
              end
            },
            textKeys: new Set(keysWhere((type) => type !== PatchType.TABLE_ROWS && type !== PatchType.DRAWING)),
            tableRowsKeys: keysWhere((type) => type === PatchType.TABLE_ROWS),
            drawingKeys: new Set(keysWhere((type) => type === PatchType.DRAWING))
          };
          for (const [key, json] of map2) if (key.startsWith("word/") && !key.endsWith(".rels")) trimPlaceholders(json, keys);
        }
        patchDrawings({
          parts: map2,
          binaryParts: binaryContentMap,
          file,
          patches: Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [[key, patch]] : []),
          delimiters: {
            start,
            end
          }
        }, createContext2);
        const textPatches = Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [] : [[key, patch]]);
        const patchesInOrder = [...textPatches.filter(([, patch]) => patch.type === PatchType.TABLE_ROWS), ...textPatches.filter(([, patch]) => patch.type !== PatchType.TABLE_ROWS)];
        for (const [key, json] of [...map2]) {
          if (!key.startsWith("word/") || key.endsWith(".xml.rels")) continue;
          const context = createContext2(key);
          contexts.set(key, context);
          const removeShapeTypes = removeShapeTypesIn(json);
          const patchPlaceholder = (element, patchKey, patchValue) => {
            if (patchValue.type === PatchType.TABLE_ROWS) {
              patchTableRows({
                json: element,
                key: patchKey,
                patch: patchValue,
                delimiters: {
                  start,
                  end
                },
                patchPlaceholder,
                renumberDrawings
              });
              return;
            }
            const hyperlinkRelationships = [];
            const { didFindOccurrence } = replacer({
              json: element,
              patch: _objectSpread2(_objectSpread2({}, patchValue), {}, { children: patchValue.children.flatMap((child2) => child2 instanceof Bookmark ? child2.writtenAs : [child2]).map((child2) => {
                if (child2 instanceof ExternalHyperlink) {
                  const { target, anchor } = externalHyperlinkTarget(child2.options.link);
                  const concreteHyperlink = new ConcreteHyperlink(child2.options.children, uniqueId(), anchor, child2.options.link);
                  hyperlinkRelationships.push({
                    key,
                    id: concreteHyperlink.linkId,
                    type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
                    target,
                    targetMode: TargetModeType.EXTERNAL
                  });
                  return concreteHyperlink;
                } else return child2;
              }) }),
              patchText: `${start}${patchKey}${end}`,
              context,
              keepOriginalStyles,
              recursive,
              renumberIds: (elements) => styles.use(lists.renumber(notes.renumber(renumberFitText(renumberBookmarks(renumberDrawings(removeShapeTypes(elements)))))))
            });
            if (didFindOccurrence) relationshipAdditions.push(...hyperlinkRelationships);
          };
          for (const [patchKey, patchValue] of patchesInOrder) patchPlaceholder(json, patchKey, patchValue);
        }
        notes.write();
        lists.write();
        styles.write();
        for (const [key, json] of map2) {
          if (!key.startsWith("word/") || key.endsWith(".xml.rels")) continue;
          const mediaDatas = imageReplacer.getMediaData(JSON.stringify(json), file.Media);
          if (mediaDatas.length > 0) {
            hasMedia = true;
            imageRelationshipAdditions.push({
              key,
              mediaDatas
            });
          }
        }
        for (const { key, mediaDatas } of imageRelationshipAdditions) {
          var _map$get;
          const relationshipKey = relationshipsPathOf(key);
          const relationshipsJson = (_map$get = map2.get(relationshipKey)) !== null && _map$get !== void 0 ? _map$get : createRelationshipFile();
          map2.set(relationshipKey, relationshipsJson);
          const index = getNextRelationshipIndex(relationshipsJson);
          const newJson = imageReplacer.replace(JSON.stringify(map2.get(key)), mediaDatas, index);
          map2.set(key, JSON.parse(newJson));
          for (let i = 0; i < mediaDatas.length; i++) {
            const { fileName } = mediaDatas[i];
            appendRelationship(relationshipsJson, index + i, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${fileName}`);
          }
        }
        for (const { key, id, type, target, targetMode } of relationshipAdditions) {
          var _map$get2;
          const relationshipKey = relationshipsPathOf(key);
          const relationshipsJson = (_map$get2 = map2.get(relationshipKey)) !== null && _map$get2 !== void 0 ? _map$get2 : createRelationshipFile();
          map2.set(relationshipKey, relationshipsJson);
          appendRelationship(relationshipsJson, id, type, target, targetMode);
        }
        if (pageNumbers) yield fillTemplatePageNumbers(map2, pageNumbers, binaryContentMap);
        if (properties) patchCoreProperties(map2, binaryContentMap, properties, { addContentTypeOverride });
        const packageParts = xmlifyPackageParts(file, void 0);
        if (hasMedia || contentTypeOverrides.length > 0) {
          const contentTypesJson = map2.get("[Content_Types].xml");
          if (!contentTypesJson) throw new Error("Could not find content types file");
          if (hasMedia) {
            appendContentType(contentTypesJson, "image/png", "png");
            appendContentType(contentTypesJson, "image/jpeg", "jpeg");
            appendContentType(contentTypesJson, "image/jpeg", "jpg");
            appendContentType(contentTypesJson, "image/bmp", "bmp");
            appendContentType(contentTypesJson, "image/gif", "gif");
            appendContentType(contentTypesJson, "image/svg+xml", "svg");
          }
          for (const { contentType, partName } of contentTypeOverrides) appendContentTypeOverride(contentTypesJson, contentType, partName);
        }
        return zipOutput(zipFiles([
          ...[...map2].map(([key, value]) => [key, stringifyElement(value)]),
          ...binaryContentMap,
          ...file.Media.Array.map(({ data: media, fileName }) => [`word/media/${fileName}`, media]),
          ...packageParts.map(({ path, data: partData }) => [path, partData])
        ]), outputType, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      });
      return function patchDocument2(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    isSearched = (path) => path.startsWith("word/") && /\.(xml|rels)$/.test(path) && !path.endsWith(".xml.rels");
    patchDetector = function() {
      var _ref = _asyncToGenerator(function* ({ data, placeholderDelimiters = {
        start: "{{",
        end: "}}"
      }, trimPlaceholders: trimPlaceholders2 = false }) {
        checkPlaceholderDelimiters(placeholderDelimiters);
        const pattern = placeholderPattern(placeholderDelimiters);
        const zipContent = yield loadZip(data, isSearched);
        const patches = /* @__PURE__ */ new Set();
        for (const [, value] of zipContent) {
          const json = toJson(decodeUtf8(value));
          [...traverse(json).map((p) => p.text), ...findDrawings(json).flatMap(({ properties }) => altTextOf(properties))].flatMap((text2) => {
            var _text$match;
            return (_text$match = text2.match(pattern)) !== null && _text$match !== void 0 ? _text$match : [];
          }).map((patch) => trimPlaceholders2 ? patch.trim() : patch).filter((patch) => patch !== "").forEach((patch) => patches.add(patch));
        }
        return Array.from(patches);
      });
      return function patchDetector2(_x) {
        return _ref.apply(this, arguments);
      };
    }();
    escapeRegExp = (text2) => text2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    placeholderPattern = ({ start, end }) => new RegExp(`(?<=${escapeRegExp(start)})(?:(?!${escapeRegExp(start)}).)+?(?=${escapeRegExp(end)})`, "gs");
  }
});

// src/image.ts
var image_exports = {};
__export(image_exports, {
  fitSize: () => fitSize,
  imageSize: () => imageSize,
  imageType: () => imageType,
  loadImage: () => loadImage
});
function imageSize(bytes) {
  if (bytes.length > 24 && bytes[0] === 137 && bytes[1] === 80) {
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return { width: v.getUint32(16), height: v.getUint32(20) };
  }
  if (bytes.length > 10 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70) {
    return { width: bytes[6] | bytes[7] << 8, height: bytes[8] | bytes[9] << 8 };
  }
  if (bytes.length > 4 && bytes[0] === 255 && bytes[1] === 216) {
    return jpegSize(bytes);
  }
  return null;
}
function jpegSize(b) {
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 255) {
      i++;
      continue;
    }
    const marker = b[i + 1];
    const len = b[i + 2] << 8 | b[i + 3];
    if (marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204) {
      return { height: b[i + 5] << 8 | b[i + 6], width: b[i + 7] << 8 | b[i + 8] };
    }
    i += 2 + len;
  }
  return null;
}
function imageType(bytes) {
  if (bytes[0] === 137 && bytes[1] === 80) return "png";
  if (bytes[0] === 71 && bytes[1] === 73) return "gif";
  if (bytes[0] === 66 && bytes[1] === 77) return "bmp";
  return "jpg";
}
function fitSize(node, natural) {
  const base2 = natural ?? { width: MAX_WIDTH_PX, height: 320 };
  let width = base2.width;
  let height = base2.height;
  if (node.width && node.height) {
    width = node.width;
    height = node.height;
  } else if (node.width) {
    width = node.width;
    height = Math.round(node.width * base2.height / base2.width);
  } else if (node.height) {
    height = node.height;
    width = Math.round(node.height * base2.width / base2.height);
  }
  if (width > MAX_WIDTH_PX) {
    const ratio = MAX_WIDTH_PX / width;
    width = MAX_WIDTH_PX;
    height = Math.max(1, Math.round(height * ratio));
  }
  return { width: Math.max(1, Math.round(width)), height: Math.max(1, Math.round(height)) };
}
async function loadImage(node, readFile) {
  try {
    const bytes = await readFile(node.src);
    const size = fitSize(node, imageSize(bytes));
    return new ImageRun({
      type: imageType(bytes),
      data: bytes,
      transformation: { width: size.width, height: size.height }
    });
  } catch {
    return null;
  }
}
var MAX_WIDTH_PX;
var init_image = __esm({
  "src/image.ts"() {
    "use strict";
    init_dist();
    MAX_WIDTH_PX = 624;
  }
});

// src/plugin.ts
var plugin_exports = {};
__export(plugin_exports, {
  default: () => markdownToDocxPlugin,
  markdownToDocx: () => markdownToDocx
});
module.exports = __toCommonJS(plugin_exports);

// node_modules/markdown-it/lib/common/utils.mjs
var utils_exports = {};
__export(utils_exports, {
  arrayReplaceAt: () => arrayReplaceAt,
  assign: () => assign,
  escapeHtml: () => escapeHtml,
  escapeRE: () => escapeRE,
  fromCodePoint: () => fromCodePoint2,
  has: () => has,
  isMdAsciiPunct: () => isMdAsciiPunct,
  isPunctChar: () => isPunctChar,
  isSpace: () => isSpace,
  isString: () => isString,
  isValidEntityCode: () => isValidEntityCode,
  isWhiteSpace: () => isWhiteSpace,
  lib: () => lib,
  normalizeReference: () => normalizeReference,
  unescapeAll: () => unescapeAll,
  unescapeMd: () => unescapeMd
});

// node_modules/mdurl/index.mjs
var mdurl_exports = {};
__export(mdurl_exports, {
  decode: () => decode_default,
  encode: () => encode_default,
  format: () => format,
  parse: () => parse_default
});

// node_modules/mdurl/lib/decode.mjs
var decodeCache = {};
function getDecodeCache(exclude) {
  let cache = decodeCache[exclude];
  if (cache) {
    return cache;
  }
  cache = decodeCache[exclude] = [];
  for (let i = 0; i < 128; i++) {
    const ch = String.fromCharCode(i);
    cache.push(ch);
  }
  for (let i = 0; i < exclude.length; i++) {
    const ch = exclude.charCodeAt(i);
    cache[ch] = "%" + ("0" + ch.toString(16).toUpperCase()).slice(-2);
  }
  return cache;
}
function decode(string, exclude) {
  if (typeof exclude !== "string") {
    exclude = decode.defaultChars;
  }
  const cache = getDecodeCache(exclude);
  return string.replace(/(%[a-f0-9]{2})+/gi, function(seq) {
    let result = "";
    for (let i = 0, l = seq.length; i < l; i += 3) {
      const b1 = parseInt(seq.slice(i + 1, i + 3), 16);
      if (b1 < 128) {
        result += cache[b1];
        continue;
      }
      if ((b1 & 224) === 192 && i + 3 < l) {
        const b22 = parseInt(seq.slice(i + 4, i + 6), 16);
        if ((b22 & 192) === 128) {
          const chr = b1 << 6 & 1984 | b22 & 63;
          if (chr < 128) {
            result += "\uFFFD\uFFFD";
          } else {
            result += String.fromCharCode(chr);
          }
          i += 3;
          continue;
        }
      }
      if ((b1 & 240) === 224 && i + 6 < l) {
        const b22 = parseInt(seq.slice(i + 4, i + 6), 16);
        const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
        if ((b22 & 192) === 128 && (b3 & 192) === 128) {
          const chr = b1 << 12 & 61440 | b22 << 6 & 4032 | b3 & 63;
          if (chr < 2048 || chr >= 55296 && chr <= 57343) {
            result += "\uFFFD\uFFFD\uFFFD";
          } else {
            result += String.fromCharCode(chr);
          }
          i += 6;
          continue;
        }
      }
      if ((b1 & 248) === 240 && i + 9 < l) {
        const b22 = parseInt(seq.slice(i + 4, i + 6), 16);
        const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
        const b42 = parseInt(seq.slice(i + 10, i + 12), 16);
        if ((b22 & 192) === 128 && (b3 & 192) === 128 && (b42 & 192) === 128) {
          let chr = b1 << 18 & 1835008 | b22 << 12 & 258048 | b3 << 6 & 4032 | b42 & 63;
          if (chr < 65536 || chr > 1114111) {
            result += "\uFFFD\uFFFD\uFFFD\uFFFD";
          } else {
            chr -= 65536;
            result += String.fromCharCode(55296 + (chr >> 10), 56320 + (chr & 1023));
          }
          i += 9;
          continue;
        }
      }
      result += "\uFFFD";
    }
    return result;
  });
}
decode.defaultChars = ";/?:@&=+$,#";
decode.componentChars = "";
var decode_default = decode;

// node_modules/mdurl/lib/encode.mjs
var encodeCache = {};
function getEncodeCache(exclude) {
  let cache = encodeCache[exclude];
  if (cache) {
    return cache;
  }
  cache = encodeCache[exclude] = [];
  for (let i = 0; i < 128; i++) {
    const ch = String.fromCharCode(i);
    if (/^[0-9a-z]$/i.test(ch)) {
      cache.push(ch);
    } else {
      cache.push("%" + ("0" + i.toString(16).toUpperCase()).slice(-2));
    }
  }
  for (let i = 0; i < exclude.length; i++) {
    cache[exclude.charCodeAt(i)] = exclude[i];
  }
  return cache;
}
function encode(string, exclude, keepEscaped) {
  if (typeof exclude !== "string") {
    keepEscaped = exclude;
    exclude = encode.defaultChars;
  }
  if (typeof keepEscaped === "undefined") {
    keepEscaped = true;
  }
  const cache = getEncodeCache(exclude);
  let result = "";
  for (let i = 0, l = string.length; i < l; i++) {
    const code2 = string.charCodeAt(i);
    if (keepEscaped && code2 === 37 && i + 2 < l) {
      if (/^[0-9a-f]{2}$/i.test(string.slice(i + 1, i + 3))) {
        result += string.slice(i, i + 3);
        i += 2;
        continue;
      }
    }
    if (code2 < 128) {
      result += cache[code2];
      continue;
    }
    if (code2 >= 55296 && code2 <= 57343) {
      if (code2 >= 55296 && code2 <= 56319 && i + 1 < l) {
        const nextCode = string.charCodeAt(i + 1);
        if (nextCode >= 56320 && nextCode <= 57343) {
          result += encodeURIComponent(string[i] + string[i + 1]);
          i++;
          continue;
        }
      }
      result += "%EF%BF%BD";
      continue;
    }
    result += encodeURIComponent(string[i]);
  }
  return result;
}
encode.defaultChars = ";/?:@&=+$,-_.!~*'()#";
encode.componentChars = "-_.!~*'()";
var encode_default = encode;

// node_modules/mdurl/lib/format.mjs
function format(url) {
  let result = "";
  result += url.protocol || "";
  result += url.slashes ? "//" : "";
  result += url.auth ? url.auth + "@" : "";
  if (url.hostname && url.hostname.indexOf(":") !== -1) {
    result += "[" + url.hostname + "]";
  } else {
    result += url.hostname || "";
  }
  result += url.port ? ":" + url.port : "";
  result += url.pathname || "";
  result += url.search || "";
  result += url.hash || "";
  return result;
}

// node_modules/mdurl/lib/parse.mjs
function Url() {
  this.protocol = null;
  this.slashes = null;
  this.auth = null;
  this.port = null;
  this.hostname = null;
  this.hash = null;
  this.search = null;
  this.pathname = null;
}
var protocolPattern = /^([a-z0-9.+-]+:)/i;
var portPattern = /:[0-9]*$/;
var simplePathPattern = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/;
var delims = ["<", ">", '"', "`", " ", "\r", "\n", "	"];
var unwise = ["{", "}", "|", "\\", "^", "`"].concat(delims);
var autoEscape = ["'"].concat(unwise);
var nonHostChars = ["%", "/", "?", ";", "#"].concat(autoEscape);
var hostEndingChars = ["/", "?", "#"];
var hostnameMaxLen = 255;
var hostnamePartPattern = /^[+a-z0-9A-Z_-]{0,63}$/;
var hostnamePartStart = /^([+a-z0-9A-Z_-]{0,63})(.*)$/;
var hostlessProtocol = {
  javascript: true,
  "javascript:": true
};
var slashedProtocol = {
  http: true,
  https: true,
  ftp: true,
  gopher: true,
  file: true,
  "http:": true,
  "https:": true,
  "ftp:": true,
  "gopher:": true,
  "file:": true
};
function urlParse(url, slashesDenoteHost) {
  if (url && url instanceof Url) return url;
  const u = new Url();
  u.parse(url, slashesDenoteHost);
  return u;
}
Url.prototype.parse = function(url, slashesDenoteHost) {
  let lowerProto, hec, slashes;
  let rest = url;
  rest = rest.trim();
  if (!slashesDenoteHost && url.split("#").length === 1) {
    const simplePath = simplePathPattern.exec(rest);
    if (simplePath) {
      this.pathname = simplePath[1];
      if (simplePath[2]) {
        this.search = simplePath[2];
      }
      return this;
    }
  }
  let proto = protocolPattern.exec(rest);
  if (proto) {
    proto = proto[0];
    lowerProto = proto.toLowerCase();
    this.protocol = proto;
    rest = rest.substr(proto.length);
  }
  if (slashesDenoteHost || proto || rest.match(/^\/\/[^@\/]+@[^@\/]+/)) {
    slashes = rest.substr(0, 2) === "//";
    if (slashes && !(proto && hostlessProtocol[proto])) {
      rest = rest.substr(2);
      this.slashes = true;
    }
  }
  if (!hostlessProtocol[proto] && (slashes || proto && !slashedProtocol[proto])) {
    let hostEnd = -1;
    for (let i = 0; i < hostEndingChars.length; i++) {
      hec = rest.indexOf(hostEndingChars[i]);
      if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
        hostEnd = hec;
      }
    }
    let auth, atSign;
    if (hostEnd === -1) {
      atSign = rest.lastIndexOf("@");
    } else {
      atSign = rest.lastIndexOf("@", hostEnd);
    }
    if (atSign !== -1) {
      auth = rest.slice(0, atSign);
      rest = rest.slice(atSign + 1);
      this.auth = auth;
    }
    hostEnd = -1;
    for (let i = 0; i < nonHostChars.length; i++) {
      hec = rest.indexOf(nonHostChars[i]);
      if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
        hostEnd = hec;
      }
    }
    if (hostEnd === -1) {
      hostEnd = rest.length;
    }
    if (rest[hostEnd - 1] === ":") {
      hostEnd--;
    }
    const host2 = rest.slice(0, hostEnd);
    rest = rest.slice(hostEnd);
    this.parseHost(host2);
    this.hostname = this.hostname || "";
    const ipv6Hostname = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
    if (!ipv6Hostname) {
      const hostparts = this.hostname.split(/\./);
      for (let i = 0, l = hostparts.length; i < l; i++) {
        const part = hostparts[i];
        if (!part) {
          continue;
        }
        if (!part.match(hostnamePartPattern)) {
          let newpart = "";
          for (let j = 0, k = part.length; j < k; j++) {
            if (part.charCodeAt(j) > 127) {
              newpart += "x";
            } else {
              newpart += part[j];
            }
          }
          if (!newpart.match(hostnamePartPattern)) {
            const validParts = hostparts.slice(0, i);
            const notHost = hostparts.slice(i + 1);
            const bit = part.match(hostnamePartStart);
            if (bit) {
              validParts.push(bit[1]);
              notHost.unshift(bit[2]);
            }
            if (notHost.length) {
              rest = notHost.join(".") + rest;
            }
            this.hostname = validParts.join(".");
            break;
          }
        }
      }
    }
    if (this.hostname.length > hostnameMaxLen) {
      this.hostname = "";
    }
    if (ipv6Hostname) {
      this.hostname = this.hostname.substr(1, this.hostname.length - 2);
    }
  }
  const hash = rest.indexOf("#");
  if (hash !== -1) {
    this.hash = rest.substr(hash);
    rest = rest.slice(0, hash);
  }
  const qm = rest.indexOf("?");
  if (qm !== -1) {
    this.search = rest.substr(qm);
    rest = rest.slice(0, qm);
  }
  if (rest) {
    this.pathname = rest;
  }
  if (slashedProtocol[lowerProto] && this.hostname && !this.pathname) {
    this.pathname = "";
  }
  return this;
};
Url.prototype.parseHost = function(host2) {
  let port = portPattern.exec(host2);
  if (port) {
    port = port[0];
    if (port !== ":") {
      this.port = port.substr(1);
    }
    host2 = host2.substr(0, host2.length - port.length);
  }
  if (host2) {
    this.hostname = host2;
  }
};
var parse_default = urlParse;

// node_modules/uc.micro/index.mjs
var uc_exports = {};
__export(uc_exports, {
  Any: () => regex_default,
  Cc: () => regex_default2,
  Cf: () => regex_default3,
  P: () => regex_default4,
  S: () => regex_default5,
  Z: () => regex_default6
});

// node_modules/uc.micro/properties/Any/regex.mjs
var regex_default = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;

// node_modules/uc.micro/categories/Cc/regex.mjs
var regex_default2 = /[\0-\x1F\x7F-\x9F]/;

// node_modules/uc.micro/categories/Cf/regex.mjs
var regex_default3 = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;

// node_modules/uc.micro/categories/P/regex.mjs
var regex_default4 = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;

// node_modules/uc.micro/categories/S/regex.mjs
var regex_default5 = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/;

// node_modules/uc.micro/categories/Z/regex.mjs
var regex_default6 = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;

// node_modules/entities/lib/esm/generated/decode-data-html.js
var decode_data_html_default = new Uint16Array(
  // prettier-ignore
  '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map((c) => c.charCodeAt(0))
);

// node_modules/entities/lib/esm/generated/decode-data-xml.js
var decode_data_xml_default = new Uint16Array(
  // prettier-ignore
  "\u0200aglq	\x1B\u026D\0\0p;\u4026os;\u4027t;\u403Et;\u403Cuot;\u4022".split("").map((c) => c.charCodeAt(0))
);

// node_modules/entities/lib/esm/decode_codepoint.js
var _a;
var decodeMap = /* @__PURE__ */ new Map([
  [0, 65533],
  // C1 Unicode control character reference replacements
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]);
var fromCodePoint = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, node/no-unsupported-features/es-builtins
  (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
    let output = "";
    if (codePoint > 65535) {
      codePoint -= 65536;
      output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
      codePoint = 56320 | codePoint & 1023;
    }
    output += String.fromCharCode(codePoint);
    return output;
  }
);
function replaceCodePoint(codePoint) {
  var _a3;
  if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
    return 65533;
  }
  return (_a3 = decodeMap.get(codePoint)) !== null && _a3 !== void 0 ? _a3 : codePoint;
}

// node_modules/entities/lib/esm/decode.js
var CharCodes;
(function(CharCodes2) {
  CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
  CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
  CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
  CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
  CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
  CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
  CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
  CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
  CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
  CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
  CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
  CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
})(CharCodes || (CharCodes = {}));
var TO_LOWER_BIT = 32;
var BinTrieFlags;
(function(BinTrieFlags2) {
  BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
  BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
  BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
})(BinTrieFlags || (BinTrieFlags = {}));
function isNumber(code2) {
  return code2 >= CharCodes.ZERO && code2 <= CharCodes.NINE;
}
function isHexadecimalCharacter(code2) {
  return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_F || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_F;
}
function isAsciiAlphaNumeric(code2) {
  return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_Z || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_Z || isNumber(code2);
}
function isEntityInAttributeInvalidEnd(code2) {
  return code2 === CharCodes.EQUALS || isAsciiAlphaNumeric(code2);
}
var EntityDecoderState;
(function(EntityDecoderState2) {
  EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
  EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
  EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
  EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
  EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
})(EntityDecoderState || (EntityDecoderState = {}));
var DecodingMode;
(function(DecodingMode2) {
  DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
  DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
  DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
})(DecodingMode || (DecodingMode = {}));
var EntityDecoder = class {
  constructor(decodeTree, emitCodePoint, errors2) {
    this.decodeTree = decodeTree;
    this.emitCodePoint = emitCodePoint;
    this.errors = errors2;
    this.state = EntityDecoderState.EntityStart;
    this.consumed = 1;
    this.result = 0;
    this.treeIndex = 0;
    this.excess = 1;
    this.decodeMode = DecodingMode.Strict;
  }
  /** Resets the instance to make it reusable. */
  startEntity(decodeMode) {
    this.decodeMode = decodeMode;
    this.state = EntityDecoderState.EntityStart;
    this.result = 0;
    this.treeIndex = 0;
    this.excess = 1;
    this.consumed = 1;
  }
  /**
   * Write an entity to the decoder. This can be called multiple times with partial entities.
   * If the entity is incomplete, the decoder will return -1.
   *
   * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
   * entity is incomplete, and resume when the next string is written.
   *
   * @param string The string containing the entity (or a continuation of the entity).
   * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  write(str, offset) {
    switch (this.state) {
      case EntityDecoderState.EntityStart: {
        if (str.charCodeAt(offset) === CharCodes.NUM) {
          this.state = EntityDecoderState.NumericStart;
          this.consumed += 1;
          return this.stateNumericStart(str, offset + 1);
        }
        this.state = EntityDecoderState.NamedEntity;
        return this.stateNamedEntity(str, offset);
      }
      case EntityDecoderState.NumericStart: {
        return this.stateNumericStart(str, offset);
      }
      case EntityDecoderState.NumericDecimal: {
        return this.stateNumericDecimal(str, offset);
      }
      case EntityDecoderState.NumericHex: {
        return this.stateNumericHex(str, offset);
      }
      case EntityDecoderState.NamedEntity: {
        return this.stateNamedEntity(str, offset);
      }
    }
  }
  /**
   * Switches between the numeric decimal and hexadecimal states.
   *
   * Equivalent to the `Numeric character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericStart(str, offset) {
    if (offset >= str.length) {
      return -1;
    }
    if ((str.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
      this.state = EntityDecoderState.NumericHex;
      this.consumed += 1;
      return this.stateNumericHex(str, offset + 1);
    }
    this.state = EntityDecoderState.NumericDecimal;
    return this.stateNumericDecimal(str, offset);
  }
  addToNumericResult(str, start, end, base2) {
    if (start !== end) {
      const digitCount = end - start;
      this.result = this.result * Math.pow(base2, digitCount) + parseInt(str.substr(start, digitCount), base2);
      this.consumed += digitCount;
    }
  }
  /**
   * Parses a hexadecimal numeric entity.
   *
   * Equivalent to the `Hexademical character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericHex(str, offset) {
    const startIdx = offset;
    while (offset < str.length) {
      const char = str.charCodeAt(offset);
      if (isNumber(char) || isHexadecimalCharacter(char)) {
        offset += 1;
      } else {
        this.addToNumericResult(str, startIdx, offset, 16);
        return this.emitNumericEntity(char, 3);
      }
    }
    this.addToNumericResult(str, startIdx, offset, 16);
    return -1;
  }
  /**
   * Parses a decimal numeric entity.
   *
   * Equivalent to the `Decimal character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericDecimal(str, offset) {
    const startIdx = offset;
    while (offset < str.length) {
      const char = str.charCodeAt(offset);
      if (isNumber(char)) {
        offset += 1;
      } else {
        this.addToNumericResult(str, startIdx, offset, 10);
        return this.emitNumericEntity(char, 2);
      }
    }
    this.addToNumericResult(str, startIdx, offset, 10);
    return -1;
  }
  /**
   * Validate and emit a numeric entity.
   *
   * Implements the logic from the `Hexademical character reference start
   * state` and `Numeric character reference end state` in the HTML spec.
   *
   * @param lastCp The last code point of the entity. Used to see if the
   *               entity was terminated with a semicolon.
   * @param expectedLength The minimum number of characters that should be
   *                       consumed. Used to validate that at least one digit
   *                       was consumed.
   * @returns The number of characters that were consumed.
   */
  emitNumericEntity(lastCp, expectedLength) {
    var _a3;
    if (this.consumed <= expectedLength) {
      (_a3 = this.errors) === null || _a3 === void 0 ? void 0 : _a3.absenceOfDigitsInNumericCharacterReference(this.consumed);
      return 0;
    }
    if (lastCp === CharCodes.SEMI) {
      this.consumed += 1;
    } else if (this.decodeMode === DecodingMode.Strict) {
      return 0;
    }
    this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
    if (this.errors) {
      if (lastCp !== CharCodes.SEMI) {
        this.errors.missingSemicolonAfterCharacterReference();
      }
      this.errors.validateNumericCharacterReference(this.result);
    }
    return this.consumed;
  }
  /**
   * Parses a named entity.
   *
   * Equivalent to the `Named character reference state` in the HTML spec.
   *
   * @param str The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNamedEntity(str, offset) {
    const { decodeTree } = this;
    let current = decodeTree[this.treeIndex];
    let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
    for (; offset < str.length; offset++, this.excess++) {
      const char = str.charCodeAt(offset);
      this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
      if (this.treeIndex < 0) {
        return this.result === 0 || // If we are parsing an attribute
        this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
        (valueLength === 0 || // And there should be no invalid characters.
        isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
      }
      current = decodeTree[this.treeIndex];
      valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      if (valueLength !== 0) {
        if (char === CharCodes.SEMI) {
          return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
        }
        if (this.decodeMode !== DecodingMode.Strict) {
          this.result = this.treeIndex;
          this.consumed += this.excess;
          this.excess = 0;
        }
      }
    }
    return -1;
  }
  /**
   * Emit a named entity that was not terminated with a semicolon.
   *
   * @returns The number of characters consumed.
   */
  emitNotTerminatedNamedEntity() {
    var _a3;
    const { result, decodeTree } = this;
    const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
    this.emitNamedEntityData(result, valueLength, this.consumed);
    (_a3 = this.errors) === null || _a3 === void 0 ? void 0 : _a3.missingSemicolonAfterCharacterReference();
    return this.consumed;
  }
  /**
   * Emit a named entity.
   *
   * @param result The index of the entity in the decode tree.
   * @param valueLength The number of bytes in the entity.
   * @param consumed The number of characters consumed.
   *
   * @returns The number of characters consumed.
   */
  emitNamedEntityData(result, valueLength, consumed) {
    const { decodeTree } = this;
    this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
    if (valueLength === 3) {
      this.emitCodePoint(decodeTree[result + 2], consumed);
    }
    return consumed;
  }
  /**
   * Signal to the parser that the end of the input was reached.
   *
   * Remaining data will be emitted and relevant errors will be produced.
   *
   * @returns The number of characters consumed.
   */
  end() {
    var _a3;
    switch (this.state) {
      case EntityDecoderState.NamedEntity: {
        return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      }
      // Otherwise, emit a numeric entity if we have one.
      case EntityDecoderState.NumericDecimal: {
        return this.emitNumericEntity(0, 2);
      }
      case EntityDecoderState.NumericHex: {
        return this.emitNumericEntity(0, 3);
      }
      case EntityDecoderState.NumericStart: {
        (_a3 = this.errors) === null || _a3 === void 0 ? void 0 : _a3.absenceOfDigitsInNumericCharacterReference(this.consumed);
        return 0;
      }
      case EntityDecoderState.EntityStart: {
        return 0;
      }
    }
  }
};
function getDecoder(decodeTree) {
  let ret = "";
  const decoder = new EntityDecoder(decodeTree, (str) => ret += fromCodePoint(str));
  return function decodeWithTrie(str, decodeMode) {
    let lastIndex = 0;
    let offset = 0;
    while ((offset = str.indexOf("&", offset)) >= 0) {
      ret += str.slice(lastIndex, offset);
      decoder.startEntity(decodeMode);
      const len = decoder.write(
        str,
        // Skip the "&"
        offset + 1
      );
      if (len < 0) {
        lastIndex = offset + decoder.end();
        break;
      }
      lastIndex = offset + len;
      offset = len === 0 ? lastIndex + 1 : lastIndex;
    }
    const result = ret + str.slice(lastIndex);
    ret = "";
    return result;
  };
}
function determineBranch(decodeTree, current, nodeIdx, char) {
  const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
  const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
  if (branchCount === 0) {
    return jumpOffset !== 0 && char === jumpOffset ? nodeIdx : -1;
  }
  if (jumpOffset) {
    const value = char - jumpOffset;
    return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIdx + value] - 1;
  }
  let lo = nodeIdx;
  let hi = lo + branchCount - 1;
  while (lo <= hi) {
    const mid = lo + hi >>> 1;
    const midVal = decodeTree[mid];
    if (midVal < char) {
      lo = mid + 1;
    } else if (midVal > char) {
      hi = mid - 1;
    } else {
      return decodeTree[mid + branchCount];
    }
  }
  return -1;
}
var htmlDecoder = getDecoder(decode_data_html_default);
var xmlDecoder = getDecoder(decode_data_xml_default);
function decodeHTML(str, mode = DecodingMode.Legacy) {
  return htmlDecoder(str, mode);
}

// node_modules/entities/lib/esm/generated/encode-html.js
function restoreDiff(arr) {
  for (let i = 1; i < arr.length; i++) {
    arr[i][0] += arr[i - 1][0] + 1;
  }
  return arr;
}
var encode_html_default = new Map(/* @__PURE__ */ restoreDiff([[9, "&Tab;"], [0, "&NewLine;"], [22, "&excl;"], [0, "&quot;"], [0, "&num;"], [0, "&dollar;"], [0, "&percnt;"], [0, "&amp;"], [0, "&apos;"], [0, "&lpar;"], [0, "&rpar;"], [0, "&ast;"], [0, "&plus;"], [0, "&comma;"], [1, "&period;"], [0, "&sol;"], [10, "&colon;"], [0, "&semi;"], [0, { v: "&lt;", n: 8402, o: "&nvlt;" }], [0, { v: "&equals;", n: 8421, o: "&bne;" }], [0, { v: "&gt;", n: 8402, o: "&nvgt;" }], [0, "&quest;"], [0, "&commat;"], [26, "&lbrack;"], [0, "&bsol;"], [0, "&rbrack;"], [0, "&Hat;"], [0, "&lowbar;"], [0, "&DiacriticalGrave;"], [5, { n: 106, o: "&fjlig;" }], [20, "&lbrace;"], [0, "&verbar;"], [0, "&rbrace;"], [34, "&nbsp;"], [0, "&iexcl;"], [0, "&cent;"], [0, "&pound;"], [0, "&curren;"], [0, "&yen;"], [0, "&brvbar;"], [0, "&sect;"], [0, "&die;"], [0, "&copy;"], [0, "&ordf;"], [0, "&laquo;"], [0, "&not;"], [0, "&shy;"], [0, "&circledR;"], [0, "&macr;"], [0, "&deg;"], [0, "&PlusMinus;"], [0, "&sup2;"], [0, "&sup3;"], [0, "&acute;"], [0, "&micro;"], [0, "&para;"], [0, "&centerdot;"], [0, "&cedil;"], [0, "&sup1;"], [0, "&ordm;"], [0, "&raquo;"], [0, "&frac14;"], [0, "&frac12;"], [0, "&frac34;"], [0, "&iquest;"], [0, "&Agrave;"], [0, "&Aacute;"], [0, "&Acirc;"], [0, "&Atilde;"], [0, "&Auml;"], [0, "&angst;"], [0, "&AElig;"], [0, "&Ccedil;"], [0, "&Egrave;"], [0, "&Eacute;"], [0, "&Ecirc;"], [0, "&Euml;"], [0, "&Igrave;"], [0, "&Iacute;"], [0, "&Icirc;"], [0, "&Iuml;"], [0, "&ETH;"], [0, "&Ntilde;"], [0, "&Ograve;"], [0, "&Oacute;"], [0, "&Ocirc;"], [0, "&Otilde;"], [0, "&Ouml;"], [0, "&times;"], [0, "&Oslash;"], [0, "&Ugrave;"], [0, "&Uacute;"], [0, "&Ucirc;"], [0, "&Uuml;"], [0, "&Yacute;"], [0, "&THORN;"], [0, "&szlig;"], [0, "&agrave;"], [0, "&aacute;"], [0, "&acirc;"], [0, "&atilde;"], [0, "&auml;"], [0, "&aring;"], [0, "&aelig;"], [0, "&ccedil;"], [0, "&egrave;"], [0, "&eacute;"], [0, "&ecirc;"], [0, "&euml;"], [0, "&igrave;"], [0, "&iacute;"], [0, "&icirc;"], [0, "&iuml;"], [0, "&eth;"], [0, "&ntilde;"], [0, "&ograve;"], [0, "&oacute;"], [0, "&ocirc;"], [0, "&otilde;"], [0, "&ouml;"], [0, "&div;"], [0, "&oslash;"], [0, "&ugrave;"], [0, "&uacute;"], [0, "&ucirc;"], [0, "&uuml;"], [0, "&yacute;"], [0, "&thorn;"], [0, "&yuml;"], [0, "&Amacr;"], [0, "&amacr;"], [0, "&Abreve;"], [0, "&abreve;"], [0, "&Aogon;"], [0, "&aogon;"], [0, "&Cacute;"], [0, "&cacute;"], [0, "&Ccirc;"], [0, "&ccirc;"], [0, "&Cdot;"], [0, "&cdot;"], [0, "&Ccaron;"], [0, "&ccaron;"], [0, "&Dcaron;"], [0, "&dcaron;"], [0, "&Dstrok;"], [0, "&dstrok;"], [0, "&Emacr;"], [0, "&emacr;"], [2, "&Edot;"], [0, "&edot;"], [0, "&Eogon;"], [0, "&eogon;"], [0, "&Ecaron;"], [0, "&ecaron;"], [0, "&Gcirc;"], [0, "&gcirc;"], [0, "&Gbreve;"], [0, "&gbreve;"], [0, "&Gdot;"], [0, "&gdot;"], [0, "&Gcedil;"], [1, "&Hcirc;"], [0, "&hcirc;"], [0, "&Hstrok;"], [0, "&hstrok;"], [0, "&Itilde;"], [0, "&itilde;"], [0, "&Imacr;"], [0, "&imacr;"], [2, "&Iogon;"], [0, "&iogon;"], [0, "&Idot;"], [0, "&imath;"], [0, "&IJlig;"], [0, "&ijlig;"], [0, "&Jcirc;"], [0, "&jcirc;"], [0, "&Kcedil;"], [0, "&kcedil;"], [0, "&kgreen;"], [0, "&Lacute;"], [0, "&lacute;"], [0, "&Lcedil;"], [0, "&lcedil;"], [0, "&Lcaron;"], [0, "&lcaron;"], [0, "&Lmidot;"], [0, "&lmidot;"], [0, "&Lstrok;"], [0, "&lstrok;"], [0, "&Nacute;"], [0, "&nacute;"], [0, "&Ncedil;"], [0, "&ncedil;"], [0, "&Ncaron;"], [0, "&ncaron;"], [0, "&napos;"], [0, "&ENG;"], [0, "&eng;"], [0, "&Omacr;"], [0, "&omacr;"], [2, "&Odblac;"], [0, "&odblac;"], [0, "&OElig;"], [0, "&oelig;"], [0, "&Racute;"], [0, "&racute;"], [0, "&Rcedil;"], [0, "&rcedil;"], [0, "&Rcaron;"], [0, "&rcaron;"], [0, "&Sacute;"], [0, "&sacute;"], [0, "&Scirc;"], [0, "&scirc;"], [0, "&Scedil;"], [0, "&scedil;"], [0, "&Scaron;"], [0, "&scaron;"], [0, "&Tcedil;"], [0, "&tcedil;"], [0, "&Tcaron;"], [0, "&tcaron;"], [0, "&Tstrok;"], [0, "&tstrok;"], [0, "&Utilde;"], [0, "&utilde;"], [0, "&Umacr;"], [0, "&umacr;"], [0, "&Ubreve;"], [0, "&ubreve;"], [0, "&Uring;"], [0, "&uring;"], [0, "&Udblac;"], [0, "&udblac;"], [0, "&Uogon;"], [0, "&uogon;"], [0, "&Wcirc;"], [0, "&wcirc;"], [0, "&Ycirc;"], [0, "&ycirc;"], [0, "&Yuml;"], [0, "&Zacute;"], [0, "&zacute;"], [0, "&Zdot;"], [0, "&zdot;"], [0, "&Zcaron;"], [0, "&zcaron;"], [19, "&fnof;"], [34, "&imped;"], [63, "&gacute;"], [65, "&jmath;"], [142, "&circ;"], [0, "&caron;"], [16, "&breve;"], [0, "&DiacriticalDot;"], [0, "&ring;"], [0, "&ogon;"], [0, "&DiacriticalTilde;"], [0, "&dblac;"], [51, "&DownBreve;"], [127, "&Alpha;"], [0, "&Beta;"], [0, "&Gamma;"], [0, "&Delta;"], [0, "&Epsilon;"], [0, "&Zeta;"], [0, "&Eta;"], [0, "&Theta;"], [0, "&Iota;"], [0, "&Kappa;"], [0, "&Lambda;"], [0, "&Mu;"], [0, "&Nu;"], [0, "&Xi;"], [0, "&Omicron;"], [0, "&Pi;"], [0, "&Rho;"], [1, "&Sigma;"], [0, "&Tau;"], [0, "&Upsilon;"], [0, "&Phi;"], [0, "&Chi;"], [0, "&Psi;"], [0, "&ohm;"], [7, "&alpha;"], [0, "&beta;"], [0, "&gamma;"], [0, "&delta;"], [0, "&epsi;"], [0, "&zeta;"], [0, "&eta;"], [0, "&theta;"], [0, "&iota;"], [0, "&kappa;"], [0, "&lambda;"], [0, "&mu;"], [0, "&nu;"], [0, "&xi;"], [0, "&omicron;"], [0, "&pi;"], [0, "&rho;"], [0, "&sigmaf;"], [0, "&sigma;"], [0, "&tau;"], [0, "&upsi;"], [0, "&phi;"], [0, "&chi;"], [0, "&psi;"], [0, "&omega;"], [7, "&thetasym;"], [0, "&Upsi;"], [2, "&phiv;"], [0, "&piv;"], [5, "&Gammad;"], [0, "&digamma;"], [18, "&kappav;"], [0, "&rhov;"], [3, "&epsiv;"], [0, "&backepsilon;"], [10, "&IOcy;"], [0, "&DJcy;"], [0, "&GJcy;"], [0, "&Jukcy;"], [0, "&DScy;"], [0, "&Iukcy;"], [0, "&YIcy;"], [0, "&Jsercy;"], [0, "&LJcy;"], [0, "&NJcy;"], [0, "&TSHcy;"], [0, "&KJcy;"], [1, "&Ubrcy;"], [0, "&DZcy;"], [0, "&Acy;"], [0, "&Bcy;"], [0, "&Vcy;"], [0, "&Gcy;"], [0, "&Dcy;"], [0, "&IEcy;"], [0, "&ZHcy;"], [0, "&Zcy;"], [0, "&Icy;"], [0, "&Jcy;"], [0, "&Kcy;"], [0, "&Lcy;"], [0, "&Mcy;"], [0, "&Ncy;"], [0, "&Ocy;"], [0, "&Pcy;"], [0, "&Rcy;"], [0, "&Scy;"], [0, "&Tcy;"], [0, "&Ucy;"], [0, "&Fcy;"], [0, "&KHcy;"], [0, "&TScy;"], [0, "&CHcy;"], [0, "&SHcy;"], [0, "&SHCHcy;"], [0, "&HARDcy;"], [0, "&Ycy;"], [0, "&SOFTcy;"], [0, "&Ecy;"], [0, "&YUcy;"], [0, "&YAcy;"], [0, "&acy;"], [0, "&bcy;"], [0, "&vcy;"], [0, "&gcy;"], [0, "&dcy;"], [0, "&iecy;"], [0, "&zhcy;"], [0, "&zcy;"], [0, "&icy;"], [0, "&jcy;"], [0, "&kcy;"], [0, "&lcy;"], [0, "&mcy;"], [0, "&ncy;"], [0, "&ocy;"], [0, "&pcy;"], [0, "&rcy;"], [0, "&scy;"], [0, "&tcy;"], [0, "&ucy;"], [0, "&fcy;"], [0, "&khcy;"], [0, "&tscy;"], [0, "&chcy;"], [0, "&shcy;"], [0, "&shchcy;"], [0, "&hardcy;"], [0, "&ycy;"], [0, "&softcy;"], [0, "&ecy;"], [0, "&yucy;"], [0, "&yacy;"], [1, "&iocy;"], [0, "&djcy;"], [0, "&gjcy;"], [0, "&jukcy;"], [0, "&dscy;"], [0, "&iukcy;"], [0, "&yicy;"], [0, "&jsercy;"], [0, "&ljcy;"], [0, "&njcy;"], [0, "&tshcy;"], [0, "&kjcy;"], [1, "&ubrcy;"], [0, "&dzcy;"], [7074, "&ensp;"], [0, "&emsp;"], [0, "&emsp13;"], [0, "&emsp14;"], [1, "&numsp;"], [0, "&puncsp;"], [0, "&ThinSpace;"], [0, "&hairsp;"], [0, "&NegativeMediumSpace;"], [0, "&zwnj;"], [0, "&zwj;"], [0, "&lrm;"], [0, "&rlm;"], [0, "&dash;"], [2, "&ndash;"], [0, "&mdash;"], [0, "&horbar;"], [0, "&Verbar;"], [1, "&lsquo;"], [0, "&CloseCurlyQuote;"], [0, "&lsquor;"], [1, "&ldquo;"], [0, "&CloseCurlyDoubleQuote;"], [0, "&bdquo;"], [1, "&dagger;"], [0, "&Dagger;"], [0, "&bull;"], [2, "&nldr;"], [0, "&hellip;"], [9, "&permil;"], [0, "&pertenk;"], [0, "&prime;"], [0, "&Prime;"], [0, "&tprime;"], [0, "&backprime;"], [3, "&lsaquo;"], [0, "&rsaquo;"], [3, "&oline;"], [2, "&caret;"], [1, "&hybull;"], [0, "&frasl;"], [10, "&bsemi;"], [7, "&qprime;"], [7, { v: "&MediumSpace;", n: 8202, o: "&ThickSpace;" }], [0, "&NoBreak;"], [0, "&af;"], [0, "&InvisibleTimes;"], [0, "&ic;"], [72, "&euro;"], [46, "&tdot;"], [0, "&DotDot;"], [37, "&complexes;"], [2, "&incare;"], [4, "&gscr;"], [0, "&hamilt;"], [0, "&Hfr;"], [0, "&Hopf;"], [0, "&planckh;"], [0, "&hbar;"], [0, "&imagline;"], [0, "&Ifr;"], [0, "&lagran;"], [0, "&ell;"], [1, "&naturals;"], [0, "&numero;"], [0, "&copysr;"], [0, "&weierp;"], [0, "&Popf;"], [0, "&Qopf;"], [0, "&realine;"], [0, "&real;"], [0, "&reals;"], [0, "&rx;"], [3, "&trade;"], [1, "&integers;"], [2, "&mho;"], [0, "&zeetrf;"], [0, "&iiota;"], [2, "&bernou;"], [0, "&Cayleys;"], [1, "&escr;"], [0, "&Escr;"], [0, "&Fouriertrf;"], [1, "&Mellintrf;"], [0, "&order;"], [0, "&alefsym;"], [0, "&beth;"], [0, "&gimel;"], [0, "&daleth;"], [12, "&CapitalDifferentialD;"], [0, "&dd;"], [0, "&ee;"], [0, "&ii;"], [10, "&frac13;"], [0, "&frac23;"], [0, "&frac15;"], [0, "&frac25;"], [0, "&frac35;"], [0, "&frac45;"], [0, "&frac16;"], [0, "&frac56;"], [0, "&frac18;"], [0, "&frac38;"], [0, "&frac58;"], [0, "&frac78;"], [49, "&larr;"], [0, "&ShortUpArrow;"], [0, "&rarr;"], [0, "&darr;"], [0, "&harr;"], [0, "&updownarrow;"], [0, "&nwarr;"], [0, "&nearr;"], [0, "&LowerRightArrow;"], [0, "&LowerLeftArrow;"], [0, "&nlarr;"], [0, "&nrarr;"], [1, { v: "&rarrw;", n: 824, o: "&nrarrw;" }], [0, "&Larr;"], [0, "&Uarr;"], [0, "&Rarr;"], [0, "&Darr;"], [0, "&larrtl;"], [0, "&rarrtl;"], [0, "&LeftTeeArrow;"], [0, "&mapstoup;"], [0, "&map;"], [0, "&DownTeeArrow;"], [1, "&hookleftarrow;"], [0, "&hookrightarrow;"], [0, "&larrlp;"], [0, "&looparrowright;"], [0, "&harrw;"], [0, "&nharr;"], [1, "&lsh;"], [0, "&rsh;"], [0, "&ldsh;"], [0, "&rdsh;"], [1, "&crarr;"], [0, "&cularr;"], [0, "&curarr;"], [2, "&circlearrowleft;"], [0, "&circlearrowright;"], [0, "&leftharpoonup;"], [0, "&DownLeftVector;"], [0, "&RightUpVector;"], [0, "&LeftUpVector;"], [0, "&rharu;"], [0, "&DownRightVector;"], [0, "&dharr;"], [0, "&dharl;"], [0, "&RightArrowLeftArrow;"], [0, "&udarr;"], [0, "&LeftArrowRightArrow;"], [0, "&leftleftarrows;"], [0, "&upuparrows;"], [0, "&rightrightarrows;"], [0, "&ddarr;"], [0, "&leftrightharpoons;"], [0, "&Equilibrium;"], [0, "&nlArr;"], [0, "&nhArr;"], [0, "&nrArr;"], [0, "&DoubleLeftArrow;"], [0, "&DoubleUpArrow;"], [0, "&DoubleRightArrow;"], [0, "&dArr;"], [0, "&DoubleLeftRightArrow;"], [0, "&DoubleUpDownArrow;"], [0, "&nwArr;"], [0, "&neArr;"], [0, "&seArr;"], [0, "&swArr;"], [0, "&lAarr;"], [0, "&rAarr;"], [1, "&zigrarr;"], [6, "&larrb;"], [0, "&rarrb;"], [15, "&DownArrowUpArrow;"], [7, "&loarr;"], [0, "&roarr;"], [0, "&hoarr;"], [0, "&forall;"], [0, "&comp;"], [0, { v: "&part;", n: 824, o: "&npart;" }], [0, "&exist;"], [0, "&nexist;"], [0, "&empty;"], [1, "&Del;"], [0, "&Element;"], [0, "&NotElement;"], [1, "&ni;"], [0, "&notni;"], [2, "&prod;"], [0, "&coprod;"], [0, "&sum;"], [0, "&minus;"], [0, "&MinusPlus;"], [0, "&dotplus;"], [1, "&Backslash;"], [0, "&lowast;"], [0, "&compfn;"], [1, "&radic;"], [2, "&prop;"], [0, "&infin;"], [0, "&angrt;"], [0, { v: "&ang;", n: 8402, o: "&nang;" }], [0, "&angmsd;"], [0, "&angsph;"], [0, "&mid;"], [0, "&nmid;"], [0, "&DoubleVerticalBar;"], [0, "&NotDoubleVerticalBar;"], [0, "&and;"], [0, "&or;"], [0, { v: "&cap;", n: 65024, o: "&caps;" }], [0, { v: "&cup;", n: 65024, o: "&cups;" }], [0, "&int;"], [0, "&Int;"], [0, "&iiint;"], [0, "&conint;"], [0, "&Conint;"], [0, "&Cconint;"], [0, "&cwint;"], [0, "&ClockwiseContourIntegral;"], [0, "&awconint;"], [0, "&there4;"], [0, "&becaus;"], [0, "&ratio;"], [0, "&Colon;"], [0, "&dotminus;"], [1, "&mDDot;"], [0, "&homtht;"], [0, { v: "&sim;", n: 8402, o: "&nvsim;" }], [0, { v: "&backsim;", n: 817, o: "&race;" }], [0, { v: "&ac;", n: 819, o: "&acE;" }], [0, "&acd;"], [0, "&VerticalTilde;"], [0, "&NotTilde;"], [0, { v: "&eqsim;", n: 824, o: "&nesim;" }], [0, "&sime;"], [0, "&NotTildeEqual;"], [0, "&cong;"], [0, "&simne;"], [0, "&ncong;"], [0, "&ap;"], [0, "&nap;"], [0, "&ape;"], [0, { v: "&apid;", n: 824, o: "&napid;" }], [0, "&backcong;"], [0, { v: "&asympeq;", n: 8402, o: "&nvap;" }], [0, { v: "&bump;", n: 824, o: "&nbump;" }], [0, { v: "&bumpe;", n: 824, o: "&nbumpe;" }], [0, { v: "&doteq;", n: 824, o: "&nedot;" }], [0, "&doteqdot;"], [0, "&efDot;"], [0, "&erDot;"], [0, "&Assign;"], [0, "&ecolon;"], [0, "&ecir;"], [0, "&circeq;"], [1, "&wedgeq;"], [0, "&veeeq;"], [1, "&triangleq;"], [2, "&equest;"], [0, "&ne;"], [0, { v: "&Congruent;", n: 8421, o: "&bnequiv;" }], [0, "&nequiv;"], [1, { v: "&le;", n: 8402, o: "&nvle;" }], [0, { v: "&ge;", n: 8402, o: "&nvge;" }], [0, { v: "&lE;", n: 824, o: "&nlE;" }], [0, { v: "&gE;", n: 824, o: "&ngE;" }], [0, { v: "&lnE;", n: 65024, o: "&lvertneqq;" }], [0, { v: "&gnE;", n: 65024, o: "&gvertneqq;" }], [0, { v: "&ll;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nLtv;"], [7577, "&nLt;"]])) }], [0, { v: "&gg;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nGtv;"], [7577, "&nGt;"]])) }], [0, "&between;"], [0, "&NotCupCap;"], [0, "&nless;"], [0, "&ngt;"], [0, "&nle;"], [0, "&nge;"], [0, "&lesssim;"], [0, "&GreaterTilde;"], [0, "&nlsim;"], [0, "&ngsim;"], [0, "&LessGreater;"], [0, "&gl;"], [0, "&NotLessGreater;"], [0, "&NotGreaterLess;"], [0, "&pr;"], [0, "&sc;"], [0, "&prcue;"], [0, "&sccue;"], [0, "&PrecedesTilde;"], [0, { v: "&scsim;", n: 824, o: "&NotSucceedsTilde;" }], [0, "&NotPrecedes;"], [0, "&NotSucceeds;"], [0, { v: "&sub;", n: 8402, o: "&NotSubset;" }], [0, { v: "&sup;", n: 8402, o: "&NotSuperset;" }], [0, "&nsub;"], [0, "&nsup;"], [0, "&sube;"], [0, "&supe;"], [0, "&NotSubsetEqual;"], [0, "&NotSupersetEqual;"], [0, { v: "&subne;", n: 65024, o: "&varsubsetneq;" }], [0, { v: "&supne;", n: 65024, o: "&varsupsetneq;" }], [1, "&cupdot;"], [0, "&UnionPlus;"], [0, { v: "&sqsub;", n: 824, o: "&NotSquareSubset;" }], [0, { v: "&sqsup;", n: 824, o: "&NotSquareSuperset;" }], [0, "&sqsube;"], [0, "&sqsupe;"], [0, { v: "&sqcap;", n: 65024, o: "&sqcaps;" }], [0, { v: "&sqcup;", n: 65024, o: "&sqcups;" }], [0, "&CirclePlus;"], [0, "&CircleMinus;"], [0, "&CircleTimes;"], [0, "&osol;"], [0, "&CircleDot;"], [0, "&circledcirc;"], [0, "&circledast;"], [1, "&circleddash;"], [0, "&boxplus;"], [0, "&boxminus;"], [0, "&boxtimes;"], [0, "&dotsquare;"], [0, "&RightTee;"], [0, "&dashv;"], [0, "&DownTee;"], [0, "&bot;"], [1, "&models;"], [0, "&DoubleRightTee;"], [0, "&Vdash;"], [0, "&Vvdash;"], [0, "&VDash;"], [0, "&nvdash;"], [0, "&nvDash;"], [0, "&nVdash;"], [0, "&nVDash;"], [0, "&prurel;"], [1, "&LeftTriangle;"], [0, "&RightTriangle;"], [0, { v: "&LeftTriangleEqual;", n: 8402, o: "&nvltrie;" }], [0, { v: "&RightTriangleEqual;", n: 8402, o: "&nvrtrie;" }], [0, "&origof;"], [0, "&imof;"], [0, "&multimap;"], [0, "&hercon;"], [0, "&intcal;"], [0, "&veebar;"], [1, "&barvee;"], [0, "&angrtvb;"], [0, "&lrtri;"], [0, "&bigwedge;"], [0, "&bigvee;"], [0, "&bigcap;"], [0, "&bigcup;"], [0, "&diam;"], [0, "&sdot;"], [0, "&sstarf;"], [0, "&divideontimes;"], [0, "&bowtie;"], [0, "&ltimes;"], [0, "&rtimes;"], [0, "&leftthreetimes;"], [0, "&rightthreetimes;"], [0, "&backsimeq;"], [0, "&curlyvee;"], [0, "&curlywedge;"], [0, "&Sub;"], [0, "&Sup;"], [0, "&Cap;"], [0, "&Cup;"], [0, "&fork;"], [0, "&epar;"], [0, "&lessdot;"], [0, "&gtdot;"], [0, { v: "&Ll;", n: 824, o: "&nLl;" }], [0, { v: "&Gg;", n: 824, o: "&nGg;" }], [0, { v: "&leg;", n: 65024, o: "&lesg;" }], [0, { v: "&gel;", n: 65024, o: "&gesl;" }], [2, "&cuepr;"], [0, "&cuesc;"], [0, "&NotPrecedesSlantEqual;"], [0, "&NotSucceedsSlantEqual;"], [0, "&NotSquareSubsetEqual;"], [0, "&NotSquareSupersetEqual;"], [2, "&lnsim;"], [0, "&gnsim;"], [0, "&precnsim;"], [0, "&scnsim;"], [0, "&nltri;"], [0, "&NotRightTriangle;"], [0, "&nltrie;"], [0, "&NotRightTriangleEqual;"], [0, "&vellip;"], [0, "&ctdot;"], [0, "&utdot;"], [0, "&dtdot;"], [0, "&disin;"], [0, "&isinsv;"], [0, "&isins;"], [0, { v: "&isindot;", n: 824, o: "&notindot;" }], [0, "&notinvc;"], [0, "&notinvb;"], [1, { v: "&isinE;", n: 824, o: "&notinE;" }], [0, "&nisd;"], [0, "&xnis;"], [0, "&nis;"], [0, "&notnivc;"], [0, "&notnivb;"], [6, "&barwed;"], [0, "&Barwed;"], [1, "&lceil;"], [0, "&rceil;"], [0, "&LeftFloor;"], [0, "&rfloor;"], [0, "&drcrop;"], [0, "&dlcrop;"], [0, "&urcrop;"], [0, "&ulcrop;"], [0, "&bnot;"], [1, "&profline;"], [0, "&profsurf;"], [1, "&telrec;"], [0, "&target;"], [5, "&ulcorn;"], [0, "&urcorn;"], [0, "&dlcorn;"], [0, "&drcorn;"], [2, "&frown;"], [0, "&smile;"], [9, "&cylcty;"], [0, "&profalar;"], [7, "&topbot;"], [6, "&ovbar;"], [1, "&solbar;"], [60, "&angzarr;"], [51, "&lmoustache;"], [0, "&rmoustache;"], [2, "&OverBracket;"], [0, "&bbrk;"], [0, "&bbrktbrk;"], [37, "&OverParenthesis;"], [0, "&UnderParenthesis;"], [0, "&OverBrace;"], [0, "&UnderBrace;"], [2, "&trpezium;"], [4, "&elinters;"], [59, "&blank;"], [164, "&circledS;"], [55, "&boxh;"], [1, "&boxv;"], [9, "&boxdr;"], [3, "&boxdl;"], [3, "&boxur;"], [3, "&boxul;"], [3, "&boxvr;"], [7, "&boxvl;"], [7, "&boxhd;"], [7, "&boxhu;"], [7, "&boxvh;"], [19, "&boxH;"], [0, "&boxV;"], [0, "&boxdR;"], [0, "&boxDr;"], [0, "&boxDR;"], [0, "&boxdL;"], [0, "&boxDl;"], [0, "&boxDL;"], [0, "&boxuR;"], [0, "&boxUr;"], [0, "&boxUR;"], [0, "&boxuL;"], [0, "&boxUl;"], [0, "&boxUL;"], [0, "&boxvR;"], [0, "&boxVr;"], [0, "&boxVR;"], [0, "&boxvL;"], [0, "&boxVl;"], [0, "&boxVL;"], [0, "&boxHd;"], [0, "&boxhD;"], [0, "&boxHD;"], [0, "&boxHu;"], [0, "&boxhU;"], [0, "&boxHU;"], [0, "&boxvH;"], [0, "&boxVh;"], [0, "&boxVH;"], [19, "&uhblk;"], [3, "&lhblk;"], [3, "&block;"], [8, "&blk14;"], [0, "&blk12;"], [0, "&blk34;"], [13, "&square;"], [8, "&blacksquare;"], [0, "&EmptyVerySmallSquare;"], [1, "&rect;"], [0, "&marker;"], [2, "&fltns;"], [1, "&bigtriangleup;"], [0, "&blacktriangle;"], [0, "&triangle;"], [2, "&blacktriangleright;"], [0, "&rtri;"], [3, "&bigtriangledown;"], [0, "&blacktriangledown;"], [0, "&dtri;"], [2, "&blacktriangleleft;"], [0, "&ltri;"], [6, "&loz;"], [0, "&cir;"], [32, "&tridot;"], [2, "&bigcirc;"], [8, "&ultri;"], [0, "&urtri;"], [0, "&lltri;"], [0, "&EmptySmallSquare;"], [0, "&FilledSmallSquare;"], [8, "&bigstar;"], [0, "&star;"], [7, "&phone;"], [49, "&female;"], [1, "&male;"], [29, "&spades;"], [2, "&clubs;"], [1, "&hearts;"], [0, "&diamondsuit;"], [3, "&sung;"], [2, "&flat;"], [0, "&natural;"], [0, "&sharp;"], [163, "&check;"], [3, "&cross;"], [8, "&malt;"], [21, "&sext;"], [33, "&VerticalSeparator;"], [25, "&lbbrk;"], [0, "&rbbrk;"], [84, "&bsolhsub;"], [0, "&suphsol;"], [28, "&LeftDoubleBracket;"], [0, "&RightDoubleBracket;"], [0, "&lang;"], [0, "&rang;"], [0, "&Lang;"], [0, "&Rang;"], [0, "&loang;"], [0, "&roang;"], [7, "&longleftarrow;"], [0, "&longrightarrow;"], [0, "&longleftrightarrow;"], [0, "&DoubleLongLeftArrow;"], [0, "&DoubleLongRightArrow;"], [0, "&DoubleLongLeftRightArrow;"], [1, "&longmapsto;"], [2, "&dzigrarr;"], [258, "&nvlArr;"], [0, "&nvrArr;"], [0, "&nvHarr;"], [0, "&Map;"], [6, "&lbarr;"], [0, "&bkarow;"], [0, "&lBarr;"], [0, "&dbkarow;"], [0, "&drbkarow;"], [0, "&DDotrahd;"], [0, "&UpArrowBar;"], [0, "&DownArrowBar;"], [2, "&Rarrtl;"], [2, "&latail;"], [0, "&ratail;"], [0, "&lAtail;"], [0, "&rAtail;"], [0, "&larrfs;"], [0, "&rarrfs;"], [0, "&larrbfs;"], [0, "&rarrbfs;"], [2, "&nwarhk;"], [0, "&nearhk;"], [0, "&hksearow;"], [0, "&hkswarow;"], [0, "&nwnear;"], [0, "&nesear;"], [0, "&seswar;"], [0, "&swnwar;"], [8, { v: "&rarrc;", n: 824, o: "&nrarrc;" }], [1, "&cudarrr;"], [0, "&ldca;"], [0, "&rdca;"], [0, "&cudarrl;"], [0, "&larrpl;"], [2, "&curarrm;"], [0, "&cularrp;"], [7, "&rarrpl;"], [2, "&harrcir;"], [0, "&Uarrocir;"], [0, "&lurdshar;"], [0, "&ldrushar;"], [2, "&LeftRightVector;"], [0, "&RightUpDownVector;"], [0, "&DownLeftRightVector;"], [0, "&LeftUpDownVector;"], [0, "&LeftVectorBar;"], [0, "&RightVectorBar;"], [0, "&RightUpVectorBar;"], [0, "&RightDownVectorBar;"], [0, "&DownLeftVectorBar;"], [0, "&DownRightVectorBar;"], [0, "&LeftUpVectorBar;"], [0, "&LeftDownVectorBar;"], [0, "&LeftTeeVector;"], [0, "&RightTeeVector;"], [0, "&RightUpTeeVector;"], [0, "&RightDownTeeVector;"], [0, "&DownLeftTeeVector;"], [0, "&DownRightTeeVector;"], [0, "&LeftUpTeeVector;"], [0, "&LeftDownTeeVector;"], [0, "&lHar;"], [0, "&uHar;"], [0, "&rHar;"], [0, "&dHar;"], [0, "&luruhar;"], [0, "&ldrdhar;"], [0, "&ruluhar;"], [0, "&rdldhar;"], [0, "&lharul;"], [0, "&llhard;"], [0, "&rharul;"], [0, "&lrhard;"], [0, "&udhar;"], [0, "&duhar;"], [0, "&RoundImplies;"], [0, "&erarr;"], [0, "&simrarr;"], [0, "&larrsim;"], [0, "&rarrsim;"], [0, "&rarrap;"], [0, "&ltlarr;"], [1, "&gtrarr;"], [0, "&subrarr;"], [1, "&suplarr;"], [0, "&lfisht;"], [0, "&rfisht;"], [0, "&ufisht;"], [0, "&dfisht;"], [5, "&lopar;"], [0, "&ropar;"], [4, "&lbrke;"], [0, "&rbrke;"], [0, "&lbrkslu;"], [0, "&rbrksld;"], [0, "&lbrksld;"], [0, "&rbrkslu;"], [0, "&langd;"], [0, "&rangd;"], [0, "&lparlt;"], [0, "&rpargt;"], [0, "&gtlPar;"], [0, "&ltrPar;"], [3, "&vzigzag;"], [1, "&vangrt;"], [0, "&angrtvbd;"], [6, "&ange;"], [0, "&range;"], [0, "&dwangle;"], [0, "&uwangle;"], [0, "&angmsdaa;"], [0, "&angmsdab;"], [0, "&angmsdac;"], [0, "&angmsdad;"], [0, "&angmsdae;"], [0, "&angmsdaf;"], [0, "&angmsdag;"], [0, "&angmsdah;"], [0, "&bemptyv;"], [0, "&demptyv;"], [0, "&cemptyv;"], [0, "&raemptyv;"], [0, "&laemptyv;"], [0, "&ohbar;"], [0, "&omid;"], [0, "&opar;"], [1, "&operp;"], [1, "&olcross;"], [0, "&odsold;"], [1, "&olcir;"], [0, "&ofcir;"], [0, "&olt;"], [0, "&ogt;"], [0, "&cirscir;"], [0, "&cirE;"], [0, "&solb;"], [0, "&bsolb;"], [3, "&boxbox;"], [3, "&trisb;"], [0, "&rtriltri;"], [0, { v: "&LeftTriangleBar;", n: 824, o: "&NotLeftTriangleBar;" }], [0, { v: "&RightTriangleBar;", n: 824, o: "&NotRightTriangleBar;" }], [11, "&iinfin;"], [0, "&infintie;"], [0, "&nvinfin;"], [4, "&eparsl;"], [0, "&smeparsl;"], [0, "&eqvparsl;"], [5, "&blacklozenge;"], [8, "&RuleDelayed;"], [1, "&dsol;"], [9, "&bigodot;"], [0, "&bigoplus;"], [0, "&bigotimes;"], [1, "&biguplus;"], [1, "&bigsqcup;"], [5, "&iiiint;"], [0, "&fpartint;"], [2, "&cirfnint;"], [0, "&awint;"], [0, "&rppolint;"], [0, "&scpolint;"], [0, "&npolint;"], [0, "&pointint;"], [0, "&quatint;"], [0, "&intlarhk;"], [10, "&pluscir;"], [0, "&plusacir;"], [0, "&simplus;"], [0, "&plusdu;"], [0, "&plussim;"], [0, "&plustwo;"], [1, "&mcomma;"], [0, "&minusdu;"], [2, "&loplus;"], [0, "&roplus;"], [0, "&Cross;"], [0, "&timesd;"], [0, "&timesbar;"], [1, "&smashp;"], [0, "&lotimes;"], [0, "&rotimes;"], [0, "&otimesas;"], [0, "&Otimes;"], [0, "&odiv;"], [0, "&triplus;"], [0, "&triminus;"], [0, "&tritime;"], [0, "&intprod;"], [2, "&amalg;"], [0, "&capdot;"], [1, "&ncup;"], [0, "&ncap;"], [0, "&capand;"], [0, "&cupor;"], [0, "&cupcap;"], [0, "&capcup;"], [0, "&cupbrcap;"], [0, "&capbrcup;"], [0, "&cupcup;"], [0, "&capcap;"], [0, "&ccups;"], [0, "&ccaps;"], [2, "&ccupssm;"], [2, "&And;"], [0, "&Or;"], [0, "&andand;"], [0, "&oror;"], [0, "&orslope;"], [0, "&andslope;"], [1, "&andv;"], [0, "&orv;"], [0, "&andd;"], [0, "&ord;"], [1, "&wedbar;"], [6, "&sdote;"], [3, "&simdot;"], [2, { v: "&congdot;", n: 824, o: "&ncongdot;" }], [0, "&easter;"], [0, "&apacir;"], [0, { v: "&apE;", n: 824, o: "&napE;" }], [0, "&eplus;"], [0, "&pluse;"], [0, "&Esim;"], [0, "&Colone;"], [0, "&Equal;"], [1, "&ddotseq;"], [0, "&equivDD;"], [0, "&ltcir;"], [0, "&gtcir;"], [0, "&ltquest;"], [0, "&gtquest;"], [0, { v: "&leqslant;", n: 824, o: "&nleqslant;" }], [0, { v: "&geqslant;", n: 824, o: "&ngeqslant;" }], [0, "&lesdot;"], [0, "&gesdot;"], [0, "&lesdoto;"], [0, "&gesdoto;"], [0, "&lesdotor;"], [0, "&gesdotol;"], [0, "&lap;"], [0, "&gap;"], [0, "&lne;"], [0, "&gne;"], [0, "&lnap;"], [0, "&gnap;"], [0, "&lEg;"], [0, "&gEl;"], [0, "&lsime;"], [0, "&gsime;"], [0, "&lsimg;"], [0, "&gsiml;"], [0, "&lgE;"], [0, "&glE;"], [0, "&lesges;"], [0, "&gesles;"], [0, "&els;"], [0, "&egs;"], [0, "&elsdot;"], [0, "&egsdot;"], [0, "&el;"], [0, "&eg;"], [2, "&siml;"], [0, "&simg;"], [0, "&simlE;"], [0, "&simgE;"], [0, { v: "&LessLess;", n: 824, o: "&NotNestedLessLess;" }], [0, { v: "&GreaterGreater;", n: 824, o: "&NotNestedGreaterGreater;" }], [1, "&glj;"], [0, "&gla;"], [0, "&ltcc;"], [0, "&gtcc;"], [0, "&lescc;"], [0, "&gescc;"], [0, "&smt;"], [0, "&lat;"], [0, { v: "&smte;", n: 65024, o: "&smtes;" }], [0, { v: "&late;", n: 65024, o: "&lates;" }], [0, "&bumpE;"], [0, { v: "&PrecedesEqual;", n: 824, o: "&NotPrecedesEqual;" }], [0, { v: "&sce;", n: 824, o: "&NotSucceedsEqual;" }], [2, "&prE;"], [0, "&scE;"], [0, "&precneqq;"], [0, "&scnE;"], [0, "&prap;"], [0, "&scap;"], [0, "&precnapprox;"], [0, "&scnap;"], [0, "&Pr;"], [0, "&Sc;"], [0, "&subdot;"], [0, "&supdot;"], [0, "&subplus;"], [0, "&supplus;"], [0, "&submult;"], [0, "&supmult;"], [0, "&subedot;"], [0, "&supedot;"], [0, { v: "&subE;", n: 824, o: "&nsubE;" }], [0, { v: "&supE;", n: 824, o: "&nsupE;" }], [0, "&subsim;"], [0, "&supsim;"], [2, { v: "&subnE;", n: 65024, o: "&varsubsetneqq;" }], [0, { v: "&supnE;", n: 65024, o: "&varsupsetneqq;" }], [2, "&csub;"], [0, "&csup;"], [0, "&csube;"], [0, "&csupe;"], [0, "&subsup;"], [0, "&supsub;"], [0, "&subsub;"], [0, "&supsup;"], [0, "&suphsub;"], [0, "&supdsub;"], [0, "&forkv;"], [0, "&topfork;"], [0, "&mlcp;"], [8, "&Dashv;"], [1, "&Vdashl;"], [0, "&Barv;"], [0, "&vBar;"], [0, "&vBarv;"], [1, "&Vbar;"], [0, "&Not;"], [0, "&bNot;"], [0, "&rnmid;"], [0, "&cirmid;"], [0, "&midcir;"], [0, "&topcir;"], [0, "&nhpar;"], [0, "&parsim;"], [9, { v: "&parsl;", n: 8421, o: "&nparsl;" }], [44343, { n: new Map(/* @__PURE__ */ restoreDiff([[56476, "&Ascr;"], [1, "&Cscr;"], [0, "&Dscr;"], [2, "&Gscr;"], [2, "&Jscr;"], [0, "&Kscr;"], [2, "&Nscr;"], [0, "&Oscr;"], [0, "&Pscr;"], [0, "&Qscr;"], [1, "&Sscr;"], [0, "&Tscr;"], [0, "&Uscr;"], [0, "&Vscr;"], [0, "&Wscr;"], [0, "&Xscr;"], [0, "&Yscr;"], [0, "&Zscr;"], [0, "&ascr;"], [0, "&bscr;"], [0, "&cscr;"], [0, "&dscr;"], [1, "&fscr;"], [1, "&hscr;"], [0, "&iscr;"], [0, "&jscr;"], [0, "&kscr;"], [0, "&lscr;"], [0, "&mscr;"], [0, "&nscr;"], [1, "&pscr;"], [0, "&qscr;"], [0, "&rscr;"], [0, "&sscr;"], [0, "&tscr;"], [0, "&uscr;"], [0, "&vscr;"], [0, "&wscr;"], [0, "&xscr;"], [0, "&yscr;"], [0, "&zscr;"], [52, "&Afr;"], [0, "&Bfr;"], [1, "&Dfr;"], [0, "&Efr;"], [0, "&Ffr;"], [0, "&Gfr;"], [2, "&Jfr;"], [0, "&Kfr;"], [0, "&Lfr;"], [0, "&Mfr;"], [0, "&Nfr;"], [0, "&Ofr;"], [0, "&Pfr;"], [0, "&Qfr;"], [1, "&Sfr;"], [0, "&Tfr;"], [0, "&Ufr;"], [0, "&Vfr;"], [0, "&Wfr;"], [0, "&Xfr;"], [0, "&Yfr;"], [1, "&afr;"], [0, "&bfr;"], [0, "&cfr;"], [0, "&dfr;"], [0, "&efr;"], [0, "&ffr;"], [0, "&gfr;"], [0, "&hfr;"], [0, "&ifr;"], [0, "&jfr;"], [0, "&kfr;"], [0, "&lfr;"], [0, "&mfr;"], [0, "&nfr;"], [0, "&ofr;"], [0, "&pfr;"], [0, "&qfr;"], [0, "&rfr;"], [0, "&sfr;"], [0, "&tfr;"], [0, "&ufr;"], [0, "&vfr;"], [0, "&wfr;"], [0, "&xfr;"], [0, "&yfr;"], [0, "&zfr;"], [0, "&Aopf;"], [0, "&Bopf;"], [1, "&Dopf;"], [0, "&Eopf;"], [0, "&Fopf;"], [0, "&Gopf;"], [1, "&Iopf;"], [0, "&Jopf;"], [0, "&Kopf;"], [0, "&Lopf;"], [0, "&Mopf;"], [1, "&Oopf;"], [3, "&Sopf;"], [0, "&Topf;"], [0, "&Uopf;"], [0, "&Vopf;"], [0, "&Wopf;"], [0, "&Xopf;"], [0, "&Yopf;"], [1, "&aopf;"], [0, "&bopf;"], [0, "&copf;"], [0, "&dopf;"], [0, "&eopf;"], [0, "&fopf;"], [0, "&gopf;"], [0, "&hopf;"], [0, "&iopf;"], [0, "&jopf;"], [0, "&kopf;"], [0, "&lopf;"], [0, "&mopf;"], [0, "&nopf;"], [0, "&oopf;"], [0, "&popf;"], [0, "&qopf;"], [0, "&ropf;"], [0, "&sopf;"], [0, "&topf;"], [0, "&uopf;"], [0, "&vopf;"], [0, "&wopf;"], [0, "&xopf;"], [0, "&yopf;"], [0, "&zopf;"]])) }], [8906, "&fflig;"], [0, "&filig;"], [0, "&fllig;"], [0, "&ffilig;"], [0, "&ffllig;"]]));

// node_modules/entities/lib/esm/escape.js
var xmlCodeMap = /* @__PURE__ */ new Map([
  [34, "&quot;"],
  [38, "&amp;"],
  [39, "&apos;"],
  [60, "&lt;"],
  [62, "&gt;"]
]);
var getCodePoint = (
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  String.prototype.codePointAt != null ? (str, index) => str.codePointAt(index) : (
    // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
    (c, index) => (c.charCodeAt(index) & 64512) === 55296 ? (c.charCodeAt(index) - 55296) * 1024 + c.charCodeAt(index + 1) - 56320 + 65536 : c.charCodeAt(index)
  )
);
function getEscaper(regex, map2) {
  return function escape3(data) {
    let match2;
    let lastIdx = 0;
    let result = "";
    while (match2 = regex.exec(data)) {
      if (lastIdx !== match2.index) {
        result += data.substring(lastIdx, match2.index);
      }
      result += map2.get(match2[0].charCodeAt(0));
      lastIdx = match2.index + 1;
    }
    return result + data.substring(lastIdx);
  };
}
var escapeUTF8 = getEscaper(/[&<>'"]/g, xmlCodeMap);
var escapeAttribute = getEscaper(/["&\u00A0]/g, /* @__PURE__ */ new Map([
  [34, "&quot;"],
  [38, "&amp;"],
  [160, "&nbsp;"]
]));
var escapeText = getEscaper(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([
  [38, "&amp;"],
  [60, "&lt;"],
  [62, "&gt;"],
  [160, "&nbsp;"]
]));

// node_modules/entities/lib/esm/index.js
var EntityLevel;
(function(EntityLevel2) {
  EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
  EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
})(EntityLevel || (EntityLevel = {}));
var EncodingMode;
(function(EncodingMode2) {
  EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
  EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
  EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
  EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
  EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
})(EncodingMode || (EncodingMode = {}));

// node_modules/markdown-it/lib/common/utils.mjs
function _class(obj) {
  return Object.prototype.toString.call(obj);
}
function isString(obj) {
  return _class(obj) === "[object String]";
}
var _hasOwnProperty = Object.prototype.hasOwnProperty;
function has(object, key) {
  return _hasOwnProperty.call(object, key);
}
function assign(obj) {
  const sources = Array.prototype.slice.call(arguments, 1);
  sources.forEach(function(source) {
    if (!source) {
      return;
    }
    if (typeof source !== "object") {
      throw new TypeError(source + "must be object");
    }
    Object.keys(source).forEach(function(key) {
      obj[key] = source[key];
    });
  });
  return obj;
}
function arrayReplaceAt(src, pos, newElements) {
  return [].concat(src.slice(0, pos), newElements, src.slice(pos + 1));
}
function isValidEntityCode(c) {
  if (c >= 55296 && c <= 57343) {
    return false;
  }
  if (c >= 64976 && c <= 65007) {
    return false;
  }
  if ((c & 65535) === 65535 || (c & 65535) === 65534) {
    return false;
  }
  if (c >= 0 && c <= 8) {
    return false;
  }
  if (c === 11) {
    return false;
  }
  if (c >= 14 && c <= 31) {
    return false;
  }
  if (c >= 127 && c <= 159) {
    return false;
  }
  if (c > 1114111) {
    return false;
  }
  return true;
}
function fromCodePoint2(c) {
  if (c > 65535) {
    c -= 65536;
    const surrogate1 = 55296 + (c >> 10);
    const surrogate2 = 56320 + (c & 1023);
    return String.fromCharCode(surrogate1, surrogate2);
  }
  return String.fromCharCode(c);
}
var UNESCAPE_MD_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g;
var ENTITY_RE = /&([a-z#][a-z0-9]{1,31});/gi;
var UNESCAPE_ALL_RE = new RegExp(UNESCAPE_MD_RE.source + "|" + ENTITY_RE.source, "gi");
var DIGITAL_ENTITY_TEST_RE = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function replaceEntityPattern(match2, name) {
  if (name.charCodeAt(0) === 35 && DIGITAL_ENTITY_TEST_RE.test(name)) {
    const code2 = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    if (isValidEntityCode(code2)) {
      return fromCodePoint2(code2);
    }
    return match2;
  }
  const decoded = decodeHTML(match2);
  if (decoded !== match2) {
    return decoded;
  }
  return match2;
}
function unescapeMd(str) {
  if (str.indexOf("\\") < 0) {
    return str;
  }
  return str.replace(UNESCAPE_MD_RE, "$1");
}
function unescapeAll(str) {
  if (str.indexOf("\\") < 0 && str.indexOf("&") < 0) {
    return str;
  }
  return str.replace(UNESCAPE_ALL_RE, function(match2, escaped, entity2) {
    if (escaped) {
      return escaped;
    }
    return replaceEntityPattern(match2, entity2);
  });
}
var HTML_ESCAPE_TEST_RE = /[&<>"]/;
var HTML_ESCAPE_REPLACE_RE = /[&<>"]/g;
var HTML_REPLACEMENTS = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;"
};
function replaceUnsafeChar(ch) {
  return HTML_REPLACEMENTS[ch];
}
function escapeHtml(str) {
  if (HTML_ESCAPE_TEST_RE.test(str)) {
    return str.replace(HTML_ESCAPE_REPLACE_RE, replaceUnsafeChar);
  }
  return str;
}
var REGEXP_ESCAPE_RE = /[.?*+^$[\]\\(){}|-]/g;
function escapeRE(str) {
  return str.replace(REGEXP_ESCAPE_RE, "\\$&");
}
function isSpace(code2) {
  switch (code2) {
    case 9:
    case 32:
      return true;
  }
  return false;
}
function isWhiteSpace(code2) {
  if (code2 >= 8192 && code2 <= 8202) {
    return true;
  }
  switch (code2) {
    case 9:
    // \t
    case 10:
    // \n
    case 11:
    // \v
    case 12:
    // \f
    case 13:
    // \r
    case 32:
    case 160:
    case 5760:
    case 8239:
    case 8287:
    case 12288:
      return true;
  }
  return false;
}
function isPunctChar(ch) {
  return regex_default4.test(ch) || regex_default5.test(ch);
}
function isMdAsciiPunct(ch) {
  switch (ch) {
    case 33:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
    case 40:
    case 41:
    case 42:
    case 43:
    case 44:
    case 45:
    case 46:
    case 47:
    case 58:
    case 59:
    case 60:
    case 61:
    case 62:
    case 63:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 124:
    case 125:
    case 126:
      return true;
    default:
      return false;
  }
}
function normalizeReference(str) {
  str = str.trim().replace(/\s+/g, " ");
  if ("\u1E9E".toLowerCase() === "\u1E7E") {
    str = str.replace(/ẞ/g, "\xDF");
  }
  return str.toLowerCase().toUpperCase();
}
var lib = { mdurl: mdurl_exports, ucmicro: uc_exports };

// node_modules/markdown-it/lib/helpers/index.mjs
var helpers_exports = {};
__export(helpers_exports, {
  parseLinkDestination: () => parseLinkDestination,
  parseLinkLabel: () => parseLinkLabel,
  parseLinkTitle: () => parseLinkTitle
});

// node_modules/markdown-it/lib/helpers/parse_link_label.mjs
function parseLinkLabel(state, start, disableNested) {
  let level, found, marker, prevPos;
  const max2 = state.posMax;
  const oldPos = state.pos;
  state.pos = start + 1;
  level = 1;
  while (state.pos < max2) {
    marker = state.src.charCodeAt(state.pos);
    if (marker === 93) {
      level--;
      if (level === 0) {
        found = true;
        break;
      }
    }
    prevPos = state.pos;
    state.md.inline.skipToken(state);
    if (marker === 91) {
      if (prevPos === state.pos - 1) {
        level++;
      } else if (disableNested) {
        state.pos = oldPos;
        return -1;
      }
    }
  }
  let labelEnd = -1;
  if (found) {
    labelEnd = state.pos;
  }
  state.pos = oldPos;
  return labelEnd;
}

// node_modules/markdown-it/lib/helpers/parse_link_destination.mjs
function parseLinkDestination(str, start, max2) {
  let code2;
  let pos = start;
  const result = {
    ok: false,
    pos: 0,
    str: ""
  };
  if (str.charCodeAt(pos) === 60) {
    pos++;
    while (pos < max2) {
      code2 = str.charCodeAt(pos);
      if (code2 === 10) {
        return result;
      }
      if (code2 === 60) {
        return result;
      }
      if (code2 === 62) {
        result.pos = pos + 1;
        result.str = unescapeAll(str.slice(start + 1, pos));
        result.ok = true;
        return result;
      }
      if (code2 === 92 && pos + 1 < max2) {
        pos += 2;
        continue;
      }
      pos++;
    }
    return result;
  }
  let level = 0;
  while (pos < max2) {
    code2 = str.charCodeAt(pos);
    if (code2 === 32) {
      break;
    }
    if (code2 < 32 || code2 === 127) {
      break;
    }
    if (code2 === 92 && pos + 1 < max2) {
      if (str.charCodeAt(pos + 1) === 32) {
        break;
      }
      pos += 2;
      continue;
    }
    if (code2 === 40) {
      level++;
      if (level > 32) {
        return result;
      }
    }
    if (code2 === 41) {
      if (level === 0) {
        break;
      }
      level--;
    }
    pos++;
  }
  if (start === pos) {
    return result;
  }
  if (level !== 0) {
    return result;
  }
  result.str = unescapeAll(str.slice(start, pos));
  result.pos = pos;
  result.ok = true;
  return result;
}

// node_modules/markdown-it/lib/helpers/parse_link_title.mjs
function parseLinkTitle(str, start, max2, prev_state) {
  let code2;
  let pos = start;
  const state = {
    // if `true`, this is a valid link title
    ok: false,
    // if `true`, this link can be continued on the next line
    can_continue: false,
    // if `ok`, it's the position of the first character after the closing marker
    pos: 0,
    // if `ok`, it's the unescaped title
    str: "",
    // expected closing marker character code
    marker: 0
  };
  if (prev_state) {
    state.str = prev_state.str;
    state.marker = prev_state.marker;
  } else {
    if (pos >= max2) {
      return state;
    }
    let marker = str.charCodeAt(pos);
    if (marker !== 34 && marker !== 39 && marker !== 40) {
      return state;
    }
    start++;
    pos++;
    if (marker === 40) {
      marker = 41;
    }
    state.marker = marker;
  }
  while (pos < max2) {
    code2 = str.charCodeAt(pos);
    if (code2 === state.marker) {
      state.pos = pos + 1;
      state.str += unescapeAll(str.slice(start, pos));
      state.ok = true;
      return state;
    } else if (code2 === 40 && state.marker === 41) {
      return state;
    } else if (code2 === 92 && pos + 1 < max2) {
      pos++;
    }
    pos++;
  }
  state.can_continue = true;
  state.str += unescapeAll(str.slice(start, pos));
  return state;
}

// node_modules/markdown-it/lib/renderer.mjs
var default_rules = {};
default_rules.code_inline = function(tokens, idx, options, env, slf) {
  const token = tokens[idx];
  return "<code" + slf.renderAttrs(token) + ">" + escapeHtml(token.content) + "</code>";
};
default_rules.code_block = function(tokens, idx, options, env, slf) {
  const token = tokens[idx];
  return "<pre" + slf.renderAttrs(token) + "><code>" + escapeHtml(tokens[idx].content) + "</code></pre>\n";
};
default_rules.fence = function(tokens, idx, options, env, slf) {
  const token = tokens[idx];
  const info = token.info ? unescapeAll(token.info).trim() : "";
  let langName = "";
  let langAttrs = "";
  if (info) {
    const arr = info.split(/(\s+)/g);
    langName = arr[0];
    langAttrs = arr.slice(2).join("");
  }
  let highlighted;
  if (options.highlight) {
    highlighted = options.highlight(token.content, langName, langAttrs) || escapeHtml(token.content);
  } else {
    highlighted = escapeHtml(token.content);
  }
  if (highlighted.indexOf("<pre") === 0) {
    return highlighted + "\n";
  }
  if (info) {
    const i = token.attrIndex("class");
    const tmpAttrs = token.attrs ? token.attrs.slice() : [];
    if (i < 0) {
      tmpAttrs.push(["class", options.langPrefix + langName]);
    } else {
      tmpAttrs[i] = tmpAttrs[i].slice();
      tmpAttrs[i][1] += " " + options.langPrefix + langName;
    }
    const tmpToken = {
      attrs: tmpAttrs
    };
    return `<pre><code${slf.renderAttrs(tmpToken)}>${highlighted}</code></pre>
`;
  }
  return `<pre><code${slf.renderAttrs(token)}>${highlighted}</code></pre>
`;
};
default_rules.image = function(tokens, idx, options, env, slf) {
  const token = tokens[idx];
  token.attrs[token.attrIndex("alt")][1] = slf.renderInlineAsText(token.children, options, env);
  return slf.renderToken(tokens, idx, options);
};
default_rules.hardbreak = function(tokens, idx, options) {
  return options.xhtmlOut ? "<br />\n" : "<br>\n";
};
default_rules.softbreak = function(tokens, idx, options) {
  return options.breaks ? options.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
};
default_rules.text = function(tokens, idx) {
  return escapeHtml(tokens[idx].content);
};
default_rules.html_block = function(tokens, idx) {
  return tokens[idx].content;
};
default_rules.html_inline = function(tokens, idx) {
  return tokens[idx].content;
};
function Renderer() {
  this.rules = assign({}, default_rules);
}
Renderer.prototype.renderAttrs = function renderAttrs(token) {
  let i, l, result;
  if (!token.attrs) {
    return "";
  }
  result = "";
  for (i = 0, l = token.attrs.length; i < l; i++) {
    result += " " + escapeHtml(token.attrs[i][0]) + '="' + escapeHtml(token.attrs[i][1]) + '"';
  }
  return result;
};
Renderer.prototype.renderToken = function renderToken(tokens, idx, options) {
  const token = tokens[idx];
  let result = "";
  if (token.hidden) {
    return "";
  }
  if (token.block && token.nesting !== -1 && idx && tokens[idx - 1].hidden) {
    result += "\n";
  }
  result += (token.nesting === -1 ? "</" : "<") + token.tag;
  result += this.renderAttrs(token);
  if (token.nesting === 0 && options.xhtmlOut) {
    result += " /";
  }
  let needLf = false;
  if (token.block) {
    needLf = true;
    if (token.nesting === 1) {
      if (idx + 1 < tokens.length) {
        const nextToken = tokens[idx + 1];
        if (nextToken.type === "inline" || nextToken.hidden) {
          needLf = false;
        } else if (nextToken.nesting === -1 && nextToken.tag === token.tag) {
          needLf = false;
        }
      }
    }
  }
  result += needLf ? ">\n" : ">";
  return result;
};
Renderer.prototype.renderInline = function(tokens, options, env) {
  let result = "";
  const rules = this.rules;
  for (let i = 0, len = tokens.length; i < len; i++) {
    const type = tokens[i].type;
    if (typeof rules[type] !== "undefined") {
      result += rules[type](tokens, i, options, env, this);
    } else {
      result += this.renderToken(tokens, i, options);
    }
  }
  return result;
};
Renderer.prototype.renderInlineAsText = function(tokens, options, env) {
  let result = "";
  for (let i = 0, len = tokens.length; i < len; i++) {
    switch (tokens[i].type) {
      case "text":
        result += tokens[i].content;
        break;
      case "image":
        result += this.renderInlineAsText(tokens[i].children, options, env);
        break;
      case "html_inline":
      case "html_block":
        result += tokens[i].content;
        break;
      case "softbreak":
      case "hardbreak":
        result += "\n";
        break;
      default:
    }
  }
  return result;
};
Renderer.prototype.render = function(tokens, options, env) {
  let result = "";
  const rules = this.rules;
  for (let i = 0, len = tokens.length; i < len; i++) {
    const type = tokens[i].type;
    if (type === "inline") {
      result += this.renderInline(tokens[i].children, options, env);
    } else if (typeof rules[type] !== "undefined") {
      result += rules[type](tokens, i, options, env, this);
    } else {
      result += this.renderToken(tokens, i, options, env);
    }
  }
  return result;
};
var renderer_default = Renderer;

// node_modules/markdown-it/lib/ruler.mjs
function Ruler() {
  this.__rules__ = [];
  this.__cache__ = null;
}
Ruler.prototype.__find__ = function(name) {
  for (let i = 0; i < this.__rules__.length; i++) {
    if (this.__rules__[i].name === name) {
      return i;
    }
  }
  return -1;
};
Ruler.prototype.__compile__ = function() {
  const self = this;
  const chains = [""];
  self.__rules__.forEach(function(rule2) {
    if (!rule2.enabled) {
      return;
    }
    rule2.alt.forEach(function(altName) {
      if (chains.indexOf(altName) < 0) {
        chains.push(altName);
      }
    });
  });
  self.__cache__ = {};
  chains.forEach(function(chain) {
    self.__cache__[chain] = [];
    self.__rules__.forEach(function(rule2) {
      if (!rule2.enabled) {
        return;
      }
      if (chain && rule2.alt.indexOf(chain) < 0) {
        return;
      }
      self.__cache__[chain].push(rule2.fn);
    });
  });
};
Ruler.prototype.at = function(name, fn, options) {
  const index = this.__find__(name);
  const opt = options || {};
  if (index === -1) {
    throw new Error("Parser rule not found: " + name);
  }
  this.__rules__[index].fn = fn;
  this.__rules__[index].alt = opt.alt || [];
  this.__cache__ = null;
};
Ruler.prototype.before = function(beforeName, ruleName, fn, options) {
  const index = this.__find__(beforeName);
  const opt = options || {};
  if (index === -1) {
    throw new Error("Parser rule not found: " + beforeName);
  }
  this.__rules__.splice(index, 0, {
    name: ruleName,
    enabled: true,
    fn,
    alt: opt.alt || []
  });
  this.__cache__ = null;
};
Ruler.prototype.after = function(afterName, ruleName, fn, options) {
  const index = this.__find__(afterName);
  const opt = options || {};
  if (index === -1) {
    throw new Error("Parser rule not found: " + afterName);
  }
  this.__rules__.splice(index + 1, 0, {
    name: ruleName,
    enabled: true,
    fn,
    alt: opt.alt || []
  });
  this.__cache__ = null;
};
Ruler.prototype.push = function(ruleName, fn, options) {
  const opt = options || {};
  this.__rules__.push({
    name: ruleName,
    enabled: true,
    fn,
    alt: opt.alt || []
  });
  this.__cache__ = null;
};
Ruler.prototype.enable = function(list2, ignoreInvalid) {
  if (!Array.isArray(list2)) {
    list2 = [list2];
  }
  const result = [];
  list2.forEach(function(name) {
    const idx = this.__find__(name);
    if (idx < 0) {
      if (ignoreInvalid) {
        return;
      }
      throw new Error("Rules manager: invalid rule name " + name);
    }
    this.__rules__[idx].enabled = true;
    result.push(name);
  }, this);
  this.__cache__ = null;
  return result;
};
Ruler.prototype.enableOnly = function(list2, ignoreInvalid) {
  if (!Array.isArray(list2)) {
    list2 = [list2];
  }
  this.__rules__.forEach(function(rule2) {
    rule2.enabled = false;
  });
  this.enable(list2, ignoreInvalid);
};
Ruler.prototype.disable = function(list2, ignoreInvalid) {
  if (!Array.isArray(list2)) {
    list2 = [list2];
  }
  const result = [];
  list2.forEach(function(name) {
    const idx = this.__find__(name);
    if (idx < 0) {
      if (ignoreInvalid) {
        return;
      }
      throw new Error("Rules manager: invalid rule name " + name);
    }
    this.__rules__[idx].enabled = false;
    result.push(name);
  }, this);
  this.__cache__ = null;
  return result;
};
Ruler.prototype.getRules = function(chainName) {
  if (this.__cache__ === null) {
    this.__compile__();
  }
  return this.__cache__[chainName] || [];
};
var ruler_default = Ruler;

// node_modules/markdown-it/lib/token.mjs
function Token(type, tag, nesting) {
  this.type = type;
  this.tag = tag;
  this.attrs = null;
  this.map = null;
  this.nesting = nesting;
  this.level = 0;
  this.children = null;
  this.content = "";
  this.markup = "";
  this.info = "";
  this.meta = null;
  this.block = false;
  this.hidden = false;
}
Token.prototype.attrIndex = function attrIndex(name) {
  if (!this.attrs) {
    return -1;
  }
  const attrs = this.attrs;
  for (let i = 0, len = attrs.length; i < len; i++) {
    if (attrs[i][0] === name) {
      return i;
    }
  }
  return -1;
};
Token.prototype.attrPush = function attrPush(attrData) {
  if (this.attrs) {
    this.attrs.push(attrData);
  } else {
    this.attrs = [attrData];
  }
};
Token.prototype.attrSet = function attrSet(name, value) {
  const idx = this.attrIndex(name);
  const attrData = [name, value];
  if (idx < 0) {
    this.attrPush(attrData);
  } else {
    this.attrs[idx] = attrData;
  }
};
Token.prototype.attrGet = function attrGet(name) {
  const idx = this.attrIndex(name);
  let value = null;
  if (idx >= 0) {
    value = this.attrs[idx][1];
  }
  return value;
};
Token.prototype.attrJoin = function attrJoin(name, value) {
  const idx = this.attrIndex(name);
  if (idx < 0) {
    this.attrPush([name, value]);
  } else {
    this.attrs[idx][1] = this.attrs[idx][1] + " " + value;
  }
};
var token_default = Token;

// node_modules/markdown-it/lib/rules_core/state_core.mjs
function StateCore(src, md, env) {
  this.src = src;
  this.env = env;
  this.tokens = [];
  this.inlineMode = false;
  this.md = md;
}
StateCore.prototype.Token = token_default;
var state_core_default = StateCore;

// node_modules/markdown-it/lib/rules_core/normalize.mjs
var NEWLINES_RE = /\r\n?|\n/g;
var NULL_RE = /\0/g;
function normalize(state) {
  let str;
  str = state.src.replace(NEWLINES_RE, "\n");
  str = str.replace(NULL_RE, "\uFFFD");
  state.src = str;
}

// node_modules/markdown-it/lib/rules_core/block.mjs
function block(state) {
  let token;
  if (state.inlineMode) {
    token = new state.Token("inline", "", 0);
    token.content = state.src;
    token.map = [0, 1];
    token.children = [];
    state.tokens.push(token);
  } else {
    state.md.block.parse(state.src, state.md, state.env, state.tokens);
  }
}

// node_modules/markdown-it/lib/rules_core/inline.mjs
function inline(state) {
  const tokens = state.tokens;
  for (let i = 0, l = tokens.length; i < l; i++) {
    const tok = tokens[i];
    if (tok.type === "inline") {
      state.md.inline.parse(tok.content, state.md, state.env, tok.children);
    }
  }
}

// node_modules/markdown-it/lib/rules_core/linkify.mjs
function isLinkOpen(str) {
  return /^<a[>\s]/i.test(str);
}
function isLinkClose(str) {
  return /^<\/a\s*>/i.test(str);
}
function linkify(state) {
  const blockTokens = state.tokens;
  if (!state.md.options.linkify) {
    return;
  }
  for (let j = 0, l = blockTokens.length; j < l; j++) {
    if (blockTokens[j].type !== "inline" || !state.md.linkify.pretest(blockTokens[j].content)) {
      continue;
    }
    let tokens = blockTokens[j].children;
    let htmlLinkLevel = 0;
    for (let i = tokens.length - 1; i >= 0; i--) {
      const currentToken = tokens[i];
      if (currentToken.type === "link_close") {
        i--;
        while (tokens[i].level !== currentToken.level && tokens[i].type !== "link_open") {
          i--;
        }
        continue;
      }
      if (currentToken.type === "html_inline") {
        if (isLinkOpen(currentToken.content) && htmlLinkLevel > 0) {
          htmlLinkLevel--;
        }
        if (isLinkClose(currentToken.content)) {
          htmlLinkLevel++;
        }
      }
      if (htmlLinkLevel > 0) {
        continue;
      }
      if (currentToken.type === "text" && state.md.linkify.test(currentToken.content)) {
        const text2 = currentToken.content;
        let links = state.md.linkify.match(text2);
        const nodes = [];
        let level = currentToken.level;
        let lastPos = 0;
        if (links.length > 0 && links[0].index === 0 && i > 0 && tokens[i - 1].type === "text_special") {
          links = links.slice(1);
        }
        for (let ln2 = 0; ln2 < links.length; ln2++) {
          const url = links[ln2].url;
          const fullUrl = state.md.normalizeLink(url);
          if (!state.md.validateLink(fullUrl)) {
            continue;
          }
          let urlText = links[ln2].text;
          if (!links[ln2].schema) {
            urlText = state.md.normalizeLinkText("http://" + urlText).replace(/^http:\/\//, "");
          } else if (links[ln2].schema === "mailto:" && !/^mailto:/i.test(urlText)) {
            urlText = state.md.normalizeLinkText("mailto:" + urlText).replace(/^mailto:/, "");
          } else {
            urlText = state.md.normalizeLinkText(urlText);
          }
          const pos = links[ln2].index;
          if (pos > lastPos) {
            const token = new state.Token("text", "", 0);
            token.content = text2.slice(lastPos, pos);
            token.level = level;
            nodes.push(token);
          }
          const token_o = new state.Token("link_open", "a", 1);
          token_o.attrs = [["href", fullUrl]];
          token_o.level = level++;
          token_o.markup = "linkify";
          token_o.info = "auto";
          nodes.push(token_o);
          const token_t = new state.Token("text", "", 0);
          token_t.content = urlText;
          token_t.level = level;
          nodes.push(token_t);
          const token_c = new state.Token("link_close", "a", -1);
          token_c.level = --level;
          token_c.markup = "linkify";
          token_c.info = "auto";
          nodes.push(token_c);
          lastPos = links[ln2].lastIndex;
        }
        if (lastPos < text2.length) {
          const token = new state.Token("text", "", 0);
          token.content = text2.slice(lastPos);
          token.level = level;
          nodes.push(token);
        }
        blockTokens[j].children = tokens = arrayReplaceAt(tokens, i, nodes);
      }
    }
  }
}

// node_modules/markdown-it/lib/rules_core/replacements.mjs
var RARE_RE = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/;
var SCOPED_ABBR_TEST_RE = /\((c|tm|r)\)/i;
var SCOPED_ABBR_RE = /\((c|tm|r)\)/ig;
var SCOPED_ABBR = {
  c: "\xA9",
  r: "\xAE",
  tm: "\u2122"
};
function replaceFn(match2, name) {
  return SCOPED_ABBR[name.toLowerCase()];
}
function replace_scoped(inlineTokens) {
  let inside_autolink = 0;
  for (let i = inlineTokens.length - 1; i >= 0; i--) {
    const token = inlineTokens[i];
    if (token.type === "text" && !inside_autolink) {
      token.content = token.content.replace(SCOPED_ABBR_RE, replaceFn);
    }
    if (token.type === "link_open" && token.info === "auto") {
      inside_autolink--;
    }
    if (token.type === "link_close" && token.info === "auto") {
      inside_autolink++;
    }
  }
}
function replace_rare(inlineTokens) {
  let inside_autolink = 0;
  for (let i = inlineTokens.length - 1; i >= 0; i--) {
    const token = inlineTokens[i];
    if (token.type === "text" && !inside_autolink) {
      if (RARE_RE.test(token.content)) {
        token.content = token.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013");
      }
    }
    if (token.type === "link_open" && token.info === "auto") {
      inside_autolink--;
    }
    if (token.type === "link_close" && token.info === "auto") {
      inside_autolink++;
    }
  }
}
function replace(state) {
  let blkIdx;
  if (!state.md.options.typographer) {
    return;
  }
  for (blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
    if (state.tokens[blkIdx].type !== "inline") {
      continue;
    }
    if (SCOPED_ABBR_TEST_RE.test(state.tokens[blkIdx].content)) {
      replace_scoped(state.tokens[blkIdx].children);
    }
    if (RARE_RE.test(state.tokens[blkIdx].content)) {
      replace_rare(state.tokens[blkIdx].children);
    }
  }
}

// node_modules/markdown-it/lib/rules_core/smartquotes.mjs
var QUOTE_TEST_RE = /['"]/;
var QUOTE_RE = /['"]/g;
var APOSTROPHE = "\u2019";
function replaceAt(str, index, ch) {
  return str.slice(0, index) + ch + str.slice(index + 1);
}
function process_inlines(tokens, state) {
  let j;
  const stack = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const thisLevel = tokens[i].level;
    for (j = stack.length - 1; j >= 0; j--) {
      if (stack[j].level <= thisLevel) {
        break;
      }
    }
    stack.length = j + 1;
    if (token.type !== "text") {
      continue;
    }
    let text2 = token.content;
    let pos = 0;
    let max2 = text2.length;
    OUTER:
      while (pos < max2) {
        QUOTE_RE.lastIndex = pos;
        const t = QUOTE_RE.exec(text2);
        if (!t) {
          break;
        }
        let canOpen = true;
        let canClose = true;
        pos = t.index + 1;
        const isSingle = t[0] === "'";
        let lastChar = 32;
        if (t.index - 1 >= 0) {
          lastChar = text2.charCodeAt(t.index - 1);
        } else {
          for (j = i - 1; j >= 0; j--) {
            if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
            if (!tokens[j].content) continue;
            lastChar = tokens[j].content.charCodeAt(tokens[j].content.length - 1);
            break;
          }
        }
        let nextChar = 32;
        if (pos < max2) {
          nextChar = text2.charCodeAt(pos);
        } else {
          for (j = i + 1; j < tokens.length; j++) {
            if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
            if (!tokens[j].content) continue;
            nextChar = tokens[j].content.charCodeAt(0);
            break;
          }
        }
        const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctChar(String.fromCharCode(lastChar));
        const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctChar(String.fromCharCode(nextChar));
        const isLastWhiteSpace = isWhiteSpace(lastChar);
        const isNextWhiteSpace = isWhiteSpace(nextChar);
        if (isNextWhiteSpace) {
          canOpen = false;
        } else if (isNextPunctChar) {
          if (!(isLastWhiteSpace || isLastPunctChar)) {
            canOpen = false;
          }
        }
        if (isLastWhiteSpace) {
          canClose = false;
        } else if (isLastPunctChar) {
          if (!(isNextWhiteSpace || isNextPunctChar)) {
            canClose = false;
          }
        }
        if (nextChar === 34 && t[0] === '"') {
          if (lastChar >= 48 && lastChar <= 57) {
            canClose = canOpen = false;
          }
        }
        if (canOpen && canClose) {
          canOpen = isLastPunctChar;
          canClose = isNextPunctChar;
        }
        if (!canOpen && !canClose) {
          if (isSingle) {
            token.content = replaceAt(token.content, t.index, APOSTROPHE);
          }
          continue;
        }
        if (canClose) {
          for (j = stack.length - 1; j >= 0; j--) {
            let item = stack[j];
            if (stack[j].level < thisLevel) {
              break;
            }
            if (item.single === isSingle && stack[j].level === thisLevel) {
              item = stack[j];
              let openQuote;
              let closeQuote;
              if (isSingle) {
                openQuote = state.md.options.quotes[2];
                closeQuote = state.md.options.quotes[3];
              } else {
                openQuote = state.md.options.quotes[0];
                closeQuote = state.md.options.quotes[1];
              }
              token.content = replaceAt(token.content, t.index, closeQuote);
              tokens[item.token].content = replaceAt(
                tokens[item.token].content,
                item.pos,
                openQuote
              );
              pos += closeQuote.length - 1;
              if (item.token === i) {
                pos += openQuote.length - 1;
              }
              text2 = token.content;
              max2 = text2.length;
              stack.length = j;
              continue OUTER;
            }
          }
        }
        if (canOpen) {
          stack.push({
            token: i,
            pos: t.index,
            single: isSingle,
            level: thisLevel
          });
        } else if (canClose && isSingle) {
          token.content = replaceAt(token.content, t.index, APOSTROPHE);
        }
      }
  }
}
function smartquotes(state) {
  if (!state.md.options.typographer) {
    return;
  }
  for (let blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
    if (state.tokens[blkIdx].type !== "inline" || !QUOTE_TEST_RE.test(state.tokens[blkIdx].content)) {
      continue;
    }
    process_inlines(state.tokens[blkIdx].children, state);
  }
}

// node_modules/markdown-it/lib/rules_core/text_join.mjs
function text_join(state) {
  let curr, last;
  const blockTokens = state.tokens;
  const l = blockTokens.length;
  for (let j = 0; j < l; j++) {
    if (blockTokens[j].type !== "inline") continue;
    const tokens = blockTokens[j].children;
    const max2 = tokens.length;
    for (curr = 0; curr < max2; curr++) {
      if (tokens[curr].type === "text_special") {
        tokens[curr].type = "text";
      }
    }
    for (curr = last = 0; curr < max2; curr++) {
      if (tokens[curr].type === "text" && curr + 1 < max2 && tokens[curr + 1].type === "text") {
        tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
      } else {
        if (curr !== last) {
          tokens[last] = tokens[curr];
        }
        last++;
      }
    }
    if (curr !== last) {
      tokens.length = last;
    }
  }
}

// node_modules/markdown-it/lib/parser_core.mjs
var _rules = [
  ["normalize", normalize],
  ["block", block],
  ["inline", inline],
  ["linkify", linkify],
  ["replacements", replace],
  ["smartquotes", smartquotes],
  // `text_join` finds `text_special` tokens (for escape sequences)
  // and joins them with the rest of the text
  ["text_join", text_join]
];
function Core() {
  this.ruler = new ruler_default();
  for (let i = 0; i < _rules.length; i++) {
    this.ruler.push(_rules[i][0], _rules[i][1]);
  }
}
Core.prototype.process = function(state) {
  const rules = this.ruler.getRules("");
  for (let i = 0, l = rules.length; i < l; i++) {
    rules[i](state);
  }
};
Core.prototype.State = state_core_default;
var parser_core_default = Core;

// node_modules/markdown-it/lib/rules_block/state_block.mjs
function StateBlock(src, md, env, tokens) {
  this.src = src;
  this.md = md;
  this.env = env;
  this.tokens = tokens;
  this.bMarks = [];
  this.eMarks = [];
  this.tShift = [];
  this.sCount = [];
  this.bsCount = [];
  this.blkIndent = 0;
  this.line = 0;
  this.lineMax = 0;
  this.tight = false;
  this.ddIndent = -1;
  this.listIndent = -1;
  this.parentType = "root";
  this.level = 0;
  const s = this.src;
  for (let start = 0, pos = 0, indent = 0, offset = 0, len = s.length, indent_found = false; pos < len; pos++) {
    const ch = s.charCodeAt(pos);
    if (!indent_found) {
      if (isSpace(ch)) {
        indent++;
        if (ch === 9) {
          offset += 4 - offset % 4;
        } else {
          offset++;
        }
        continue;
      } else {
        indent_found = true;
      }
    }
    if (ch === 10 || pos === len - 1) {
      if (ch !== 10) {
        pos++;
      }
      this.bMarks.push(start);
      this.eMarks.push(pos);
      this.tShift.push(indent);
      this.sCount.push(offset);
      this.bsCount.push(0);
      indent_found = false;
      indent = 0;
      offset = 0;
      start = pos + 1;
    }
  }
  this.bMarks.push(s.length);
  this.eMarks.push(s.length);
  this.tShift.push(0);
  this.sCount.push(0);
  this.bsCount.push(0);
  this.lineMax = this.bMarks.length - 1;
}
StateBlock.prototype.push = function(type, tag, nesting) {
  const token = new token_default(type, tag, nesting);
  token.block = true;
  if (nesting < 0) this.level--;
  token.level = this.level;
  if (nesting > 0) this.level++;
  this.tokens.push(token);
  return token;
};
StateBlock.prototype.isEmpty = function isEmpty(line) {
  return this.bMarks[line] + this.tShift[line] >= this.eMarks[line];
};
StateBlock.prototype.skipEmptyLines = function skipEmptyLines(from) {
  for (let max2 = this.lineMax; from < max2; from++) {
    if (this.bMarks[from] + this.tShift[from] < this.eMarks[from]) {
      break;
    }
  }
  return from;
};
StateBlock.prototype.skipSpaces = function skipSpaces(pos) {
  for (let max2 = this.src.length; pos < max2; pos++) {
    const ch = this.src.charCodeAt(pos);
    if (!isSpace(ch)) {
      break;
    }
  }
  return pos;
};
StateBlock.prototype.skipSpacesBack = function skipSpacesBack(pos, min) {
  if (pos <= min) {
    return pos;
  }
  while (pos > min) {
    if (!isSpace(this.src.charCodeAt(--pos))) {
      return pos + 1;
    }
  }
  return pos;
};
StateBlock.prototype.skipChars = function skipChars(pos, code2) {
  for (let max2 = this.src.length; pos < max2; pos++) {
    if (this.src.charCodeAt(pos) !== code2) {
      break;
    }
  }
  return pos;
};
StateBlock.prototype.skipCharsBack = function skipCharsBack(pos, code2, min) {
  if (pos <= min) {
    return pos;
  }
  while (pos > min) {
    if (code2 !== this.src.charCodeAt(--pos)) {
      return pos + 1;
    }
  }
  return pos;
};
StateBlock.prototype.getLines = function getLines(begin, end, indent, keepLastLF) {
  if (begin >= end) {
    return "";
  }
  const queue = new Array(end - begin);
  for (let i = 0, line = begin; line < end; line++, i++) {
    let lineIndent = 0;
    const lineStart = this.bMarks[line];
    let first = lineStart;
    let last;
    if (line + 1 < end || keepLastLF) {
      last = this.eMarks[line] + 1;
    } else {
      last = this.eMarks[line];
    }
    while (first < last && lineIndent < indent) {
      const ch = this.src.charCodeAt(first);
      if (isSpace(ch)) {
        if (ch === 9) {
          lineIndent += 4 - (lineIndent + this.bsCount[line]) % 4;
        } else {
          lineIndent++;
        }
      } else if (first - lineStart < this.tShift[line]) {
        lineIndent++;
      } else {
        break;
      }
      first++;
    }
    if (lineIndent > indent) {
      queue[i] = new Array(lineIndent - indent + 1).join(" ") + this.src.slice(first, last);
    } else {
      queue[i] = this.src.slice(first, last);
    }
  }
  return queue.join("");
};
StateBlock.prototype.Token = token_default;
var state_block_default = StateBlock;

// node_modules/markdown-it/lib/rules_block/table.mjs
var MAX_AUTOCOMPLETED_CELLS = 65536;
function getLine(state, line) {
  const pos = state.bMarks[line] + state.tShift[line];
  const max2 = state.eMarks[line];
  return state.src.slice(pos, max2);
}
function escapedSplit(str) {
  const result = [];
  const max2 = str.length;
  let pos = 0;
  let ch = str.charCodeAt(pos);
  let isEscaped = false;
  let lastPos = 0;
  let current = "";
  while (pos < max2) {
    if (ch === 124) {
      if (!isEscaped) {
        result.push(current + str.substring(lastPos, pos));
        current = "";
        lastPos = pos + 1;
      } else {
        current += str.substring(lastPos, pos - 1);
        lastPos = pos;
      }
    }
    isEscaped = ch === 92;
    pos++;
    ch = str.charCodeAt(pos);
  }
  result.push(current + str.substring(lastPos));
  return result;
}
function table(state, startLine, endLine, silent) {
  if (startLine + 2 > endLine) {
    return false;
  }
  let nextLine = startLine + 1;
  if (state.sCount[nextLine] < state.blkIndent) {
    return false;
  }
  if (state.sCount[nextLine] - state.blkIndent >= 4) {
    return false;
  }
  let pos = state.bMarks[nextLine] + state.tShift[nextLine];
  if (pos >= state.eMarks[nextLine]) {
    return false;
  }
  const firstCh = state.src.charCodeAt(pos++);
  if (firstCh !== 124 && firstCh !== 45 && firstCh !== 58) {
    return false;
  }
  if (pos >= state.eMarks[nextLine]) {
    return false;
  }
  const secondCh = state.src.charCodeAt(pos++);
  if (secondCh !== 124 && secondCh !== 45 && secondCh !== 58 && !isSpace(secondCh)) {
    return false;
  }
  if (firstCh === 45 && isSpace(secondCh)) {
    return false;
  }
  while (pos < state.eMarks[nextLine]) {
    const ch = state.src.charCodeAt(pos);
    if (ch !== 124 && ch !== 45 && ch !== 58 && !isSpace(ch)) {
      return false;
    }
    pos++;
  }
  let lineText = getLine(state, startLine + 1);
  let columns = lineText.split("|");
  const aligns = [];
  for (let i = 0; i < columns.length; i++) {
    const t = columns[i].trim();
    if (!t) {
      if (i === 0 || i === columns.length - 1) {
        continue;
      } else {
        return false;
      }
    }
    if (!/^:?-+:?$/.test(t)) {
      return false;
    }
    if (t.charCodeAt(t.length - 1) === 58) {
      aligns.push(t.charCodeAt(0) === 58 ? "center" : "right");
    } else if (t.charCodeAt(0) === 58) {
      aligns.push("left");
    } else {
      aligns.push("");
    }
  }
  lineText = getLine(state, startLine).trim();
  if (lineText.indexOf("|") === -1) {
    return false;
  }
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  columns = escapedSplit(lineText);
  if (columns.length && columns[0] === "") columns.shift();
  if (columns.length && columns[columns.length - 1] === "") columns.pop();
  const columnCount = columns.length;
  if (columnCount === 0 || columnCount !== aligns.length) {
    return false;
  }
  if (silent) {
    return true;
  }
  const oldParentType = state.parentType;
  state.parentType = "table";
  const terminatorRules = state.md.block.ruler.getRules("blockquote");
  const token_to = state.push("table_open", "table", 1);
  const tableLines = [startLine, 0];
  token_to.map = tableLines;
  const token_tho = state.push("thead_open", "thead", 1);
  token_tho.map = [startLine, startLine + 1];
  const token_htro = state.push("tr_open", "tr", 1);
  token_htro.map = [startLine, startLine + 1];
  for (let i = 0; i < columns.length; i++) {
    const token_ho = state.push("th_open", "th", 1);
    if (aligns[i]) {
      token_ho.attrs = [["style", "text-align:" + aligns[i]]];
    }
    const token_il = state.push("inline", "", 0);
    token_il.content = columns[i].trim();
    token_il.children = [];
    state.push("th_close", "th", -1);
  }
  state.push("tr_close", "tr", -1);
  state.push("thead_close", "thead", -1);
  let tbodyLines;
  let autocompletedCells = 0;
  for (nextLine = startLine + 2; nextLine < endLine; nextLine++) {
    if (state.sCount[nextLine] < state.blkIndent) {
      break;
    }
    let terminate = false;
    for (let i = 0, l = terminatorRules.length; i < l; i++) {
      if (terminatorRules[i](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
    }
    if (terminate) {
      break;
    }
    lineText = getLine(state, nextLine).trim();
    if (!lineText) {
      break;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      break;
    }
    columns = escapedSplit(lineText);
    if (columns.length && columns[0] === "") columns.shift();
    if (columns.length && columns[columns.length - 1] === "") columns.pop();
    autocompletedCells += columnCount - columns.length;
    if (autocompletedCells > MAX_AUTOCOMPLETED_CELLS) {
      break;
    }
    if (nextLine === startLine + 2) {
      const token_tbo = state.push("tbody_open", "tbody", 1);
      token_tbo.map = tbodyLines = [startLine + 2, 0];
    }
    const token_tro = state.push("tr_open", "tr", 1);
    token_tro.map = [nextLine, nextLine + 1];
    for (let i = 0; i < columnCount; i++) {
      const token_tdo = state.push("td_open", "td", 1);
      if (aligns[i]) {
        token_tdo.attrs = [["style", "text-align:" + aligns[i]]];
      }
      const token_il = state.push("inline", "", 0);
      token_il.content = columns[i] ? columns[i].trim() : "";
      token_il.children = [];
      state.push("td_close", "td", -1);
    }
    state.push("tr_close", "tr", -1);
  }
  if (tbodyLines) {
    state.push("tbody_close", "tbody", -1);
    tbodyLines[1] = nextLine;
  }
  state.push("table_close", "table", -1);
  tableLines[1] = nextLine;
  state.parentType = oldParentType;
  state.line = nextLine;
  return true;
}

// node_modules/markdown-it/lib/rules_block/code.mjs
function code(state, startLine, endLine) {
  if (state.sCount[startLine] - state.blkIndent < 4) {
    return false;
  }
  let nextLine = startLine + 1;
  let last = nextLine;
  while (nextLine < endLine) {
    if (state.isEmpty(nextLine)) {
      nextLine++;
      continue;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      nextLine++;
      last = nextLine;
      continue;
    }
    break;
  }
  state.line = last;
  const token = state.push("code_block", "code", 0);
  token.content = state.getLines(startLine, last, 4 + state.blkIndent, false) + "\n";
  token.map = [startLine, state.line];
  return true;
}

// node_modules/markdown-it/lib/rules_block/fence.mjs
function fence(state, startLine, endLine, silent) {
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  let max2 = state.eMarks[startLine];
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  if (pos + 3 > max2) {
    return false;
  }
  const marker = state.src.charCodeAt(pos);
  if (marker !== 126 && marker !== 96) {
    return false;
  }
  let mem = pos;
  pos = state.skipChars(pos, marker);
  let len = pos - mem;
  if (len < 3) {
    return false;
  }
  const markup = state.src.slice(mem, pos);
  const params = state.src.slice(pos, max2);
  if (marker === 96) {
    if (params.indexOf(String.fromCharCode(marker)) >= 0) {
      return false;
    }
  }
  if (silent) {
    return true;
  }
  let nextLine = startLine;
  let haveEndMarker = false;
  for (; ; ) {
    nextLine++;
    if (nextLine >= endLine) {
      break;
    }
    pos = mem = state.bMarks[nextLine] + state.tShift[nextLine];
    max2 = state.eMarks[nextLine];
    if (pos < max2 && state.sCount[nextLine] < state.blkIndent) {
      break;
    }
    if (state.src.charCodeAt(pos) !== marker) {
      continue;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      continue;
    }
    pos = state.skipChars(pos, marker);
    if (pos - mem < len) {
      continue;
    }
    pos = state.skipSpaces(pos);
    if (pos < max2) {
      continue;
    }
    haveEndMarker = true;
    break;
  }
  len = state.sCount[startLine];
  state.line = nextLine + (haveEndMarker ? 1 : 0);
  const token = state.push("fence", "code", 0);
  token.info = params;
  token.content = state.getLines(startLine + 1, nextLine, len, true);
  token.markup = markup;
  token.map = [startLine, state.line];
  return true;
}

// node_modules/markdown-it/lib/rules_block/blockquote.mjs
function blockquote(state, startLine, endLine, silent) {
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  let max2 = state.eMarks[startLine];
  const oldLineMax = state.lineMax;
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  if (state.src.charCodeAt(pos) !== 62) {
    return false;
  }
  if (silent) {
    return true;
  }
  const oldBMarks = [];
  const oldBSCount = [];
  const oldSCount = [];
  const oldTShift = [];
  const terminatorRules = state.md.block.ruler.getRules("blockquote");
  const oldParentType = state.parentType;
  state.parentType = "blockquote";
  let lastLineEmpty = false;
  let nextLine;
  for (nextLine = startLine; nextLine < endLine; nextLine++) {
    const isOutdented = state.sCount[nextLine] < state.blkIndent;
    pos = state.bMarks[nextLine] + state.tShift[nextLine];
    max2 = state.eMarks[nextLine];
    if (pos >= max2) {
      break;
    }
    if (state.src.charCodeAt(pos++) === 62 && !isOutdented) {
      let initial = state.sCount[nextLine] + 1;
      let spaceAfterMarker;
      let adjustTab;
      if (state.src.charCodeAt(pos) === 32) {
        pos++;
        initial++;
        adjustTab = false;
        spaceAfterMarker = true;
      } else if (state.src.charCodeAt(pos) === 9) {
        spaceAfterMarker = true;
        if ((state.bsCount[nextLine] + initial) % 4 === 3) {
          pos++;
          initial++;
          adjustTab = false;
        } else {
          adjustTab = true;
        }
      } else {
        spaceAfterMarker = false;
      }
      let offset = initial;
      oldBMarks.push(state.bMarks[nextLine]);
      state.bMarks[nextLine] = pos;
      while (pos < max2) {
        const ch = state.src.charCodeAt(pos);
        if (isSpace(ch)) {
          if (ch === 9) {
            offset += 4 - (offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4;
          } else {
            offset++;
          }
        } else {
          break;
        }
        pos++;
      }
      lastLineEmpty = pos >= max2;
      oldBSCount.push(state.bsCount[nextLine]);
      state.bsCount[nextLine] = state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0);
      oldSCount.push(state.sCount[nextLine]);
      state.sCount[nextLine] = offset - initial;
      oldTShift.push(state.tShift[nextLine]);
      state.tShift[nextLine] = pos - state.bMarks[nextLine];
      continue;
    }
    if (lastLineEmpty) {
      break;
    }
    let terminate = false;
    for (let i = 0, l = terminatorRules.length; i < l; i++) {
      if (terminatorRules[i](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
    }
    if (terminate) {
      state.lineMax = nextLine;
      if (state.blkIndent !== 0) {
        oldBMarks.push(state.bMarks[nextLine]);
        oldBSCount.push(state.bsCount[nextLine]);
        oldTShift.push(state.tShift[nextLine]);
        oldSCount.push(state.sCount[nextLine]);
        state.sCount[nextLine] -= state.blkIndent;
      }
      break;
    }
    oldBMarks.push(state.bMarks[nextLine]);
    oldBSCount.push(state.bsCount[nextLine]);
    oldTShift.push(state.tShift[nextLine]);
    oldSCount.push(state.sCount[nextLine]);
    state.sCount[nextLine] = -1;
  }
  const oldIndent = state.blkIndent;
  state.blkIndent = 0;
  const token_o = state.push("blockquote_open", "blockquote", 1);
  token_o.markup = ">";
  const lines = [startLine, 0];
  token_o.map = lines;
  state.md.block.tokenize(state, startLine, nextLine);
  const token_c = state.push("blockquote_close", "blockquote", -1);
  token_c.markup = ">";
  state.lineMax = oldLineMax;
  state.parentType = oldParentType;
  lines[1] = state.line;
  for (let i = 0; i < oldTShift.length; i++) {
    state.bMarks[i + startLine] = oldBMarks[i];
    state.tShift[i + startLine] = oldTShift[i];
    state.sCount[i + startLine] = oldSCount[i];
    state.bsCount[i + startLine] = oldBSCount[i];
  }
  state.blkIndent = oldIndent;
  return true;
}

// node_modules/markdown-it/lib/rules_block/hr.mjs
function hr(state, startLine, endLine, silent) {
  const max2 = state.eMarks[startLine];
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  const marker = state.src.charCodeAt(pos++);
  if (marker !== 42 && marker !== 45 && marker !== 95) {
    return false;
  }
  let cnt = 1;
  while (pos < max2) {
    const ch = state.src.charCodeAt(pos++);
    if (ch !== marker && !isSpace(ch)) {
      return false;
    }
    if (ch === marker) {
      cnt++;
    }
  }
  if (cnt < 3) {
    return false;
  }
  if (silent) {
    return true;
  }
  state.line = startLine + 1;
  const token = state.push("hr", "hr", 0);
  token.map = [startLine, state.line];
  token.markup = Array(cnt + 1).join(String.fromCharCode(marker));
  return true;
}

// node_modules/markdown-it/lib/rules_block/list.mjs
function skipBulletListMarker(state, startLine) {
  const max2 = state.eMarks[startLine];
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  const marker = state.src.charCodeAt(pos++);
  if (marker !== 42 && marker !== 45 && marker !== 43) {
    return -1;
  }
  if (pos < max2) {
    const ch = state.src.charCodeAt(pos);
    if (!isSpace(ch)) {
      return -1;
    }
  }
  return pos;
}
function skipOrderedListMarker(state, startLine) {
  const start = state.bMarks[startLine] + state.tShift[startLine];
  const max2 = state.eMarks[startLine];
  let pos = start;
  if (pos + 1 >= max2) {
    return -1;
  }
  let ch = state.src.charCodeAt(pos++);
  if (ch < 48 || ch > 57) {
    return -1;
  }
  for (; ; ) {
    if (pos >= max2) {
      return -1;
    }
    ch = state.src.charCodeAt(pos++);
    if (ch >= 48 && ch <= 57) {
      if (pos - start >= 10) {
        return -1;
      }
      continue;
    }
    if (ch === 41 || ch === 46) {
      break;
    }
    return -1;
  }
  if (pos < max2) {
    ch = state.src.charCodeAt(pos);
    if (!isSpace(ch)) {
      return -1;
    }
  }
  return pos;
}
function markTightParagraphs(state, idx) {
  const level = state.level + 2;
  for (let i = idx + 2, l = state.tokens.length - 2; i < l; i++) {
    if (state.tokens[i].level === level && state.tokens[i].type === "paragraph_open") {
      state.tokens[i + 2].hidden = true;
      state.tokens[i].hidden = true;
      i += 2;
    }
  }
}
function list(state, startLine, endLine, silent) {
  let max2, pos, start, token;
  let nextLine = startLine;
  let tight = true;
  if (state.sCount[nextLine] - state.blkIndent >= 4) {
    return false;
  }
  if (state.listIndent >= 0 && state.sCount[nextLine] - state.listIndent >= 4 && state.sCount[nextLine] < state.blkIndent) {
    return false;
  }
  let isTerminatingParagraph = false;
  if (silent && state.parentType === "paragraph") {
    if (state.sCount[nextLine] >= state.blkIndent) {
      isTerminatingParagraph = true;
    }
  }
  let isOrdered;
  let markerValue;
  let posAfterMarker;
  if ((posAfterMarker = skipOrderedListMarker(state, nextLine)) >= 0) {
    isOrdered = true;
    start = state.bMarks[nextLine] + state.tShift[nextLine];
    markerValue = Number(state.src.slice(start, posAfterMarker - 1));
    if (isTerminatingParagraph && markerValue !== 1) return false;
  } else if ((posAfterMarker = skipBulletListMarker(state, nextLine)) >= 0) {
    isOrdered = false;
  } else {
    return false;
  }
  if (isTerminatingParagraph) {
    if (state.skipSpaces(posAfterMarker) >= state.eMarks[nextLine]) return false;
  }
  if (silent) {
    return true;
  }
  const markerCharCode = state.src.charCodeAt(posAfterMarker - 1);
  const listTokIdx = state.tokens.length;
  if (isOrdered) {
    token = state.push("ordered_list_open", "ol", 1);
    if (markerValue !== 1) {
      token.attrs = [["start", markerValue]];
    }
  } else {
    token = state.push("bullet_list_open", "ul", 1);
  }
  const listLines = [nextLine, 0];
  token.map = listLines;
  token.markup = String.fromCharCode(markerCharCode);
  let prevEmptyEnd = false;
  const terminatorRules = state.md.block.ruler.getRules("list");
  const oldParentType = state.parentType;
  state.parentType = "list";
  while (nextLine < endLine) {
    pos = posAfterMarker;
    max2 = state.eMarks[nextLine];
    const initial = state.sCount[nextLine] + posAfterMarker - (state.bMarks[nextLine] + state.tShift[nextLine]);
    let offset = initial;
    while (pos < max2) {
      const ch = state.src.charCodeAt(pos);
      if (ch === 9) {
        offset += 4 - (offset + state.bsCount[nextLine]) % 4;
      } else if (ch === 32) {
        offset++;
      } else {
        break;
      }
      pos++;
    }
    const contentStart = pos;
    let indentAfterMarker;
    if (contentStart >= max2) {
      indentAfterMarker = 1;
    } else {
      indentAfterMarker = offset - initial;
    }
    if (indentAfterMarker > 4) {
      indentAfterMarker = 1;
    }
    const indent = initial + indentAfterMarker;
    token = state.push("list_item_open", "li", 1);
    token.markup = String.fromCharCode(markerCharCode);
    const itemLines = [nextLine, 0];
    token.map = itemLines;
    if (isOrdered) {
      token.info = state.src.slice(start, posAfterMarker - 1);
    }
    const oldTight = state.tight;
    const oldTShift = state.tShift[nextLine];
    const oldSCount = state.sCount[nextLine];
    const oldListIndent = state.listIndent;
    state.listIndent = state.blkIndent;
    state.blkIndent = indent;
    state.tight = true;
    state.tShift[nextLine] = contentStart - state.bMarks[nextLine];
    state.sCount[nextLine] = offset;
    if (contentStart >= max2 && state.isEmpty(nextLine + 1)) {
      state.line = Math.min(state.line + 2, endLine);
    } else {
      state.md.block.tokenize(state, nextLine, endLine, true);
    }
    if (!state.tight || prevEmptyEnd) {
      tight = false;
    }
    prevEmptyEnd = state.line - nextLine > 1 && state.isEmpty(state.line - 1);
    state.blkIndent = state.listIndent;
    state.listIndent = oldListIndent;
    state.tShift[nextLine] = oldTShift;
    state.sCount[nextLine] = oldSCount;
    state.tight = oldTight;
    token = state.push("list_item_close", "li", -1);
    token.markup = String.fromCharCode(markerCharCode);
    nextLine = state.line;
    itemLines[1] = nextLine;
    if (nextLine >= endLine) {
      break;
    }
    if (state.sCount[nextLine] < state.blkIndent) {
      break;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      break;
    }
    let terminate = false;
    for (let i = 0, l = terminatorRules.length; i < l; i++) {
      if (terminatorRules[i](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
    }
    if (terminate) {
      break;
    }
    if (isOrdered) {
      posAfterMarker = skipOrderedListMarker(state, nextLine);
      if (posAfterMarker < 0) {
        break;
      }
      start = state.bMarks[nextLine] + state.tShift[nextLine];
    } else {
      posAfterMarker = skipBulletListMarker(state, nextLine);
      if (posAfterMarker < 0) {
        break;
      }
    }
    if (markerCharCode !== state.src.charCodeAt(posAfterMarker - 1)) {
      break;
    }
  }
  if (isOrdered) {
    token = state.push("ordered_list_close", "ol", -1);
  } else {
    token = state.push("bullet_list_close", "ul", -1);
  }
  token.markup = String.fromCharCode(markerCharCode);
  listLines[1] = nextLine;
  state.line = nextLine;
  state.parentType = oldParentType;
  if (tight) {
    markTightParagraphs(state, listTokIdx);
  }
  return true;
}

// node_modules/markdown-it/lib/rules_block/reference.mjs
function reference(state, startLine, _endLine, silent) {
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  let max2 = state.eMarks[startLine];
  let nextLine = startLine + 1;
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  if (state.src.charCodeAt(pos) !== 91) {
    return false;
  }
  function getNextLine(nextLine2) {
    const endLine = state.lineMax;
    if (nextLine2 >= endLine || state.isEmpty(nextLine2)) {
      return null;
    }
    let isContinuation = false;
    if (state.sCount[nextLine2] - state.blkIndent > 3) {
      isContinuation = true;
    }
    if (state.sCount[nextLine2] < 0) {
      isContinuation = true;
    }
    if (!isContinuation) {
      const terminatorRules = state.md.block.ruler.getRules("reference");
      const oldParentType = state.parentType;
      state.parentType = "reference";
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine2, endLine, true)) {
          terminate = true;
          break;
        }
      }
      state.parentType = oldParentType;
      if (terminate) {
        return null;
      }
    }
    const pos2 = state.bMarks[nextLine2] + state.tShift[nextLine2];
    const max3 = state.eMarks[nextLine2];
    return state.src.slice(pos2, max3 + 1);
  }
  let str = state.src.slice(pos, max2 + 1);
  max2 = str.length;
  let labelEnd = -1;
  for (pos = 1; pos < max2; pos++) {
    const ch = str.charCodeAt(pos);
    if (ch === 91) {
      return false;
    } else if (ch === 93) {
      labelEnd = pos;
      break;
    } else if (ch === 10) {
      const lineContent = getNextLine(nextLine);
      if (lineContent !== null) {
        str += lineContent;
        max2 = str.length;
        nextLine++;
      }
    } else if (ch === 92) {
      pos++;
      if (pos < max2 && str.charCodeAt(pos) === 10) {
        const lineContent = getNextLine(nextLine);
        if (lineContent !== null) {
          str += lineContent;
          max2 = str.length;
          nextLine++;
        }
      }
    }
  }
  if (labelEnd < 0 || str.charCodeAt(labelEnd + 1) !== 58) {
    return false;
  }
  for (pos = labelEnd + 2; pos < max2; pos++) {
    const ch = str.charCodeAt(pos);
    if (ch === 10) {
      const lineContent = getNextLine(nextLine);
      if (lineContent !== null) {
        str += lineContent;
        max2 = str.length;
        nextLine++;
      }
    } else if (isSpace(ch)) {
    } else {
      break;
    }
  }
  const destRes = state.md.helpers.parseLinkDestination(str, pos, max2);
  if (!destRes.ok) {
    return false;
  }
  const href = state.md.normalizeLink(destRes.str);
  if (!state.md.validateLink(href)) {
    return false;
  }
  pos = destRes.pos;
  const destEndPos = pos;
  const destEndLineNo = nextLine;
  const start = pos;
  for (; pos < max2; pos++) {
    const ch = str.charCodeAt(pos);
    if (ch === 10) {
      const lineContent = getNextLine(nextLine);
      if (lineContent !== null) {
        str += lineContent;
        max2 = str.length;
        nextLine++;
      }
    } else if (isSpace(ch)) {
    } else {
      break;
    }
  }
  let titleRes = state.md.helpers.parseLinkTitle(str, pos, max2);
  while (titleRes.can_continue) {
    const lineContent = getNextLine(nextLine);
    if (lineContent === null) break;
    str += lineContent;
    pos = max2;
    max2 = str.length;
    nextLine++;
    titleRes = state.md.helpers.parseLinkTitle(str, pos, max2, titleRes);
  }
  let title;
  if (pos < max2 && start !== pos && titleRes.ok) {
    title = titleRes.str;
    pos = titleRes.pos;
  } else {
    title = "";
    pos = destEndPos;
    nextLine = destEndLineNo;
  }
  while (pos < max2) {
    const ch = str.charCodeAt(pos);
    if (!isSpace(ch)) {
      break;
    }
    pos++;
  }
  if (pos < max2 && str.charCodeAt(pos) !== 10) {
    if (title) {
      title = "";
      pos = destEndPos;
      nextLine = destEndLineNo;
      while (pos < max2) {
        const ch = str.charCodeAt(pos);
        if (!isSpace(ch)) {
          break;
        }
        pos++;
      }
    }
  }
  if (pos < max2 && str.charCodeAt(pos) !== 10) {
    return false;
  }
  const label = normalizeReference(str.slice(1, labelEnd));
  if (!label) {
    return false;
  }
  if (silent) {
    return true;
  }
  if (typeof state.env.references === "undefined") {
    state.env.references = {};
  }
  if (typeof state.env.references[label] === "undefined") {
    state.env.references[label] = { title, href };
  }
  state.line = nextLine;
  return true;
}

// node_modules/markdown-it/lib/common/html_blocks.mjs
var html_blocks_default = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
];

// node_modules/markdown-it/lib/common/html_re.mjs
var attr_name = "[a-zA-Z_:][a-zA-Z0-9:._-]*";
var unquoted = "[^\"'=<>`\\x00-\\x20]+";
var single_quoted = "'[^']*'";
var double_quoted = '"[^"]*"';
var attr_value = "(?:" + unquoted + "|" + single_quoted + "|" + double_quoted + ")";
var attribute = "(?:\\s+" + attr_name + "(?:\\s*=\\s*" + attr_value + ")?)";
var open_tag = "<[A-Za-z][A-Za-z0-9\\-]*" + attribute + "*\\s*\\/?>";
var close_tag = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>";
var comment = "<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->";
var processing = "<[?][\\s\\S]*?[?]>";
var declaration = "<![A-Za-z][^>]*>";
var cdata = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>";
var HTML_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + "|" + comment + "|" + processing + "|" + declaration + "|" + cdata + ")");
var HTML_OPEN_CLOSE_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + ")");

// node_modules/markdown-it/lib/rules_block/html_block.mjs
var HTML_SEQUENCES = [
  [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, true],
  [/^<!--/, /-->/, true],
  [/^<\?/, /\?>/, true],
  [/^<![A-Z]/, />/, true],
  [/^<!\[CDATA\[/, /\]\]>/, true],
  [new RegExp("^</?(" + html_blocks_default.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, true],
  [new RegExp(HTML_OPEN_CLOSE_TAG_RE.source + "\\s*$"), /^$/, false]
];
function html_block(state, startLine, endLine, silent) {
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  let max2 = state.eMarks[startLine];
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  if (!state.md.options.html) {
    return false;
  }
  if (state.src.charCodeAt(pos) !== 60) {
    return false;
  }
  let lineText = state.src.slice(pos, max2);
  let i = 0;
  for (; i < HTML_SEQUENCES.length; i++) {
    if (HTML_SEQUENCES[i][0].test(lineText)) {
      break;
    }
  }
  if (i === HTML_SEQUENCES.length) {
    return false;
  }
  if (silent) {
    return HTML_SEQUENCES[i][2];
  }
  let nextLine = startLine + 1;
  if (!HTML_SEQUENCES[i][1].test(lineText)) {
    for (; nextLine < endLine; nextLine++) {
      if (state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      pos = state.bMarks[nextLine] + state.tShift[nextLine];
      max2 = state.eMarks[nextLine];
      lineText = state.src.slice(pos, max2);
      if (HTML_SEQUENCES[i][1].test(lineText)) {
        if (lineText.length !== 0) {
          nextLine++;
        }
        break;
      }
    }
  }
  state.line = nextLine;
  const token = state.push("html_block", "", 0);
  token.map = [startLine, nextLine];
  token.content = state.getLines(startLine, nextLine, state.blkIndent, true);
  return true;
}

// node_modules/markdown-it/lib/rules_block/heading.mjs
function heading(state, startLine, endLine, silent) {
  let pos = state.bMarks[startLine] + state.tShift[startLine];
  let max2 = state.eMarks[startLine];
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  let ch = state.src.charCodeAt(pos);
  if (ch !== 35 || pos >= max2) {
    return false;
  }
  let level = 1;
  ch = state.src.charCodeAt(++pos);
  while (ch === 35 && pos < max2 && level <= 6) {
    level++;
    ch = state.src.charCodeAt(++pos);
  }
  if (level > 6 || pos < max2 && !isSpace(ch)) {
    return false;
  }
  if (silent) {
    return true;
  }
  max2 = state.skipSpacesBack(max2, pos);
  const tmp = state.skipCharsBack(max2, 35, pos);
  if (tmp > pos && isSpace(state.src.charCodeAt(tmp - 1))) {
    max2 = tmp;
  }
  state.line = startLine + 1;
  const token_o = state.push("heading_open", "h" + String(level), 1);
  token_o.markup = "########".slice(0, level);
  token_o.map = [startLine, state.line];
  const token_i = state.push("inline", "", 0);
  token_i.content = state.src.slice(pos, max2).trim();
  token_i.map = [startLine, state.line];
  token_i.children = [];
  const token_c = state.push("heading_close", "h" + String(level), -1);
  token_c.markup = "########".slice(0, level);
  return true;
}

// node_modules/markdown-it/lib/rules_block/lheading.mjs
function lheading(state, startLine, endLine) {
  const terminatorRules = state.md.block.ruler.getRules("paragraph");
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  const oldParentType = state.parentType;
  state.parentType = "paragraph";
  let level = 0;
  let marker;
  let nextLine = startLine + 1;
  for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
    if (state.sCount[nextLine] - state.blkIndent > 3) {
      continue;
    }
    if (state.sCount[nextLine] >= state.blkIndent) {
      let pos = state.bMarks[nextLine] + state.tShift[nextLine];
      const max2 = state.eMarks[nextLine];
      if (pos < max2) {
        marker = state.src.charCodeAt(pos);
        if (marker === 45 || marker === 61) {
          pos = state.skipChars(pos, marker);
          pos = state.skipSpaces(pos);
          if (pos >= max2) {
            level = marker === 61 ? 1 : 2;
            break;
          }
        }
      }
    }
    if (state.sCount[nextLine] < 0) {
      continue;
    }
    let terminate = false;
    for (let i = 0, l = terminatorRules.length; i < l; i++) {
      if (terminatorRules[i](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
    }
    if (terminate) {
      break;
    }
  }
  if (!level) {
    return false;
  }
  const content = state.getLines(startLine, nextLine, state.blkIndent, false).trim();
  state.line = nextLine + 1;
  const token_o = state.push("heading_open", "h" + String(level), 1);
  token_o.markup = String.fromCharCode(marker);
  token_o.map = [startLine, state.line];
  const token_i = state.push("inline", "", 0);
  token_i.content = content;
  token_i.map = [startLine, state.line - 1];
  token_i.children = [];
  const token_c = state.push("heading_close", "h" + String(level), -1);
  token_c.markup = String.fromCharCode(marker);
  state.parentType = oldParentType;
  return true;
}

// node_modules/markdown-it/lib/rules_block/paragraph.mjs
function paragraph(state, startLine, endLine) {
  const terminatorRules = state.md.block.ruler.getRules("paragraph");
  const oldParentType = state.parentType;
  let nextLine = startLine + 1;
  state.parentType = "paragraph";
  for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
    if (state.sCount[nextLine] - state.blkIndent > 3) {
      continue;
    }
    if (state.sCount[nextLine] < 0) {
      continue;
    }
    let terminate = false;
    for (let i = 0, l = terminatorRules.length; i < l; i++) {
      if (terminatorRules[i](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
    }
    if (terminate) {
      break;
    }
  }
  const content = state.getLines(startLine, nextLine, state.blkIndent, false).trim();
  state.line = nextLine;
  const token_o = state.push("paragraph_open", "p", 1);
  token_o.map = [startLine, state.line];
  const token_i = state.push("inline", "", 0);
  token_i.content = content;
  token_i.map = [startLine, state.line];
  token_i.children = [];
  state.push("paragraph_close", "p", -1);
  state.parentType = oldParentType;
  return true;
}

// node_modules/markdown-it/lib/parser_block.mjs
var _rules2 = [
  // First 2 params - rule name & source. Secondary array - list of rules,
  // which can be terminated by this one.
  ["table", table, ["paragraph", "reference"]],
  ["code", code],
  ["fence", fence, ["paragraph", "reference", "blockquote", "list"]],
  ["blockquote", blockquote, ["paragraph", "reference", "blockquote", "list"]],
  ["hr", hr, ["paragraph", "reference", "blockquote", "list"]],
  ["list", list, ["paragraph", "reference", "blockquote"]],
  ["reference", reference],
  ["html_block", html_block, ["paragraph", "reference", "blockquote"]],
  ["heading", heading, ["paragraph", "reference", "blockquote"]],
  ["lheading", lheading],
  ["paragraph", paragraph]
];
function ParserBlock() {
  this.ruler = new ruler_default();
  for (let i = 0; i < _rules2.length; i++) {
    this.ruler.push(_rules2[i][0], _rules2[i][1], { alt: (_rules2[i][2] || []).slice() });
  }
}
ParserBlock.prototype.tokenize = function(state, startLine, endLine) {
  const rules = this.ruler.getRules("");
  const len = rules.length;
  const maxNesting = state.md.options.maxNesting;
  let line = startLine;
  let hasEmptyLines = false;
  while (line < endLine) {
    state.line = line = state.skipEmptyLines(line);
    if (line >= endLine) {
      break;
    }
    if (state.sCount[line] < state.blkIndent) {
      break;
    }
    if (state.level >= maxNesting) {
      state.line = endLine;
      break;
    }
    const prevLine = state.line;
    let ok = false;
    for (let i = 0; i < len; i++) {
      ok = rules[i](state, line, endLine, false);
      if (ok) {
        if (prevLine >= state.line) {
          throw new Error("block rule didn't increment state.line");
        }
        break;
      }
    }
    if (!ok) throw new Error("none of the block rules matched");
    state.tight = !hasEmptyLines;
    if (state.isEmpty(state.line - 1)) {
      hasEmptyLines = true;
    }
    line = state.line;
    if (line < endLine && state.isEmpty(line)) {
      hasEmptyLines = true;
      line++;
      state.line = line;
    }
  }
};
ParserBlock.prototype.parse = function(src, md, env, outTokens) {
  if (!src) {
    return;
  }
  const state = new this.State(src, md, env, outTokens);
  this.tokenize(state, state.line, state.lineMax);
};
ParserBlock.prototype.State = state_block_default;
var parser_block_default = ParserBlock;

// node_modules/markdown-it/lib/rules_inline/state_inline.mjs
function StateInline(src, md, env, outTokens) {
  this.src = src;
  this.env = env;
  this.md = md;
  this.tokens = outTokens;
  this.tokens_meta = Array(outTokens.length);
  this.pos = 0;
  this.posMax = this.src.length;
  this.level = 0;
  this.pending = "";
  this.pendingLevel = 0;
  this.cache = {};
  this.delimiters = [];
  this._prev_delimiters = [];
  this.backticks = {};
  this.backticksScanned = false;
  this.linkLevel = 0;
}
StateInline.prototype.pushPending = function() {
  const token = new token_default("text", "", 0);
  token.content = this.pending;
  token.level = this.pendingLevel;
  this.tokens.push(token);
  this.pending = "";
  return token;
};
StateInline.prototype.push = function(type, tag, nesting) {
  if (this.pending) {
    this.pushPending();
  }
  const token = new token_default(type, tag, nesting);
  let token_meta = null;
  if (nesting < 0) {
    this.level--;
    this.delimiters = this._prev_delimiters.pop();
  }
  token.level = this.level;
  if (nesting > 0) {
    this.level++;
    this._prev_delimiters.push(this.delimiters);
    this.delimiters = [];
    token_meta = { delimiters: this.delimiters };
  }
  this.pendingLevel = this.level;
  this.tokens.push(token);
  this.tokens_meta.push(token_meta);
  return token;
};
StateInline.prototype.scanDelims = function(start, canSplitWord) {
  const max2 = this.posMax;
  const marker = this.src.charCodeAt(start);
  const lastChar = start > 0 ? this.src.charCodeAt(start - 1) : 32;
  let pos = start;
  while (pos < max2 && this.src.charCodeAt(pos) === marker) {
    pos++;
  }
  const count = pos - start;
  const nextChar = pos < max2 ? this.src.charCodeAt(pos) : 32;
  const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctChar(String.fromCharCode(lastChar));
  const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctChar(String.fromCharCode(nextChar));
  const isLastWhiteSpace = isWhiteSpace(lastChar);
  const isNextWhiteSpace = isWhiteSpace(nextChar);
  const left_flanking = !isNextWhiteSpace && (!isNextPunctChar || isLastWhiteSpace || isLastPunctChar);
  const right_flanking = !isLastWhiteSpace && (!isLastPunctChar || isNextWhiteSpace || isNextPunctChar);
  const can_open = left_flanking && (canSplitWord || !right_flanking || isLastPunctChar);
  const can_close = right_flanking && (canSplitWord || !left_flanking || isNextPunctChar);
  return { can_open, can_close, length: count };
};
StateInline.prototype.Token = token_default;
var state_inline_default = StateInline;

// node_modules/markdown-it/lib/rules_inline/text.mjs
function isTerminatorChar(ch) {
  switch (ch) {
    case 10:
    case 33:
    case 35:
    case 36:
    case 37:
    case 38:
    case 42:
    case 43:
    case 45:
    case 58:
    case 60:
    case 61:
    case 62:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 125:
    case 126:
      return true;
    default:
      return false;
  }
}
function text(state, silent) {
  let pos = state.pos;
  while (pos < state.posMax && !isTerminatorChar(state.src.charCodeAt(pos))) {
    pos++;
  }
  if (pos === state.pos) {
    return false;
  }
  if (!silent) {
    state.pending += state.src.slice(state.pos, pos);
  }
  state.pos = pos;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/linkify.mjs
var SCHEME_RE = /(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;
function linkify2(state, silent) {
  if (!state.md.options.linkify) return false;
  if (state.linkLevel > 0) return false;
  const pos = state.pos;
  const max2 = state.posMax;
  if (pos + 3 > max2) return false;
  if (state.src.charCodeAt(pos) !== 58) return false;
  if (state.src.charCodeAt(pos + 1) !== 47) return false;
  if (state.src.charCodeAt(pos + 2) !== 47) return false;
  const match2 = state.pending.match(SCHEME_RE);
  if (!match2) return false;
  const proto = match2[1];
  const link2 = state.md.linkify.matchAtStart(state.src.slice(pos - proto.length));
  if (!link2) return false;
  let url = link2.url;
  if (url.length <= proto.length) return false;
  url = url.replace(/\*+$/, "");
  const fullUrl = state.md.normalizeLink(url);
  if (!state.md.validateLink(fullUrl)) return false;
  if (!silent) {
    state.pending = state.pending.slice(0, -proto.length);
    const token_o = state.push("link_open", "a", 1);
    token_o.attrs = [["href", fullUrl]];
    token_o.markup = "linkify";
    token_o.info = "auto";
    const token_t = state.push("text", "", 0);
    token_t.content = state.md.normalizeLinkText(url);
    const token_c = state.push("link_close", "a", -1);
    token_c.markup = "linkify";
    token_c.info = "auto";
  }
  state.pos += url.length - proto.length;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/newline.mjs
function newline(state, silent) {
  let pos = state.pos;
  if (state.src.charCodeAt(pos) !== 10) {
    return false;
  }
  const pmax = state.pending.length - 1;
  const max2 = state.posMax;
  if (!silent) {
    if (pmax >= 0 && state.pending.charCodeAt(pmax) === 32) {
      if (pmax >= 1 && state.pending.charCodeAt(pmax - 1) === 32) {
        let ws = pmax - 1;
        while (ws >= 1 && state.pending.charCodeAt(ws - 1) === 32) ws--;
        state.pending = state.pending.slice(0, ws);
        state.push("hardbreak", "br", 0);
      } else {
        state.pending = state.pending.slice(0, -1);
        state.push("softbreak", "br", 0);
      }
    } else {
      state.push("softbreak", "br", 0);
    }
  }
  pos++;
  while (pos < max2 && isSpace(state.src.charCodeAt(pos))) {
    pos++;
  }
  state.pos = pos;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/escape.mjs
var ESCAPED = [];
for (let i = 0; i < 256; i++) {
  ESCAPED.push(0);
}
"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(ch) {
  ESCAPED[ch.charCodeAt(0)] = 1;
});
function escape2(state, silent) {
  let pos = state.pos;
  const max2 = state.posMax;
  if (state.src.charCodeAt(pos) !== 92) return false;
  pos++;
  if (pos >= max2) return false;
  let ch1 = state.src.charCodeAt(pos);
  if (ch1 === 10) {
    if (!silent) {
      state.push("hardbreak", "br", 0);
    }
    pos++;
    while (pos < max2) {
      ch1 = state.src.charCodeAt(pos);
      if (!isSpace(ch1)) break;
      pos++;
    }
    state.pos = pos;
    return true;
  }
  let escapedStr = state.src[pos];
  if (ch1 >= 55296 && ch1 <= 56319 && pos + 1 < max2) {
    const ch2 = state.src.charCodeAt(pos + 1);
    if (ch2 >= 56320 && ch2 <= 57343) {
      escapedStr += state.src[pos + 1];
      pos++;
    }
  }
  const origStr = "\\" + escapedStr;
  if (!silent) {
    const token = state.push("text_special", "", 0);
    if (ch1 < 256 && ESCAPED[ch1] !== 0) {
      token.content = escapedStr;
    } else {
      token.content = origStr;
    }
    token.markup = origStr;
    token.info = "escape";
  }
  state.pos = pos + 1;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/backticks.mjs
function backtick(state, silent) {
  let pos = state.pos;
  const ch = state.src.charCodeAt(pos);
  if (ch !== 96) {
    return false;
  }
  const start = pos;
  pos++;
  const max2 = state.posMax;
  while (pos < max2 && state.src.charCodeAt(pos) === 96) {
    pos++;
  }
  const marker = state.src.slice(start, pos);
  const openerLength = marker.length;
  if (state.backticksScanned && (state.backticks[openerLength] || 0) <= start) {
    if (!silent) state.pending += marker;
    state.pos += openerLength;
    return true;
  }
  let matchEnd = pos;
  let matchStart;
  while ((matchStart = state.src.indexOf("`", matchEnd)) !== -1) {
    matchEnd = matchStart + 1;
    while (matchEnd < max2 && state.src.charCodeAt(matchEnd) === 96) {
      matchEnd++;
    }
    const closerLength = matchEnd - matchStart;
    if (closerLength === openerLength) {
      if (!silent) {
        const token = state.push("code_inline", "code", 0);
        token.markup = marker;
        token.content = state.src.slice(pos, matchStart).replace(/\n/g, " ").replace(/^ (.+) $/, "$1");
      }
      state.pos = matchEnd;
      return true;
    }
    state.backticks[closerLength] = matchStart;
  }
  state.backticksScanned = true;
  if (!silent) state.pending += marker;
  state.pos += openerLength;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/strikethrough.mjs
function strikethrough_tokenize(state, silent) {
  const start = state.pos;
  const marker = state.src.charCodeAt(start);
  if (silent) {
    return false;
  }
  if (marker !== 126) {
    return false;
  }
  const scanned = state.scanDelims(state.pos, true);
  let len = scanned.length;
  const ch = String.fromCharCode(marker);
  if (len < 2) {
    return false;
  }
  let token;
  if (len % 2) {
    token = state.push("text", "", 0);
    token.content = ch;
    len--;
  }
  for (let i = 0; i < len; i += 2) {
    token = state.push("text", "", 0);
    token.content = ch + ch;
    state.delimiters.push({
      marker,
      length: 0,
      // disable "rule of 3" length checks meant for emphasis
      token: state.tokens.length - 1,
      end: -1,
      open: scanned.can_open,
      close: scanned.can_close
    });
  }
  state.pos += scanned.length;
  return true;
}
function postProcess(state, delimiters) {
  let token;
  const loneMarkers = [];
  const max2 = delimiters.length;
  for (let i = 0; i < max2; i++) {
    const startDelim = delimiters[i];
    if (startDelim.marker !== 126) {
      continue;
    }
    if (startDelim.end === -1) {
      continue;
    }
    const endDelim = delimiters[startDelim.end];
    token = state.tokens[startDelim.token];
    token.type = "s_open";
    token.tag = "s";
    token.nesting = 1;
    token.markup = "~~";
    token.content = "";
    token = state.tokens[endDelim.token];
    token.type = "s_close";
    token.tag = "s";
    token.nesting = -1;
    token.markup = "~~";
    token.content = "";
    if (state.tokens[endDelim.token - 1].type === "text" && state.tokens[endDelim.token - 1].content === "~") {
      loneMarkers.push(endDelim.token - 1);
    }
  }
  while (loneMarkers.length) {
    const i = loneMarkers.pop();
    let j = i + 1;
    while (j < state.tokens.length && state.tokens[j].type === "s_close") {
      j++;
    }
    j--;
    if (i !== j) {
      token = state.tokens[j];
      state.tokens[j] = state.tokens[i];
      state.tokens[i] = token;
    }
  }
}
function strikethrough_postProcess(state) {
  const tokens_meta = state.tokens_meta;
  const max2 = state.tokens_meta.length;
  postProcess(state, state.delimiters);
  for (let curr = 0; curr < max2; curr++) {
    if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
      postProcess(state, tokens_meta[curr].delimiters);
    }
  }
}
var strikethrough_default = {
  tokenize: strikethrough_tokenize,
  postProcess: strikethrough_postProcess
};

// node_modules/markdown-it/lib/rules_inline/emphasis.mjs
function emphasis_tokenize(state, silent) {
  const start = state.pos;
  const marker = state.src.charCodeAt(start);
  if (silent) {
    return false;
  }
  if (marker !== 95 && marker !== 42) {
    return false;
  }
  const scanned = state.scanDelims(state.pos, marker === 42);
  for (let i = 0; i < scanned.length; i++) {
    const token = state.push("text", "", 0);
    token.content = String.fromCharCode(marker);
    state.delimiters.push({
      // Char code of the starting marker (number).
      //
      marker,
      // Total length of these series of delimiters.
      //
      length: scanned.length,
      // A position of the token this delimiter corresponds to.
      //
      token: state.tokens.length - 1,
      // If this delimiter is matched as a valid opener, `end` will be
      // equal to its position, otherwise it's `-1`.
      //
      end: -1,
      // Boolean flags that determine if this delimiter could open or close
      // an emphasis.
      //
      open: scanned.can_open,
      close: scanned.can_close
    });
  }
  state.pos += scanned.length;
  return true;
}
function postProcess2(state, delimiters) {
  const max2 = delimiters.length;
  for (let i = max2 - 1; i >= 0; i--) {
    const startDelim = delimiters[i];
    if (startDelim.marker !== 95 && startDelim.marker !== 42) {
      continue;
    }
    if (startDelim.end === -1) {
      continue;
    }
    const endDelim = delimiters[startDelim.end];
    const isStrong = i > 0 && delimiters[i - 1].end === startDelim.end + 1 && // check that first two markers match and adjacent
    delimiters[i - 1].marker === startDelim.marker && delimiters[i - 1].token === startDelim.token - 1 && // check that last two markers are adjacent (we can safely assume they match)
    delimiters[startDelim.end + 1].token === endDelim.token + 1;
    const ch = String.fromCharCode(startDelim.marker);
    const token_o = state.tokens[startDelim.token];
    token_o.type = isStrong ? "strong_open" : "em_open";
    token_o.tag = isStrong ? "strong" : "em";
    token_o.nesting = 1;
    token_o.markup = isStrong ? ch + ch : ch;
    token_o.content = "";
    const token_c = state.tokens[endDelim.token];
    token_c.type = isStrong ? "strong_close" : "em_close";
    token_c.tag = isStrong ? "strong" : "em";
    token_c.nesting = -1;
    token_c.markup = isStrong ? ch + ch : ch;
    token_c.content = "";
    if (isStrong) {
      state.tokens[delimiters[i - 1].token].content = "";
      state.tokens[delimiters[startDelim.end + 1].token].content = "";
      i--;
    }
  }
}
function emphasis_post_process(state) {
  const tokens_meta = state.tokens_meta;
  const max2 = state.tokens_meta.length;
  postProcess2(state, state.delimiters);
  for (let curr = 0; curr < max2; curr++) {
    if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
      postProcess2(state, tokens_meta[curr].delimiters);
    }
  }
}
var emphasis_default = {
  tokenize: emphasis_tokenize,
  postProcess: emphasis_post_process
};

// node_modules/markdown-it/lib/rules_inline/link.mjs
function link(state, silent) {
  let code2, label, res, ref;
  let href = "";
  let title = "";
  let start = state.pos;
  let parseReference = true;
  if (state.src.charCodeAt(state.pos) !== 91) {
    return false;
  }
  const oldPos = state.pos;
  const max2 = state.posMax;
  const labelStart = state.pos + 1;
  const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos, true);
  if (labelEnd < 0) {
    return false;
  }
  let pos = labelEnd + 1;
  if (pos < max2 && state.src.charCodeAt(pos) === 40) {
    parseReference = false;
    pos++;
    for (; pos < max2; pos++) {
      code2 = state.src.charCodeAt(pos);
      if (!isSpace(code2) && code2 !== 10) {
        break;
      }
    }
    if (pos >= max2) {
      return false;
    }
    start = pos;
    res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
    if (res.ok) {
      href = state.md.normalizeLink(res.str);
      if (state.md.validateLink(href)) {
        pos = res.pos;
      } else {
        href = "";
      }
      start = pos;
      for (; pos < max2; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
      if (pos < max2 && start !== pos && res.ok) {
        title = res.str;
        pos = res.pos;
        for (; pos < max2; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) {
            break;
          }
        }
      }
    }
    if (pos >= max2 || state.src.charCodeAt(pos) !== 41) {
      parseReference = true;
    }
    pos++;
  }
  if (parseReference) {
    if (typeof state.env.references === "undefined") {
      return false;
    }
    if (pos < max2 && state.src.charCodeAt(pos) === 91) {
      start = pos + 1;
      pos = state.md.helpers.parseLinkLabel(state, pos);
      if (pos >= 0) {
        label = state.src.slice(start, pos++);
      } else {
        pos = labelEnd + 1;
      }
    } else {
      pos = labelEnd + 1;
    }
    if (!label) {
      label = state.src.slice(labelStart, labelEnd);
    }
    ref = state.env.references[normalizeReference(label)];
    if (!ref) {
      state.pos = oldPos;
      return false;
    }
    href = ref.href;
    title = ref.title;
  }
  if (!silent) {
    state.pos = labelStart;
    state.posMax = labelEnd;
    const token_o = state.push("link_open", "a", 1);
    const attrs = [["href", href]];
    token_o.attrs = attrs;
    if (title) {
      attrs.push(["title", title]);
    }
    state.linkLevel++;
    state.md.inline.tokenize(state);
    state.linkLevel--;
    state.push("link_close", "a", -1);
  }
  state.pos = pos;
  state.posMax = max2;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/image.mjs
function image(state, silent) {
  let code2, content, label, pos, ref, res, title, start;
  let href = "";
  const oldPos = state.pos;
  const max2 = state.posMax;
  if (state.src.charCodeAt(state.pos) !== 33) {
    return false;
  }
  if (state.src.charCodeAt(state.pos + 1) !== 91) {
    return false;
  }
  const labelStart = state.pos + 2;
  const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos + 1, false);
  if (labelEnd < 0) {
    return false;
  }
  pos = labelEnd + 1;
  if (pos < max2 && state.src.charCodeAt(pos) === 40) {
    pos++;
    for (; pos < max2; pos++) {
      code2 = state.src.charCodeAt(pos);
      if (!isSpace(code2) && code2 !== 10) {
        break;
      }
    }
    if (pos >= max2) {
      return false;
    }
    start = pos;
    res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
    if (res.ok) {
      href = state.md.normalizeLink(res.str);
      if (state.md.validateLink(href)) {
        pos = res.pos;
      } else {
        href = "";
      }
    }
    start = pos;
    for (; pos < max2; pos++) {
      code2 = state.src.charCodeAt(pos);
      if (!isSpace(code2) && code2 !== 10) {
        break;
      }
    }
    res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
    if (pos < max2 && start !== pos && res.ok) {
      title = res.str;
      pos = res.pos;
      for (; pos < max2; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
    } else {
      title = "";
    }
    if (pos >= max2 || state.src.charCodeAt(pos) !== 41) {
      state.pos = oldPos;
      return false;
    }
    pos++;
  } else {
    if (typeof state.env.references === "undefined") {
      return false;
    }
    if (pos < max2 && state.src.charCodeAt(pos) === 91) {
      start = pos + 1;
      pos = state.md.helpers.parseLinkLabel(state, pos);
      if (pos >= 0) {
        label = state.src.slice(start, pos++);
      } else {
        pos = labelEnd + 1;
      }
    } else {
      pos = labelEnd + 1;
    }
    if (!label) {
      label = state.src.slice(labelStart, labelEnd);
    }
    ref = state.env.references[normalizeReference(label)];
    if (!ref) {
      state.pos = oldPos;
      return false;
    }
    href = ref.href;
    title = ref.title;
  }
  if (!silent) {
    content = state.src.slice(labelStart, labelEnd);
    const tokens = [];
    state.md.inline.parse(
      content,
      state.md,
      state.env,
      tokens
    );
    const token = state.push("image", "img", 0);
    const attrs = [["src", href], ["alt", ""]];
    token.attrs = attrs;
    token.children = tokens;
    token.content = content;
    if (title) {
      attrs.push(["title", title]);
    }
  }
  state.pos = pos;
  state.posMax = max2;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/autolink.mjs
var EMAIL_RE = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/;
var AUTOLINK_RE = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function autolink(state, silent) {
  let pos = state.pos;
  if (state.src.charCodeAt(pos) !== 60) {
    return false;
  }
  const start = state.pos;
  const max2 = state.posMax;
  for (; ; ) {
    if (++pos >= max2) return false;
    const ch = state.src.charCodeAt(pos);
    if (ch === 60) return false;
    if (ch === 62) break;
  }
  const url = state.src.slice(start + 1, pos);
  if (AUTOLINK_RE.test(url)) {
    const fullUrl = state.md.normalizeLink(url);
    if (!state.md.validateLink(fullUrl)) {
      return false;
    }
    if (!silent) {
      const token_o = state.push("link_open", "a", 1);
      token_o.attrs = [["href", fullUrl]];
      token_o.markup = "autolink";
      token_o.info = "auto";
      const token_t = state.push("text", "", 0);
      token_t.content = state.md.normalizeLinkText(url);
      const token_c = state.push("link_close", "a", -1);
      token_c.markup = "autolink";
      token_c.info = "auto";
    }
    state.pos += url.length + 2;
    return true;
  }
  if (EMAIL_RE.test(url)) {
    const fullUrl = state.md.normalizeLink("mailto:" + url);
    if (!state.md.validateLink(fullUrl)) {
      return false;
    }
    if (!silent) {
      const token_o = state.push("link_open", "a", 1);
      token_o.attrs = [["href", fullUrl]];
      token_o.markup = "autolink";
      token_o.info = "auto";
      const token_t = state.push("text", "", 0);
      token_t.content = state.md.normalizeLinkText(url);
      const token_c = state.push("link_close", "a", -1);
      token_c.markup = "autolink";
      token_c.info = "auto";
    }
    state.pos += url.length + 2;
    return true;
  }
  return false;
}

// node_modules/markdown-it/lib/rules_inline/html_inline.mjs
function isLinkOpen2(str) {
  return /^<a[>\s]/i.test(str);
}
function isLinkClose2(str) {
  return /^<\/a\s*>/i.test(str);
}
function isLetter(ch) {
  const lc2 = ch | 32;
  return lc2 >= 97 && lc2 <= 122;
}
function html_inline(state, silent) {
  if (!state.md.options.html) {
    return false;
  }
  const max2 = state.posMax;
  const pos = state.pos;
  if (state.src.charCodeAt(pos) !== 60 || pos + 2 >= max2) {
    return false;
  }
  const ch = state.src.charCodeAt(pos + 1);
  if (ch !== 33 && ch !== 63 && ch !== 47 && !isLetter(ch)) {
    return false;
  }
  const match2 = state.src.slice(pos).match(HTML_TAG_RE);
  if (!match2) {
    return false;
  }
  if (!silent) {
    const token = state.push("html_inline", "", 0);
    token.content = match2[0];
    if (isLinkOpen2(token.content)) state.linkLevel++;
    if (isLinkClose2(token.content)) state.linkLevel--;
  }
  state.pos += match2[0].length;
  return true;
}

// node_modules/markdown-it/lib/rules_inline/entity.mjs
var DIGITAL_RE = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i;
var NAMED_RE = /^&([a-z][a-z0-9]{1,31});/i;
function entity(state, silent) {
  const pos = state.pos;
  const max2 = state.posMax;
  if (state.src.charCodeAt(pos) !== 38) return false;
  if (pos + 1 >= max2) return false;
  const ch = state.src.charCodeAt(pos + 1);
  if (ch === 35) {
    const match2 = state.src.slice(pos).match(DIGITAL_RE);
    if (match2) {
      if (!silent) {
        const code2 = match2[1][0].toLowerCase() === "x" ? parseInt(match2[1].slice(1), 16) : parseInt(match2[1], 10);
        const token = state.push("text_special", "", 0);
        token.content = isValidEntityCode(code2) ? fromCodePoint2(code2) : fromCodePoint2(65533);
        token.markup = match2[0];
        token.info = "entity";
      }
      state.pos += match2[0].length;
      return true;
    }
  } else {
    const match2 = state.src.slice(pos).match(NAMED_RE);
    if (match2) {
      const decoded = decodeHTML(match2[0]);
      if (decoded !== match2[0]) {
        if (!silent) {
          const token = state.push("text_special", "", 0);
          token.content = decoded;
          token.markup = match2[0];
          token.info = "entity";
        }
        state.pos += match2[0].length;
        return true;
      }
    }
  }
  return false;
}

// node_modules/markdown-it/lib/rules_inline/balance_pairs.mjs
function processDelimiters(delimiters) {
  const openersBottom = {};
  const max2 = delimiters.length;
  if (!max2) return;
  let headerIdx = 0;
  let lastTokenIdx = -2;
  const jumps = [];
  for (let closerIdx = 0; closerIdx < max2; closerIdx++) {
    const closer = delimiters[closerIdx];
    jumps.push(0);
    if (delimiters[headerIdx].marker !== closer.marker || lastTokenIdx !== closer.token - 1) {
      headerIdx = closerIdx;
    }
    lastTokenIdx = closer.token;
    closer.length = closer.length || 0;
    if (!closer.close) continue;
    if (!openersBottom.hasOwnProperty(closer.marker)) {
      openersBottom[closer.marker] = [-1, -1, -1, -1, -1, -1];
    }
    const minOpenerIdx = openersBottom[closer.marker][(closer.open ? 3 : 0) + closer.length % 3];
    let openerIdx = headerIdx - jumps[headerIdx] - 1;
    let newMinOpenerIdx = openerIdx;
    for (; openerIdx > minOpenerIdx; openerIdx -= jumps[openerIdx] + 1) {
      const opener = delimiters[openerIdx];
      if (opener.marker !== closer.marker) continue;
      if (opener.open && opener.end < 0) {
        let isOddMatch = false;
        if (opener.close || closer.open) {
          if ((opener.length + closer.length) % 3 === 0) {
            if (opener.length % 3 !== 0 || closer.length % 3 !== 0) {
              isOddMatch = true;
            }
          }
        }
        if (!isOddMatch) {
          const lastJump = openerIdx > 0 && !delimiters[openerIdx - 1].open ? jumps[openerIdx - 1] + 1 : 0;
          jumps[closerIdx] = closerIdx - openerIdx + lastJump;
          jumps[openerIdx] = lastJump;
          closer.open = false;
          opener.end = closerIdx;
          opener.close = false;
          newMinOpenerIdx = -1;
          lastTokenIdx = -2;
          break;
        }
      }
    }
    if (newMinOpenerIdx !== -1) {
      openersBottom[closer.marker][(closer.open ? 3 : 0) + (closer.length || 0) % 3] = newMinOpenerIdx;
    }
  }
}
function link_pairs(state) {
  const tokens_meta = state.tokens_meta;
  const max2 = state.tokens_meta.length;
  processDelimiters(state.delimiters);
  for (let curr = 0; curr < max2; curr++) {
    if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
      processDelimiters(tokens_meta[curr].delimiters);
    }
  }
}

// node_modules/markdown-it/lib/rules_inline/fragments_join.mjs
function fragments_join(state) {
  let curr, last;
  let level = 0;
  const tokens = state.tokens;
  const max2 = state.tokens.length;
  for (curr = last = 0; curr < max2; curr++) {
    if (tokens[curr].nesting < 0) level--;
    tokens[curr].level = level;
    if (tokens[curr].nesting > 0) level++;
    if (tokens[curr].type === "text" && curr + 1 < max2 && tokens[curr + 1].type === "text") {
      tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
    } else {
      if (curr !== last) {
        tokens[last] = tokens[curr];
      }
      last++;
    }
  }
  if (curr !== last) {
    tokens.length = last;
  }
}

// node_modules/markdown-it/lib/parser_inline.mjs
var _rules3 = [
  ["text", text],
  ["linkify", linkify2],
  ["newline", newline],
  ["escape", escape2],
  ["backticks", backtick],
  ["strikethrough", strikethrough_default.tokenize],
  ["emphasis", emphasis_default.tokenize],
  ["link", link],
  ["image", image],
  ["autolink", autolink],
  ["html_inline", html_inline],
  ["entity", entity]
];
var _rules22 = [
  ["balance_pairs", link_pairs],
  ["strikethrough", strikethrough_default.postProcess],
  ["emphasis", emphasis_default.postProcess],
  // rules for pairs separate '**' into its own text tokens, which may be left unused,
  // rule below merges unused segments back with the rest of the text
  ["fragments_join", fragments_join]
];
function ParserInline() {
  this.ruler = new ruler_default();
  for (let i = 0; i < _rules3.length; i++) {
    this.ruler.push(_rules3[i][0], _rules3[i][1]);
  }
  this.ruler2 = new ruler_default();
  for (let i = 0; i < _rules22.length; i++) {
    this.ruler2.push(_rules22[i][0], _rules22[i][1]);
  }
}
ParserInline.prototype.skipToken = function(state) {
  const pos = state.pos;
  const rules = this.ruler.getRules("");
  const len = rules.length;
  const maxNesting = state.md.options.maxNesting;
  const cache = state.cache;
  if (typeof cache[pos] !== "undefined") {
    state.pos = cache[pos];
    return;
  }
  let ok = false;
  if (state.level < maxNesting) {
    for (let i = 0; i < len; i++) {
      state.level++;
      ok = rules[i](state, true);
      state.level--;
      if (ok) {
        if (pos >= state.pos) {
          throw new Error("inline rule didn't increment state.pos");
        }
        break;
      }
    }
  } else {
    state.pos = state.posMax;
  }
  if (!ok) {
    state.pos++;
  }
  cache[pos] = state.pos;
};
ParserInline.prototype.tokenize = function(state) {
  const rules = this.ruler.getRules("");
  const len = rules.length;
  const end = state.posMax;
  const maxNesting = state.md.options.maxNesting;
  while (state.pos < end) {
    const prevPos = state.pos;
    let ok = false;
    if (state.level < maxNesting) {
      for (let i = 0; i < len; i++) {
        ok = rules[i](state, false);
        if (ok) {
          if (prevPos >= state.pos) {
            throw new Error("inline rule didn't increment state.pos");
          }
          break;
        }
      }
    }
    if (ok) {
      if (state.pos >= end) {
        break;
      }
      continue;
    }
    state.pending += state.src[state.pos++];
  }
  if (state.pending) {
    state.pushPending();
  }
};
ParserInline.prototype.parse = function(str, md, env, outTokens) {
  const state = new this.State(str, md, env, outTokens);
  this.tokenize(state);
  const rules = this.ruler2.getRules("");
  const len = rules.length;
  for (let i = 0; i < len; i++) {
    rules[i](state);
  }
};
ParserInline.prototype.State = state_inline_default;
var parser_inline_default = ParserInline;

// node_modules/linkify-it/lib/re.mjs
function re_default(opts) {
  const re = {};
  opts = opts || {};
  re.src_Any = regex_default.source;
  re.src_Cc = regex_default2.source;
  re.src_Z = regex_default6.source;
  re.src_P = regex_default4.source;
  re.src_ZPCc = [re.src_Z, re.src_P, re.src_Cc].join("|");
  re.src_ZCc = [re.src_Z, re.src_Cc].join("|");
  const text_separators = "[><\uFF5C]";
  re.src_pseudo_letter = `(?:(?!${text_separators}|${re.src_ZPCc})${re.src_Any})`;
  re.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)";
  re.src_auth = `(?:(?:(?!${re.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`;
  re.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?";
  re.src_host_terminator = `(?=$|${text_separators}|${re.src_ZPCc})(?!${opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${re.src_ZPCc}))`;
  re.src_path = `(?:[/?#](?:(?!${re.src_ZCc}|${text_separators}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${re.src_ZCc}|\\]).)*\\]|\\((?:(?!${re.src_ZCc}|[)]).)*\\)|\\{(?:(?!${re.src_ZCc}|[}]).)*\\}|\\"(?:(?!${re.src_ZCc}|["]).)+\\"|\\'(?:(?!${re.src_ZCc}|[']).)+\\'|\\'(?=${re.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${re.src_ZCc}|[.]|$)|` + (opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + // allow `,,,` in paths
  `,(?!${re.src_ZCc}|$)|;(?!${re.src_ZCc}|$)|\\!+(?!${re.src_ZCc}|[!]|$)|\\?(?!${re.src_ZCc}|[?]|$))+|\\/)?`;
  re.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}';
  re.src_xn = "xn--[a-z0-9\\-]{1,59}";
  re.src_domain_root = // Allow letters & digits (http://test1)
  "(?:" + re.src_xn + `|${re.src_pseudo_letter}{1,63})`;
  re.src_domain = "(?:" + re.src_xn + `|(?:${re.src_pseudo_letter})|(?:${re.src_pseudo_letter}(?:-|${re.src_pseudo_letter}){0,61}${re.src_pseudo_letter}))`;
  re.src_host = `(?:(?:(?:(?:${re.src_domain})\\.)*${re.src_domain}))`;
  re.tpl_host_fuzzy = "(?:" + re.src_ip4 + `|(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%)))`;
  re.tpl_host_no_ip_fuzzy = `(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%))`;
  re.src_host_strict = re.src_host + re.src_host_terminator;
  re.tpl_host_fuzzy_strict = re.tpl_host_fuzzy + re.src_host_terminator;
  re.src_host_port_strict = re.src_host + re.src_port + re.src_host_terminator;
  re.tpl_host_port_fuzzy_strict = re.tpl_host_fuzzy + re.src_port + re.src_host_terminator;
  re.tpl_host_port_no_ip_fuzzy_strict = re.tpl_host_no_ip_fuzzy + re.src_port + re.src_host_terminator;
  re.tpl_host_fuzzy_test = `localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${re.src_ZPCc}|>|$))`;
  re.tpl_email_fuzzy = `(^|${text_separators}|"|\\(|${re.src_ZCc})(${re.src_email_name}@${re.tpl_host_fuzzy_strict})`;
  re.tpl_link_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
  // but can start with > (markdown blockquote)
  `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_fuzzy_strict}${re.src_path})`;
  re.tpl_link_no_ip_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
  // but can start with > (markdown blockquote)
  `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_no_ip_fuzzy_strict}${re.src_path})`;
  return re;
}

// node_modules/linkify-it/index.mjs
function assign2(obj) {
  const sources = Array.prototype.slice.call(arguments, 1);
  sources.forEach(function(source) {
    if (!source) {
      return;
    }
    Object.keys(source).forEach(function(key) {
      obj[key] = source[key];
    });
  });
  return obj;
}
function _class2(obj) {
  return Object.prototype.toString.call(obj);
}
function isString2(obj) {
  return _class2(obj) === "[object String]";
}
function isObject(obj) {
  return _class2(obj) === "[object Object]";
}
function isRegExp(obj) {
  return _class2(obj) === "[object RegExp]";
}
function isFunction(obj) {
  return _class2(obj) === "[object Function]";
}
function escapeRE2(str) {
  return str.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
}
var defaultOptions = {
  fuzzyLink: true,
  fuzzyEmail: true,
  fuzzyIP: false
};
function isOptionsObj(obj) {
  return Object.keys(obj || {}).reduce(function(acc, k) {
    return acc || defaultOptions.hasOwnProperty(k);
  }, false);
}
var defaultSchemas = {
  "http:": {
    validate: function(text2, pos, self) {
      const tail = text2.slice(pos);
      if (!self.re.http) {
        self.re.http = new RegExp(
          `^\\/\\/${self.re.src_auth}${self.re.src_host_port_strict}${self.re.src_path}`,
          "i"
        );
      }
      if (self.re.http.test(tail)) {
        return tail.match(self.re.http)[0].length;
      }
      return 0;
    }
  },
  "https:": "http:",
  "ftp:": "http:",
  "//": {
    validate: function(text2, pos, self) {
      const tail = text2.slice(pos);
      if (!self.re.no_http) {
        self.re.no_http = new RegExp(
          "^" + self.re.src_auth + // Don't allow single-level domains, because of false positives like '//test'
          // with code comments
          `(?:localhost|(?:(?:${self.re.src_domain})\\.)+${self.re.src_domain_root})` + self.re.src_port + self.re.src_host_terminator + self.re.src_path,
          "i"
        );
      }
      if (self.re.no_http.test(tail)) {
        if (pos >= 3 && text2[pos - 3] === ":") {
          return 0;
        }
        if (pos >= 3 && text2[pos - 3] === "/") {
          return 0;
        }
        return tail.match(self.re.no_http)[0].length;
      }
      return 0;
    }
  },
  "mailto:": {
    validate: function(text2, pos, self) {
      const tail = text2.slice(pos);
      if (!self.re.mailto) {
        self.re.mailto = new RegExp(
          `^${self.re.src_email_name}@${self.re.src_host_strict}`,
          "i"
        );
      }
      if (self.re.mailto.test(tail)) {
        return tail.match(self.re.mailto)[0].length;
      }
      return 0;
    }
  }
};
var tlds_2ch_src_re = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]";
var tlds_default = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
function createValidator(re) {
  return function(text2, pos) {
    const tail = text2.slice(pos);
    if (re.test(tail)) {
      return tail.match(re)[0].length;
    }
    return 0;
  };
}
function createNormalizer() {
  return function(match2, self) {
    self.normalize(match2);
  };
}
function compile(self) {
  const re = self.re = re_default(self.__opts__);
  const tlds2 = self.__tlds__.slice();
  self.onCompile();
  if (!self.__tlds_replaced__) {
    tlds2.push(tlds_2ch_src_re);
  }
  tlds2.push(re.src_xn);
  re.src_tlds = tlds2.join("|");
  function untpl(tpl) {
    return tpl.replace("%TLDS%", re.src_tlds);
  }
  re.email_fuzzy = RegExp(untpl(re.tpl_email_fuzzy), "i");
  re.email_fuzzy_global = RegExp(untpl(re.tpl_email_fuzzy), "ig");
  re.link_fuzzy = RegExp(untpl(re.tpl_link_fuzzy), "i");
  re.link_fuzzy_global = RegExp(untpl(re.tpl_link_fuzzy), "ig");
  re.link_no_ip_fuzzy = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "i");
  re.link_no_ip_fuzzy_global = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "ig");
  re.host_fuzzy_test = RegExp(untpl(re.tpl_host_fuzzy_test), "i");
  const aliases = [];
  self.__compiled__ = {};
  function schemaError(name, val) {
    throw new Error(`(LinkifyIt) Invalid schema "${name}": ${val}`);
  }
  Object.keys(self.__schemas__).forEach(function(name) {
    const val = self.__schemas__[name];
    if (val === null) {
      return;
    }
    const compiled = { validate: null, link: null };
    self.__compiled__[name] = compiled;
    if (isObject(val)) {
      if (isRegExp(val.validate)) {
        compiled.validate = createValidator(val.validate);
      } else if (isFunction(val.validate)) {
        compiled.validate = val.validate;
      } else {
        schemaError(name, val);
      }
      if (isFunction(val.normalize)) {
        compiled.normalize = val.normalize;
      } else if (!val.normalize) {
        compiled.normalize = createNormalizer();
      } else {
        schemaError(name, val);
      }
      return;
    }
    if (isString2(val)) {
      aliases.push(name);
      return;
    }
    schemaError(name, val);
  });
  aliases.forEach(function(alias) {
    if (!self.__compiled__[self.__schemas__[alias]]) {
      return;
    }
    self.__compiled__[alias].validate = self.__compiled__[self.__schemas__[alias]].validate;
    self.__compiled__[alias].normalize = self.__compiled__[self.__schemas__[alias]].normalize;
  });
  self.__compiled__[""] = { validate: null, normalize: createNormalizer() };
  const slist = Object.keys(self.__compiled__).filter(function(name) {
    return name.length > 0 && self.__compiled__[name];
  }).map(escapeRE2).join("|");
  self.re.schema_test = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "i");
  self.re.schema_search = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "ig");
  self.re.schema_at_start = RegExp(`^${self.re.schema_search.source}`, "i");
  self.re.pretest = RegExp(
    `(${self.re.schema_test.source})|(${self.re.host_fuzzy_test.source})|@`,
    "i"
  );
}
function Match(text2, schema, index, lastIndex) {
  const raw = text2.slice(index, lastIndex);
  this.schema = schema.toLowerCase();
  this.index = index;
  this.lastIndex = lastIndex;
  this.raw = raw;
  this.text = raw;
  this.url = raw;
}
function LinkifyIt(schemas, options) {
  if (!(this instanceof LinkifyIt)) {
    return new LinkifyIt(schemas, options);
  }
  if (!options) {
    if (isOptionsObj(schemas)) {
      options = schemas;
      schemas = {};
    }
  }
  this.__opts__ = assign2({}, defaultOptions, options);
  this.__schemas__ = assign2({}, defaultSchemas, schemas);
  this.__compiled__ = {};
  this.__tlds__ = tlds_default;
  this.__tlds_replaced__ = false;
  this.re = {};
  compile(this);
}
LinkifyIt.prototype.add = function add(schema, definition) {
  this.__schemas__[schema] = definition;
  compile(this);
  return this;
};
LinkifyIt.prototype.set = function set(options) {
  this.__opts__ = assign2(this.__opts__, options);
  return this;
};
LinkifyIt.prototype.test = function test(text2) {
  if (!text2.length) {
    return false;
  }
  let m, re;
  if (this.re.schema_test.test(text2)) {
    re = this.re.schema_search;
    re.lastIndex = 0;
    while ((m = re.exec(text2)) !== null) {
      if (this.testSchemaAt(text2, m[2], re.lastIndex)) {
        return true;
      }
    }
  }
  if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
    if (text2.search(this.re.host_fuzzy_test) >= 0) {
      if (text2.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy) !== null) {
        return true;
      }
    }
  }
  if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
    if (text2.indexOf("@") >= 0) {
      if (text2.match(this.re.email_fuzzy) !== null) {
        return true;
      }
    }
  }
  return false;
};
LinkifyIt.prototype.pretest = function pretest(text2) {
  return this.re.pretest.test(text2);
};
LinkifyIt.prototype.testSchemaAt = function testSchemaAt(text2, schema, pos) {
  if (!this.__compiled__[schema.toLowerCase()]) {
    return 0;
  }
  return this.__compiled__[schema.toLowerCase()].validate(text2, pos, this);
};
LinkifyIt.prototype.match = function match(text2) {
  const result = [];
  const type_schemed = [];
  const type_fuzzy_link = [];
  const type_fuzzy_email = [];
  let m, len, re;
  function choose(a, b) {
    if (!a) {
      return b;
    }
    if (!b) {
      return a;
    }
    if (a.index !== b.index) {
      return a.index < b.index ? a : b;
    }
    return a.lastIndex >= b.lastIndex ? a : b;
  }
  if (!text2.length) {
    return null;
  }
  if (this.re.schema_test.test(text2)) {
    re = this.re.schema_search;
    re.lastIndex = 0;
    while ((m = re.exec(text2)) !== null) {
      len = this.testSchemaAt(text2, m[2], re.lastIndex);
      if (len) {
        type_schemed.push({
          schema: m[2],
          index: m.index + m[1].length,
          lastIndex: m.index + m[0].length + len
        });
      }
    }
  }
  if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
    re = this.__opts__.fuzzyIP ? this.re.link_fuzzy_global : this.re.link_no_ip_fuzzy_global;
    re.lastIndex = 0;
    while ((m = re.exec(text2)) !== null) {
      type_fuzzy_link.push({
        schema: "",
        index: m.index + m[1].length,
        lastIndex: m.index + m[0].length
      });
    }
  }
  if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
    re = this.re.email_fuzzy_global;
    re.lastIndex = 0;
    while ((m = re.exec(text2)) !== null) {
      type_fuzzy_email.push({
        schema: "mailto:",
        index: m.index + m[1].length,
        lastIndex: m.index + m[0].length
      });
    }
  }
  const indexes = [0, 0, 0];
  let lastIndex = 0;
  for (; ; ) {
    const candidates = [
      type_schemed[indexes[0]],
      type_fuzzy_email[indexes[1]],
      type_fuzzy_link[indexes[2]]
    ];
    const candidate = choose(choose(candidates[0], candidates[1]), candidates[2]);
    if (!candidate) {
      break;
    }
    if (candidate === candidates[0]) {
      indexes[0]++;
    } else if (candidate === candidates[1]) {
      indexes[1]++;
    } else {
      indexes[2]++;
    }
    if (candidate.index < lastIndex) {
      continue;
    }
    const match2 = new Match(text2, candidate.schema, candidate.index, candidate.lastIndex);
    this.__compiled__[match2.schema].normalize(match2, this);
    result.push(match2);
    lastIndex = candidate.lastIndex;
  }
  if (result.length) {
    return result;
  }
  return null;
};
LinkifyIt.prototype.matchAtStart = function matchAtStart(text2) {
  if (!text2.length) return null;
  const m = this.re.schema_at_start.exec(text2);
  if (!m) return null;
  const len = this.testSchemaAt(text2, m[2], m[0].length);
  if (!len) return null;
  const match2 = new Match(text2, m[2], m.index + m[1].length, m.index + m[0].length + len);
  this.__compiled__[match2.schema].normalize(match2, this);
  return match2;
};
LinkifyIt.prototype.tlds = function tlds(list2, keepOld) {
  list2 = Array.isArray(list2) ? list2 : [list2];
  if (!keepOld) {
    this.__tlds__ = list2.slice();
    this.__tlds_replaced__ = true;
    compile(this);
    return this;
  }
  this.__tlds__ = this.__tlds__.concat(list2).sort().filter(function(el, idx, arr) {
    return el !== arr[idx - 1];
  }).reverse();
  compile(this);
  return this;
};
LinkifyIt.prototype.normalize = function normalize2(match2) {
  if (!match2.schema) {
    match2.url = `http://${match2.url}`;
  }
  if (match2.schema === "mailto:" && !/^mailto:/i.test(match2.url)) {
    match2.url = `mailto:${match2.url}`;
  }
};
LinkifyIt.prototype.onCompile = function onCompile() {
};
var linkify_it_default = LinkifyIt;

// node_modules/punycode.js/punycode.es6.js
var maxInt = 2147483647;
var base = 36;
var tMin = 1;
var tMax = 26;
var skew = 38;
var damp = 700;
var initialBias = 72;
var initialN = 128;
var delimiter = "-";
var regexPunycode = /^xn--/;
var regexNonASCII = /[^\0-\x7F]/;
var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
var errors = {
  "overflow": "Overflow: input needs wider integers to process",
  "not-basic": "Illegal input >= 0x80 (not a basic code point)",
  "invalid-input": "Invalid input"
};
var baseMinusTMin = base - tMin;
var floor = Math.floor;
var stringFromCharCode = String.fromCharCode;
function error(type) {
  throw new RangeError(errors[type]);
}
function map(array, callback) {
  const result = [];
  let length = array.length;
  while (length--) {
    result[length] = callback(array[length]);
  }
  return result;
}
function mapDomain(domain, callback) {
  const parts = domain.split("@");
  let result = "";
  if (parts.length > 1) {
    result = parts[0] + "@";
    domain = parts[1];
  }
  domain = domain.replace(regexSeparators, ".");
  const labels = domain.split(".");
  const encoded = map(labels, callback).join(".");
  return result + encoded;
}
function ucs2decode(string) {
  const output = [];
  let counter = 0;
  const length = string.length;
  while (counter < length) {
    const value = string.charCodeAt(counter++);
    if (value >= 55296 && value <= 56319 && counter < length) {
      const extra = string.charCodeAt(counter++);
      if ((extra & 64512) == 56320) {
        output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
      } else {
        output.push(value);
        counter--;
      }
    } else {
      output.push(value);
    }
  }
  return output;
}
var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
var basicToDigit = function(codePoint) {
  if (codePoint >= 48 && codePoint < 58) {
    return 26 + (codePoint - 48);
  }
  if (codePoint >= 65 && codePoint < 91) {
    return codePoint - 65;
  }
  if (codePoint >= 97 && codePoint < 123) {
    return codePoint - 97;
  }
  return base;
};
var digitToBasic = function(digit, flag) {
  return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
};
var adapt = function(delta, numPoints, firstTime) {
  let k = 0;
  delta = firstTime ? floor(delta / damp) : delta >> 1;
  delta += floor(delta / numPoints);
  for (; delta > baseMinusTMin * tMax >> 1; k += base) {
    delta = floor(delta / baseMinusTMin);
  }
  return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
};
var decode2 = function(input) {
  const output = [];
  const inputLength = input.length;
  let i = 0;
  let n = initialN;
  let bias = initialBias;
  let basic = input.lastIndexOf(delimiter);
  if (basic < 0) {
    basic = 0;
  }
  for (let j = 0; j < basic; ++j) {
    if (input.charCodeAt(j) >= 128) {
      error("not-basic");
    }
    output.push(input.charCodeAt(j));
  }
  for (let index = basic > 0 ? basic + 1 : 0; index < inputLength; ) {
    const oldi = i;
    for (let w = 1, k = base; ; k += base) {
      if (index >= inputLength) {
        error("invalid-input");
      }
      const digit = basicToDigit(input.charCodeAt(index++));
      if (digit >= base) {
        error("invalid-input");
      }
      if (digit > floor((maxInt - i) / w)) {
        error("overflow");
      }
      i += digit * w;
      const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
      if (digit < t) {
        break;
      }
      const baseMinusT = base - t;
      if (w > floor(maxInt / baseMinusT)) {
        error("overflow");
      }
      w *= baseMinusT;
    }
    const out = output.length + 1;
    bias = adapt(i - oldi, out, oldi == 0);
    if (floor(i / out) > maxInt - n) {
      error("overflow");
    }
    n += floor(i / out);
    i %= out;
    output.splice(i++, 0, n);
  }
  return String.fromCodePoint(...output);
};
var encode2 = function(input) {
  const output = [];
  input = ucs2decode(input);
  const inputLength = input.length;
  let n = initialN;
  let delta = 0;
  let bias = initialBias;
  for (const currentValue of input) {
    if (currentValue < 128) {
      output.push(stringFromCharCode(currentValue));
    }
  }
  const basicLength = output.length;
  let handledCPCount = basicLength;
  if (basicLength) {
    output.push(delimiter);
  }
  while (handledCPCount < inputLength) {
    let m = maxInt;
    for (const currentValue of input) {
      if (currentValue >= n && currentValue < m) {
        m = currentValue;
      }
    }
    const handledCPCountPlusOne = handledCPCount + 1;
    if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
      error("overflow");
    }
    delta += (m - n) * handledCPCountPlusOne;
    n = m;
    for (const currentValue of input) {
      if (currentValue < n && ++delta > maxInt) {
        error("overflow");
      }
      if (currentValue === n) {
        let q = delta;
        for (let k = base; ; k += base) {
          const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
          if (q < t) {
            break;
          }
          const qMinusT = q - t;
          const baseMinusT = base - t;
          output.push(
            stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0))
          );
          q = floor(qMinusT / baseMinusT);
        }
        output.push(stringFromCharCode(digitToBasic(q, 0)));
        bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
        delta = 0;
        ++handledCPCount;
      }
    }
    ++delta;
    ++n;
  }
  return output.join("");
};
var toUnicode = function(input) {
  return mapDomain(input, function(string) {
    return regexPunycode.test(string) ? decode2(string.slice(4).toLowerCase()) : string;
  });
};
var toASCII = function(input) {
  return mapDomain(input, function(string) {
    return regexNonASCII.test(string) ? "xn--" + encode2(string) : string;
  });
};
var punycode = {
  /**
   * A string representing the current Punycode.js version number.
   * @memberOf punycode
   * @type String
   */
  "version": "2.3.1",
  /**
   * An object of methods to convert from JavaScript's internal character
   * representation (UCS-2) to Unicode code points, and back.
   * @see <https://mathiasbynens.be/notes/javascript-encoding>
   * @memberOf punycode
   * @type Object
   */
  "ucs2": {
    "decode": ucs2decode,
    "encode": ucs2encode
  },
  "decode": decode2,
  "encode": encode2,
  "toASCII": toASCII,
  "toUnicode": toUnicode
};
var punycode_es6_default = punycode;

// node_modules/markdown-it/lib/presets/default.mjs
var default_default = {
  options: {
    // Enable HTML tags in source
    html: false,
    // Use '/' to close single tags (<br />)
    xhtmlOut: false,
    // Convert '\n' in paragraphs into <br>
    breaks: false,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: false,
    // Enable some language-neutral replacements + quotes beautification
    typographer: false,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "\u201C\u201D\u2018\u2019",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 100
  },
  components: {
    core: {},
    block: {},
    inline: {}
  }
};

// node_modules/markdown-it/lib/presets/zero.mjs
var zero_default = {
  options: {
    // Enable HTML tags in source
    html: false,
    // Use '/' to close single tags (<br />)
    xhtmlOut: false,
    // Convert '\n' in paragraphs into <br>
    breaks: false,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: false,
    // Enable some language-neutral replacements + quotes beautification
    typographer: false,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "\u201C\u201D\u2018\u2019",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 20
  },
  components: {
    core: {
      rules: [
        "normalize",
        "block",
        "inline",
        "text_join"
      ]
    },
    block: {
      rules: [
        "paragraph"
      ]
    },
    inline: {
      rules: [
        "text"
      ],
      rules2: [
        "balance_pairs",
        "fragments_join"
      ]
    }
  }
};

// node_modules/markdown-it/lib/presets/commonmark.mjs
var commonmark_default = {
  options: {
    // Enable HTML tags in source
    html: true,
    // Use '/' to close single tags (<br />)
    xhtmlOut: true,
    // Convert '\n' in paragraphs into <br>
    breaks: false,
    // CSS language prefix for fenced blocks
    langPrefix: "language-",
    // autoconvert URL-like texts to links
    linkify: false,
    // Enable some language-neutral replacements + quotes beautification
    typographer: false,
    // Double + single quotes replacement pairs, when typographer enabled,
    // and smartquotes on. Could be either a String or an Array.
    //
    // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
    // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
    quotes: "\u201C\u201D\u2018\u2019",
    /* “”‘’ */
    // Highlighter function. Should return escaped HTML,
    // or '' if the source string is not changed and should be escaped externaly.
    // If result starts with <pre... internal wrapper is skipped.
    //
    // function (/*str, lang*/) { return ''; }
    //
    highlight: null,
    // Internal protection, recursion limit
    maxNesting: 20
  },
  components: {
    core: {
      rules: [
        "normalize",
        "block",
        "inline",
        "text_join"
      ]
    },
    block: {
      rules: [
        "blockquote",
        "code",
        "fence",
        "heading",
        "hr",
        "html_block",
        "lheading",
        "list",
        "reference",
        "paragraph"
      ]
    },
    inline: {
      rules: [
        "autolink",
        "backticks",
        "emphasis",
        "entity",
        "escape",
        "html_inline",
        "image",
        "link",
        "newline",
        "text"
      ],
      rules2: [
        "balance_pairs",
        "emphasis",
        "fragments_join"
      ]
    }
  }
};

// node_modules/markdown-it/lib/index.mjs
var config = {
  default: default_default,
  zero: zero_default,
  commonmark: commonmark_default
};
var BAD_PROTO_RE = /^(vbscript|javascript|file|data):/;
var GOOD_DATA_RE = /^data:image\/(gif|png|jpeg|webp);/;
function validateLink(url) {
  const str = url.trim().toLowerCase();
  return BAD_PROTO_RE.test(str) ? GOOD_DATA_RE.test(str) : true;
}
var RECODE_HOSTNAME_FOR = ["http:", "https:", "mailto:"];
function normalizeLink(url) {
  const parsed = parse_default(url, true);
  if (parsed.hostname) {
    if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
      try {
        parsed.hostname = punycode_es6_default.toASCII(parsed.hostname);
      } catch (er) {
      }
    }
  }
  return encode_default(format(parsed));
}
function normalizeLinkText(url) {
  const parsed = parse_default(url, true);
  if (parsed.hostname) {
    if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
      try {
        parsed.hostname = punycode_es6_default.toUnicode(parsed.hostname);
      } catch (er) {
      }
    }
  }
  return decode_default(format(parsed), decode_default.defaultChars + "%");
}
function MarkdownIt(presetName, options) {
  if (!(this instanceof MarkdownIt)) {
    return new MarkdownIt(presetName, options);
  }
  if (!options) {
    if (!isString(presetName)) {
      options = presetName || {};
      presetName = "default";
    }
  }
  this.inline = new parser_inline_default();
  this.block = new parser_block_default();
  this.core = new parser_core_default();
  this.renderer = new renderer_default();
  this.linkify = new linkify_it_default();
  this.validateLink = validateLink;
  this.normalizeLink = normalizeLink;
  this.normalizeLinkText = normalizeLinkText;
  this.utils = utils_exports;
  this.helpers = assign({}, helpers_exports);
  this.options = {};
  this.configure(presetName);
  if (options) {
    this.set(options);
  }
}
MarkdownIt.prototype.set = function(options) {
  assign(this.options, options);
  return this;
};
MarkdownIt.prototype.configure = function(presets) {
  const self = this;
  if (isString(presets)) {
    const presetName = presets;
    presets = config[presetName];
    if (!presets) {
      throw new Error('Wrong `markdown-it` preset "' + presetName + '", check name');
    }
  }
  if (!presets) {
    throw new Error("Wrong `markdown-it` preset, can't be empty");
  }
  if (presets.options) {
    self.set(presets.options);
  }
  if (presets.components) {
    Object.keys(presets.components).forEach(function(name) {
      if (presets.components[name].rules) {
        self[name].ruler.enableOnly(presets.components[name].rules);
      }
      if (presets.components[name].rules2) {
        self[name].ruler2.enableOnly(presets.components[name].rules2);
      }
    });
  }
  return this;
};
MarkdownIt.prototype.enable = function(list2, ignoreInvalid) {
  let result = [];
  if (!Array.isArray(list2)) {
    list2 = [list2];
  }
  ["core", "block", "inline"].forEach(function(chain) {
    result = result.concat(this[chain].ruler.enable(list2, true));
  }, this);
  result = result.concat(this.inline.ruler2.enable(list2, true));
  const missed = list2.filter(function(name) {
    return result.indexOf(name) < 0;
  });
  if (missed.length && !ignoreInvalid) {
    throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + missed);
  }
  return this;
};
MarkdownIt.prototype.disable = function(list2, ignoreInvalid) {
  let result = [];
  if (!Array.isArray(list2)) {
    list2 = [list2];
  }
  ["core", "block", "inline"].forEach(function(chain) {
    result = result.concat(this[chain].ruler.disable(list2, true));
  }, this);
  result = result.concat(this.inline.ruler2.disable(list2, true));
  const missed = list2.filter(function(name) {
    return result.indexOf(name) < 0;
  });
  if (missed.length && !ignoreInvalid) {
    throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + missed);
  }
  return this;
};
MarkdownIt.prototype.use = function(plugin) {
  const args = [this].concat(Array.prototype.slice.call(arguments, 1));
  plugin.apply(plugin, args);
  return this;
};
MarkdownIt.prototype.parse = function(src, env) {
  if (typeof src !== "string") {
    throw new Error("Input data should be a String");
  }
  const state = new this.core.State(src, this, env);
  this.core.process(state);
  return state.tokens;
};
MarkdownIt.prototype.render = function(src, env) {
  env = env || {};
  return this.renderer.render(this.parse(src, env), this.options, env);
};
MarkdownIt.prototype.parseInline = function(src, env) {
  const state = new this.core.State(src, this, env);
  state.inlineMode = true;
  this.core.process(state);
  return state.tokens;
};
MarkdownIt.prototype.renderInline = function(src, env) {
  env = env || {};
  return this.renderer.render(this.parseInline(src, env), this.options, env);
};
var lib_default = MarkdownIt;

// node_modules/markdown-it-footnote/index.mjs
function render_footnote_anchor_name(tokens, idx, options, env) {
  const n = Number(tokens[idx].meta.id + 1).toString();
  let prefix = "";
  if (typeof env.docId === "string") prefix = `-${env.docId}-`;
  return prefix + n;
}
function render_footnote_caption(tokens, idx) {
  let n = Number(tokens[idx].meta.id + 1).toString();
  if (tokens[idx].meta.subId > 0) n += `:${tokens[idx].meta.subId}`;
  return `[${n}]`;
}
function render_footnote_ref(tokens, idx, options, env, slf) {
  const id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
  const caption = slf.rules.footnote_caption(tokens, idx, options, env, slf);
  let refid = id;
  if (tokens[idx].meta.subId > 0) refid += `:${tokens[idx].meta.subId}`;
  return `<sup class="footnote-ref"><a href="#fn${id}" id="fnref${refid}">${caption}</a></sup>`;
}
function render_footnote_block_open(tokens, idx, options) {
  return (options.xhtmlOut ? '<hr class="footnotes-sep" />\n' : '<hr class="footnotes-sep">\n') + '<section class="footnotes">\n<ol class="footnotes-list">\n';
}
function render_footnote_block_close() {
  return "</ol>\n</section>\n";
}
function render_footnote_open(tokens, idx, options, env, slf) {
  let id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
  if (tokens[idx].meta.subId > 0) id += `:${tokens[idx].meta.subId}`;
  return `<li id="fn${id}" class="footnote-item">`;
}
function render_footnote_close() {
  return "</li>\n";
}
function render_footnote_anchor(tokens, idx, options, env, slf) {
  let id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
  if (tokens[idx].meta.subId > 0) id += `:${tokens[idx].meta.subId}`;
  return ` <a href="#fnref${id}" class="footnote-backref">\u21A9\uFE0E</a>`;
}
function footnote_plugin(md) {
  const parseLinkLabel2 = md.helpers.parseLinkLabel;
  const isSpace2 = md.utils.isSpace;
  md.renderer.rules.footnote_ref = render_footnote_ref;
  md.renderer.rules.footnote_block_open = render_footnote_block_open;
  md.renderer.rules.footnote_block_close = render_footnote_block_close;
  md.renderer.rules.footnote_open = render_footnote_open;
  md.renderer.rules.footnote_close = render_footnote_close;
  md.renderer.rules.footnote_anchor = render_footnote_anchor;
  md.renderer.rules.footnote_caption = render_footnote_caption;
  md.renderer.rules.footnote_anchor_name = render_footnote_anchor_name;
  function footnote_def(state, startLine, endLine, silent) {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const max2 = state.eMarks[startLine];
    if (start + 4 > max2) return false;
    if (state.src.charCodeAt(start) !== 91) return false;
    if (state.src.charCodeAt(start + 1) !== 94) return false;
    let pos;
    for (pos = start + 2; pos < max2; pos++) {
      if (state.src.charCodeAt(pos) === 32) return false;
      if (state.src.charCodeAt(pos) === 93) {
        break;
      }
    }
    if (pos === start + 2) return false;
    if (pos + 1 >= max2 || state.src.charCodeAt(++pos) !== 58) return false;
    if (silent) return true;
    pos++;
    if (!state.env.footnotes) state.env.footnotes = {};
    if (!state.env.footnotes.refs) state.env.footnotes.refs = {};
    const label = state.src.slice(start + 2, pos - 2);
    state.env.footnotes.refs[`:${label}`] = -1;
    const token_fref_o = new state.Token("footnote_reference_open", "", 1);
    token_fref_o.meta = { label };
    token_fref_o.level = state.level++;
    state.tokens.push(token_fref_o);
    const oldBMark = state.bMarks[startLine];
    const oldTShift = state.tShift[startLine];
    const oldSCount = state.sCount[startLine];
    const oldParentType = state.parentType;
    const posAfterColon = pos;
    const initial = state.sCount[startLine] + pos - (state.bMarks[startLine] + state.tShift[startLine]);
    let offset = initial;
    while (pos < max2) {
      const ch = state.src.charCodeAt(pos);
      if (isSpace2(ch)) {
        if (ch === 9) {
          offset += 4 - offset % 4;
        } else {
          offset++;
        }
      } else {
        break;
      }
      pos++;
    }
    state.tShift[startLine] = pos - posAfterColon;
    state.sCount[startLine] = offset - initial;
    state.bMarks[startLine] = posAfterColon;
    state.blkIndent += 4;
    state.parentType = "footnote";
    if (state.sCount[startLine] < state.blkIndent) {
      state.sCount[startLine] += state.blkIndent;
    }
    state.md.block.tokenize(state, startLine, endLine, true);
    state.parentType = oldParentType;
    state.blkIndent -= 4;
    state.tShift[startLine] = oldTShift;
    state.sCount[startLine] = oldSCount;
    state.bMarks[startLine] = oldBMark;
    const token_fref_c = new state.Token("footnote_reference_close", "", -1);
    token_fref_c.level = --state.level;
    state.tokens.push(token_fref_c);
    return true;
  }
  function footnote_inline(state, silent) {
    const max2 = state.posMax;
    const start = state.pos;
    if (start + 2 >= max2) return false;
    if (state.src.charCodeAt(start) !== 94) return false;
    if (state.src.charCodeAt(start + 1) !== 91) return false;
    const labelStart = start + 2;
    const labelEnd = parseLinkLabel2(state, start + 1);
    if (labelEnd < 0) return false;
    if (!silent) {
      if (!state.env.footnotes) state.env.footnotes = {};
      if (!state.env.footnotes.list) state.env.footnotes.list = [];
      const footnoteId = state.env.footnotes.list.length;
      const tokens = [];
      state.md.inline.parse(
        state.src.slice(labelStart, labelEnd),
        state.md,
        state.env,
        tokens
      );
      const token = state.push("footnote_ref", "", 0);
      token.meta = { id: footnoteId };
      state.env.footnotes.list[footnoteId] = {
        content: state.src.slice(labelStart, labelEnd),
        tokens
      };
    }
    state.pos = labelEnd + 1;
    state.posMax = max2;
    return true;
  }
  function footnote_ref(state, silent) {
    const max2 = state.posMax;
    const start = state.pos;
    if (start + 3 > max2) return false;
    if (!state.env.footnotes || !state.env.footnotes.refs) return false;
    if (state.src.charCodeAt(start) !== 91) return false;
    if (state.src.charCodeAt(start + 1) !== 94) return false;
    let pos;
    for (pos = start + 2; pos < max2; pos++) {
      if (state.src.charCodeAt(pos) === 32) return false;
      if (state.src.charCodeAt(pos) === 10) return false;
      if (state.src.charCodeAt(pos) === 93) {
        break;
      }
    }
    if (pos === start + 2) return false;
    if (pos >= max2) return false;
    pos++;
    const label = state.src.slice(start + 2, pos - 1);
    if (typeof state.env.footnotes.refs[`:${label}`] === "undefined") return false;
    if (!silent) {
      if (!state.env.footnotes.list) state.env.footnotes.list = [];
      let footnoteId;
      if (state.env.footnotes.refs[`:${label}`] < 0) {
        footnoteId = state.env.footnotes.list.length;
        state.env.footnotes.list[footnoteId] = { label, count: 0 };
        state.env.footnotes.refs[`:${label}`] = footnoteId;
      } else {
        footnoteId = state.env.footnotes.refs[`:${label}`];
      }
      const footnoteSubId = state.env.footnotes.list[footnoteId].count;
      state.env.footnotes.list[footnoteId].count++;
      const token = state.push("footnote_ref", "", 0);
      token.meta = { id: footnoteId, subId: footnoteSubId, label };
    }
    state.pos = pos;
    state.posMax = max2;
    return true;
  }
  function footnote_tail(state) {
    let tokens;
    let current;
    let currentLabel;
    let insideRef = false;
    const refTokens = {};
    if (!state.env.footnotes) {
      return;
    }
    state.tokens = state.tokens.filter(function(tok) {
      if (tok.type === "footnote_reference_open") {
        insideRef = true;
        current = [];
        currentLabel = tok.meta.label;
        return false;
      }
      if (tok.type === "footnote_reference_close") {
        insideRef = false;
        refTokens[":" + currentLabel] = current;
        return false;
      }
      if (insideRef) {
        current.push(tok);
      }
      return !insideRef;
    });
    if (!state.env.footnotes.list) {
      return;
    }
    const list2 = state.env.footnotes.list;
    state.tokens.push(new state.Token("footnote_block_open", "", 1));
    for (let i = 0, l = list2.length; i < l; i++) {
      const token_fo = new state.Token("footnote_open", "", 1);
      token_fo.meta = { id: i, label: list2[i].label };
      state.tokens.push(token_fo);
      if (list2[i].tokens) {
        tokens = [];
        const token_po = new state.Token("paragraph_open", "p", 1);
        token_po.block = true;
        tokens.push(token_po);
        const token_i = new state.Token("inline", "", 0);
        token_i.children = list2[i].tokens;
        token_i.content = list2[i].content;
        tokens.push(token_i);
        const token_pc = new state.Token("paragraph_close", "p", -1);
        token_pc.block = true;
        tokens.push(token_pc);
      } else if (list2[i].label) {
        tokens = refTokens[`:${list2[i].label}`];
      }
      if (tokens) state.tokens = state.tokens.concat(tokens);
      let lastParagraph;
      if (state.tokens[state.tokens.length - 1].type === "paragraph_close") {
        lastParagraph = state.tokens.pop();
      } else {
        lastParagraph = null;
      }
      const t = list2[i].count > 0 ? list2[i].count : 1;
      for (let j = 0; j < t; j++) {
        const token_a = new state.Token("footnote_anchor", "", 0);
        token_a.meta = { id: i, subId: j, label: list2[i].label };
        state.tokens.push(token_a);
      }
      if (lastParagraph) {
        state.tokens.push(lastParagraph);
      }
      state.tokens.push(new state.Token("footnote_close", "", -1));
    }
    state.tokens.push(new state.Token("footnote_block_close", "", -1));
  }
  md.block.ruler.before("reference", "footnote_def", footnote_def, { alt: ["paragraph", "reference"] });
  md.inline.ruler.after("image", "footnote_inline", footnote_inline);
  md.inline.ruler.after("footnote_inline", "footnote_ref", footnote_ref);
  md.core.ruler.after("inline", "footnote_tail", footnote_tail);
}

// src/from-md.ts
function createFootnoteState() {
  return { seqOf: /* @__PURE__ */ new Map(), order: [] };
}
function footnoteSeq(mdId, state) {
  const found = state.seqOf.get(mdId);
  if (found !== void 0) return found;
  const seq = state.order.length + 1;
  state.seqOf.set(mdId, seq);
  state.order.push({ seq, mdId });
  return seq;
}
function alignOf(token) {
  const style = token.attrGet("style") ?? "";
  if (style.includes("center")) return "center";
  if (style.includes("right")) return "right";
  if (style.includes("left")) return "left";
  return null;
}
function parseRange(tokens, start, stop, state) {
  const nodes = [];
  let i = start;
  while (i < tokens.length) {
    const t = tokens[i];
    if (stop !== null && t.type === stop) return { nodes, next: i + 1 };
    i++;
    switch (t.type) {
      case "text":
        nodes.push({ type: "text", value: t.content });
        break;
      case "code_inline":
        nodes.push({ type: "code", value: t.content });
        break;
      case "softbreak":
        nodes.push({ type: "text", value: " " });
        break;
      case "hardbreak":
        nodes.push({ type: "break" });
        break;
      case "strong_open":
      case "em_open":
      case "s_open": {
        const close = { strong_open: "strong_close", em_open: "em_close", s_open: "s_close" }[t.type];
        const inner = parseRange(tokens, i, close, state);
        const kind = { strong_open: "strong", em_open: "emph", s_open: "del" }[t.type];
        nodes.push({ type: kind, children: inner.nodes });
        i = inner.next;
        break;
      }
      case "link_open": {
        const href = t.attrGet("href") ?? "";
        const title = t.attrGet("title") ?? void 0;
        const inner = parseRange(tokens, i, "link_close", state);
        nodes.push({ type: "link", href, title, children: inner.nodes });
        i = inner.next;
        break;
      }
      case "image": {
        const src = t.attrGet("src") ?? "";
        const alt = t.content || t.attrGet("alt") || "";
        const title = t.attrGet("title") ?? void 0;
        const size = parseImageSize(title);
        nodes.push({ type: "image", src, alt, title, ...size });
        break;
      }
      case "footnote_ref": {
        const mdId = Number(t.meta?.id ?? -1);
        nodes.push({ type: "footnoteRef", id: footnoteSeq(mdId, state) });
        break;
      }
      case "html_inline":
      case "html_block":
      case "footnote_anchor":
        break;
      default:
        break;
    }
  }
  return { nodes, next: i };
}
function parseInlines(tokens, state) {
  return parseRange(tokens ?? [], 0, null, state ?? createFootnoteState()).nodes;
}
function parseImageSize(title) {
  if (!title) return {};
  const m = /^\s*(\d+)(?:\s*[x×]\s*(\d+))?\s*(?:px)?\s*$/i.exec(title);
  if (m) {
    return { width: Number(m[1]), height: m[2] ? Number(m[2]) : void 0 };
  }
  const w = /width\s*=\s*(\d+)/i.exec(title);
  const h = /height\s*=\s*(\d+)/i.exec(title);
  return {
    width: w ? Number(w[1]) : void 0,
    height: h ? Number(h[1]) : void 0
  };
}
function fromMarkdown(md) {
  const parser = new lib_default({ html: false, linkify: false, breaks: false }).use(footnote_plugin);
  const tokens = parser.parse(md, {});
  const cursor = { i: 0 };
  const state = createFootnoteState();
  const defs = /* @__PURE__ */ new Map();
  const parseBlocks = (stop) => {
    const out = [];
    while (cursor.i < tokens.length) {
      const t = tokens[cursor.i];
      if (stop(t)) break;
      if (t.type === "heading_open") {
        cursor.i++;
        const inline2 = tokens[cursor.i];
        cursor.i++;
        if (tokens[cursor.i]?.type === "heading_close") cursor.i++;
        const level = Number(t.tag.slice(1));
        out.push({ type: "heading", level, children: parseInlines(inline2?.children ?? [], state) });
        continue;
      }
      if (t.type === "paragraph_open") {
        cursor.i++;
        const inline2 = tokens[cursor.i];
        cursor.i++;
        if (tokens[cursor.i]?.type === "paragraph_close") cursor.i++;
        out.push({ type: "paragraph", children: parseInlines(inline2?.children ?? [], state) });
        continue;
      }
      if (t.type === "fence" || t.type === "code_block") {
        cursor.i++;
        const block2 = { type: "code", value: t.content.replace(/\n$/, "") };
        if (t.info) block2.lang = t.info.trim().split(/\s+/)[0];
        out.push(block2);
        continue;
      }
      if (t.type === "footnote_block_open") {
        cursor.i++;
        while (cursor.i < tokens.length && tokens[cursor.i].type !== "footnote_block_close") {
          const open = tokens[cursor.i];
          if (open.type !== "footnote_open") {
            cursor.i++;
            continue;
          }
          const mdId = Number(open.meta?.id ?? -1);
          cursor.i++;
          const blocks = parseBlocks((x) => x.type === "footnote_close");
          if (tokens[cursor.i]?.type === "footnote_close") cursor.i++;
          defs.set(mdId, blocks);
        }
        if (tokens[cursor.i]?.type === "footnote_block_close") cursor.i++;
        continue;
      }
      if (t.type === "table_open") {
        cursor.i++;
        let head = [];
        const rows = [];
        const aligns = [];
        let row = [];
        let section = "head";
        while (cursor.i < tokens.length && tokens[cursor.i].type !== "table_close") {
          const tk = tokens[cursor.i];
          if (tk.type === "thead_open" || tk.type === "tbody_open") {
            section = tk.type === "thead_open" ? "head" : "body";
            cursor.i++;
            continue;
          }
          if (tk.type === "tr_open") {
            row = [];
            cursor.i++;
            continue;
          }
          if (tk.type === "tr_close") {
            if (section === "head") head = row;
            else rows.push(row);
            cursor.i++;
            continue;
          }
          if (tk.type === "th_open" || tk.type === "td_open") {
            const close = tk.type === "th_open" ? "th_close" : "td_close";
            if (tk.type === "th_open") aligns.push(alignOf(tk));
            cursor.i++;
            const inline2 = tokens[cursor.i];
            cursor.i++;
            if (tokens[cursor.i]?.type === close) cursor.i++;
            row.push(parseInlines(inline2?.children ?? [], state));
            continue;
          }
          cursor.i++;
        }
        if (tokens[cursor.i]?.type === "table_close") cursor.i++;
        while (aligns.length < head.length) aligns.push(null);
        const table2 = { type: "table", head, rows, aligns };
        out.push(table2);
        continue;
      }
      if (t.type === "hr") {
        cursor.i++;
        out.push({ type: "rule" });
        continue;
      }
      if (t.type === "blockquote_open") {
        cursor.i++;
        const children2 = parseBlocks((x) => x.type === "blockquote_close");
        cursor.i++;
        out.push({ type: "quote", children: children2 });
        continue;
      }
      if (t.type === "bullet_list_open" || t.type === "ordered_list_open") {
        const ordered = t.type === "ordered_list_open";
        const start = Number(t.attrGet("start") ?? 1) || 1;
        cursor.i++;
        const items = [];
        const closeType = ordered ? "ordered_list_close" : "bullet_list_close";
        while (cursor.i < tokens.length) {
          const cur = tokens[cursor.i];
          if (cur.type === closeType) break;
          if (cur.type !== "list_item_open") {
            cursor.i++;
            continue;
          }
          cursor.i++;
          const children2 = parseBlocks(
            (x) => x.type === "list_item_close" || x.type === closeType
          );
          if (tokens[cursor.i]?.type === "list_item_close") cursor.i++;
          items.push({ children: children2 });
        }
        if (tokens[cursor.i]?.type === closeType) cursor.i++;
        const block2 = { type: "list", ordered, start, items };
        out.push(block2);
        continue;
      }
      cursor.i++;
    }
    return out;
  };
  const children = parseBlocks(() => false);
  const footnotes = state.order.map(({ seq, mdId }) => ({
    id: seq,
    blocks: defs.get(mdId) ?? []
  }));
  return { type: "document", children, footnotes };
}

// src/to-docx.ts
init_dist();

// src/inline.ts
init_dist();
var MONO_FONT = "Consolas";
var CODE_SIZE = 20;
async function inlinesToRuns(nodes, ctx) {
  const out = [];
  for (const node of nodes) {
    out.push(...await inlineToRuns(node, ctx));
  }
  return out;
}
async function inlineToRuns(node, ctx) {
  switch (node.type) {
    case "text":
      return [run(node.value, ctx)];
    case "break":
      return [new TextRun({ break: 1 })];
    case "code":
      return [
        new TextRun({
          text: node.value,
          style: "VerbatimChar",
          font: MONO_FONT,
          size: CODE_SIZE,
          bold: ctx.bold,
          italics: ctx.italics,
          strike: ctx.strike
        })
      ];
    case "strong":
      return inlinesToRuns(node.children, { ...ctx, bold: true });
    case "emph":
      return inlinesToRuns(node.children, { ...ctx, italics: true });
    case "del":
      return inlinesToRuns(node.children, { ...ctx, strike: true });
    case "link": {
      const linkCtx = { ...ctx, charStyle: "Hyperlink" };
      const children = await inlinesToRuns(node.children, linkCtx);
      return [
        new ExternalHyperlink({
          link: node.href,
          children: children.length ? children : [run(node.href, linkCtx)]
        })
      ];
    }
    case "footnoteRef":
      return [new FootnoteReferenceRun(node.id)];
    case "image": {
      const image2 = await ctx.loadImage(node);
      if (!image2) return [run(node.alt ? `[\u56FE\u7247: ${node.alt}]` : "[\u56FE\u7247]", ctx)];
      return [image2];
    }
    default:
      return [];
  }
}
function run(text2, ctx) {
  return new TextRun({
    text: text2,
    style: ctx.charStyle,
    bold: ctx.bold,
    italics: ctx.italics,
    strike: ctx.strike,
    font: ctx.font
  });
}

// src/assets/styles.xml.ts
var stylesXml = `<?xml version="1.0" encoding="UTF-8"?><w:styles xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:asciiTheme="minorHAnsi" w:eastAsiaTheme="minorEastAsia" w:hAnsiTheme="minorHAnsi" w:cstheme="minorBidi" /><w:sz w:val="24" /><w:szCs w:val="24" /><w:lang w:val="en-US" w:eastAsia="zh-CN" w:bidi="ar-SA" /></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="200" /></w:pPr></w:pPrDefault></w:docDefaults><w:latentStyles w:defLockedState="0" w:defUIPriority="0" w:defSemiHidden="0" w:defUnhideWhenUsed="0" w:defQFormat="0" w:count="276" /><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal" /><w:qFormat /></w:style><w:style w:type="paragraph" w:styleId="BodyText"><w:name w:val="Body Text" /><w:basedOn w:val="Normal" /><w:link w:val="BodyTextChar" /><w:qFormat /><w:pPr><w:spacing w:before="180" w:after="180" /></w:pPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="FirstParagraph"><w:name w:val="First Paragraph" /><w:basedOn w:val="BodyText" /><w:next w:val="BodyText" /><w:qFormat /></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="Compact"><w:name w:val="Compact" /><w:basedOn w:val="BodyText" /><w:qFormat /><w:pPr><w:spacing w:before="36" w:after="36" /></w:pPr></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="TitleChar" /><w:uiPriority w:val="10" /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:spacing w:after="80" w:line="240" w:lineRule="auto" /><w:contextualSpacing /><w:jc w:val="center" /></w:pPr><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:sz w:val="56" /><w:szCs w:val="56" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="TitleChar"><w:name w:val="Title Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Title" /><w:uiPriority w:val="10" /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:sz w:val="56" /><w:szCs w:val="56" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle" /><w:basedOn w:val="Title" /><w:next w:val="BodyText" /><w:link w:val="SubtitleChar" /><w:uiPriority w:val="11" /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:numPr><w:ilvl w:val="1" /></w:numPr></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:spacing w:val="15" /><w:sz w:val="28" /><w:szCs w:val="28" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="SubtitleChar"><w:name w:val="Subtitle Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Subtitle" /><w:uiPriority w:val="11" /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="595959" w:themeColor="text1" w:themeTint="A6" /><w:spacing w:val="15" /><w:sz w:val="28" /><w:szCs w:val="28" /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="Author"><w:name w:val="Author" /><w:basedOn w:val="Title" /><w:next w:val="BodyText" /><w:qFormat /><w:pPr><w:keepNext /><w:keepLines /></w:pPr><w:rPr><w:sz w:val="24" /><w:szCs w:val="24" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Date"><w:name w:val="Date" /><w:basedOn w:val="Title" /><w:next w:val="BodyText" /><w:qFormat /><w:pPr><w:keepNext /><w:keepLines /></w:pPr><w:rPr><w:sz w:val="24" /><w:szCs w:val="24" /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="AbstractTitle"><w:name w:val="Abstract Title" /><w:basedOn w:val="Normal" /><w:next w:val="Abstract" /><w:qFormat /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="300" w:after="0" /><w:jc w:val="center" /></w:pPr><w:rPr><w:b /><w:sz w:val="20" /><w:szCs w:val="20" /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="Abstract"><w:name w:val="Abstract" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:qFormat /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="100" w:after="300" /></w:pPr><w:rPr><w:sz w:val="20" /><w:szCs w:val="20" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Bibliography"><w:name w:val="Bibliography" /><w:basedOn w:val="Normal" /><w:next w:val="Bibliography" /><w:qFormat /><w:pPr /><w:rPr /></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading1Char" /><w:uiPriority w:val="9" /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="360" w:after="80" /><w:outlineLvl w:val="0" /></w:pPr><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="40" /><w:szCs w:val="40" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading2Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="160" w:after="80" /><w:outlineLvl w:val="1" /></w:pPr><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="32" /><w:szCs w:val="32" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading3Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="160" w:after="80" /><w:outlineLvl w:val="2" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="28" /><w:szCs w:val="28" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading4"><w:name w:val="heading 4" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading4Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="80" w:after="40" /><w:outlineLvl w:val="3" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading5"><w:name w:val="heading 5" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading5Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="80" w:after="40" /><w:outlineLvl w:val="4" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading6"><w:name w:val="heading 6" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading6Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="40" w:after="0" /><w:outlineLvl w:val="5" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="595959" w:themeColor="text1" w:themeTint="A6" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading7"><w:name w:val="heading 7" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading7Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:before="40" w:after="0" /><w:outlineLvl w:val="6" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="595959" w:themeColor="text1" w:themeTint="A6" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading8"><w:name w:val="heading 8" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading8Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:after="0" /><w:outlineLvl w:val="7" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="272727" w:themeColor="text1" w:themeTint="D8" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading9"><w:name w:val="heading 9" /><w:basedOn w:val="Normal" /><w:next w:val="BodyText" /><w:link w:val="Heading9Char" /><w:uiPriority w:val="9" /><w:semiHidden /><w:unhideWhenUsed /><w:qFormat /><w:rsid w:val="00A10FD9" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:after="0" /><w:outlineLvl w:val="8" /></w:pPr><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="272727" w:themeColor="text1" w:themeTint="D8" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading1Char"><w:name w:val="Heading 1 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading1" /><w:uiPriority w:val="9" /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="40" /><w:szCs w:val="40" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading2Char"><w:name w:val="Heading 2 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading2" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="32" /><w:szCs w:val="32" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading3Char"><w:name w:val="Heading 3 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading3" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /><w:sz w:val="28" /><w:szCs w:val="28" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading4Char"><w:name w:val="Heading 4 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading4" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading5Char"><w:name w:val="Heading 5 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading5" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="0F4761" w:themeColor="accent1" w:themeShade="BF" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading6Char"><w:name w:val="Heading 6 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading6" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="595959" w:themeColor="text1" w:themeTint="A6" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading7Char"><w:name w:val="Heading 7 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading7" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="595959" w:themeColor="text1" w:themeTint="A6" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading8Char"><w:name w:val="Heading 8 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading8" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:i /><w:iCs /><w:color w:val="272727" w:themeColor="text1" w:themeTint="D8" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="Heading9Char"><w:name w:val="Heading 9 Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="Heading9" /><w:uiPriority w:val="9" /><w:semiHidden /><w:rsid w:val="00A10FD9" /><w:rPr><w:rFonts w:eastAsiaTheme="majorEastAsia" w:cstheme="majorBidi" /><w:color w:val="272727" w:themeColor="text1" w:themeTint="D8" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="BlockText"><w:name w:val="Block Text" /><w:basedOn w:val="BodyText" /><w:next w:val="BodyText" /><w:uiPriority w:val="9" /><w:unhideWhenUsed /><w:qFormat /><w:pPr><w:spacing w:before="100" w:after="100" /><w:ind w:firstLine="0" w:left="480" w:right="480" /></w:pPr></w:style><w:style w:type="paragraph" w:styleId="FootnoteText"><w:name w:val="Footnote Text" /><w:basedOn w:val="Normal" /><w:next w:val="FootnoteText" /><w:uiPriority w:val="9" /><w:unhideWhenUsed /><w:qFormat /></w:style><w:style w:type="paragraph" w:styleId="FootnoteBlockText"><w:name w:val="Footnote Block Text" /><w:basedOn w:val="FootnoteText" /><w:next w:val="FootnoteText" /><w:uiPriority w:val="9" /><w:unhideWhenUsed /><w:qFormat /><w:pPr><w:spacing w:before="100" w:after="100" /><w:ind w:firstLine="0" w:left="480" w:right="480" /></w:pPr></w:style><w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font" /><w:semiHidden /><w:unhideWhenUsed /></w:style><w:style w:type="table" w:default="1" w:styleId="Table"><w:name w:val="Table" /><w:basedOn w:val="TableNormal" /><w:qFormat /><w:tblPr><w:tblInd w:w="0" w:type="dxa" /><w:tblCellMar><w:top w:w="0" w:type="dxa" /><w:left w:w="108" w:type="dxa" /><w:bottom w:w="0" w:type="dxa" /><w:right w:w="108" w:type="dxa" /></w:tblCellMar></w:tblPr><w:tblStylePr w:type="firstRow"><w:tcPr><w:tcBorders><w:bottom w:val="single" /></w:tcBorders><w:vAlign w:val="bottom" /></w:tcPr></w:tblStylePr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="DefinitionTerm"><w:name w:val="Definition Term" /><w:basedOn w:val="Normal" /><w:next w:val="Definition" /><w:pPr><w:keepNext /><w:keepLines /><w:spacing w:after="0" /></w:pPr><w:rPr><w:b /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="Definition"><w:name w:val="Definition" /><w:basedOn w:val="Normal" /></w:style><w:style w:type="paragraph" w:styleId="Caption"><w:name w:val="Caption" /><w:basedOn w:val="Normal" /><w:link w:val="BodyTextChar" /><w:pPr><w:spacing w:before="0" w:after="120" /></w:pPr><w:rPr><w:i /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="TableCaption"><w:name w:val="Table Caption" /><w:basedOn w:val="Caption" /><w:pPr><w:keepNext /></w:pPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="ImageCaption"><w:name w:val="Image Caption" /><w:basedOn w:val="Caption" /></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="Figure"><w:name w:val="Figure" /><w:basedOn w:val="Normal" /></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="CaptionedFigure"><w:name w:val="Captioned Figure" /><w:basedOn w:val="Figure" /><w:pPr><w:keepNext /></w:pPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="BodyTextChar"><w:name w:val="Body Text Char" /><w:basedOn w:val="DefaultParagraphFont" /><w:link w:val="BodyText" /></w:style><w:style w:type="character" w:customStyle="1" w:styleId="VerbatimChar"><w:name w:val="Verbatim Char" /><w:basedOn w:val="BodyTextChar" /><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" /><w:sz w:val="22" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="SectionNumber"><w:name w:val="Section Number" /><w:basedOn w:val="BodyTextChar" /></w:style><w:style w:type="character" w:styleId="FootnoteReference"><w:name w:val="Footnote Reference" /><w:basedOn w:val="BodyTextChar" /><w:rPr><w:vertAlign w:val="superscript" /></w:rPr></w:style><w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink" /><w:basedOn w:val="BodyTextChar" /><w:rPr><w:color w:val="4F81BD" w:themeColor="accent1" /></w:rPr></w:style><w:style w:type="paragraph" w:styleId="TOCHeading"><w:name w:val="TOC Heading" /><w:basedOn w:val="Heading1" /><w:next w:val="BodyText" /><w:uiPriority w:val="39" /><w:unhideWhenUsed /><w:qFormat /><w:pPr><w:spacing w:before="240" w:line="259" w:lineRule="auto" /><w:outlineLvl w:val="9" /></w:pPr><w:rPr><w:rFonts w:asciiTheme="majorHAnsi" w:eastAsiaTheme="majorEastAsia" w:hAnsiTheme="majorHAnsi" w:cstheme="majorBidi" /><w:b w:val="0" /><w:bCs w:val="0" /><w:color w:val="365F91" w:themeColor="accent1" w:themeShade="BF" /></w:rPr></w:style><w:style w:type="paragraph" w:customStyle="1" w:styleId="SourceCode"><w:name w:val="Source Code" /><w:basedOn w:val="Normal" /><w:link w:val="VerbatimChar" /><w:pPr><w:wordWrap w:val="off" /></w:pPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="KeywordTok"><w:name w:val="KeywordTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:color w:val="007020" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="DataTypeTok"><w:name w:val="DataTypeTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="902000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="DecValTok"><w:name w:val="DecValTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="40a070" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="BaseNTok"><w:name w:val="BaseNTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="40a070" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="FloatTok"><w:name w:val="FloatTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="40a070" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="ConstantTok"><w:name w:val="ConstantTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="880000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="CharTok"><w:name w:val="CharTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="4070a0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="SpecialCharTok"><w:name w:val="SpecialCharTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="4070a0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="StringTok"><w:name w:val="StringTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="4070a0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="VerbatimStringTok"><w:name w:val="VerbatimStringTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="4070a0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="SpecialStringTok"><w:name w:val="SpecialStringTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="bb6688" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="ImportTok"><w:name w:val="ImportTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:color w:val="008000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="CommentTok"><w:name w:val="CommentTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:i /><w:color w:val="60a0b0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="DocumentationTok"><w:name w:val="DocumentationTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:i /><w:color w:val="ba2121" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="AnnotationTok"><w:name w:val="AnnotationTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:i /><w:color w:val="60a0b0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="CommentVarTok"><w:name w:val="CommentVarTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:i /><w:color w:val="60a0b0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="OtherTok"><w:name w:val="OtherTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="007020" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="FunctionTok"><w:name w:val="FunctionTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="06287e" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="VariableTok"><w:name w:val="VariableTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="19177c" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="ControlFlowTok"><w:name w:val="ControlFlowTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:color w:val="007020" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="OperatorTok"><w:name w:val="OperatorTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="666666" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="BuiltInTok"><w:name w:val="BuiltInTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="008000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="ExtensionTok"><w:name w:val="ExtensionTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr /></w:style><w:style w:type="character" w:customStyle="1" w:styleId="PreprocessorTok"><w:name w:val="PreprocessorTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="bc7a00" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="AttributeTok"><w:name w:val="AttributeTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:color w:val="7d9029" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="RegionMarkerTok"><w:name w:val="RegionMarkerTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr /></w:style><w:style w:type="character" w:customStyle="1" w:styleId="InformationTok"><w:name w:val="InformationTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:i /><w:color w:val="60a0b0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="WarningTok"><w:name w:val="WarningTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:i /><w:color w:val="60a0b0" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="AlertTok"><w:name w:val="AlertTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:color w:val="ff0000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="ErrorTok"><w:name w:val="ErrorTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr><w:b /><w:color w:val="ff0000" /></w:rPr></w:style><w:style w:type="character" w:customStyle="1" w:styleId="NormalTok"><w:name w:val="NormalTok" /><w:basedOn w:val="VerbatimChar" /><w:rPr /></w:style></w:styles>`;

// src/table.ts
init_dist();
var PAGE_CONTENT_WIDTH = 9026;
var MIN_COLUMN_WIDTH = 480;
function displayWidth(nodes) {
  let total = 0;
  for (const node of nodes) {
    if (node.type === "text") total += visualLength(node.value);
    else if (node.type === "code") total += visualLength(node.value);
    else if (node.type === "image") total += 4;
    else if (node.type === "footnoteRef") total += 1;
    else if ("children" in node) total += displayWidth(node.children);
    else total += 1;
  }
  return total;
}
function visualLength(text2) {
  let n = 0;
  for (const ch of text2) n += ch.codePointAt(0) > 11904 ? 2 : 1;
  return n;
}
function columnWidths(block2, total = PAGE_CONTENT_WIDTH) {
  const cols = block2.head.length;
  if (cols === 0) return [];
  if (cols === 1) return [total];
  const rows = [block2.head, ...block2.rows];
  const weights = Array.from({ length: cols }, (_, c) => {
    let max2 = 1;
    for (const row of rows) {
      const cell = row[c];
      if (cell) max2 = Math.max(max2, displayWidth(cell));
    }
    return max2;
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  const widths = weights.map((w) => Math.max(MIN_COLUMN_WIDTH, Math.floor(total * w / sum)));
  const diff = total - widths.reduce((a, b) => a + b, 0);
  let widest = 0;
  for (let i = 1; i < widths.length; i++) if (widths[i] > widths[widest]) widest = i;
  widths[widest] += diff;
  return widths;
}
function toAlignment(align) {
  if (align === "center") return AlignmentType.CENTER;
  if (align === "right") return AlignmentType.RIGHT;
  if (align === "left") return AlignmentType.LEFT;
  return void 0;
}
async function renderTable(block2, loadImage2) {
  const cols = block2.head.length;
  const widths = columnWidths(block2, PAGE_CONTENT_WIDTH);
  while (widths.length < cols) widths.push(MIN_COLUMN_WIDTH);
  const makeRow = async (cells, header) => {
    const children = [];
    for (let c = 0; c < cols; c++) {
      const cell = cells[c] ?? [];
      const runs = await inlinesToRuns(cell, { loadImage: loadImage2, bold: header || void 0 });
      children.push(
        new TableCell({
          width: { size: widths[c] ?? MIN_COLUMN_WIDTH, type: WidthType.DXA },
          children: [
            new Paragraph({
              style: "Compact",
              alignment: toAlignment(header ? block2.aligns[c] ?? null : block2.aligns[c] ?? null),
              children: runs
            })
          ]
        })
      );
    }
    return new TableRow({ tableHeader: header, children });
  };
  const rows = [await makeRow(block2.head, true)];
  for (const row of block2.rows) rows.push(await makeRow(row, false));
  return new Table({
    style: "Table",
    width: { size: PAGE_CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: widths,
    rows
  });
}

// src/to-docx.ts
var INDENT_STEP = 720;
var BULLET_CHARS = ["\u2022", "\u25E6", "\u25AA", "\xB7"];
var MONO_FONT2 = "Consolas";
function createContext(loadImage2) {
  return { loadImage: loadImage2, numbering: [], listSeq: 0, quoteDepth: 0, firstPara: true };
}
function inlineCtx(ctx) {
  return { loadImage: ctx.loadImage };
}
function quoteProps(depth) {
  if (depth <= 0) return {};
  return {
    indent: { left: INDENT_STEP * depth, right: INDENT_STEP },
    border: {
      left: { style: BorderStyle.SINGLE, size: 18, space: 8, color: "BFBFBF" }
    }
  };
}
function para(children, ctx, extra = {}) {
  const quote = quoteProps(ctx.quoteDepth);
  const style = ctx.quoteDepth > 0 && !extra.style ? { style: "BlockText" } : {};
  return new Paragraph({ ...style, ...quote, ...extra, children });
}
function listDefinition(ordered, start, ref) {
  const levels = Array.from({ length: 9 }, (_, i) => ({
    level: i,
    format: ordered ? i % 3 === 0 ? LevelFormat.DECIMAL : i % 3 === 1 ? LevelFormat.LOWER_LETTER : LevelFormat.LOWER_ROMAN : LevelFormat.BULLET,
    text: ordered ? `%${i + 1}.` : BULLET_CHARS[i % BULLET_CHARS.length],
    alignment: AlignmentType.START,
    start: i === 0 ? Math.max(1, start) : 1,
    style: {
      paragraph: {
        indent: { left: INDENT_STEP * (i + 1), hanging: INDENT_STEP / 2 }
      }
    }
  }));
  return { reference: ref, levels };
}
async function renderList(block2, ctx, level) {
  const ref = `md-list-${++ctx.listSeq}`;
  ctx.numbering.push(listDefinition(block2.ordered, block2.start, ref));
  const out = [];
  for (const item of block2.items) {
    out.push(...await renderItem(item.children, ctx, level, ref));
  }
  return out;
}
async function renderItem(blocks, ctx, level, ref) {
  const out = [];
  let numbered = false;
  const first = blocks[0];
  if (first && first.type === "list") {
    out.push(para([], ctx, { numbering: { reference: ref, level } }));
    numbered = true;
  }
  for (const child2 of blocks) {
    if (!numbered && child2.type !== "list") {
      const children2 = await blockToRuns(child2, ctx);
      out.push(para(children2, ctx, { numbering: { reference: ref, level } }));
      numbered = true;
      continue;
    }
    if (child2.type === "list") {
      out.push(...await renderList(child2, ctx, Math.min(level + 1, 8)));
      continue;
    }
    const children = await blockToRuns(child2, ctx);
    out.push(para(children, ctx, { indent: { left: INDENT_STEP * (level + 1) } }));
  }
  return out;
}
async function blockToRuns(block2, ctx) {
  if (block2.type === "paragraph") return inlinesToRuns(block2.children, inlineCtx(ctx));
  if (block2.type === "code") return codeRuns(block2.value);
  return [];
}
function codeRuns(value) {
  const lines = value.split("\n");
  const runs = [];
  lines.forEach((line, i) => {
    if (i > 0) runs.push(new TextRun({ break: 1, font: MONO_FONT2 }));
    if (line) runs.push(new TextRun({ text: line, font: MONO_FONT2 }));
  });
  return runs.length ? runs : [new TextRun({ text: "", font: MONO_FONT2 })];
}
function rule() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, space: 1, color: "999999" } },
    children: []
  });
}
async function renderBlock(block2, ctx) {
  switch (block2.type) {
    case "heading": {
      const children = await inlinesToRuns(block2.children, inlineCtx(ctx));
      ctx.firstPara = true;
      return [para(children, ctx, { style: `Heading${block2.level}` })];
    }
    case "paragraph": {
      const children = await inlinesToRuns(block2.children, inlineCtx(ctx));
      if (!children.length) return [];
      const style = ctx.quoteDepth > 0 ? "BlockText" : ctx.firstPara ? "FirstParagraph" : "BodyText";
      ctx.firstPara = false;
      return [para(children, ctx, { style })];
    }
    case "list": {
      const list2 = await renderList(block2, ctx, 0);
      ctx.firstPara = true;
      return list2;
    }
    case "quote": {
      ctx.quoteDepth += 1;
      const inner = await renderBlocks(block2.children, ctx);
      ctx.quoteDepth -= 1;
      ctx.firstPara = true;
      return inner;
    }
    case "rule":
      ctx.firstPara = true;
      return [rule()];
    case "code": {
      ctx.firstPara = true;
      return [para(codeRuns(block2.value), ctx, { style: "SourceCode" })];
    }
    case "table": {
      ctx.firstPara = true;
      return [await renderTable(block2, ctx.loadImage)];
    }
    default:
      return [];
  }
}
async function renderBlocks(blocks, ctx) {
  const out = [];
  for (const block2 of blocks) {
    out.push(...await renderBlock(block2, ctx));
  }
  return out;
}
async function buildDocument(ast, ctx) {
  const children = await renderBlocks(ast.children, ctx);
  const footnotes = {};
  for (const note of ast.footnotes ?? []) {
    ctx.firstPara = true;
    const parts = await renderBlocks(note.blocks, ctx);
    const paras = parts.filter((part) => part instanceof Paragraph);
    footnotes[String(note.id)] = {
      children: (paras.length ? paras : [new Paragraph({ children: [] })]).map(
        (p) => p.with({ style: "FootnoteText" })
      )
    };
  }
  return new File({
    externalStyles: stylesXml,
    ...Object.keys(footnotes).length ? { footnotes } : {},
    ...ctx.numbering.length ? { numbering: { config: ctx.numbering } } : {},
    sections: [
      {
        properties: {
          page: {
            size: { width: PAGE_CONTENT_WIDTH + 2880, height: 16838 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
          }
        },
        children
      }
    ]
  });
}
async function packDocx(doc) {
  const buf = await Packer.toArrayBuffer(doc);
  return new Uint8Array(buf);
}

// src/index.ts
function nodeReader(baseDir) {
  return async (path) => {
    const { readFile } = await import("node:fs/promises");
    const { isAbsolute, join } = await import("node:path");
    const full = isAbsolute(path) || !baseDir ? path : join(baseDir, path);
    return new Uint8Array(await readFile(full));
  };
}
async function markdownToDocx(md, opts = {}) {
  const readFile = opts.readFile ?? nodeReader(opts.baseDir);
  const ast = fromMarkdown(md);
  const ctx = createContext((node) => Promise.resolve().then(() => (init_image(), image_exports)).then((m) => m.loadImage(node, readFile)));
  const doc = await buildDocument(ast, ctx);
  return packDocx(doc);
}

// src/plugin.ts
function host() {
  try {
    if (typeof zimin !== "undefined") return zimin;
  } catch {
  }
  return globalThis.zimin;
}
function markdownToDocxPlugin(md) {
  const api = {
    convert: (text2, opts) => markdownToDocx(text2, opts),
    export: async (text2, filename, opts) => {
      const bytes = await markdownToDocx(text2, opts);
      const invoke = host()?.invoke;
      if (typeof invoke !== "function") {
        throw new Error("\u5BBF\u4E3B\u672A\u63D0\u4F9B plugin_write_export \u80FD\u529B\uFF0C\u65E0\u6CD5\u5199\u5165 .docx");
      }
      return invoke("plugin_write_export", { filename, bytes });
    }
  };
  if (md && typeof md === "object") {
    ;
    md.ziminDocx = api;
  }
  ;
  globalThis.ziminDocx = api;
}
