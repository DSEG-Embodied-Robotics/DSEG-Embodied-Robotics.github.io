#!/usr/bin/env node
/**
 * db.mjs 的回归测试。
 *
 *   node --test tools/db.test.mjs
 *
 * 覆盖：引文闸门（触发器）、约束、import/export 往返、dump 确定性与可回灌。
 * 用 node:test（Node 22 内置）+ node:sqlite，不需要任何依赖。
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { openDb, gzipText, classifyQuote, quoteNorm } from './lib/db.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dbTool = path.join(root, 'tools', 'db.mjs')
const schema = fs.readFileSync(path.join(root, 'tools', 'schema.sql'), 'utf8')
const families = JSON.parse(fs.readFileSync(path.join(root, 'data', 'families.json'), 'utf8'))

/** 建一个带 families + 一篇论文正文的临时库 */
const makeDb = () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'radar-db-'))
  const dbPath = path.join(dir, 'test.db')
  const db = openDb(dbPath, { create: true })
  const ins = db.prepare('INSERT INTO families(key,sort,tag,label,cls,color,full) VALUES(?,?,?,?,?,?,?)')
  Object.entries(families).forEach(([k, f], i) => ins.run(k, i, f.tag, f.label, f.cls, f.color, f.full))
  db.prepare('INSERT INTO papers(arxiv_id, full_text, chars, fetched_at) VALUES(?,?,?,?)')
    .run('2611.00001', gzipText('the model has 3 billion parameters and runs at 50 Hz on a single GPU'), 60, '2026-12-01')
  return { dir, dbPath, db }
}

const baseEntry = (over = {}) => ({
  id: 't1', name: 'T1', family: 'VLA', org: 'Org', released: '2026-11', summary: '测试条目',
  confidence: 'high', arxivId: '2611.00001',
  framework: { backbone: 'B', actionHead: 'A', architecture: 'X', params: '3B' },
  training: {}, perf: { controlHz: 50, benchmarks: [{ name: 'LIBERO', metric: '成功率', value: '90%' }] },
  openness: { weights: 'open', code: 'open', data: 'unknown' },
  links: { paper: 'https://arxiv.org/abs/2611.00001', github: 'https://github.com/x/y', hf: [], site: null },
  evidence: [{ field: 'params', quote: 'the model has 3 billion parameters' }],
  ...over,
})

const insertEntry = (db, e) => {
  // entries_require_benchmarks 触发器要求「有 benchmark 或有说明」，
  // 而 benchmark 必须在条目之后插（外键），所以先给占位再清掉——与 db.mjs import 同理。
  const benches = e.perf.benchmarks ?? []
  const placeholder = e.perf.noBenchmarkNote ?? (benches.length ? '__tmp__' : null)
  db.prepare(`INSERT INTO entries(id,name,family,org,released,venue,summary,confidence,
    backbone,action_head,architecture,params,training_data,training_compute,
    control_hz,latency_ms,hz_note,no_benchmark_note,weights,code,data_open,license,
    paper,github,site,aliases,hf,sources) VALUES(?,?,?,?,?,?,?,?, ?,?,?,?,?,?, ?,?,?,?, ?,?,?,?,?,?,?,?,?,?)`)
    .run(e.id, e.name, e.family, e.org, e.released, e.venue ?? null, e.summary, e.confidence,
      e.framework.backbone, e.framework.actionHead, e.framework.architecture ?? null, e.framework.params ?? null,
      e.training?.data ?? null, e.training?.compute ?? null,
      e.perf.controlHz ?? null, e.perf.latencyMs ?? null, e.perf.hzNote ?? null, placeholder,
      e.openness.weights, e.openness.code, e.openness.data, e.openness.license ?? null,
      '2611.00001', e.links.github ?? null, e.links.site ?? null, '[]', '[]', '[]')
  benches.forEach((b, i) =>
    db.prepare('INSERT INTO benchmarks(entry_id,ord,name,metric,value,note) VALUES(?,?,?,?,?,?)')
      .run(e.id, i, b.name, b.metric, b.value, b.note ?? null))
  if (placeholder === '__tmp__') db.prepare('UPDATE entries SET no_benchmark_note=NULL WHERE id=?').run(e.id)
}

