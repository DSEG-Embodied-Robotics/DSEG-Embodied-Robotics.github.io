#!/usr/bin/env node
/**
 * 原型：把 verified-*.json 批次拆成「一条记录一个文件」，并验证合并结果与现状完全一致。
 *
 *   node tools/proto-entries.mjs           # 生成到 /tmp 并对比
 *
 * 不动仓库里的任何文件。
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'data')

// 1. 收集现有全部批次
const batches = fs.readdirSync(src).filter((f) => /^verified-.*\.json$/.test(f) && !f.endsWith('.bak'))
const all = []
for (const f of batches) {
  const raw = JSON.parse(fs.readFileSync(path.join(src, f), 'utf8'))
  all.push(...(Array.isArray(raw) ? raw : (raw.verified ?? [])))
}

// 2. 拆成 data/entries/<id>.json
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'proto-'))
const entriesDir = path.join(tmp, 'data', 'entries')
fs.mkdirSync(entriesDir, { recursive: true })
fs.mkdirSync(path.join(tmp, 'data', 'cache'), { recursive: true })

let bytes = 0
const collisions = []
const seen = new Set()
for (const e of all) {
  if (seen.has(e.id)) { collisions.push(e.id); continue }
  seen.add(e.id)
  const body = JSON.stringify(e, null, 2) + '\n'
  fs.writeFileSync(path.join(entriesDir, `${e.id}.json`), body)
  bytes += body.length
}

// 2b. 把现有批次也软链进来，供「现状」那一路对比
for (const f of batches) fs.symlinkSync(path.join(src, f), path.join(tmp, 'data', f))

// 3. 软链论文缓存，让引文闸门能跑
const realCache = path.join(src, 'cache')
if (fs.existsSync(realCache)) {
  fs.rmSync(path.join(tmp, 'data', 'cache'), { recursive: true })
  fs.symlinkSync(realCache, path.join(tmp, 'data', 'cache'))
}

console.log(`批次 ${batches.length} 个 → 单条文件 ${all.length - collisions.length} 个`)
console.log(`总字节 ${(bytes / 1024).toFixed(0)} KB（批次形式 ${(fs.readdirSync(src).filter((f) => /^verified-.*\.json$/.test(f) && !f.endsWith('.bak')).reduce((a, f) => a + fs.statSync(path.join(src, f)).size, 0) / 1024).toFixed(0)} KB）`)
if (collisions.length) console.log(`⚠ id 冲突（拆文件后会被发现）: ${collisions.join(', ')}`)

// 4. 用现有 merge 逻辑对比：现状 vs 拆分后
const merge = path.join(root, 'tools', 'merge-verified.mjs')
const cur = path.join(tmp, 'cur.json')
const next = path.join(tmp, 'next.json')

const curIn = batches.map((f) => `data/${f}`).join(',')
const run = (args, label) => {
  try {
    execFileSync('node', [merge, ...args], { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  } catch (e) {
    console.error(`\n[${label}] 失败:\n${e.stdout ?? ''}${e.stderr ?? ''}`)
    process.exit(1)
  }
}
const entryPaths = fs.readdirSync(entriesDir).map((f) => `data/entries/${f}`)
const missing = entryPaths.filter((p) => !fs.existsSync(path.resolve(tmp, p)))
console.log(`拆分后传入 ${entryPaths.length} 个路径，其中 ${missing.length} 个在 cwd=tmp 下不存在`)
if (missing.length) console.log('  例:', missing.slice(0, 3), '| tmp =', tmp)
run(['--in', curIn, '--data', cur, '--window-since', '2022-01-01'], '现状')
run(['--in', entryPaths.join(','), '--data', next, '--window-since', '2022-01-01'], '拆分后')

const a = JSON.parse(fs.readFileSync(cur, 'utf8'))
const b = JSON.parse(fs.readFileSync(next, 'utf8'))
const strip = (d) => JSON.stringify({ ...d, changelog: null, coverage: null })
const same = strip(a) === strip(b)

console.log(`\n条目数 现状 ${a.entries.length} / 拆分后 ${b.entries.length}`)
console.log(`entries 内容完全一致: ${same ? '✓ 是' : '✗ 否'}`)
if (!same) {
  const idsA = new Set(a.entries.map((e) => e.id))
  const idsB = new Set(b.entries.map((e) => e.id))
  console.log('  只在现状:', [...idsA].filter((x) => !idsB.has(x)).join(', ') || '无')
  console.log('  只在拆分后:', [...idsB].filter((x) => !idsA.has(x)).join(', ') || '无')
}
console.log(`\n原型目录: ${tmp}`)
