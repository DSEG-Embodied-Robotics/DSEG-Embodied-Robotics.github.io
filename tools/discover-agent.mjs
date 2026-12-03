#!/usr/bin/env node
/**
 * 具身 Agent 候选发现（arXiv 搜索页 HTML 通道）。
 *
 * 为什么不用 arXiv API：export.arxiv.org 对连续批量查询会返回 403，
 * 而 arxiv.org/search 的 HTML 页面仍可访问，且带标题、日期、分类。
 *
 * 用法：
 *   node tools/discover-agent.mjs --since 2025-06-01 --out data/candidates-agent.json
 *   node tools/discover-agent.mjs --pages 3          # 每个关键词抓几页
 */

import fs from 'node:fs'

const args = process.argv.slice(2)
const argOf = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] ? args[i + 1] : d }
const since = argOf('since', '2025-06-01')
const outPath = argOf('out', 'data/candidates-agent.json')
const pages = Number(argOf('pages', '2'))

const QUERIES = [
  'embodied agent',
  'LLM robot task planning',
  'long-horizon manipulation agent',
  'embodied agent memory',
  'robot agent tool use',
  'embodied navigation agent',
  'agent affordance manipulation',
  'household robot agent',
]

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function parse(html) {
  const out = []
  const items = html.split('<li class="arxiv-result">').slice(1)
  for (const raw of items) {
    const id = /arxiv\.org\/abs\/([0-9]{4}\.[0-9]{4,5})/.exec(raw)?.[1]
    if (!id) continue
    const title = (/<p class="title is-5 mathjax">([\s\S]*?)<\/p>/.exec(raw)?.[1] ?? '')
      .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    const abs = (/<span class="abstract-full[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(raw)?.[1] ?? '')
      .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/△ Less\s*$/, '').trim()
    const date = /Submitted\s*<\/span>\s*([0-9]{1,2} \w+?, [0-9]{4})/.exec(raw)?.[1]
      ?? /originally announced[^<]*?([0-9]{4}-[0-9]{2})/.exec(raw)?.[1]
    out.push({ arxivId: id, title, abstract: abs, submitted: date ?? null })
  }
  return out
}

const all = new Map()
for (const q of QUERIES) {
  for (let p = 0; p < pages; p++) {
    const url = `https://arxiv.org/search/?query=${encodeURIComponent(q)}&searchtype=all&order=-announced_date_first&start=${p * 50}`
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA } })
      if (!res.ok) { console.warn(`  ${q} p${p} → HTTP ${res.status}`); break }
      const html = await res.text()
      const rows = parse(html)
      let added = 0
      for (const r of rows) { if (!all.has(r.arxivId)) { all.set(r.arxivId, r); added++ } }
      console.log(`  ${q} p${p}: ${rows.length} 条，新增 ${added}`)
      if (rows.length < 50) break
      await sleep(1200)
    } catch (e) { console.warn(`  ${q} p${p} 失败: ${e.message}`); break }
  }
  await sleep(1200)
}

// 时间窗过滤（arXiv id 前四位是年月，可以直接判）
const sinceKey = since.slice(0, 4) + since.slice(5, 7)
const items = [...all.values()].filter((r) => r.arxivId.slice(0, 4) >= sinceKey)
items.sort((a, b) => b.arxivId.localeCompare(a.arxivId))

fs.mkdirSync('data', { recursive: true })
fs.writeFileSync(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), since, count: items.length, items }, null, 2))
console.log(`\n${items.length} 条候选 → ${outPath}`)
