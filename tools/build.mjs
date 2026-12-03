#!/usr/bin/env node
/**
 * Build the site: inject the current data snapshot into the template so the page
 * also works from file:// and as a single shareable file.
 *
 *   src/template.html  +  data/radar.json
 *     → index.html            (served over HTTP, still fetches fresh data)
 *     → dist/embodied-radar.html  (one file, no requests, double-click to open)
 *
 * Usage: node tools/build.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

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

const marker = '/*__FALLBACK__*/null'
if (!template.includes(marker)) {
  console.error('template is missing the /*__FALLBACK__*/ marker')
  process.exit(1)
}

// `<` would close the JSON script element early.
const payload = JSON.stringify(data).replace(/</g, '\\u003c')
const html = template.replace(marker, payload)

fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8')
fs.mkdirSync(path.join(root, 'dist'), { recursive: true })
fs.writeFileSync(path.join(root, 'dist', 'embodied-radar.html'), html, 'utf8')

const kib = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)
console.log(`entries ${data.entries.length} · updatedAt ${data.updatedAt} · ${kib} KiB`)
console.log('wrote index.html and dist/embodied-radar.html')
