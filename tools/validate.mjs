#!/usr/bin/env node
/**
 * 校验所有 data/verified-*.json 的结构与口径（不校验引文，引文由 merge-verified 的闸门管）。
 *
 *   node tools/validate.mjs
 *
 * 退出码非 0 表示有硬错误，可直接用在 CI 里挡 PR。
 */

import fs from 'node:fs'
import path from 'node:path'

const FAMILIES = ['VLA', 'WAM', 'WorldModel', 'EmbodiedAgent', 'VLN', 'Perception']
const OPENNESS = ['open', 'partial', 'closed', 'unknown']
const CONFIDENCE = ['high', 'medium', 'unverified']

const errors = []
const warnings = []
const seen = new Map()

const files = fs.readdirSync('data').filter((f) => /^verified-.*\.json$/.test(f) && !f.endsWith('.bak'))
if (!files.length) {
  console.error('data/ 下没有 verified-*.json')
  process.exit(1)
}

let total = 0
for (const f of files) {
  let list
  try {
    const raw = JSON.parse(fs.readFileSync(path.join('data', f), 'utf8'))
    list = Array.isArray(raw) ? raw : (raw.verified ?? [])
  } catch (e) {
    errors.push(`${f}: JSON 解析失败 — ${e.message}`)
    continue
  }
  if (!Array.isArray(list)) { errors.push(`${f}: 不是数组`); continue }

  for (const e of list) {
    total++
    const where = `${f} · ${e.id ?? '(缺 id)'}`

    if (!e.id || !/^[a-z0-9][a-z0-9.\-]*$/.test(e.id)) errors.push(`${where}: id 必须是 kebab-case（允许数字点，如 e0.5）`)
    if (!e.name) errors.push(`${where}: 缺 name`)
    if (!FAMILIES.includes(e.family)) errors.push(`${where}: family "${e.family}" 不在白名单（${FAMILIES.join('/')}）`)
    if (!/^\d{4}-\d{2}$/.test(e.released ?? '')) errors.push(`${where}: released 必须是 YYYY-MM`)
    if (!e.summary) errors.push(`${where}: 缺 summary`)
    else if (e.summary.length > 60) warnings.push(`${where}: summary ${e.summary.length} 字，建议 ≤40`)
    if (!CONFIDENCE.includes(e.confidence)) errors.push(`${where}: confidence "${e.confidence}" 非法`)
    if (!e.links?.paper) errors.push(`${where}: 缺 links.paper（arXiv 地址）`)

    for (const k of ['backbone', 'actionHead', 'architecture']) {
      if (!e.framework?.[k]) errors.push(`${where}: 缺 framework.${k}`)
    }
    for (const k of ['weights', 'code', 'data']) {
      const v = e.openness?.[k]
      if (!OPENNESS.includes(v)) errors.push(`${where}: openness.${k} "${v}" 非法`)
    }
    if (!Array.isArray(e.perf?.benchmarks) || !e.perf.benchmarks.length) {
      // 闭源模型可能确实没有公开数字；允许为空但必须留说明
      if (e.perf?.noBenchmarkNote) warnings.push(`${where}: 无 benchmark（已注明原因）`)
      else errors.push(`${where}: perf.benchmarks 为空，且没有 perf.noBenchmarkNote 说明`)
    } else {
      for (const b of e.perf.benchmarks) {
        if (!b.name) errors.push(`${where}: benchmark 缺 name`)
        if (!b.metric) errors.push(`${where}: benchmark "${b.name}" 缺 metric（如实写 SR/SPL/RMSE/成功率…）`)
        if (!b.value) errors.push(`${where}: benchmark "${b.name}" 缺 value`)
      }
    }

    if (!Array.isArray(e.evidence) || !e.evidence.length) {
      errors.push(`${where}: 没有任何 evidence`)
    } else {
      for (const ev of e.evidence) {
        if (!ev.field) errors.push(`${where}: evidence 缺 field`)
        if (!ev.quote) errors.push(`${where}: evidence(${ev.field}) 缺 quote`)
        else if (ev.quote.length > 180) warnings.push(`${where}: evidence(${ev.field}) quote ${ev.quote.length} 字，超过 180`)
      }
    }

    if (seen.has(e.id)) errors.push(`${where}: id 与 ${seen.get(e.id)} 重复`)
    else seen.set(e.id, f)
  }
}

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} 条警告：`)
  for (const w of warnings.slice(0, 20)) console.log('  ' + w)
}
if (errors.length) {
  console.error(`\n✗ ${errors.length} 个硬错误（${total} 条记录）：`)
  for (const e of errors.slice(0, 40)) console.error('  ' + e)
  process.exit(1)
}
console.log(`\n✓ ${total} 条记录结构合规（${files.length} 个批次文件）`)
