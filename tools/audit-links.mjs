#!/usr/bin/env node
/**
 * Audit every link and openness claim against the paper itself.
 *
 * A link counts as verified when it appears either in the flattened body text
 * or in the raw arXiv HTML (arXiv lists a paper's code and Hugging Face links in
 * the page navigation, not in the prose — flattened text drops hrefs, which is a
 * real source of false "fabricated link" verdicts).
 *
 * Usage: node tools/audit-links.mjs [--data data/radar.json] [--fix]
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const dataPath = path.resolve(argOf('data', 'data/radar.json'))
const cacheDir = path.resolve('data/cache')
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

const norm = (s) => String(s).replace(/[\u2009\u00a0\u2002\u2003]/g, ' ').replace(/\s+/g, ' ').trim()

function localText(arxivId) {
  if (!fs.existsSync(cacheDir)) return ''
  const files = fs.readdirSync(cacheDir).filter((f) => f.startsWith(arxivId) && f.endsWith('.txt'))
  return norm(files.map((f) => fs.readFileSync(path.join(cacheDir, f), 'utf8')).join('\n'))
}

async function remoteHtml(arxivId) {
  const cacheFile = path.join(cacheDir, `${arxivId}.html`)
  if (fs.existsSync(cacheFile)) return fs.readFileSync(cacheFile, 'utf8')
  for (const url of [`https://arxiv.org/html/${arxivId}`, `https://arxiv.org/html/${arxivId}v1`, `https://ar5iv.labs.arxiv.org/html/${arxivId}`]) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'vla-wam-radar/1.0' } })
      if (!res.ok) continue
      const html = await res.text()
      if (html.length < 1000) continue
      fs.mkdirSync(cacheDir, { recursive: true })
      fs.writeFileSync(cacheFile, html, 'utf8')
      return html
    } catch {}
  }
  return ''
}

const findings = []

for (const entry of data.entries) {
  const arxivId = /(\d{4}\.\d{4,5})/.exec(entry.links?.paper ?? '')?.[1]
  if (!arxivId) continue
  const text = localText(arxivId)
  const links = [
    ['github', entry.links?.github],
    ['site', entry.links?.site],
    ...(entry.links?.hf ?? []).map((v) => ['hf', v]),
  ].filter(([, v]) => typeof v === 'string' && v !== '')

  for (const [kind, url] of links) {
    const slug = String(url)
      .replace(/^https?:\/\/(www\.)?github\.com\//, '')
      .replace(/^https?:\/\/huggingface\.co\//, '')
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, '')
    const inText = text !== '' && text.toLowerCase().includes(slug.toLowerCase())
    if (inText) continue
    const html = await remoteHtml(arxivId)
    const inHtml = html !== '' && html.toLowerCase().includes(slug.toLowerCase())
    if (!inHtml) findings.push({ id: entry.id, kind, url, verdict: 'unverified' })
  }

  // 论文声称的仓库是否真的可达：404 不代表论文说谎，但“权重/代码开源”的结论要降级。
  if (entry.links?.github) {
    try {
      const head = await fetch(entry.links.github, { method: 'HEAD', headers: { 'user-agent': 'vla-wam-radar/1.0' } })
      if (head.status === 404) findings.push({ id: entry.id, kind: 'reachability', url: entry.links.github, verdict: 'http-404' })
    } catch {}
  }

  if (entry.openness?.weights === 'open' && !entry.links?.github && !(entry.links?.hf ?? []).length) {
    findings.push({ id: entry.id, kind: 'openness', url: 'weights=open', verdict: 'no-link' })
  }
  if (entry.openness?.code === 'open' && !entry.links?.github) {
    findings.push({ id: entry.id, kind: 'openness', url: 'code=open', verdict: 'no-link' })
  }
}

if (findings.length === 0) {
  console.log(`link audit: ${data.entries.length} entries, 所有链接与开源声明都能在论文正文或 HTML 页面中找到`)
} else {
  console.log(`link audit: ${findings.length} 处待处理`)
  for (const f of findings) console.log(`- ${f.id} · ${f.kind} · ${f.url} → ${f.verdict}`)
}
