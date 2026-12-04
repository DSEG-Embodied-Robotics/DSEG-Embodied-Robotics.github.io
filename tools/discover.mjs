#!/usr/bin/env node
/**
 * Deterministic discovery: find candidate VLA / WAM model releases in a date window.
 *
 * Every candidate here comes from a machine-readable feed (arXiv API or GitHub
 * search API), so the scan itself is reproducible and auditable. Judging which
 * candidates are real model releases is a later, LLM step — this script only
 * collects and dedupes.
 *
 * Usage: node tools/discover.mjs --since 2026-09-01 [--out runs/candidates.json]
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const profile = argOf('profile', 'vla')
const since = argOf('since', '2026-09-01')
const outPath = path.resolve(argOf('out', 'runs/candidates.json'))
const stamp = since.replaceAll('-', '') + '0000'
const now = new Date()
const until = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}2359`

let MONTHLY_QUERIES = [
  'abs:"vision-language-action"',
  'abs:"VLA"',
  'abs:"world action model"',
  'abs:"action expert"',
  'abs:"world model" AND abs:"manipulation"',
]

let ARXIV_QUERIES = [
  'abs:"vision-language-action"',
  'abs:"vision language action"',
  'abs:"VLA"',
  'abs:"world action model"',
  'abs:"world-action model"',
  'abs:"robot foundation model"',
  'abs:"generalist robot policy"',
  'abs:"robot manipulation policy"',
  'abs:"humanoid" AND abs:"policy"',
  'abs:"action expert"',
  'abs:"flow matching" AND abs:"robot"',
  'abs:"world model" AND abs:"manipulation"',
]

// 具身 Agent 用的关键词组：规划/记忆/工具调用/长程任务，而不是端到端动作策略
const AGENT_MONTHLY_QUERIES = [
  'abs:"embodied agent"',
  'abs:"LLM agent" AND abs:"robot"',
  'abs:"long-horizon" AND abs:"manipulation" AND abs:"agent"',
  'abs:"embodied" AND abs:"task planning"',
  'abs:"agent" AND abs:"embodied" AND abs:"memory"',
]

const AGENT_ARXIV_QUERIES = [
  'abs:"embodied agent"',
  'abs:"embodied agents"',
  'abs:"LLM agent" AND abs:"robot"',
  'abs:"language model" AND abs:"task planning" AND abs:"robot"',
  'abs:"long-horizon" AND abs:"manipulation"',
  'abs:"embodied" AND abs:"navigation" AND abs:"agent"',
  'abs:"agent" AND abs:"affordance" AND abs:"manipulation"',
  'abs:"tool use" AND abs:"embodied"',
  'abs:"agent" AND abs:"household" AND abs:"robot"',
  'abs:"multi-agent" AND abs:"robot"',
]

if (profile === 'agent') { MONTHLY_QUERIES = AGENT_MONTHLY_QUERIES; ARXIV_QUERIES = AGENT_ARXIV_QUERIES }

const GITHUB_QUERIES = [
  'vision-language-action in:name,description,readme',
  'vla robot policy in:name,description',
  'world model robot manipulation in:name,description',
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getText(url, headers = {}) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'vla-wam-radar/1.0 (+discovery)', accept: '*/*', ...headers },
  })
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} ${url}`)
  return response.text()
}

function decodeXml(value) {
  return value
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&amp;', '&')
    .replace(/\s+/g, ' ').trim()
}

function parseArxiv(xml) {
  const entries = []
  for (const block of xml.split('<entry>').slice(1)) {
    const pick = (tag) => {
      const m = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`).exec(block)
      return m === null ? '' : decodeXml(m[1])
    }
    const id = pick('id')
    const arxivId = /abs\/([^v\s]+)(?:v\d+)?$/.exec(id)?.[1] ?? null
    if (arxivId === null) continue
    entries.push({
      source: 'arxiv',
      arxivId,
      url: `https://arxiv.org/abs/${arxivId}`,
      title: pick('title'),
      published: pick('published').slice(0, 10),
      updated: pick('updated').slice(0, 10),
      abstract: pick('summary').slice(0, 1200),
      authors: [...block.matchAll(/<name>([^<]*)<\/name>/g)].slice(0, 4).map((m) => decodeXml(m[1])),
    })
  }
  return entries
}

