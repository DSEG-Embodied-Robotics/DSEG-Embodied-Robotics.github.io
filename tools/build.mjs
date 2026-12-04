#!/usr/bin/env node
/**
 * Build the site: inject the data snapshot and the family definitions into the
 * template so the page also works from file:// and as a single shareable file.
 *
 *   src/template.html  +  data/radar.json  +  data/families.json
 *     → index.html                (served over HTTP, still fetches fresh data)
 *     → dist/embodied-radar.html  (identical single file, kept for distribution)
 *
 * 家族定义的唯一数据源是 data/families.json：CSS 变量、徽章样式类、JS 映射表
 * 全部由这里生成注入，template 里只留占位符。加类别只改 families.json 一处。
 *
 * Usage: node tools/build.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { FAMILIES } from './lib/schema.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const templatePath = path.join(root, 'src', 'template.html')
const dataPath = path.join(root, 'data', 'radar.json')

for (const file of [templatePath, dataPath]) {
  if (!fs.existsSync(file)) {
    console.error(`missing input: ${file}`)
    process.exit(1)
  }
}

const template = fs.readFileSync(templatePath, 'utf8')
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

if (!Array.isArray(data.entries) || data.entries.length === 0) {
  console.error('data/radar.json has no entries')
  process.exit(1)
}

const markers = [
  '/*__FALLBACK__*/null',
  '/*__FAMILIES__*/null',
  '/*__FAMILY_VARS__*/',
  '/*__FAMILY_CSS__*/',
  '/*__FAMILY_POP__*/',
]
for (const m of markers) {
  if (!template.includes(m)) {
    console.error(`template is missing the ${m} marker`)
    process.exit(1)
  }
}

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

// 由 families.json 生成三段 CSS。变量必须留在 :root{} 里，规则必须在外面，
// 否则浏览器会整段丢弃 —— 所以用三个独立占位符。
const familyVars = '    ' + Object.values(FAMILIES).map((f) => `--${f.cls}:${f.color}`).join('; ')
const familyCss = Object.values(FAMILIES).map((f) => {
  const [r, g, b] = hexToRgb(f.color)
  return `  .${f.cls}{color:var(--${f.cls});background:rgba(${r},${g},${b},.10);border-color:rgba(${r},${g},${b},.22)}`
}).join('\n')
const familyPop = Object.values(FAMILIES)
  .map((f) => `  .pop-bar i.pop-${f.cls.replace('fam-', '')}{background:var(--${f.cls})}`)
  .join('\n')

// `<` would close the JSON script element early.
const payload = JSON.stringify(data).replace(/</g, '\\u003c')
const families = JSON.stringify(FAMILIES).replace(/</g, '\\u003c')

const html = template
  .replace('/*__FAMILY_VARS__*/', familyVars)
  .replace('/*__FAMILY_CSS__*/', familyCss)
  .replace('/*__FAMILY_POP__*/', familyPop)
  .replace('/*__FAMILIES__*/null', families)
  .replace('/*__FALLBACK__*/null', payload)

fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8')
fs.mkdirSync(path.join(root, 'dist'), { recursive: true })
fs.writeFileSync(path.join(root, 'dist', 'embodied-radar.html'), html, 'utf8')

const kib = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)
console.log(`entries ${data.entries.length} · families ${Object.keys(FAMILIES).length} · updatedAt ${data.updatedAt} · ${kib} KiB`)
console.log('wrote index.html and dist/embodied-radar.html')