const insertEvidence = (db, e) => {
  ;(e.evidence ?? []).forEach((ev, i) => {
    const { isNote, isExternal } = classifyQuote(ev.quote)
    db.prepare('INSERT INTO evidence(entry_id,ord,field,quote,is_note,is_external,from_html) VALUES(?,?,?,?,?,?,?)')
      .run(e.id, i, ev.field, ev.quote, isNote, isExternal, ev.fromHtml ? 1 : 0)
  })
}

// ---------- 纯函数 ----------

test('classifyQuote 识别备注 / 论文外来源 / 正文引文', () => {
  assert.deepEqual(classifyQuote('「注」官方仓库有 checkpoint'), { isNote: 1, isExternal: 0 })
  assert.deepEqual(classifyQuote('xxx（来源：官方仓库，非论文正文）'), { isNote: 0, isExternal: 1 })
  assert.deepEqual(classifyQuote('https://github.com/a/b'), { isNote: 0, isExternal: 1 })
  assert.deepEqual(classifyQuote('the model has 3 billion parameters'), { isNote: 0, isExternal: 0 })
})

test('quoteNorm 归一化空白与括号', () => {
  assert.equal(quoteNorm('a  b\n c'), 'a b c')
  assert.equal(quoteNorm('x ( y ) z'), 'x(y)z')
})

test('gzipText 压缩后可解压还原', () => {
  const t = 'the model has 3 billion parameters'
  assert.equal(quoteNorm(zlib.gunzipSync(gzipText(t)).toString('utf8')), quoteNorm(t))
})

// ---------- 引文闸门 ----------

test('正文引文逐字命中 → 放行', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, e)
  assert.equal(db.prepare('SELECT COUNT(*) c FROM evidence WHERE entry_id=?').get('t1').c, 1)
  db.close()
})

test('编造的引文 → 触发器拦下', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  assert.throws(
    () => insertEvidence(db, baseEntry({ evidence: [{ field: 'params', quote: 'the model has 42 billion parameters' }] })),
    /引文闸门/,
  )
  db.close()
})

test('改写的原句 → 触发器拦下', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  assert.throws(
    () => insertEvidence(db, baseEntry({ evidence: [{ field: 'params', quote: 'we use a model with 3 billion parameters' }] })),
    /引文闸门/,
  )
  db.close()
})

test('「注」与论文外来源 → 放行（不参与逐字校验）', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, baseEntry({
    evidence: [
      { field: 'openness', quote: '「注」官方仓库 README 写有 checkpoint' },
      { field: 'links.github', quote: 'https://github.com/x/y（来源：官方仓库，非论文正文）' },
    ],
  }))
  assert.equal(db.prepare('SELECT COUNT(*) c FROM evidence WHERE entry_id=?').get('t1').c, 2)
  db.close()
})

test('released 字段豁免（来自 arXiv 摘要页元数据，不在正文）', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, baseEntry({ evidence: [{ field: 'released', quote: 'Submitted on 9 Feb 2025' }] }))
  assert.equal(db.prepare('SELECT COUNT(*) c FROM evidence WHERE entry_id=?').get('t1').c, 1)
  db.close()
})

