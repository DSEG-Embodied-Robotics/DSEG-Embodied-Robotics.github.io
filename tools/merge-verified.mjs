#!/usr/bin/env node
/**
 * Merge the verified extraction results into data/radar.json.
 *
 * Input: a JSON file holding the workflow result — either `{ verified: [...] }`
 * or a bare array of entry objects. Every entry must already carry `evidence`
 * quotes taken from the paper body.
 *
 * Usage: node tools/merge-verified.mjs --all [--window-since 2022-01-01]
 *        node tools/merge-verified.mjs --in data/verified-a.json,data/verified-b.json
 *
 * 注意：本脚本用 --in 的文件**重建**整个 entries 数组。只传部分批次会删掉其余条目，
 * 因此内置防缩保护（缩超过 5% 需显式 --allow-shrink）。日常请用 --all。
 */

import fs from 'node:fs'
import path from 'node:path'
import { FAMILY_KEYS, quoteNorm } from './lib/schema.mjs'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

// --all：自动收集 data/verified-*.json（跳过 .bak / _build），省掉易写错的 shell 管道
const allFlag = args.includes('--all')
const inPaths = allFlag
  ? fs.readdirSync(path.resolve('data'))
      .filter((f) => /^verified-.*\.json$/.test(f) && !f.endsWith('.bak'))
      .map((f) => path.resolve('data', f))
  : argOf('in', 'data/verified.json').split(',').map((x) => path.resolve(x.trim())).filter(Boolean)
const candidatesPath = argOf('candidates', 'data/candidates.json')
const dataPath = path.resolve(argOf('data', 'data/radar.json'))
const since = argOf('window-since', '2026-09-01')
const until = new Date().toLocaleDateString('en-CA')
const today = until

const incoming = []
for (const inPath of inPaths) {
  if (!fs.existsSync(inPath)) continue
  const raw = JSON.parse(fs.readFileSync(inPath, 'utf8'))
  // 接受三种形态：数组 / { verified: [...] } / 单个条目对象（一条记录一个文件时用）
  const list = Array.isArray(raw) ? raw : (Array.isArray(raw?.verified) ? raw.verified : [raw])
  incoming.push(...list)
}
if (incoming.length === 0) {
  console.error('no verified entries in input')
  process.exit(1)
}

// ---- 引文闸门：每条 evidence.quote 必须能在 data/cache/<id>.full.txt 里逐字找到 ----
// 允许的例外：显式标注「（来源：官方仓库/模型卡，非论文正文）」的条目。
const allowUnverified = args.includes('--allow-unverified')
const cacheDir = path.resolve('data/cache')
// 「注」开头 = 判定备注（降级说明、仓库实测、口径判断），不是论文原句，不参与逐字校验
const externalOk = (q) => /^「注」/.test(q) || /^https?:\/\/\S+$/.test(q.trim()) || /来源：官方(仓库|模型卡|页面)|非论文正文|不在论文正文中|来自项目页/.test(q)
let quoteChecked = 0
let quoteFailed = []
if (fs.existsSync(cacheDir)) {
  const cacheFiles = fs.readdirSync(cacheDir)
  const textCache = new Map()
  const textFor = (arxivId) => {
    if (textCache.has(arxivId)) return textCache.get(arxivId)
    const t = quoteNorm(cacheFiles
      .filter((f) => f.startsWith(arxivId) && f.endsWith('.txt'))
      .map((f) => fs.readFileSync(path.join(cacheDir, f), 'utf8'))
      .join('\n'))
    textCache.set(arxivId, t)
    return t
  }
  for (const e of incoming) {
    const arxivId = /(\d{4}\.\d{4,5})/.exec(e.links?.paper ?? '')?.[1]
    if (!arxivId) continue
    const text = textFor(arxivId)
    if (!text) continue
    for (const ev of e.evidence ?? []) {
      const q = quoteNorm(ev.quote).slice(0, 60)
      if (!q) continue
      // 提交日期来自 arXiv 摘要页元数据，本来就不在正文里
      if (ev.field === 'released' || /^Submitted on /.test(ev.quote)) continue
      quoteChecked++
      if (text.includes(q) || externalOk(ev.quote)) continue
      quoteFailed.push({ id: e.id, field: ev.field, quote: ev.quote.slice(0, 90) })
    }
  }
}
if (quoteFailed.length) {
  console.error(`\n引文闸门：${quoteFailed.length}/${quoteChecked} 条引文在论文正文里找不到原句`)
  for (const f of quoteFailed.slice(0, 20)) console.error(`  ✗ ${f.id} · ${f.field} :: ${f.quote}`)
  if (!allowUnverified) {
    console.error('\n拒绝合并。请把 quote 换成正文里的逐字原句，或确认为论文外来源后加注「（来源：…，非论文正文）」。')
    console.error('确认无误要强行合并，加 --allow-unverified。')
    process.exit(1)
  }
  console.warn('已用 --allow-unverified 强行合并，这些引文不可作为核对依据。')
} else if (quoteChecked) {
  console.log(`引文闸门：${quoteChecked} 条引文全部在正文中逐字命中`)
}

