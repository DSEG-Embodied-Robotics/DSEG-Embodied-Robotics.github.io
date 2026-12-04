#!/usr/bin/env node
/**
 * radar.db 的访问层：开库、注册自定义函数、灌 schema。
 *
 * 关键点：`quote_in_paper` 是**按连接注册**的自定义函数，不存进 .db 文件。
 * 任何要写 evidence 的客户端都必须走 openDb()，否则触发器会报
 * `no such function` —— 失败即拒绝（fail-closed），不会静默放过假引文。
 */

import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'
import { quoteNorm } from './schema.mjs'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
// RADAR_DB 可把库指到别处（测试用；dump / manifest / verify 的输出也跟着走）
const dbOverride = process.env.RADAR_DB ? path.resolve(process.env.RADAR_DB) : null
export const DB_PATH = dbOverride ?? path.join(root, 'radar.db')
/** dump / manifest / verify 的输出目录：默认仓库根；RADAR_DB 时为库所在目录 */
export const OUT_DIR = dbOverride ? path.dirname(dbOverride) : root
export const SCHEMA_PATH = path.join(root, 'tools', 'schema.sql')

/** 与 tools/lib/schema.mjs 的 quoteNorm 一致；DB 里存的是归一化后的正文 */
export { quoteNorm }

/**
 * 打开库并注册引文闸门需要的函数。
 * @param {string} [dbPath]
 * @param {{create?: boolean}} [opts]
 */
export function openDb(dbPath = DB_PATH, opts = {}) {
  if (!opts.create && !fs.existsSync(dbPath)) {
    throw new Error(`${dbPath} 不存在；先跑 node tools/db.mjs init`)
  }
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA foreign_keys = ON')
  db.exec('PRAGMA journal_mode = WAL')

  // 论文正文解压缓存（每个连接一份）
  const textCache = new Map()
  const paperText = (arxivId) => {
    if (!arxivId) return null
    if (textCache.has(arxivId)) return textCache.get(arxivId)
    const row = db.prepare('SELECT full_text FROM papers WHERE arxiv_id = ?').get(arxivId)
    const text = row ? quoteNorm(zlib.gunzipSync(row.full_text).toString('utf8')) : null
    textCache.set(arxivId, text)
    return text
  }

  db.function('paper_text', { deterministic: true }, (arxivId) => paperText(arxivId))
  db.function('quote_in_paper', { deterministic: true }, (arxivId, quote) => {
    const t = paperText(arxivId)
    if (t == null) return null            // 没有正文 → 不判定（由 validate 另行警告）
    return t.includes(quoteNorm(quote).slice(0, 60)) ? 1 : 0
  })

  if (opts.create) {
    db.exec(fs.readFileSync(SCHEMA_PATH, 'utf8'))
  }
  return db
}

/** gzip 压缩归一化正文，供 papers 表存储 */
export const gzipText = (text) => zlib.gzipSync(quoteNorm(text), { level: 9 })

export const arxivIdOf = (url) => /(\d{4}\.\d{4,5})/.exec(url ?? '')?.[1] ?? null

/** 引文分类：备注（不校验）/ 论文外来源（不校验）/ 正文引文（必须逐字命中） */
export function classifyQuote(quote) {
  const q = String(quote ?? '')
  if (/^「注」/.test(q)) return { isNote: 1, isExternal: 0 }
  if (/来源：官方(仓库|模型卡|页面)|非论文正文|不在论文正文中|来自项目页/.test(q)) return { isNote: 0, isExternal: 1 }
  if (/^https?:\/\/\S+$/.test(q.trim())) return { isNote: 0, isExternal: 1 }
  return { isNote: 0, isExternal: 0 }
}
