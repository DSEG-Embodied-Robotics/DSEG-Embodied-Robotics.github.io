#!/usr/bin/env node
/**
 * radar.db 的命令行入口。
 *
 *   node tools/db.mjs init                      建空库
 *   node tools/db.mjs import <file.json,...>    把批次导入库（引文闸门由触发器强制）
 *   node tools/db.mjs export                    库 → data/radar.json（页面用，生成产物）
 *   node tools/db.mjs dump                      库 → radar.sql（可 review 的文本，提交进仓库）
 *   node tools/db.mjs manifest                  库 → radar.manifest.json（逐条 sha256）
 *   node tools/db.mjs verify                    校验 dump 与库一致（CI 用）
 *   node tools/db.mjs stats                     概览
 *
 * 数据源只有 radar.db。data/radar.json 是导出产物，不入库。
 */

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { openDb, DB_PATH, OUT_DIR, root, gzipText, arxivIdOf, classifyQuote, quoteNorm } from './lib/db.mjs'


/** SQL 字符串字面量：单引号翻倍；换行用 ||char(10)|| 拼接，保证 dump 一行一条且可回灌 */
const sqlLit = (v) => {
  if (v === null || v === undefined) return 'NULL'
  if (typeof v === 'number') return String(v)
  const esc = String(v).replace(/'/g, "''")
  return "'" + esc.replace(/\n/g, "'||char(10)||'") + "'"
}

/** dump/verify 时跳过的列：benchmarks/evidence 的代理主键在每次 import 后都会重新分配，
 *  写进 dump 会让「每天全量 diff」变成假噪音。回灌时自动重新生成，不影响正确性。 */
const SKIP_COLS = { benchmarks: ['id'], evidence: ['id'] }

const [cmd, ...rest] = process.argv.slice(2)
const flag = (n) => rest.includes(`--${n}`)
const opt = (n, d) => { const i = rest.indexOf(`--${n}`); return i >= 0 && rest[i + 1] ? rest[i + 1] : d }

// ---------- init ----------
if (cmd === 'init') {
  if (fs.existsSync(DB_PATH) && !flag('force')) { console.error('radar.db 已存在；加 --force 重建'); process.exit(1) }
  // --force 会清空整个库（252 条 + 248 篇正文），必须显式二次确认。
  // 曾因手滑执行 `db.mjs init --force` 把真库清空，靠 git checkout 才恢复。
  if (fs.existsSync(DB_PATH) && flag('force') && !flag('yes-really-erase')) {
    console.error('✗ --force 会清空 radar.db 的全部数据（条目/引文/论文正文）。')
    console.error('  确认要重建空库，再加 --yes-really-erase。')
    console.error('  如果只是想同步 families.json，请直接 INSERT 或用 db.mjs sync-families。')
    process.exit(1)
  }
  if (fs.existsSync(DB_PATH)) fs.rmSync(DB_PATH)
  const db = openDb(DB_PATH, { create: true })
  const fam = JSON.parse(fs.readFileSync(path.join(root, 'data', 'families.json'), 'utf8'))
  const ins = db.prepare('INSERT INTO families(key,sort,tag,label,cls,color,full) VALUES(?,?,?,?,?,?,?)')
  Object.entries(fam).forEach(([k, f], i) => ins.run(k, i, f.tag, f.label, f.cls, f.color, f.full))
  db.close()
  console.log(`radar.db 已建 · families ${Object.keys(fam).length}`)
}

// ---------- sync-families（只同步家族定义，不碰条目数据）----------
if (cmd === 'sync-families') {
  const db = openDb()
  const fam = JSON.parse(fs.readFileSync(path.join(root, 'data', 'families.json'), 'utf8'))
  const ins = db.prepare(`INSERT INTO families(key,sort,tag,label,cls,color,full) VALUES(?,?,?,?,?,?,?)
    ON CONFLICT(key) DO UPDATE SET sort=excluded.sort, tag=excluded.tag, label=excluded.label,
      cls=excluded.cls, color=excluded.color, full=excluded.full`)
  db.exec('BEGIN')
  Object.entries(fam).forEach(([k, f], i) => ins.run(k, i, f.tag, f.label, f.cls, f.color, f.full))
  db.exec('COMMIT')
  db.close()
  console.log(`families 已同步：${Object.keys(fam).length} 个家族`)
}

// ---------- import ----------
if (cmd === 'import') {
  const files = rest.filter((a) => !a.startsWith('--')).flatMap((a) => a.split(',')).map((s) => path.resolve(s.trim())).filter(Boolean)
  if (!files.length) { console.error('用法: node tools/db.mjs import <file.json,...>'); process.exit(1) }
  const db = openDb()
  const cacheDir = path.join(root, 'data', 'cache')

  const insPaper = db.prepare('INSERT OR REPLACE INTO papers(arxiv_id, full_text, chars, fetched_at) VALUES(?,?,?,?)')
  const upsertEntry = db.prepare(`INSERT INTO entries(
    id,name,family,org,released,venue,summary,confidence,
    backbone,action_head,architecture,params,training_data,training_compute,
    control_hz,latency_ms,hz_note,no_benchmark_note,
    weights,code,data_open,license,paper,github,site,aliases,hf,sources,conflicts,diagrams
  ) VALUES(?,?,?,?,?,?,?,?, ?,?,?,?,?,?, ?,?,?,?, ?,?,?,?,?,?,?,?,?,?,?,?)
  ON CONFLICT(id) DO UPDATE SET
    name=excluded.name, family=excluded.family, org=excluded.org, released=excluded.released,
    venue=excluded.venue, summary=excluded.summary, confidence=excluded.confidence,
    backbone=excluded.backbone, action_head=excluded.action_head, architecture=excluded.architecture,
    params=excluded.params, training_data=excluded.training_data, training_compute=excluded.training_compute,
    control_hz=excluded.control_hz, latency_ms=excluded.latency_ms, hz_note=excluded.hz_note,
    no_benchmark_note=excluded.no_benchmark_note,
    weights=excluded.weights, code=excluded.code, data_open=excluded.data_open, license=excluded.license,
    paper=excluded.paper, github=excluded.github, site=excluded.site,
    aliases=excluded.aliases, hf=excluded.hf, sources=excluded.sources, conflicts=excluded.conflicts,
    diagrams=excluded.diagrams`)
  const insBench = db.prepare('INSERT INTO benchmarks(entry_id,ord,name,metric,value,note) VALUES(?,?,?,?,?,?)')
  const insEv = db.prepare('INSERT INTO evidence(entry_id,ord,field,quote,is_note,is_external,from_html) VALUES(?,?,?,?,?,?,?)')
  const setNote = db.prepare('UPDATE entries SET no_benchmark_note=? WHERE id=?')

  // 论文原图清单（tools/fetch-figures.mjs 生成）
  const figManifestPath = path.join(root, 'figures', 'manifest.json')
  const figManifest = fs.existsSync(figManifestPath) ? JSON.parse(fs.readFileSync(figManifestPath, 'utf8')) : {}

  const incoming = []
  for (const f of files) {
    if (!fs.existsSync(f)) { console.error(`跳过（不存在）: ${f}`); continue }
    const raw = JSON.parse(fs.readFileSync(f, 'utf8'))
    const list = Array.isArray(raw) ? raw : (Array.isArray(raw?.verified) ? raw.verified : [raw])
    incoming.push(...list.map((e) => ({ e, from: path.basename(f) })))
  }
  if (!incoming.length) { console.error('没有可导入的条目'); process.exit(1) }

  const blocked = []
  let ok = 0, nBench = 0, nEv = 0, nPaper = 0

  // 更新日志：逐条记录「新增 / 修订」，而不是把所有条目压成一条 note。
  // 用 id 是否存在区分新增与修订；指纹只用于避免把「完全没变」的重导记成修订。
  const before = new Map(db.prepare('SELECT id, name, family, summary, confidence FROM entries').all().map((r) => [r.id, r]))
  const fingerprint = (id) => {
    const e = db.prepare('SELECT name,family,summary,confidence,backbone,action_head,params,control_hz,weights,code FROM entries WHERE id=?').get(id)
    const b = db.prepare('SELECT name,metric,value FROM benchmarks WHERE entry_id=? ORDER BY ord').all(id)
    const v = db.prepare('SELECT field,quote FROM evidence WHERE entry_id=? ORDER BY ord').all(id)
    return JSON.stringify([e, b, v])
  }
  const beforeFp = new Map([...before.keys()].map((id) => [id, fingerprint(id)]))

  /** 旧 merge 用 num()：能提出数字就转数字，否则 null（「未公开」这类字符串 → null） */
  const numOrNull = (v) => {
    if (typeof v === 'number' && Number.isFinite(v)) return v
    if (typeof v === 'string') { const m = /([0-9]+(?:\.[0-9]+)?)/.exec(v); return m ? Number(m[1]) : null }
    return null
  }

  db.exec('BEGIN')
  try {
    for (const { e, from } of incoming) {
      const arxivId = arxivIdOf(e.links?.paper)
      // 论文原图：按 arXiv id 关联（从 arxiv HTML / ar5iv 提取，非 AI 绘制）
      if (arxivId && figManifest[arxivId]?.figures?.length && !e.diagrams?.length) {
        e.diagrams = figManifest[arxivId].figures.map((g) => ({
          fig: g.fig, file: g.file, caption: g.caption, source: `arXiv:${arxivId}`,
        }))
      }
      // 论文正文入库（引文闸门依赖它）
      if (arxivId && fs.existsSync(cacheDir)) {
        const cands = fs.readdirSync(cacheDir).filter((n) => n.startsWith(arxivId) && n.endsWith('.txt'))
        if (cands.length) {
          const txt = fs.readFileSync(path.join(cacheDir, cands[0]), 'utf8')
          const gz = gzipText(txt)
          insPaper.run(arxivId, gz, quoteNorm(txt).length, fs.statSync(path.join(cacheDir, cands[0])).mtime.toISOString().slice(0, 10))
          nPaper++
        }
      }

      const benches = e.perf?.benchmarks ?? []
      // 触发器要求「有 benchmark 或有说明」，先给占位，插完 benchmark 再清掉
      const placeholder = e.perf?.noBenchmarkNote ?? (benches.length ? '__tmp__' : null)
      try {
        upsertEntry.run(
          e.id, e.name, e.family, e.org ?? '未公开', e.released,
          e.venue ?? `arXiv ${e.arxivId ?? ''}`.trim(), e.summary, e.confidence,
          e.framework?.backbone ?? '未公开', e.framework?.actionHead ?? '未公开', e.framework?.architecture ?? null,
          e.framework?.params ?? null, e.training?.data ?? null, e.training?.compute ?? null,
          numOrNull(e.perf?.controlHz), numOrNull(e.perf?.latencyMs), e.perf?.hzNote ?? null, placeholder,
          e.openness?.weights, e.openness?.code, e.openness?.data, e.openness?.license ?? null,
          arxivId, e.links?.github ?? null, e.links?.site ?? null,
          JSON.stringify(e.aliases ?? []), JSON.stringify(e.links?.hf ?? []), JSON.stringify(e.sources ?? []),
          JSON.stringify(e.conflicts ?? []),
          JSON.stringify(e.diagrams ?? []),
        )
      } catch (err) {
        blocked.push(`${e.id} :: ${String(err.message).slice(0, 90)}`)
        continue
      }

      // 重建 benchmark / evidence（ON CONFLICT 后子表要整体替换）
      db.prepare('DELETE FROM benchmarks WHERE entry_id=?').run(e.id)
      db.prepare('DELETE FROM evidence WHERE entry_id=?').run(e.id)
      benches.forEach((b, i) => {
        // 空字符串按 null 存（与旧 merge 的 str() 行为一致）
        insBench.run(e.id, i, b.name, b.metric ?? '成功率', b.value, b.note === '' ? null : (b.note ?? null))
        nBench++
      })
      if (placeholder === '__tmp__') setNote.run(null, e.id)

      let evFailed = null
      ;(e.evidence ?? []).forEach((ev, i) => {
        const { isNote, isExternal } = classifyQuote(ev.quote)
        try { insEv.run(e.id, i, ev.field, ev.quote, isNote, isExternal, ev.fromHtml ? 1 : 0); nEv++ }
        catch (err) { evFailed = `${e.id} · ${ev.field} :: ${String(err.message).slice(0, 80)}` }
      })
      if (evFailed) { blocked.push(evFailed); db.exec('ROLLBACK'); db.exec('BEGIN'); continue }
      ok++
    }
    db.exec('COMMIT')
  } catch (err) {
    db.exec('ROLLBACK')
    console.error('导入中断：', err.message)
    process.exit(1)
  }

  // 只有真的有变化时写日志（重导相同数据不产生噪音）
  const added = [], updated = []
  for (const { e } of incoming) {
    const existed = before.has(e.id)
    if (!existed) { added.push(e.id); continue }
    if (beforeFp.get(e.id) !== fingerprint(e.id)) updated.push(e.id)
  }
  if (added.length || updated.length) {
    // 北京时间：UTC 日期在北京早上 08:00 还是前一天
    const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' })
    const prev = JSON.parse(db.prepare("SELECT value FROM meta WHERE key='changelog'").get()?.value ?? '[]')
    const entry = {
      date: day,
      kind: 'import',
      added,
      updated,
      removed: [],
      sources: [...new Set(incoming.map((x) => x.from))],
      note: `新增 ${added.length} 条 · 修订 ${updated.length} 条`,
    }
    // 同一天同一批来源合并成一条，避免一天多次 import 刷屏
    const last = prev[prev.length - 1]
    if (last && last.date === day && JSON.stringify(last.sources) === JSON.stringify(entry.sources)) {
      last.added = [...new Set([...(last.added ?? []), ...added])]
      last.updated = [...new Set([...(last.updated ?? []), ...updated])].filter((id) => !last.added.includes(id))
      last.note = `新增 ${last.added.length} 条 · 修订 ${last.updated.length} 条`
    } else {
      prev.push(entry)
    }
    db.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES('changelog',?)").run(JSON.stringify(prev.slice(-60)))
    // 有数据变更就同步「数据版本」，否则只跑 import 的日子页面版本号会落后一天
    db.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES('updatedAt',?)").run(JSON.stringify(day))
  }
  db.close()

  if (blocked.length) {
    console.error(`\n✗ ${blocked.length} 条被约束拦下，整批已回滚（库内没有任何改动）：`)
    for (const b of blocked.slice(0, 25)) console.error('  ✗ ' + b)
    if (blocked.length > 25) console.error(`  … 另有 ${blocked.length - 25} 条`)
    console.error('\n修好这些条目后重新 import。')
    process.exit(1)
  }
  console.log(`导入 ${ok}/${incoming.length} 条 · benchmarks ${nBench} · evidence ${nEv} · papers ${nPaper}`)
  console.log('引文闸门：全部通过（由数据库触发器强制，不靠脚本自觉）')
}

// ---------- export（页面用）----------
if (cmd === 'export') {
  const db = openDb()
  const meta = Object.fromEntries(db.prepare('SELECT key, value FROM meta').all().map((r) => [r.key, JSON.parse(r.value)]))
  const entries = db.prepare('SELECT * FROM entries ORDER BY id').all().map((e) => {
    const benches = db.prepare('SELECT name,metric,value,note FROM benchmarks WHERE entry_id=? ORDER BY ord').all(e.id)
    const evs = db.prepare('SELECT field,quote,from_html FROM evidence WHERE entry_id=? ORDER BY ord').all(e.id)
      .map((v) => (v.from_html ? { field: v.field, quote: v.quote, fromHtml: true } : { field: v.field, quote: v.quote }))
    const pop = db.prepare('SELECT * FROM popularity WHERE entry_id=?').get(e.id)
    return {
      id: e.id, name: e.name, aliases: JSON.parse(e.aliases), family: e.family, org: e.org,
      released: e.released, venue: e.venue,
      framework: { backbone: e.backbone, actionHead: e.action_head, architecture: e.architecture, params: e.params },
      training: { data: e.training_data, compute: e.training_compute },
      perf: {
        controlHz: e.control_hz, latencyMs: e.latency_ms, hzNote: e.hz_note,
        noBenchmarkNote: e.no_benchmark_note,
        benchmarks: benches.map((b) => ({ name: b.name, metric: b.metric, value: b.value, note: b.note })),
      },
      openness: { weights: e.weights, code: e.code, data: e.data_open, license: e.license },
      links: {
        paper: e.paper ? `https://arxiv.org/abs/${e.paper}` : (meta.nonArxivPapers?.[e.id] ?? null),
        github: e.github, hf: JSON.parse(e.hf), site: e.site,
      },
      ...(pop ? { popularity: {
        score: pop.score, stars: pop.stars, starsDelta: pop.stars_delta, forks: pop.forks,
        downloads: pop.downloads, likes: pop.likes, citations: pop.citations,
        sampledAt: pop.sampled_at, history: JSON.parse(pop.history),
      } } : {}),
      summary: e.summary, confidence: e.confidence,
      ...(JSON.parse(e.conflicts).length ? { conflicts: JSON.parse(e.conflicts) } : {}),
      ...(JSON.parse(e.diagrams).length ? { diagrams: JSON.parse(e.diagrams) } : {}),
      // sources 是派生字段（旧 merge 也是这么算的）：paper + github
      sources: [e.paper ? `https://arxiv.org/abs/${e.paper}` : (meta.nonArxivPapers?.[e.id] ?? null), e.github].filter(Boolean),
      evidence: evs,
    }
  })

  const out = {
    schemaVersion: 3,
    updatedAt: meta.updatedAt ?? new Date().toISOString().slice(0, 10),
    window: meta.window ?? { since: '2022-01-01', until: new Date().toISOString().slice(0, 10) },
    entries,
    changelog: meta.changelog ?? [],
    coverage: meta.coverage ?? {},
  }
  const outPath = path.join(OUT_DIR, 'data', 'radar.json')
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n')
  console.log(`data/radar.json · ${entries.length} 条 · ${(fs.statSync(outPath).size / 1024).toFixed(0)} KB`)
  db.close()
}

// ---------- dump ----------
if (cmd === 'dump') {
  const db = openDb()
  const tables = ['families', 'entries', 'benchmarks', 'evidence', 'popularity']
  // 触发器要等数据装完再装回：entries_require_benchmarks 会在条目先于 benchmark
  // 插入时误报（回灌时 entries 一定先于 benchmarks）。
  const schema = fs.readFileSync(path.join(root, 'tools', 'schema.sql'), 'utf8')
  const triggerBlocks = (schema.match(/CREATE TRIGGER[\s\S]*?END;/g) ?? [])
  const triggerNames = db.prepare("SELECT name FROM sqlite_master WHERE type='trigger'").all().map((r) => r.name)

  const out = [
    '-- 具身雷达数据 dump（node tools/db.mjs dump 生成，勿手改）',
    '-- 论文正文（papers）与审计日志（changes）不入 dump：体积大 / 非核对依据',
    '-- 用途：让 git diff 能看见数据变更。真正的数据源是 radar.db。',
    '-- 可回灌：sqlite3 new.db ".read tools/schema.sql" ".read radar.sql"',
    'PRAGMA foreign_keys=OFF;',
    ...triggerNames.map((n) => `DROP TRIGGER IF EXISTS ${n};`),
    'BEGIN;',
  ]
  let rows = 0
  for (const t of tables) {
    const cols = db.prepare(`SELECT name FROM pragma_table_info('${t}')`).all().map((r) => r.name)
      .filter((c) => !(SKIP_COLS[t] ?? []).includes(c))
    const pk = db.prepare(`SELECT name FROM pragma_table_info('${t}') WHERE pk > 0 ORDER BY pk`).all().map((r) => r.name)
    const order = pk.length ? ` ORDER BY ${pk.join(',')}` : ''
    const data = db.prepare(`SELECT ${cols.join(',')} FROM ${t}${order}`).all()
    out.push(`-- ${t}: ${data.length} 行`)
    for (const r of data) {
      out.push(`INSERT INTO ${t}(${cols.join(',')}) VALUES(${cols.map((c) => sqlLit(r[c])).join(',')});`)
      rows++
    }
  }
  out.push('COMMIT;')
  out.push('-- 装回触发器')
  out.push(...triggerBlocks)
  const p = path.join(OUT_DIR, 'radar.sql')
  fs.writeFileSync(p, out.join('\n') + '\n')
  console.log(`radar.sql · ${rows} 行 · ${(fs.statSync(p).size / 1024).toFixed(0)} KB`)
  db.close()
}

// ---------- manifest ----------
if (cmd === 'manifest') {
  const db = openDb()
  const ids = db.prepare('SELECT id FROM entries ORDER BY id').all().map((r) => r.id)
  const entryText = (id) => {
    const e = db.prepare('SELECT * FROM entries WHERE id=?').get(id)
    const b = db.prepare('SELECT ord,name,metric,value,note FROM benchmarks WHERE entry_id=? ORDER BY ord').all(id)
    const v = db.prepare('SELECT ord,field,quote,is_note,is_external FROM evidence WHERE entry_id=? ORDER BY ord').all(id)
    return JSON.stringify({ e, b, v })
  }
  const entries = {}
  for (const id of ids) {
    entries[id] = {
      sha256: crypto.createHash('sha256').update(entryText(id)).digest('hex').slice(0, 16),
      evidence: db.prepare('SELECT COUNT(*) c FROM evidence WHERE entry_id=?').get(id).c,
      benchmarks: db.prepare('SELECT COUNT(*) c FROM benchmarks WHERE entry_id=?').get(id).c,
    }
  }
  const out = { generatedAt: new Date().toISOString().slice(0, 10), count: ids.length, entries }
  fs.writeFileSync(path.join(OUT_DIR, 'radar.manifest.json'), JSON.stringify(out, null, 2) + '\n')
  console.log(`radar.manifest.json · ${ids.length} 条`)
  db.close()
}

// ---------- verify（dump 与库一致）----------
if (cmd === 'verify') {
  const db = openDb()
  const tables = ['families', 'entries', 'benchmarks', 'evidence', 'popularity']
  const lines = []
  for (const t of tables) {
    const cols = db.prepare(`SELECT name FROM pragma_table_info('${t}')`).all().map((r) => r.name)
      .filter((c) => !(SKIP_COLS[t] ?? []).includes(c))
    const pk = db.prepare(`SELECT name FROM pragma_table_info('${t}') WHERE pk > 0 ORDER BY pk`).all().map((r) => r.name)
    const order = pk.length ? ` ORDER BY ${pk.join(',')}` : ''
    for (const r of db.prepare(`SELECT ${cols.join(',')} FROM ${t}${order}`).all()) {
      lines.push(`INSERT INTO ${t}(${cols.join(',')}) VALUES(${cols.map((c) => sqlLit(r[c])).join(',')});`)
    }
  }
  db.close()
  const sqlPath = path.join(OUT_DIR, 'radar.sql')
  const committed = fs.existsSync(sqlPath)
    ? fs.readFileSync(sqlPath, 'utf8').split('\n').filter((l) => l.startsWith('INSERT INTO'))
    : []
  const fresh = lines
  if (committed.length !== fresh.length) {
    console.error(`✗ radar.sql 与库不一致：提交版 ${committed.length} 行 / 库 ${fresh.length} 行。跑 node tools/db.mjs dump`)
    process.exit(1)
  }
  for (let i = 0; i < fresh.length; i++) {
    if (committed[i] !== fresh[i]) {
      console.error(`✗ 第 ${i + 1} 行不一致：\n  提交: ${committed[i].slice(0, 120)}\n  库:   ${fresh[i].slice(0, 120)}`)
      process.exit(1)
    }
  }
  console.log(`✓ radar.sql 与库一致（${fresh.length} 行）`)
}

// ---------- pr-diff（比较两份 dump，输出可贴进 PR 的 Markdown）----------
if (cmd === 'pr-diff') {
  const read = (f) => fs.readFileSync(path.resolve(f), 'utf8').split('\n').filter((l) => l.startsWith('INSERT INTO'))
  const parse = (line) => {
    const t = /^INSERT INTO (\w+)\(([^)]*)\) VALUES\((.*)\);$/.exec(line)
    if (!t) return null
    return { table: t[1], cols: t[2].split(','), raw: t[3] }
  }
  const keyOf = (r) => {
    if (r.table === 'entries') return /'([^']*)'/.exec(r.raw)?.[1]
    if (r.table === 'evidence') return /VALUES\('([^']*)',(\d+),/.exec(r.raw)?.slice(1).join('|')
    if (r.table === 'benchmarks') return /VALUES\('([^']*)',(\d+),/.exec(r.raw)?.slice(1).join('|')
    return r.raw.slice(0, 60)
  }
  const A = new Map(read(rest[0]).map((l) => { const r = parse(l); return [r ? `${r.table}:${keyOf(r)}` : l, l] }))
  const B = new Map(read(rest[1]).map((l) => { const r = parse(l); return [r ? `${r.table}:${keyOf(r)}` : l, l] }))
  const added = [...B.keys()].filter((k) => !A.has(k))
  const removed = [...A.keys()].filter((k) => !B.has(k))
  const changed = [...B.keys()].filter((k) => A.has(k) && A.get(k) !== B.get(k))
  const clip = (s) => s.replace(/\|/g, '\\|').slice(0, 100)
  console.log('## 数据变更（radar.sql diff）\n')
  console.log(`新增 **${added.length}** · 修改 **${changed.length}** · 删除 **${removed.length}**\n`)
  for (const [label, keys, map] of [['新增', added, B], ['修改', changed, B], ['删除', removed, A]]) {
    if (!keys.length) continue
    console.log(`### ${label}\n`)
    for (const k of keys.slice(0, 40)) console.log('- `' + clip(map.get(k)) + '`')
    if (keys.length > 40) console.log(`- … 另有 ${keys.length - 40} 条`)
    console.log('')
  }
  if (!added.length && !changed.length && !removed.length) console.log('_无数据变更_')
}

// ---------- stats ----------
if (cmd === 'stats') {
  const db = openDb()
  const c = (t) => db.prepare(`SELECT COUNT(*) c FROM ${t}`).get().c
  console.log(`entries ${c('entries')} · benchmarks ${c('benchmarks')} · evidence ${c('evidence')} · papers ${c('papers')} · changes ${c('changes')}`)
  console.log(`db ${(fs.statSync(DB_PATH).size / 1048576).toFixed(1)} MB`)
  for (const r of db.prepare('SELECT family, COUNT(*) n FROM entries GROUP BY family ORDER BY n DESC').all()) {
    console.log(`  ${r.family.padEnd(14)} ${r.n}`)
  }
  db.close()
}

if (!cmd) {
  console.error('用法: node tools/db.mjs <init|import|export|dump|manifest|verify|stats>')
  process.exit(1)
}