test('没有论文正文的条目 → 闸门不判定（由 validate 另行报错）', () => {
  const { db } = makeDb()
  const e = baseEntry({ id: 't2', links: { paper: null } })
  db.prepare(`INSERT INTO entries(id,name,family,org,released,summary,confidence,backbone,action_head,
    weights,code,data_open,no_benchmark_note,paper,aliases,hf,sources) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run('t2', 'T2', 'VLA', 'Org', '2026-11', 's', 'high', 'B', 'A', 'open', 'open', 'unknown', '无 benchmark', null, '[]', '[]', '[]')
  // 任意 quote 都能写入，因为没有正文可比
  db.prepare('INSERT INTO evidence(entry_id,ord,field,quote,is_note,is_external) VALUES(?,?,?,?,0,0)')
    .run('t2', 0, 'params', 'anything at all')
  assert.equal(db.prepare('SELECT COUNT(*) c FROM evidence WHERE entry_id=?').get('t2').c, 1)
  db.close()
})

// ---------- 约束 ----------

test('非法 family 被外键拦下', () => {
  const { db } = makeDb()
  assert.throws(() => insertEntry(db, baseEntry({ family: 'NotAFamily' })), /FOREIGN KEY/)
  db.close()
})

test('非法 openness 被 CHECK 拦下', () => {
  const { db } = makeDb()
  assert.throws(() => insertEntry(db, baseEntry({ openness: { weights: 'YES', code: 'open', data: 'open' } })), /CHECK constraint/)
  db.close()
})

test('重复 id 被 UNIQUE 拦下', () => {
  const { db } = makeDb()
  insertEntry(db, baseEntry())
  assert.throws(() => insertEntry(db, baseEntry()), /UNIQUE/)
  db.close()
})

test('没有 benchmark 且没写说明 → 触发器拦下', () => {
  const { db } = makeDb()
  assert.throws(() => insertEntry(db, baseEntry({ perf: { controlHz: null, benchmarks: [] } })), /no_benchmark_note/)
  db.close()
})

test('删条目会级联清掉 benchmark 与 evidence（守卫不误伤）', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, e)
  db.exec("DELETE FROM entries WHERE id='t1'")
  assert.equal(db.prepare('SELECT COUNT(*) c FROM benchmarks').get().c, 0)
  assert.equal(db.prepare('SELECT COUNT(*) c FROM evidence').get().c, 0)
  db.close()
})

test('审计触发器记录 openness 变更', () => {
  const { db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  db.exec("UPDATE entries SET weights='partial' WHERE id='t1'")
  const rows = db.prepare("SELECT * FROM changes WHERE entry_id='t1' AND field='openness'").all()
  assert.equal(rows.length, 1)
  assert.equal(rows[0].old_value, 'open/open')
  assert.equal(rows[0].new_value, 'partial/open')
  db.close()
})

// ---------- dump / verify ----------

test('dump 不含代理主键（import 重跑不应产生假 diff）', () => {
  const { dir, dbPath, db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, e)
  db.close()
  const env = { ...process.env, RADAR_DB: dbPath }
  execFileSync('node', [dbTool, 'dump'], { cwd: root, env, encoding: 'utf8', stdio: 'pipe' })
  const sqlPath = path.join(dir, 'radar.sql')
  const first = fs.readFileSync(sqlPath, 'utf8')
  // benchmarks / evidence 的 INSERT 不应带自增 id 列
  for (const line of first.split('\n').filter((l) => l.startsWith('INSERT INTO'))) {
    if (line.startsWith('INSERT INTO benchmarks') || line.startsWith('INSERT INTO evidence')) {
      assert.ok(!line.includes('(id,'), `dump 不应含代理主键：${line.slice(0, 60)}`)
    }
  }
  // 删掉整条再重插（模拟 import 的 DELETE+INSERT），自增 id 会变，但 dump 必须不变
  const db2 = openDb(dbPath)
  db2.exec("DELETE FROM entries WHERE id='t1'")
  db2.close()
  const db3 = openDb(dbPath)
  const again = baseEntry()
  insertEntry(db3, again)
  insertEvidence(db3, again)
  db3.close()
  execFileSync('node', [dbTool, 'dump'], { cwd: root, env, encoding: 'utf8', stdio: 'pipe' })
  assert.equal(fs.readFileSync(sqlPath, 'utf8'), first, '重插后 dump 必须逐字节相同')
  fs.rmSync(dir, { recursive: true, force: true })
})

test('dump 确定性 + verify 一致（不碰真实产物）', () => {
  const { dir, dbPath, db } = makeDb()
  const e = baseEntry()
  insertEntry(db, e)
  insertEvidence(db, e)
  db.close()
  const env = { ...process.env, RADAR_DB: dbPath }
  const dump = () => execFileSync('node', [dbTool, 'dump'], { cwd: root, env, encoding: 'utf8', stdio: 'pipe' })
  dump()
  const a = fs.readFileSync(path.join(dir, 'radar.sql'), 'utf8')
  dump()
  const b = fs.readFileSync(path.join(dir, 'radar.sql'), 'utf8')
  assert.equal(a, b, '两次 dump 必须逐字节相同（否则 CI 的 verify 会随机失败）')
  const v = execFileSync('node', [dbTool, 'verify'], { cwd: root, env, encoding: 'utf8', stdio: 'pipe' })
  assert.match(v, /与库一致/)
  fs.rmSync(dir, { recursive: true, force: true })
})
