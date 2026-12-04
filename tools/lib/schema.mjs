#!/usr/bin/env node
/**
 * 共享的 schema 定义：家族白名单与取值范围。
 *
 * 家族定义的**唯一数据源**是 data/families.json。
 * 以前 merge-verified / validate / template 各存一份，加类别要改三处（其中 template 里是 6 处），
 * 漏一处就会静默回落成 VLA。现在统一从这里读。
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export const FAMILIES_PATH = path.join(root, 'data', 'families.json')

export function loadFamilies() {
  const raw = JSON.parse(fs.readFileSync(FAMILIES_PATH, 'utf8'))
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('data/families.json 必须是 { family: {...} } 对象')
  }
  const keys = Object.keys(raw)
  if (!keys.length) throw new Error('data/families.json 没有定义任何家族')
  for (const [k, v] of Object.entries(raw)) {
    for (const f of ['tag', 'label', 'cls', 'color', 'full']) {
      if (typeof v?.[f] !== 'string' || !v[f]) {
        throw new Error(`data/families.json · ${k} 缺字段 ${f}`)
      }
    }
    if (!/^#[0-9a-f]{6}$/i.test(v.color)) {
      throw new Error(`data/families.json · ${k} 的 color 必须是 #rrggbb，实际 ${v.color}`)
    }
    if (!/^fam-[a-z0-9]+$/.test(v.cls)) {
      throw new Error(`data/families.json · ${k} 的 cls 必须形如 fam-xxx，实际 ${v.cls}`)
    }
  }
  return raw
}

export const FAMILIES = loadFamilies()
export const FAMILY_KEYS = Object.keys(FAMILIES)

export const OPENNESS = ['open', 'partial', 'closed', 'unknown']
export const CONFIDENCE = ['high', 'medium', 'unverified']

/** 正文归一化：全角/窄空格、连字符、括号内外空格差异。引文闸门与其它工具共用。 */
export const quoteNorm = (s) =>
  String(s)
    .replace(/[\u2009\u00a0\u2002\u2003]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*([\[\]()])\s*/g, '$1')
    .trim()
