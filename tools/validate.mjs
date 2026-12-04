#!/usr/bin/env node
/**
 * 校验 radar.db 的内容与口径。
 *
 *   node tools/validate.mjs            # 报告
 *   node tools/validate.mjs --strict   # 警告也算失败（CI 用）
 *
 * 数据库约束（NOT NULL / CHECK / FK / UNIQUE / 引文闸门触发器）已经挡住结构性错误，
 * 这里补的是**约束表达不了的语义规则**：口径是否如实、标注是否到位。
 */

import { openDb } from './lib/db.mjs'

const strict = process.argv.includes('--strict')
const errors = []
const warnings = []
const E = (m) => errors.push(m)
const W = (m) => warnings.push(m)

const db = openDb()

const entries = db.prepare('SELECT * FROM entries ORDER BY id').all()
if (!entries.length) { console.error('radar.db 里没有条目'); process.exit(1) }

const famKeys = new Set(db.prepare('SELECT key FROM families').all().map((r) => r.key))

for (const e of entries) {
  const w = `${e.id}`

  if (!famKeys.has(e.family)) E(`${w}: family "${e.family}" 不在 families 表`)
  if (!/^\d{4}-\d{2}$/.test(e.released)) W(`${w}: released "${e.released}" 不是 YYYY-MM（闭源条目可接受）`)
  if (e.summary.length > 60) W(`${w}: summary ${e.summary.length} 字，建议 ≤40`)
  if (e.control_hz !== null && !(e.control_hz > 0)) E(`${w}: controlHz 必须是正数或 null，实际 ${e.control_hz}`)

  const benches = db.prepare('SELECT * FROM benchmarks WHERE entry_id=? ORDER BY ord').all(e.id)
  if (!benches.length && !e.no_benchmark_note) E(`${w}: 没有 benchmark 且没写 noBenchmarkNote`)
  for (const b of benches) {
    if (!b.metric) E(`${w}: benchmark "${b.name}" 缺 metric（要如实写 SR/SPL/RMSE/成功率…）`)
    if (!b.value) E(`${w}: benchmark "${b.name}" 缺 value`)
    // 相对增益不能当成功率
    if (/^(\+|↑|提升|相对)/.test(b.value) && /成功率|SR|SPL/.test(b.metric)) {
      W(`${w}: benchmark "${b.name}" 的 value 看起来是相对增益（${b.value.slice(0, 30)}），不是绝对值`)
    }
  }

  // 官方口径冲突：结构必须完整，否则页面上会渲染出空块
  const conflicts = JSON.parse(e.conflicts ?? '[]')
  for (const c of conflicts) {
    if (!c.field) E(`${w}: conflicts 缺 field`)
    if (!Array.isArray(c.values) || c.values.length < 2) {
      E(`${w}: conflicts(${c.field}) 至少要列两组数值，否则不构成冲突`)
    } else {
      for (const v of c.values) {
        if (!v.v) E(`${w}: conflicts(${c.field}) 有数值缺 v`)
        if (!v.src) E(`${w}: conflicts(${c.field}) 的「${v.v}」缺来源 src —— 冲突必须指明各自出自哪个官方页面`)
      }
    }
  }

  const evs = db.prepare('SELECT * FROM evidence WHERE entry_id=? ORDER BY ord').all(e.id)
  if (!evs.length) E(`${w}: 没有任何 evidence`)
  for (const v of evs) {
    if (v.quote.length > 180) W(`${w}: evidence(${v.field}) quote ${v.quote.length} 字，超过 180`)
    if (!v.field) E(`${w}: evidence 缺 field`)
  }

  // 声明了 arXiv 却没有正文 → 闸门会 fail-closed 拒绝写入，但已入库的旧引文需要人工复核
  if (e.paper) {
    const has = db.prepare('SELECT 1 FROM papers WHERE arxiv_id=?').get(e.paper)
    if (!has) E(`${w}: links.paper 是 arXiv ${e.paper}，但 papers 表里没有正文（跑 node tools/extract.mjs ${e.paper} 后重新 import）`)
  }

  // 关键规则：没有 arXiv 正文的条目，其引文无法被闸门校验，
  // 因此必须全部标成「注」或论文外来源，否则页面上会显示成经过校验的论文引文。
  if (!e.paper) {
    const unlabeled = evs.filter((v) => !v.is_note && !v.is_external && v.field !== 'released')
    if (unlabeled.length) {
      E(`${w}: 没有 arXiv 正文（links.paper 非 arXiv），${unlabeled.length} 条引文既未标「注」也未标论文外来源 —— 无法校验却会显示成已校验。字段：${unlabeled.map((v) => v.field).join(', ')}`)
    }
  }
}

// 家族定义与 data/families.json 一致
const famJson = JSON.parse((await import('node:fs')).readFileSync(new URL('../data/families.json', import.meta.url), 'utf8'))
for (const [k, f] of Object.entries(famJson)) {
  const row = db.prepare('SELECT * FROM families WHERE key=?').get(k)
  if (!row) { E(`families: 库内缺 ${k}`); continue }
  for (const col of ['tag', 'label', 'cls', 'color', 'full']) {
    if (row[col] !== f[col]) E(`families: ${k}.${col} 库内 "${row[col]}" ≠ families.json "${f[col]}"`)
  }
}

db.close()

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} 条警告：`)
  for (const w of warnings.slice(0, 25)) console.log('  ' + w)
  if (warnings.length > 25) console.log(`  … 另有 ${warnings.length - 25} 条`)
}
if (errors.length) {
  console.error(`\n✗ ${errors.length} 个硬错误（${entries.length} 条记录）：`)
  for (const e of errors.slice(0, 40)) console.error('  ' + e)
  if (errors.length > 40) console.error(`  … 另有 ${errors.length - 40} 条`)
  process.exit(1)
}
console.log(`\n✓ ${entries.length} 条记录合规`)
if (strict && warnings.length) { console.error('（--strict：警告也算失败）'); process.exit(1) }
