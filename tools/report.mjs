#!/usr/bin/env node
/**
 * Generate docs/DATA-SOURCES.md — the audit trail behind the page.
 *
 * For every entry it lists the paper, the fields that were confirmed against the
 * paper body, the ones left "未公开", and the exact sentences the numbers came
 * from. This is what makes the page checkable by a third party.
 *
 * Usage: node tools/report.mjs [--data data/radar.json] [--out docs/DATA-SOURCES.md]
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const dataPath = path.resolve(argOf('data', 'data/radar.json'))
const outPath = path.resolve(argOf('out', 'docs/DATA-SOURCES.md'))
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const E = data.entries

const missing = (v) => v === null || v === undefined || v === '' || /未公开|unknown|^—$/.test(String(v))
const mark = (v) => (missing(v) ? '未公开' : String(v))

const rows = E.map((e) => {
  const bench = (e.perf?.benchmarks ?? [])[0]
  return [
    `[${e.name}](${e.links?.paper ?? ''})`,
    e.family,
    e.released,
    e.org,
    mark(e.framework?.params),
    typeof e.perf?.controlHz === 'number' ? `${e.perf.controlHz} Hz` : '未公开',
    bench ? `${bench.name} ${bench.value}` : '未公开',
    `${mark(e.openness?.weights)} / ${mark(e.openness?.code)}`,
    String((e.evidence ?? []).length),
    e.confidence,
  ].join(' | ')
})

const withEvidence = E.filter((e) => (e.evidence ?? []).length > 0)
const highConf = E.filter((e) => e.confidence === 'high').length
const withParams = E.filter((e) => !missing(e.framework?.params)).length
const withHz = E.filter((e) => typeof e.perf?.controlHz === 'number').length
const withBench = E.filter((e) => (e.perf?.benchmarks ?? []).length > 0).length

const detail = E.map((e) => {
  const ev = (e.evidence ?? []).map((x) => `- **${x.field}** — “${x.quote}”`).join('\n') || '- （没有正文引用）'
  const sources = (e.sources ?? []).map((u) => `<${u}>`).join(' · ') || '—'
  return [
    `### ${e.name}（\`${e.id}\`）`,
    '',
    `- 论文：${e.links?.paper ?? '—'}`,
    `- 机构 / 发布：${e.org} · ${e.released}`,
    `- 框架：${mark(e.framework?.backbone)} + ${mark(e.framework?.actionHead)}`,
    `- 参数量：${mark(e.framework?.params)}　速度：${typeof e.perf?.controlHz === 'number' ? `${e.perf.controlHz} Hz` : '未公开'}　训练数据：${mark(e.training?.data)}`,
    `- 开源：权重 ${mark(e.openness?.weights)} / 代码 ${mark(e.openness?.code)} / 数据 ${mark(e.openness?.data)} / 许可 ${mark(e.openness?.license)}`,
    `- 来源：${sources}`,
    '',
    '正文核对：',
    ev,
    '',
  ].join('\n')
}).join('\n')

const md = [
  '# 数据来源与核对记录',
  '',
  `- 数据版本：**${data.updatedAt}**`,
  `- 收录窗口：${data.window?.since ?? '—'} ~ ${data.window?.until ?? '—'}`,
  `- 条目：**${E.length}** 条`,
  `- 带正文引用：**${withEvidence.length}/${E.length}**　高可信度：**${highConf}**`,
  `- 有参数量：${withParams}　有控制频率：${withHz}　有 benchmark 成绩：${withBench}`,
  '',
  '## 怎么核的',
  '',
  '每个数字都在论文**正文**（arXiv HTML 全文）里定位，并把原句抄进条目的 `evidence` 字段；',
  '正文里找不到的一律写“未公开”，不用常识补全、不估算。成功率一律带 benchmark 名，不做跨榜排名；',
  '控制频率一律附硬件与精度口径。热度分是机器采样（GitHub Stars / HF 下载 / 点赞 / OpenAlex 引用），不经过模型判断。',
  '',
  '## 总表',
  '',
  '| 模型 | 类别 | 发布 | 机构 | 参数量 | 速度 | 主要成绩 | 开源(权重/代码) | 引用数 | 可信度 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ...rows,
  '',
  '## 逐条明细',
  '',
  detail,
].join('\n')

fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, `${md}\n`, 'utf8')
console.log(`wrote ${outPath} · ${E.length} entries · ${withEvidence.length} with evidence · ${highConf} high confidence`)
