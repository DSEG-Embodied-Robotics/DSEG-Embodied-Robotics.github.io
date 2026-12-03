#!/usr/bin/env node
/**
 * 开源状态核查：论文正文只是证据之一，模型的权重/代码经常在论文之外发布
 * （例如 π0 / π0-FAST / π0.5 都在 Physical-Intelligence/openpi 里，论文原文并未印仓库地址）。
 *
 * 本脚本对 `data/radar.json` 里每条记录做两件事：
 *   1. 若挂了 github / hf，抓官方 README 或模型卡，找 checkpoint / weights / release 证据；
 *   2. 把「疑似已发布但数据标成 unknown/closed」的条目列出来，供人工确认。
 *
 * 用法：
 *   node tools/verify-openness.mjs            # 只报告
 *   node tools/verify-openness.mjs --json     # 机器可读
 *
 * 注意：脚本只提议，不自动改数据。开源判定需要人工确认后写进 verified-*.json。
 */

import fs from 'node:fs'

const asJson = process.argv.includes('--json')
const radar = JSON.parse(fs.readFileSync('data/radar.json', 'utf8'))
const entries = radar.entries

const KEY = /(checkpoint|weights|pretrained|pre-trained|model card|huggingface\.co\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/i

async function readmeFor(links) {
  const out = []
  if (links.github) {
    const m = /github\.com\/([^/]+)\/([^/#?]+)/.exec(links.github)
    if (m) {
      for (const branch of ['main', 'master']) {
        for (const f of ['README.md', 'README.MD', 'readme.md']) {
          try {
            const r = await fetch(`https://raw.githubusercontent.com/${m[1]}/${m[2]}/${branch}/${f}`, { headers: { 'user-agent': 'radar-openness/1.0' } })
            if (r.ok) { out.push({ src: `github:${m[1]}/${m[2]}`, text: await r.text() }); return out }
          } catch { /* try next */ }
        }
      }
    }
  }
  for (const hf of links.hf ?? []) {
    const id = /^https?:/.test(hf) ? hf.replace(/^https?:\/\/huggingface\.co\//, '') : hf
    try {
      const r = await fetch(`https://huggingface.co/${id}/raw/main/README.md`, { headers: { 'user-agent': 'radar-openness/1.0' } })
      if (r.ok) out.push({ src: `hf:${id}`, text: await r.text() })
    } catch { /* ignore */ }
  }
  return out
}

const suspects = []
for (const e of entries) {
  const links = e.links ?? {}
  const w = e.openness?.weights
  if (w === 'open') continue
  if (!links.github && !(links.hf ?? []).length) {
    suspects.push({ id: e.id, name: e.name, current: w, reason: '没有仓库/HF 链接，无法核查（论文未提 ≠ 没开源）', evidence: null })
    continue
  }
  const docs = await readmeFor(links)
  const hit = docs.flatMap((d) => (d.text.match(new RegExp(KEY.source, 'gi')) ?? []).slice(0, 2).map((line) => ({ src: d.src, line: line.trim().slice(0, 140) })))
  if (hit.length) suspects.push({ id: e.id, name: e.name, current: w, reason: '仓库/模型卡里出现权重相关字样，需人工确认', evidence: hit })
  else suspects.push({ id: e.id, name: e.name, current: w, reason: '仓库存在但未见权重发布证据', evidence: null })
}

if (asJson) {
  console.log(JSON.stringify(suspects, null, 2))
} else {
  const need = suspects.filter((s) => s.evidence)
  console.log(`待核查 ${suspects.length} 条，其中 ${need.length} 条仓库里出现权重线索：\n`)
  for (const s of need) {
    console.log(`- ${s.id} (${s.name}) 当前=${s.current}`)
    for (const h of s.evidence) console.log(`    [${h.src}] ${h.line}`)
  }
  const blind = suspects.filter((s) => !s.evidence)
  console.log(`\n无链接、无法核查的 ${blind.length} 条（论文没写不代表没开源，需要人工找官方入口）：`)
  console.log(blind.slice(0, 40).map((s) => s.id).join(', '))
}
