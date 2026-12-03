#!/usr/bin/env node
/**
 * 按「官方组织」扫仓库，找出库里还没有的模型。
 *
 * 为什么需要它：关键词搜 arXiv 会漏掉两类东西——
 *   1) 版本号（GR00T N1.7、VPP 2），标题里往往只写主名；
 *   2) 只在 GitHub/博客发布的模型，论文还没挂或标题不含 VLA/WAM。
 * 反过来，官方组织的仓库列表是「一个家族到底有几个模型」最可靠的索引。
 *
 * 用法：
 *   node tools/sweep-orgs.mjs                 # 扫描并报告缺口
 *   node tools/sweep-orgs.mjs --json          # 机器可读
 *   GITHUB_TOKEN=xxx node tools/sweep-orgs.mjs # 提高限额（强烈建议）
 */

import fs from 'node:fs'

const asJson = process.argv.includes('--json')
const embodiedOnly = process.argv.includes('--embodied')
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
const headers = { 'user-agent': 'radar-sweep/1.0', accept: 'application/vnd.github+json' }
if (token) headers.authorization = `Bearer ${token}`

// 具身模型的主要发布方；加组织只需在这里追加
const ORGS = [
  'NVIDIA', 'NVlabs', 'Robbyant', 'Physical-Intelligence', 'Galaxea-AI',
  'BeingBeyond', 'OpenDriveLab', 'InternRobotics', 'OpenGVLab', 'ByteDance-Seed',
  'unitreerobotics', '1x-technologies', 'google-deepmind', 'Tencent-Hunyuan',
  'XiaomiRobotics', 'agibot-world', 'OpenMOSS', 'zju3dv', 'ZhuiyiTechnology',
]

// 具身相关性（--embodied 时只保留命中的）
const EMBODIED = /(robot|manipulat|embodied|humanoid|locomot|navigation|vla\b|policy|grasp|dexter|teleop|world model|sim2real|locomanip|whole-body|wbc)/i

// 明显不是模型的仓库名关键词
const NOT_MODEL = /(sdk|toolkit|driver|doc|docs|tutorial|awesome|list|template|example|examples|demo|docker|ci|infra|dataset|data-|benchmark|eval|harness|web|site|blog|homepage|\.github)/i

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function gh(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers })
      if (res.status === 403 || res.status === 429) { await sleep(3000 * (i + 1)); continue }
      if (!res.ok) return null
      return await res.json()
    } catch { await sleep(1500 * (i + 1)) }
  }
  return null
}

async function readme(slug) {
  for (const br of ['main', 'master']) {
    for (const f of ['README.md', 'readme.md']) {
      try {
        const res = await fetch(`https://raw.githubusercontent.com/${slug}/${br}/${f}`, { headers: { 'user-agent': 'radar-sweep/1.0' } })
        if (res.ok) return await res.text()
      } catch { /* next */ }
    }
  }
  return ''
}

const radar = JSON.parse(fs.readFileSync('data/radar.json', 'utf8'))
const knownArxiv = new Set()
const knownGithub = new Set()
for (const e of radar.entries) {
  const m = /(\d{4}\.\d{4,5})/.exec(e.links?.paper ?? '')
  if (m) knownArxiv.add(m[1])
  const g = /github\.com\/([^/\s]+\/[^/\s#?]+)/i.exec(e.links?.github ?? '')
  if (g) knownGithub.add(g[1].toLowerCase())
}

const found = []
for (const org of ORGS) {
  const repos = await gh(`https://api.github.com/orgs/${org}/repos?per_page=100&sort=updated`)
  if (!repos) { console.error(`! ${org}: 取仓库失败（限额或网络）`); await sleep(2000); continue }
  const list = repos.filter((r) => !r.archived && !NOT_MODEL.test(r.name))
  console.error(`· ${org}: ${list.length} 个候选仓库`)
  for (const r of list) {
    const slug = `${org}/${r.name}`
    if (knownGithub.has(slug.toLowerCase())) continue
    const txt = await readme(slug)
    const ids = [...new Set((txt.match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/g) ?? []).map((m) => m.match(/(\d{4}\.\d{4,5})/)[1]))]
    const fresh = ids.filter((id) => !knownArxiv.has(id))
    if (fresh.length) {
      found.push({ org, repo: r.name, slug, stars: r.stargazers_count, description: (r.description ?? '').slice(0, 100), arxiv: fresh })
    } else if (!ids.length) {
      found.push({ org, repo: r.name, slug, stars: r.stargazers_count, description: (r.description ?? '').slice(0, 100), arxiv: [], note: 'README 无 arXiv 链接' })
    }
    await sleep(120)
  }
  await sleep(500)
}

const final = embodiedOnly
  ? found.filter((f) => EMBODIED.test(`${f.description} ${f.repo}`) && f.arxiv.length)
  : found

if (asJson) {
  console.log(JSON.stringify(final, null, 2))
} else {
  const withPaper = final.filter((f) => f.arxiv.length)
  console.log(`\n库里没有的候选：${final.length} 个仓库，其中 ${withPaper.length} 个带 arXiv 号\n`)
  for (const f of withPaper.sort((a, b) => b.stars - a.stars)) {
    console.log(`${String(f.stars).padStart(6)}★ ${f.slug}`)
    console.log(`        ${f.description}`)
    console.log(`        arXiv: ${f.arxiv.join(', ')}`)
  }
  const noPaper = final.filter((f) => !f.arxiv.length)
  if (noPaper.length) {
    console.log(`\n无 arXiv 链接的（需人工看是否模型）：${noPaper.length} 个`)
    console.log(noPaper.slice(0, 30).map((f) => `  ${f.slug} — ${f.description}`).join('\n'))
  }
}