let scan = { papers: 0, repos: 0, queries: { arxiv: 0, github: 0 }, scannedAt: null }
if (fs.existsSync(path.resolve(candidatesPath))) {
  const c = JSON.parse(fs.readFileSync(path.resolve(candidatesPath), 'utf8'))
  scan = {
    papers: (c.papers ?? []).length,
    repos: (c.repos ?? []).length,
    queries: c.queries ?? scan.queries,
    scannedAt: c.scannedAt ?? null,
  }
}

const norm = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback)
const str = (v, f = null) => (typeof v === 'string' && v.trim() !== '' ? v.trim() : f)
const num = (v) => {
  if (typeof v === 'number' && Number.isFinite(v)) return v
  if (typeof v === 'string') {
    const m = /([0-9]+(?:\.[0-9]+)?)/.exec(v)
    if (m) return Number(m[1])
  }
  return null
}

const entries = incoming.map((e) => {
  const paper = str(e.links?.paper) ?? `https://arxiv.org/abs/${e.arxivId ?? e.id}`
  const github = str(e.links?.github)
  const hf = Array.isArray(e.links?.hf) ? e.links.hf.filter((x) => typeof x === 'string') : []
  const sources = [paper, github].filter(Boolean)
  return {
    id: str(e.id, 'unknown'),
    name: str(e.name, '未命名'),
    aliases: Array.isArray(e.aliases) ? e.aliases : [],
    family: norm(e.family, FAMILY_KEYS, 'VLA'),
    org: str(e.org, '未公开'),
    released: str(e.released, '未公开'),
    venue: str(e.venue, `arXiv ${e.arxivId ?? ''}`.trim()),
    framework: {
      backbone: str(e.framework?.backbone, '未公开'),
      actionHead: str(e.framework?.actionHead, '未公开'),
      architecture: str(e.framework?.architecture, null),
      params: str(e.framework?.params, '未公开'),
    },
    training: {
      data: str(e.training?.data, '未公开'),
      compute: str(e.training?.compute, '未公开'),
    },
    perf: {
      controlHz: num(e.perf?.controlHz),
      latencyMs: num(e.perf?.latencyMs),
      hzNote: str(e.perf?.hzNote, null),
      // 之前漏了这个字段：批次里有、合并后丢，导致「为何没有 benchmark」的说明被静默抹掉
      noBenchmarkNote: str(e.perf?.noBenchmarkNote, null),
      benchmarks: Array.isArray(e.perf?.benchmarks)
        ? e.perf.benchmarks
          .filter((b) => b && typeof b.name === 'string')
          .map((b) => ({ name: b.name, metric: str(b.metric, '成功率'), value: str(b.value, '未公开'), note: str(b.note, null) }))
        : [],
    },
    openness: {
      weights: norm(e.openness?.weights, ['open', 'partial', 'closed', 'unknown'], 'unknown'),
      code: norm(e.openness?.code, ['open', 'partial', 'closed', 'unknown'], 'unknown'),
      data: norm(e.openness?.data, ['open', 'partial', 'closed', 'unknown'], 'unknown'),
      license: str(e.openness?.license, '未公开'),
    },
    links: { paper, github, hf, site: str(e.links?.site, null) },
    popularity: null,
    summary: str(e.summary, ''),
    confidence: norm(e.confidence, ['high', 'medium', 'unverified'], 'unverified'),
    sources,
    evidence: Array.isArray(e.evidence)
      ? e.evidence.filter((x) => x && typeof x.field === 'string' && typeof x.quote === 'string')
      : [],
  }
})

const dedup = [...new Map(entries.map((e) => [e.id, e])).values()]
  .sort((a, b) => String(b.released).localeCompare(String(a.released)))

