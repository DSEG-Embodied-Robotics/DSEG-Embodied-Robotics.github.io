#!/usr/bin/env node
/**
 * Pull the numbers out of one paper's full text, with surrounding context.
 *
 * Fetches the arXiv HTML rendition, strips markup, then prints short windows
 * around the phrases that carry the fields we care about. Reading these windows
 * is what "开正文核对" means: every stored number can be quoted back to one of them.
 *
 * Usage: node tools/extract.mjs 2611.21607 [--chars 220] [--max 3]
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const id = args.find((a) => /^\d{4}\.\d{4,5}$/.test(a))
if (!id) {
  console.error('usage: node tools/extract.mjs <arxivId>')
  process.exit(1)
}
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const width = Number(argOf('chars', '230'))
const maxPer = Number(argOf('max', '2'))

const cacheDir = path.resolve('data/cache')
fs.mkdirSync(cacheDir, { recursive: true })
const cacheFile = path.join(cacheDir, `${id}.full.txt`)

async function load() {
  if (fs.existsSync(cacheFile)) return fs.readFileSync(cacheFile, 'utf8')
  for (const url of [
    `https://arxiv.org/html/${id}`,
    `https://ar5iv.labs.arxiv.org/html/${id}`,
    `https://arxiv.org/abs/${id}`,
  ]) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'vla-wam-radar/1.0' } })
      if (!res.ok) continue
      const html = await res.text()
      const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        // arXiv renders every number inside <math alttext>: inline it or the
        // flattened text reads "runs at  Hz" and the numbers are lost.
        .replace(/<math[^>]*?alttext="([^"]*)"[^>]*>[\s\S]*?<\/math>/gi, (_, alt) => ` ${alt
          .replace(/\\%/g, '%').replace(/\\[,;:! ]/g, ' ')
          .replace(/\\(?:mathrm|text|mathbf|mathit)\{([^}]*)\}/g, '$1')
          .replace(/\\times/g, 'x').replace(/\\pm/g, '+-')
          .replace(/\\sim|\\approx/g, '~').replace(/[{}]/g, '').replace(/\\/g, '')} `)
        .replace(/<math[\s\S]*?<\/math>/gi, ' ')
        .replace(/<\/(p|div|li|tr|h[1-6]|section|table|caption)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/[ \t\u00a0]+/g, ' ')
        .replace(/\n\s*\n+/g, '\n')
        .trim()
      if (text.length > 800) {
        fs.writeFileSync(cacheFile, text, 'utf8')
        return text
      }
    } catch {}
  }
  return ''
}

const PATTERNS = [
  ['PARAMS', /\bparameters?\b[^.\n]{0,80}\b(B|M|billion|million)\b|\b\d+(\.\d+)?\s?(B|M)\b[^.\n]{0,40}parameters?|total parameters?/i],
  ['PARAM_COUNT', /\b\d{1,3}(,\d{3}){2,}\b|\b\d+(\.\d+)?\s?(billion|million)\b/i],
  ['HZ', /\b\d+(\.\d+)?\s?Hz\b|\bHz\b/i],
  ['LATENCY', /latenc|inference time|ms per|milliseconds/i],
  ['SUCCESS', /success rate|average success|成功率/i],
  ['BENCH', /LIBERO|CALVIN|SimplerEnv|RoboCasa|RoboArena|DexJoCo|RoboDojo/i],
  ['TRAIN_DATA', /trained on|training data|hours of|episodes|demonstrations/i],
  ['OPEN', /open-?sourc|release (the )?(code|weights|checkpoints)|github\.com|huggingface/i],
  ['LICENSE', /MIT License|Apache|CC BY|license/i],
  ['BACKBONE', /built on|backbone|vision-language model|VLM|initialized from/i],
  ['ACTION_HEAD', /flow matching|diffusion|action expert|action head|autoregressive/i],
]

const text = await load()
if (text === '') {
  console.log(`[${id}] 全文不可得`)
  process.exit(0)
}

console.log(`[${id}] ${text.length} chars`)
const flat = text.replace(/\n/g, ' ')
for (const [label, pattern] of PATTERNS) {
  const re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g')
  const hits = []
  let m
  while ((m = re.exec(flat)) !== null && hits.length < maxPer) {
    const start = Math.max(0, m.index - Math.floor(width / 3))
    hits.push(flat.slice(start, start + width).replace(/\s+/g, ' ').trim())
    if (m.index === re.lastIndex) re.lastIndex += 1
  }
  if (hits.length === 0) continue
  console.log(`\n## ${label}`)
  for (const h of hits) console.log(`· ${h}`)
}