const candidates = new Map()

// `--monthly` walks the window month by month: a single newest-100 query per
// keyword only ever reaches the last few weeks, so early months stay invisible.
const monthly = args.includes('--monthly')

function monthsBetween(from, to) {
  const out = []
  const start = new Date(`${from}T00:00:00Z`)
  const end = new Date(`${to.slice(0, 4)}-${to.slice(4, 6)}-${to.slice(6, 8)}T00:00:00Z`)
  const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1))
  while (cursor <= end) {
    const y = cursor.getUTCFullYear()
    const m = cursor.getUTCMonth() + 1
    const last = new Date(Date.UTC(y, m, 0)).getUTCDate()
    const pad = (n) => String(n).padStart(2, '0')
    out.push([`${y}${pad(m)}010000`, `${y}${pad(m)}${last}2359`])
    cursor.setUTCMonth(cursor.getUTCMonth() + 1)
  }
  return out
}

const plan = monthly
  ? monthsBetween(since, until).flatMap(([from, to]) => MONTHLY_QUERIES.map((q) => ({ query: q, from, to })))
  : ARXIV_QUERIES.map((q) => ({ query: q, from: stamp, to: until }))

for (const { query, from, to } of plan) {
  const search = `${query} AND submittedDate:[${from} TO ${to}]`
  const url = `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(search)}&sortBy=submittedDate&sortOrder=descending&max_results=100`
  try {
    const xml = await getText(url)
    const found = parseArxiv(xml)
    for (const item of found) {
      if (item.published < since) continue
      const existing = candidates.get(item.arxivId)
      if (existing === undefined) {
        candidates.set(item.arxivId, { ...item, matchedBy: [query] })
      } else if (!existing.matchedBy.includes(query)) {
        existing.matchedBy.push(query)
      }
    }
    console.log(`arxiv ${found.length.toString().padStart(3)} hits  ${from.slice(0,6)} ${query}`)
  } catch (error) {
    console.log(`arxiv FAILED ${from.slice(0,6)} ${query}: ${error.message}`)
  }
  await sleep(3200)
}

const repos = []
for (const query of GITHUB_QUERIES) {
  const search = `${query} created:>=${since}`
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(search)}&sort=stars&order=desc&per_page=40`
  try {
    const payload = JSON.parse(await getText(url, { accept: 'application/vnd.github+json' }))
    const items = payload.items ?? []
    for (const repo of items) {
      repos.push({
        source: 'github',
        fullName: repo.full_name,
        url: repo.html_url,
        description: repo.description,
        stars: repo.stargazers_count,
        createdAt: repo.created_at.slice(0, 10),
        pushedAt: repo.pushed_at.slice(0, 10),
        matchedBy: [query],
      })
    }
    console.log(`github ${items.length.toString().padStart(3)} hits  ${query}`)
  } catch (error) {
    console.log(`github FAILED ${query}: ${error.message}`)
  }
  await sleep(2500)
}

const papers = [...candidates.values()].sort((a, b) => b.published.localeCompare(a.published))
const dedupRepos = [...new Map(repos.map((r) => [r.fullName, r])).values()].sort((a, b) => b.stars - a.stars)

const result = {
  window: { since, until: until.slice(0, 4) + '-' + until.slice(4, 6) + '-' + until.slice(6, 8) },
  scannedAt: new Date().toISOString(),
  queries: { arxiv: ARXIV_QUERIES.length, github: GITHUB_QUERIES.length },
  papers,
  repos: dedupRepos,
}
fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8')
console.log(`\n${papers.length} unique papers, ${dedupRepos.length} unique repos → ${outPath}`)