const previous = fs.existsSync(dataPath) ? JSON.parse(fs.readFileSync(dataPath, 'utf8')) : null
const prevById = new Map((previous?.entries ?? []).map((e) => [e.id, e]))
const prevChangelog = Array.isArray(previous?.changelog) ? previous.changelog : []

// Keep sampled popularity across a re-merge so the numbers do not reset.
for (const entry of dedup) {
  const old = prevById.get(entry.id)
  if (old?.popularity) entry.popularity = old.popularity
}

const added = dedup.filter((e) => !prevById.has(e.id)).map((e) => e.id)
const kept = dedup.filter((e) => prevById.has(e.id)).map((e) => e.id)
const removed = (previous?.entries ?? []).filter((e) => !dedup.some((x) => x.id === e.id)).map((e) => e.id)

const scanned = scan.papers

const out = {
  schemaVersion: 2,
  updatedAt: today,
  window: { since, until },
  entries: dedup,
  changelog: [
    ...prevChangelog.filter((c) => c.kind !== 'seed' || prevChangelog.length === 0),
    {
      date: today,
      kind: 'seed',
      added,
      updated: kept,
      removed,
      note: `近三个月窗口内逐条开正文核对：${dedup.length} 条，带正文引用 ${dedup.filter((e) => e.evidence.length > 0).length} 条`,
      scanned,
    },
  ].slice(-60),
  coverage: {
    lastScan: scan.scannedAt,
    candidates: scan.papers,
    repos: scan.repos,
    sources: [
      { name: 'arXiv API', detail: `关键词检索 ${scan.queries.arxiv} 组（abs:"vision-language-action"、abs:"world action model"、abs:"action expert"…）+ submittedDate 区间过滤`, scannedAt: (scan.scannedAt ?? '').slice(0, 10), hits: scan.papers },
      { name: 'GitHub 搜索 API', detail: `按 created:>=${since} + 关键词检索仓库，共 ${scan.queries.github} 组`, scannedAt: (scan.scannedAt ?? '').slice(0, 10), hits: scan.repos },
      { name: 'GitHub REST API', detail: '按仓库抓 Stars / Forks，用于热度分', scannedAt: today },
      { name: 'Hugging Face API', detail: '按模型 id 抓下载量与点赞', scannedAt: today },
      { name: 'OpenAlex（失败回退 Semantic Scholar）', detail: '按 arXiv DOI 抓论文引用数', scannedAt: today },
      { name: '论文正文（arXiv HTML 全文）', detail: '每个数字都在正文定位并抄录原句，存进条目的 evidence 字段', scannedAt: today, hits: dedup.filter((e) => e.evidence.length > 0).length },
    ],
    limits: `收录窗口 ${since} ~ ${until}。发现只覆盖 arXiv 与 GitHub 的公开检索，只在博客或 X 上发布的闭源模型会漏；关键词命中的候选里混有数据集、综述、benchmark 与个人复现，由人或 AI 判断后才会入库。论文普遍不公开训练算力，该字段大量为“未公开”。`,
  },
}

// ---- 防缩保护 ----
// 本脚本用 --in 的文件「重建」整个 entries。只传自己的批次会把其余条目全删掉，
// 且退出码为 0 —— 提交上去线上就只剩几条。缩超过 5% 必须显式确认。
const allowShrink = args.includes('--allow-shrink')
const prevCount = (previous?.entries ?? []).length
if (prevCount && dedup.length < prevCount * 0.95 && !allowShrink) {
  console.error(`\n拒绝合并：条目数将从 ${prevCount} 降到 ${dedup.length}（减少 ${prevCount - dedup.length} 条）。`)
  console.error('本脚本用 --in 的文件重建整个 entries 数组，只传部分批次会删掉其余条目。')
  console.error('请把所有批次一起传入：')
  console.error('  node tools/merge-verified.mjs --in $(ls data/verified-*.json | grep -v "\\.bak" | tr "\\n" "," | sed "s/,$//") --window-since 2022-01-01')
  console.error('确实要删除这些条目，加 --allow-shrink。')
  console.error(`\n将被删除的 ${removed.length} 条：${removed.slice(0, 20).join(', ')}${removed.length > 20 ? ' …' : ''}`)
  process.exit(1)
}

fs.writeFileSync(dataPath, `${JSON.stringify(out, null, 2)}\n`, 'utf8')
console.log(`merged ${dedup.length} entries → ${dataPath}`)
console.log(`added ${added.length} · kept ${kept.length} · removed ${removed.length}`)
console.log(`with evidence: ${dedup.filter((e) => e.evidence.length > 0).length}/${dedup.length}`)
