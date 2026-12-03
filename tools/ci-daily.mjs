#!/usr/bin/env node
/**
 * GitHub Actions 每日更新（确定性部分）。
 *
 * 这里只做「不产生幻觉」的活：
 *   1. 拉最近 3 天的候选（写 runs/，不入库）
 *   2. 采样热度（GitHub Stars / HF 下载 / 引用）
 *   3. 审计链接可达性
 *   4. 重新生成台账与页面
 *   5. 跑冒烟测试，坏了就让 job 失败
 *
 * **不在这里做**「开论文正文核对数字」——那一步需要 LLM 读全文，
 * 在 Actions 里跑不了本地 agent CLI。做法见 docs/DEPLOY.md：
 * 要么本地 `RADAR_AGENT_CMD` 跑完再 push，要么在候选 issue 里人工确认。
 *
 * 用法：node tools/ci-daily.mjs
 * 环境变量：GITHUB_TOKEN（可选，提高 GitHub API 限额）
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

const run = (label, cmd, args, { allowFail = false } = {}) => {
  process.stdout.write(`\n== ${label} ==\n`)
  try {
    const out = execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    process.stdout.write(out)
    return { ok: true, out }
  } catch (e) {
    const msg = `${e.stdout ?? ''}${e.stderr ?? ''}`.trim()
    process.stdout.write(msg + '\n')
    if (!allowFail) {
      console.error(`✗ ${label} 失败，终止`)
      process.exit(1)
    }
    console.warn(`⚠ ${label} 失败但继续（${allowFail}）`)
    return { ok: false, out: msg }
  }
}

const today = new Date().toISOString().slice(0, 10)
const threeDaysAgo = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10)

fs.mkdirSync('runs', { recursive: true })

// 1. 候选（只落 runs/，不会进仓库）
run('发现候选（近 3 天）', 'node', ['tools/discover.mjs', '--since', threeDaysAgo, '--out', `runs/candidates-${today}.json`], { allowFail: true })

// 2. 热度
run('采样热度', 'node', ['tools/refresh.mjs'], { allowFail: true })

// 3. 链接审计（有 404 只报告，不阻断）
run('链接审计', 'node', ['tools/audit-links.mjs'], { allowFail: true })

// 4. 台账 + 构建
run('生成台账', 'node', ['tools/report.mjs'])
run('构建页面', 'node', ['tools/build.mjs'])

// 5. 冒烟测试（这一步失败必须让 job 红）
run('冒烟测试', 'node', ['tools/smoke.mjs'])

const radar = JSON.parse(fs.readFileSync('data/radar.json', 'utf8'))
const byFamily = radar.entries.reduce((a, e) => { a[e.family] = (a[e.family] || 0) + 1; return a }, {})
const open = radar.entries.filter((e) => e.openness?.weights === 'open').length

console.log('\n== 汇总 ==')
console.log(`条目 ${radar.entries.length} · 家族 ${JSON.stringify(byFamily)} · 权重开源 ${open}`)
console.log(`数据版本 ${radar.updatedAt}`)
