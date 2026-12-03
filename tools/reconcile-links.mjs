#!/usr/bin/env node
/**
 * Reconcile links and openness claims with the paper, in place, across the
 * verified batch files.
 *
 * Rules:
 *  1. A link that appears in the paper (body text or raw arXiv HTML) is fine.
 *  2. A link that does not appear but resolves (HTTP 2xx) is kept, and gets an
 *     evidence note saying where it came from — project pages are legitimate.
 *  3. A link that does not resolve is dropped.
 *  4. `openness: open|partial` without any link is downgraded to `partial`,
 *     unless a GitHub/HF URL can be found in the paper itself.
 *
 * Usage: node tools/reconcile-links.mjs [--files a.json,b.json] [--dry]
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const dry = args.includes('--dry')
const files = argOf('files', 'data/verified-2026-a.json,data/verified-2026-b.json,data/verified-2026-c.json,data/verified-2026-d.json,data/verified-2026-e.json,data/verified-a.json,data/verified-b.json,data/verified-c.json,data/verified-d.json')
  .split(',').map((f) => path.resolve(f.trim())).filter((f) => fs.existsSync(f))

const cacheDir = path.resolve('data/cache')
const norm = (s) => String(s).replace(/[\u2009\u00a0\u2002\u2003]/g, ' ').replace(/\s+/g, ' ').trim()

function paperText(arxivId) {
  if (!arxivId || !fs.existsSync(cacheDir)) return { text: '', html: '' }
  const names = fs.readdirSync(cacheDir)
  const text = norm(names.filter((f) => f.startsWith(arxivId) && f.endsWith('.txt'))
    .map((f) => fs.readFileSync(path.join(cacheDir, f), 'utf8')).join('\n'))
  const htmlFile = names.find((f) => f === `${arxivId}.html`)
  const html = htmlFile ? fs.readFileSync(path.join(cacheDir, htmlFile), 'utf8') : ''
  return { text, html }
}

// 三态：true=可达，false=确定 404，null=网络错误（不能据此删链接）
async function reachable(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, headers: { 'user-agent': 'vla-wam-radar/1.0' }, redirect: 'follow' })
      if (res.status === 405 && method === 'HEAD') continue
      if (res.status === 404) return false
      return res.status >= 200 && res.status < 400
    } catch {
      if (method === 'GET') return null
    }
  }
  return null
}

const report = { kept: [], noted: [], dropped: [], downgraded: [], filled: [] }

// 所有条目的名字 token，用来识别"这个仓库其实属于另一个模型"
const allFiles = files.flatMap((f) => JSON.parse(fs.readFileSync(f, 'utf8')))
const GENERIC = new Set(['robotics', 'robot', 'robots', 'model', 'models', 'world', 'action', 'actions', 'policy', 'policies', 'vision', 'language', 'embodied', 'foundation', 'generalist', 'manipulation', 'learning', 'diffusion', 'agent', 'agents', 'humanoid', 'dexterous', 'control', 'scaling', 'pretraining', 'training', 'transformer', 'unified', 'large', 'from', 'towards', 'with', 'that', 'this'])
const nameTokensOf = (name) => String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter((t) => t.length > 3 && !GENERIC.has(t))
const otherNames = allFiles.map((e) => ({ id: e.id, tokens: nameTokensOf(e.name) }))

for (const file of files) {
  const list = JSON.parse(fs.readFileSync(file, 'utf8'))
  let dirty = false

  for (const entry of list) {
    const arxivId = /(\d{4}\.\d{4,5})/.exec(entry.links?.paper ?? '')?.[1]
    const { text, html } = paperText(arxivId)
    const links = entry.links ?? {}
    const evidence = entry.evidence ?? []

    // 1. drop links that 404, note links that are real but not cited in the paper
    for (const kind of ['github', 'site']) {
      const url = links[kind]
      if (typeof url !== 'string' || url === '') continue
      const slug = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
      const cited = (text && text.toLowerCase().includes(slug.toLowerCase()))
        || (html && html.toLowerCase().includes(slug.toLowerCase()))
      if (cited) { report.kept.push(`${entry.id} ${kind}`); continue }
      // 只有"链接属于数据库里另一个模型"才算串行；缩写对不上不算
      const belongsToOther = otherNames.some((other) => other.id !== entry.id
        && other.tokens.some((t) => slug.toLowerCase().includes(t))
        && !nameTokensOf(entry.name).some((t) => slug.toLowerCase().includes(t)))
      if (belongsToOther) {
        delete links[kind]
        report.dropped.push(`${entry.id} ${kind} → ${url}（属于另一个模型的仓库，疑似串行）`)
        dirty = true
        continue
      }
      const ok = await reachable(url)
      if (ok) {
        links[kind] = url
        evidence.push({ field: `links.${kind}`, quote: `${url}（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）` })
        report.noted.push(`${entry.id} ${kind} → ${url}`)
        dirty = true
      } else if (ok === false) {
        delete links[kind]
        report.dropped.push(`${entry.id} ${kind} → ${url}（404）`)
        dirty = true
      } else {
        report.noted.push(`${entry.id} ${kind} → ${url}（网络不可达，保留）`)
      }
    }

    // hf entries: keep only bare owner/model ids or verifiable collection links
    if (Array.isArray(links.hf) && links.hf.length) {
      const kept = []
      for (const url of links.hf) {
        const slug = String(url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
        const cited = (text && text.toLowerCase().includes(slug.toLowerCase()))
          || (html && html.toLowerCase().includes(slug.toLowerCase()))
        const okh = await reachable(url)
        if (cited || okh !== false) kept.push(url)
        else report.dropped.push(`${entry.id} hf → ${url}（404）`)
      }
      if (kept.length !== links.hf.length) dirty = true
      links.hf = kept
    }

    // 2. openness claims need a link; otherwise try the paper, then downgrade
    const hasRepo = typeof links.github === 'string' || (links.hf ?? []).length > 0 || typeof links.site === 'string'
    if (!hasRepo) {
      const found = /https?:\/\/(?:github\.com|huggingface\.co)\/[A-Za-z0-9_.\-/]+/.exec(text)?.[0]
        ?? /https?:\/\/(?:github\.com|huggingface\.co)\/[A-Za-z0-9_.\-/]+/.exec(html)?.[0]
      const tokens2 = String(entry.name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter((t) => t.length > 2)
      const relevant = found && tokens2.some((t) => found.toLowerCase().includes(t))
      if (found && relevant) {
        if (found.includes('github.com')) links.github = found
        else links.hf = [found]
        evidence.push({ field: 'links', quote: `${found}（从论文正文/HTML 中提取）` })
        report.filled.push(`${entry.id} → ${found}`)
        dirty = true
      } else if (entry.openness?.weights === 'open' || entry.openness?.code === 'open') {
        entry.openness = { ...entry.openness, weights: entry.openness.weights === 'open' ? 'partial' : entry.openness.weights, code: entry.openness.code === 'open' ? 'partial' : entry.openness.code }
        evidence.push({ field: 'openness', quote: '论文声称开放但未给出仓库/权重链接，降级为 partial' })
        report.downgraded.push(`${entry.id}（open→partial）`)
        dirty = true
      }
    }

    entry.links = links
    entry.evidence = evidence
  }

  if (dirty && !dry) fs.writeFileSync(file, `${JSON.stringify(list, null, 2)}\n`, 'utf8')
}

console.log(`kept ${report.kept.length} · noted ${report.noted.length} · filled ${report.filled.length} · downgraded ${report.downgraded.length} · dropped ${report.dropped.length}`)
for (const line of [...report.filled, ...report.noted, ...report.downgraded, ...report.dropped].slice(0, 30)) console.log('  ' + line)
if (dry) console.log('(dry run — nothing written)')
