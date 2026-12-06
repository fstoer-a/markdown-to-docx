// 打印 DX5–DX9 的关键 XML 片段
import { readFileSync } from 'node:fs'
import JSZip from 'jszip'
const zip = await JSZip.loadAsync(readFileSync(process.argv[2]))
const doc = await zip.file('word/document.xml').async('string')
const grab = (re) => re.exec(doc)?.[0] ?? '(none)'
console.log('DX5', grab(/<m:oMath><m:sSup>[\s\S]*?<\/m:oMath>/))
console.log('DX6', grab(/<m:f>[\s\S]*?<\/m:f>/))
console.log('DX8-sub', grab(/<m:sSub>[\s\S]*?<\/m:sSub>/).slice(0, 160))
console.log('DX8-rad', grab(/<m:rad>[\s\S]*?<\/m:rad>/).slice(0, 160))
console.log('DX8-subsup', grab(/<m:sSubSup>[\s\S]*?<\/m:sSubSup>/).slice(0, 160))
console.log('DX9-matrix', grab(/<m:t>a b; c d<\/m:t>/))
console.log('DX9-bad', grab(/<m:t>\\undefinedcmd<\/m:t>/))
