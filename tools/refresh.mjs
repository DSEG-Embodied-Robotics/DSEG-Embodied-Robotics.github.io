#!/usr/bin/env node
/**
 * Refresh the machine-readable popularity signals.
 * 读 data/radar.json（导出产物），把热度写回 radar.db 的 popularity 表，再重新导出。
 *
 * Deterministic: GitHub stars/forks, Hugging Face downloads/likes, OpenAlex
 * citations. No model judgement, no guessing — a failed source keeps the
 * previous value.
 *
 * Usage: node tools/refresh.mjs [--data data/radar.json] [--ids a,b]
 * 真正的数据源是 radar.db；data/radar.json 只是导出。
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const dataPath = path.resolve(argOf('data', 'data/radar.json'))
const onlyIds = (argOf('ids', '') || '').split(',').map((s) => s.trim()).filter(Boolean)

const WEIGHTS = { stars: 0.45, downloads: 0.30, likes: 0.10, citations: 0.15 }
// 上限按当前实际最大值反推（最大值 → 0.95），避免某个维度提前饱和、
// 另一个维度永远到不了顶。之前 citations 上限 1500 而实际最高 5488，
// 导致 9 条并列 100.0，「热度前三」失去区分度；stars 上限 30000 而最高 12526，
// 从未被触及。改维度权重或数据规模变化后应重新校准。
const CAPS = { stars: 20583, downloads: 308460, likes: 511, citations: 8635 }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
// 用本地时区（Asia/Shanghai）：UTC 日期在北京时间早上 08:00 还是前一天，
// 导致每天 08:00 的 launchd 任务把 updatedAt 写成昨天。
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' })

function num(v) { return typeof v === 'number' && Number.isFinite(v) ? v : null }

function githubSlug(url) {
  if (typeof url !== 'string') return null
  const m = /^https?:\/\/github\.com\/([^/\s]+)\/([^/\s#?]+)/i.exec(url.trim())
  return m === null ? null : `${m[1]}/${m[2].replace(/\.git$/i, '')}`
}

function arxivId(url) {
  if (typeof url !== 'string') return null
  const m = /arxiv\.org\/(?:abs|pdf)\/([0-9]{4}\.[0-9]{4,5}|[a-z-]+\/[0-9]{7})/i.exec(url)
  return m === null ? null : m[1]
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''

async function fetchJson(url, headers = {}) {
  const auth = GITHUB_TOKEN && url.includes('api.github.com')
    ? { authorization: `Bearer ${GITHUB_TOKEN}` }
    : {}
  const res = await fetch(url, {
    headers: { 'user-agent': 'vla-wam-radar/1.0 (+refresh)', accept: 'application/json', ...auth, ...headers },
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

/** Only bare `owner/model` ids are model cards; collection or URL values are not. */
function hfModelId(value) {
  if (typeof value !== 'string') return null
  const id = value.replace(/^https?:\/\/huggingface\.co\//, '').trim()
  if (id.startsWith('collections/') || id.startsWith('datasets/') || id.startsWith('spaces/')) return null
  return /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(id) ? id : null
}

function norm(value, cap) {
  if (value === null || value <= 0) return null
  return Math.min(1, Math.log10(1 + value) / Math.log10(1 + cap))
}

function scoreOf(p) {
  const parts = []
  if (p.stars !== null) parts.push([norm(p.stars, CAPS.stars), WEIGHTS.stars])
  if (p.downloads !== null) parts.push([norm(p.downloads, CAPS.downloads), WEIGHTS.downloads])
  if (p.likes !== null) parts.push([norm(p.likes, CAPS.likes), WEIGHTS.likes])
  if (p.citations !== null) parts.push([norm(p.citations, CAPS.citations), WEIGHTS.citations])
  const usable = parts.filter(([v]) => v !== null)
  if (usable.length === 0) return null
  const weight = usable.reduce((s, [, w]) => s + w, 0)
  const total = usable.reduce((s, [v, w]) => s + v * w, 0)
  return Math.round((total / weight) * 1000) / 10
}

function deltaFrom(history, key, current) {
  if (current === null) return null
  const cutoff = Date.now() - 6 * 86400000
  let best = null
  for (const point of history) {
    if (!point || typeof point.d !== 'string') continue
    const t = Date.parse(`${point.d}T00:00:00Z`)
    if (!Number.isFinite(t) || t > cutoff || typeof point[key] !== 'number') continue
    if (best === null || t > best.t) best = { t, v: point[key] }
  }
  return best === null ? null : current - best.v
}

async function citationsOf(arxiv) {
  try {
    const work = await fetchJson(`https://api.openalex.org/works/doi:10.48550/arXiv.${arxiv}?select=cited_by_count`)
    const v = num(work?.cited_by_count)
    if (v !== null) return v
  } catch {}
  try {
    const rec = await fetchJson(`https://api.semanticscholar.org/graph/v1/paper/arXiv:${arxiv}?fields=citationCount`)
    return num(rec?.citationCount)
  } catch {}
  return null
}

const state = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const day = today()
const targets = onlyIds.length
  ? state.entries.filter((e) => onlyIds.includes(e.id))
  : state.entries
const failures = []
let sampled = 0

for (const entry of targets) {
  const prev = entry.popularity ?? {}
  const history = Array.isArray(prev.history) ? prev.history : []
  const next = {
    stars: num(prev.stars), forks: num(prev.forks), downloads: num(prev.downloads),
    likes: num(prev.likes), citations: num(prev.citations), sampledAt: day,
  }

  const slug = githubSlug(entry.links?.github)
  if (slug !== null) {
    try {
      const repo = await fetchJson(`https://api.github.com/repos/${slug}`)
      next.stars = num(repo.stargazers_count) ?? next.stars
      next.forks = num(repo.forks_count) ?? next.forks
    } catch (e) { failures.push(`github ${slug}: ${e.message}`) }
    await sleep(150)
  }

  const models = (Array.isArray(entry.links?.hf) ? entry.links.hf : []).map(hfModelId).filter(Boolean)
  if (models.length > 0) {
    let dl = 0, likes = 0, seen = false
    for (const model of models) {
      try {
        const info = await fetchJson(`https://huggingface.co/api/models/${model}`)
        dl += num(info.downloads) ?? 0
        likes += num(info.likes) ?? 0
        seen = true
      } catch (e) { failures.push(`hf ${model}: ${e.message}`) }
      await sleep(80)
    }
    if (seen) { next.downloads = dl; next.likes = likes }
  }

  const paper = arxivId(entry.links?.paper)
  if (paper !== null) {
    const c = await citationsOf(paper)
    if (c !== null) next.citations = c
    await sleep(150)
  }

  const point = { d: day, stars: next.stars, downloads: next.downloads, likes: next.likes }
  const merged = [...history.filter((h) => h?.d !== day), point].slice(-120)
  entry.popularity = {
    score: scoreOf(next),
    stars: next.stars,
    starsDelta: deltaFrom(merged, 'stars', next.stars),
    forks: next.forks,
    downloads: next.downloads,
    likes: next.likes,
    citations: next.citations,
    sampledAt: day,
    history: merged,
  }
  sampled += 1
}

state.updatedAt = day
state.popularitySampledAt = day

// 写回 radar.db（数据源），再重新导出 data/radar.json
const { openDb } = await import('./lib/db.mjs')
const { execFileSync } = await import('node:child_process')
const db = openDb()
const upsert = db.prepare(`INSERT INTO popularity(entry_id,score,stars,stars_delta,forks,downloads,likes,citations,sampled_at,history)
  VALUES(?,?,?,?,?,?,?,?,?,?)
  ON CONFLICT(entry_id) DO UPDATE SET score=excluded.score, stars=excluded.stars, stars_delta=excluded.stars_delta,
    forks=excluded.forks, downloads=excluded.downloads, likes=excluded.likes, citations=excluded.citations,
    sampled_at=excluded.sampled_at, history=excluded.history`)
db.exec('BEGIN')
for (const e of targets) {
  const p = e.popularity
  if (!p) continue
  upsert.run(e.id, p.score ?? null, p.stars ?? null, p.starsDelta ?? null, p.forks ?? null,
    p.downloads ?? null, p.likes ?? null, p.citations ?? null, p.sampledAt ?? null, JSON.stringify(p.history ?? []))
}
db.prepare('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)').run('updatedAt', JSON.stringify(day))
db.prepare('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)').run('popularitySampledAt', JSON.stringify(day))
db.exec('COMMIT')
db.close()
execFileSync('node', ['tools/db.mjs', 'export'], { stdio: 'pipe' })

const withScore = state.entries.filter((e) => typeof e.popularity?.score === 'number').length
console.log(`sampled ${sampled} entries → radar.db（已重新导出 data/radar.json）`)
console.log(`with score: ${withScore}/${state.entries.length}${failures.length ? `, ${failures.length} source failures (old values kept)` : ''}`)
if (failures.length) console.log(failures.slice(0, 12).join('\n'))
