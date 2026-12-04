#!/usr/bin/env node
/**
 * merge-verified.mjs 的回归测试。
 *
 *   node --test tools/merge-verified.test.mjs
 *
 * 覆盖三条最容易出事的分支：引文闸门、id 去重、防缩保护。
 * 用 node:test（Node 18+ 内置），不需要任何依赖。
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { FAMILY_KEYS, FAMILIES, quoteNorm } from './lib/schema.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const merge = path.join(root, 'tools', 'merge-verified.mjs')

let tmp
const setup = () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'radar-test-'))
  fs.mkdirSync(path.join(tmp, 'data'))
  fs.mkdirSync(path.join(tmp, 'data', 'cache'))
  return tmp
}

/** 跑合并，返回 { code, out }。cwd 设成临时目录，这样 --data 与 data/cache 都隔离。 */
const runMerge = (args) => {
  try {
    const out = execFileSync('node', [merge, ...args], { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    return { code: 0, out }
  } catch (e) {
    return { code: e.status ?? 1, out: `${e.stdout ?? ''}${e.stderr ?? ''}` }
  }
}

const entry = (id, over = {}) => ({
  id,
  name: id,
  family: 'VLA',
  released: '2026-11',
  summary: '测试条目',
  confidence: 'high',
  framework: { backbone: 'B', actionHead: 'A', architecture: 'X', params: '1B' },
  training: {},
  perf: { controlHz: null, benchmarks: [{ name: 'LIBERO', metric: '成功率', value: '90%' }] },
  openness: { weights: 'open', code: 'open', data: 'unknown' },
  links: { paper: `https://arxiv.org/abs/2611.${String(10000 + id.length * 7).slice(-5)}` },
  evidence: [{ field: 'framework.backbone', quote: 'the backbone is a 3B transformer' }],
  ...over,
})

const writeBatch = (name, list) => {
  const f = path.join(tmp, 'data', name)
  fs.writeFileSync(f, JSON.stringify(list, null, 2))
  return `data/${name}`
}

const writeCache = (arxivId, text) => {
  fs.writeFileSync(path.join(tmp, 'data', 'cache', `${arxivId}.full.txt`), text)
}

// ---------- schema ----------

test('families.json 是唯一数据源且结构合规', () => {
  assert.ok(FAMILY_KEYS.length >= 6, '至少 6 个家族')
  for (const k of FAMILY_KEYS) {
    const f = FAMILIES[k]
    for (const field of ['tag', 'label', 'cls', 'color', 'full']) {
      assert.equal(typeof f[field], 'string', `${k}.${field} 必须是字符串`)
    }
    assert.match(f.color, /^#[0-9a-f]{6}$/i)
    assert.match(f.cls, /^fam-[a-z0-9]+$/)
  }
})

test('quoteNorm 抹平空白与括号差异', () => {
  assert.equal(quoteNorm('a  b\n c'), 'a b c')
  assert.equal(quoteNorm('a\u00a0b'), 'a b', '窄空格 / 不换行空格归一')
  // 括号内外的空格一律去掉，这样 PDF 抽取与 HTML 抽取的排版差异不会造成误判
  assert.equal(quoteNorm('x ( y ) z'), 'x(y)z')
  assert.equal(quoteNorm('x(y)z'), 'x(y)z')
  assert.equal(quoteNorm('  trim  '), 'trim')
})

// ---------- 引文闸门 ----------

test('引文能在正文逐字命中 → 允许合并', () => {
  setup()
  const e = entry('ok-1')
  const arxivId = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
  writeCache(arxivId, 'blah blah the backbone is a 3B transformer blah')
  const batch = writeBatch('verified-t1.json', [e])

  const { code, out } = runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(code, 0, out)
  assert.match(out, /引文闸门：\d+ 条引文全部在正文中逐字命中/)
  const data = JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8'))
  assert.equal(data.entries.length, 1)
})

test('引文是改写的（正文找不到）→ 拒绝合并且不写盘', () => {
  setup()
  const e = entry('bad-1')
  const arxivId = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
  writeCache(arxivId, 'the model uses a completely different architecture here')
  const batch = writeBatch('verified-t2.json', [e])

  const { code, out } = runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(code, 1, '必须以非 0 退出')
  assert.match(out, /引文闸门：1\/1 条引文在论文正文里找不到原句/)
  assert.match(out, /拒绝合并/)
  assert.equal(fs.existsSync(path.join(tmp, 'data', 'radar.json')), false, '不该写盘')
})

test('「注」开头的判定说明不参与逐字校验', () => {
  setup()
  const e = entry('note-1', {
    evidence: [{ field: 'openness.code', quote: '「注」官方仓库 README 写有 checkpoint，实际可下载（来源：官方仓库，非论文正文）' }],
  })
  const arxivId = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
  writeCache(arxivId, 'unrelated body text')
  const batch = writeBatch('verified-t3.json', [e])

  const { code, out } = runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(code, 0, out)
})

test('论文外来源标注「非论文正文」可放行', () => {
  setup()
  const e = entry('ext-1', {
    evidence: [{ field: 'links.github', quote: 'https://github.com/x/y（来源：官方仓库，非论文正文）' }],
  })
  const arxivId = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
  writeCache(arxivId, 'unrelated body text')
  const batch = writeBatch('verified-t4.json', [e])

  const { code, out } = runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(code, 0, out)
})

// ---------- 防缩保护 ----------

test('只传部分批次 → 拒绝合并，原数据完好', () => {
  setup()
  // 先建一个 20 条的库
  const many = Array.from({ length: 20 }, (_, i) => entry(`keep-${i}`))
  for (const e of many) {
    const id = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
    writeCache(id, 'the backbone is a 3B transformer')
  }
  const big = writeBatch('verified-big.json', many)
  const first = runMerge(['--in', big, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(first.code, 0, first.out)
  assert.equal(JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8')).entries.length, 20)

  // 再只传 1 条 —— 旧行为会静默清空
  const one = entry('new-1')
  writeCache(/(\d{4}\.\d{4,5})/.exec(one.links.paper)[1], 'the backbone is a 3B transformer')
  const small = writeBatch('verified-small.json', [one])

  const { code, out } = runMerge(['--in', small, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  assert.equal(code, 1, '必须拒绝')
  assert.match(out, /拒绝合并：条目数将从 20 降到 1/)
  assert.match(out, /--allow-shrink/)
  const after = JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8'))
  assert.equal(after.entries.length, 20, '原数据必须完好')
})

test('--allow-shrink 显式确认后允许缩', () => {
  setup()
  const many = Array.from({ length: 20 }, (_, i) => entry(`keep-${i}`))
  for (const e of many) {
    writeCache(/(\d{4}\.\d{4,5})/.exec(e.links.paper)[1], 'the backbone is a 3B transformer')
  }
  runMerge(['--in', writeBatch('verified-big.json', many), '--data', 'data/radar.json', '--window-since', '2022-01-01'])

  const one = entry('new-1')
  writeCache(/(\d{4}\.\d{4,5})/.exec(one.links.paper)[1], 'the backbone is a 3B transformer')
  const { code, out } = runMerge([
    '--in', writeBatch('verified-small.json', [one]),
    '--data', 'data/radar.json', '--window-since', '2022-01-01', '--allow-shrink',
  ])
  assert.equal(code, 0, out)
  assert.equal(JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8')).entries.length, 1)
})

test('小幅缩减（<5%）不触发保护', () => {
  setup()
  const many = Array.from({ length: 100 }, (_, i) => entry(`keep-${i}`))
  for (const e of many) {
    writeCache(/(\d{4}\.\d{4,5})/.exec(e.links.paper)[1], 'the backbone is a 3B transformer')
  }
  runMerge(['--in', writeBatch('verified-big.json', many), '--data', 'data/radar.json', '--window-since', '2022-01-01'])

  const { code, out } = runMerge([
    '--in', writeBatch('verified-97.json', many.slice(0, 97)),
    '--data', 'data/radar.json', '--window-since', '2022-01-01',
  ])
  assert.equal(code, 0, out)
})

// ---------- 去重与其它 ----------

test('同一 id 出现在两个批次只保留一条', () => {
  setup()
  const a = entry('dup-1')
  const b = entry('dup-1', { summary: '另一个版本' })
  for (const e of [a, b]) {
    writeCache(/(\d{4}\.\d{4,5})/.exec(e.links.paper)[1], 'the backbone is a 3B transformer')
  }
  const { code, out } = runMerge([
    '--in', `${writeBatch('verified-a.json', [a])},${writeBatch('verified-b.json', [b])}`,
    '--data', 'data/radar.json', '--window-since', '2022-01-01',
  ])
  assert.equal(code, 0, out)
  const data = JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8'))
  assert.equal(data.entries.length, 1, '重复 id 应去重')
})

test('未知 family 被回落成 VLA（白名单来自 families.json）', () => {
  setup()
  const e = entry('fam-1', { family: 'NotAFamily' })
  writeCache(/(\d{4}\.\d{4,5})/.exec(e.links.paper)[1], 'the backbone is a 3B transformer')
  const { code, out } = runMerge([
    '--in', writeBatch('verified-f.json', [e]),
    '--data', 'data/radar.json', '--window-since', '2022-01-01',
  ])
  assert.equal(code, 0, out)
  const data = JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'radar.json'), 'utf8'))
  assert.equal(data.entries[0].family, 'VLA')
})

test('热度在重合并后保留，不会被重置', () => {
  setup()
  const e = entry('pop-1')
  writeCache(/(\d{4}\.\d{4,5})/.exec(e.links.paper)[1], 'the backbone is a 3B transformer')
  const batch = writeBatch('verified-p.json', [e])
  runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])

  const f = path.join(tmp, 'data', 'radar.json')
  const data = JSON.parse(fs.readFileSync(f, 'utf8'))
  data.entries[0].popularity = { stars: 1234, score: 88 }
  fs.writeFileSync(f, JSON.stringify(data, null, 2))

  runMerge(['--in', batch, '--data', 'data/radar.json', '--window-since', '2022-01-01'])
  const after = JSON.parse(fs.readFileSync(f, 'utf8'))
  assert.equal(after.entries[0].popularity.stars, 1234, '热度必须保留')
})
