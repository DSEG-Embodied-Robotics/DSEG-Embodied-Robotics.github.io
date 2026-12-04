#!/usr/bin/env node
/**
 * 生成 data/VERIFIED-INDEX.md：列出每个 verified-*.json 批次的条数、家族分布、
 * released 跨度与 id 清单，方便新人知道「该往哪加」「有没有重复」。
 *
 *   node tools/index-batches.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = path.join(root, 'data')

const files = fs.readdirSync(dataDir)
  .filter((f) => /^verified-.*\.json$/.test(f) && !f.endsWith('.bak'))
  .sort()

const rows = []
const seen = new Map()
const dups = []

for (const f of files) {
  let list
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'))
    list = Array.isArray(raw) ? raw : (raw.verified ?? [])
  } catch (e) {
    rows.push({ file: f, error: e.message })
    continue
  }
  const fam = {}
  const rel = []
  for (const e of list) {
    fam[e.family] = (fam[e.family] || 0) + 1
    if (e.released) rel.push(e.released)
    if (seen.has(e.id)) dups.push(`${e.id}（${seen.get(e.id)} 与 ${f}）`)
    else seen.set(e.id, f)
  }
  rel.sort()
  rows.push({
    file: f,
    count: list.length,
    fam,
    span: rel.length ? `${rel[0]} → ${rel[rel.length - 1]}` : '—',
    ids: list.map((e) => e.id),
  })
}

const total = rows.reduce((a, r) => a + (r.count || 0), 0)

const lines = []
lines.push('# verified-*.json 批次索引')
lines.push('')
lines.push('> 由 `node tools/index-batches.mjs` 生成，勿手改。')
lines.push('')
lines.push(`共 **${files.length}** 个批次、**${total}** 条记录。`)
lines.push('')
lines.push('新增批次：文件名用 `verified-<主题>-<字母>.json`（如 `verified-gr00t-a.json`），')
lines.push('一个批次建议 8–12 条。合并时用 `node tools/merge-verified.mjs --all` 自动收集全部批次。')
lines.push('')
lines.push('| 批次 | 条数 | released 跨度 | 家族分布 |')
lines.push('| --- | --- | --- | --- |')
for (const r of rows) {
  if (r.error) { lines.push(`| \`${r.file}\` | — | 解析失败 | ${r.error} |`); continue }
  const fam = Object.entries(r.fam).map(([k, v]) => `${k} ${v}`).join(' · ')
  lines.push(`| \`${r.file}\` | ${r.count} | ${r.span} | ${fam} |`)
}
lines.push('')
lines.push('## 各批次 id 清单')
lines.push('')
for (const r of rows) {
  if (r.error) continue
  lines.push(`**${r.file}**（${r.count}）`)
  lines.push('')
  lines.push(r.ids.map((i) => `\`${i}\``).join(' '))
  lines.push('')
}
lines.push('## 重复检查')
lines.push('')
if (dups.length) {
  lines.push(`⚠ 发现 ${dups.length} 个重复 id：`)
  lines.push('')
  for (const d of dups) lines.push(`- ${d}`)
} else {
  lines.push('✓ 全部批次无重复 id。')
}
lines.push('')

fs.writeFileSync(path.join(dataDir, 'VERIFIED-INDEX.md'), lines.join('\n'), 'utf8')
console.log(`wrote data/VERIFIED-INDEX.md · ${files.length} 批次 · ${total} 条 · 重复 ${dups.length}`)
if (dups.length) { for (const d of dups) console.error('  重复: ' + d); process.exit(1) }
