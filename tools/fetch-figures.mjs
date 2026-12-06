#!/usr/bin/env node
/**
 * 从论文 HTML 提取真实架构图（不做任何 AI 绘制）。
 *
 *   node tools/fetch-figures.mjs <arxiv-id> [<id2> ...] [--all]
 *
 * 两种来源：
 *   - ar5iv：内联 SVG（矢量，直接存 .svg）
 *   - arXiv HTML：<img src> 指向 PNG（下载原图）
 *
 * 输出：figures/<id>-figN.<ext> + figures/manifest.json
 * 只提取 caption 开头含架构/流程/方法关键词的 figure，跳过结果曲线图。
 * 图来自论文原图，版权归作者；页面展示须标注「论文原图 · Fig.N · arXiv:xxxxx」。
 */

import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'figures')
const args = process.argv.slice(2)
const ids = args.filter((a) => !a.startsWith('--'))
const all = args.includes('--all')
if (!ids.length) { console.error('用法: node tools/fetch-figures.mjs <arxiv-id> [...] [--all]'); process.exit(1) }

const norm = (s) => String(s).replace(/[\u2009\u00a0\u2002\u2003]/g, ' ').replace(/\s+/g, ' ').trim()

function http(url, binary = false) {
  try {
    return execFileSync('curl', ['-sL', '-m', '45', '-A', 'Mozilla/5.0 (radar figure fetch)', url],
      binary ? { maxBuffer: 30 * 1024 * 1024 } : { encoding: 'utf8', maxBuffer: 30 * 1024 * 1024 })
  } catch { return null }
}

function fetchHtml(id) {
  for (const url of [`https://arxiv.org/html/${id}`, `https://arxiv.org/html/${id}v1`, `https://ar5iv.labs.arxiv.org/html/${id}`]) {
    const h = http(url)
    if (h && h.length > 5000 && /<figure/.test(h)) {
      return { html: h, source: url.includes('ar5iv') ? 'ar5iv' : 'arxiv-html' }
    }
  }
  return null
}

// 白名单：caption 开头必须明确是架构/流程，而不是实验结果。
const ARCH = /^(?:fig(?:ure)?\.?\s*\d+\s*[:.]?\s*)?(?:the\s+)?(?:[\w\-\s]{1,30}\s+)?(?:overview|architect|framework|pipeline|training loop|workflow|illustration of (?:our|the) (?:method|framework|architecture|pipeline|approach)|data processing|unified action|our model|method)/i
const RESULT = /experiment|evaluation|ablation|comparison|result|accuracy|success rate|performance|convergence|curve|plot|histogram|wall.?clock|denoising steps|breakdown|per-task|mock homes/i
function isArchitecture(caption) {
  const c = norm(caption)
  if (RESULT.test(c)) return false
  return ARCH.test(c)
}

function extractFigures(html) {
  const out = []
  const re = /<figure[^>]*>([\s\S]*?)<\/figure>/g
  let m, idx = 0
  while ((m = re.exec(html))) {
    idx++
    const fig = m[1]
    const capEl = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(fig)
    if (!capEl) continue
    const caption = norm(capEl[1].replace(/<[^>]+>/g, ' '))
    if (!all && !isArchitecture(caption.slice(0, 60))) continue

    const svgMatch = /(<svg[\s\S]*?<\/svg>)/.exec(fig)
    const imgMatch = /<img[^>]+src="([^"]+)"/.exec(fig)
    if (!svgMatch && !imgMatch) continue

    if (svgMatch) {
      let svg = svgMatch[1]
      const css = '.ltx_text{font-family:Arial,sans-serif;color:#000}.ltx_font_bold{font-weight:700}' +
        '.ltx_font_medium{font-weight:400}.ltx_font_mathcaligraphic{font-family:serif}' +
        '.ltx_font_italic{font-style:italic}foreignObject{color:#000;font-size:10pt}'
      if (!svg.includes('xmlns=')) svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
      svg = svg.replace('>', `><style>${css}</style>`, 1)
      out.push({ n: idx, caption: caption.slice(0, 200), kind: 'svg', data: svg })
    } else if (imgMatch) {
      out.push({ n: idx, caption: caption.slice(0, 200), kind: 'img', data: imgMatch[1] })
    }
  }
  return out
}

fs.mkdirSync(outDir, { recursive: true })
const manifestPath = path.join(outDir, 'manifest.json')
// 增量合并：多次运行不会丢掉之前抓到的图
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {}
for (const id of ids) {
  const got = fetchHtml(id)
  if (!got) { console.log(`${id}: ✗ 无可用 HTML（arXiv HTML / ar5iv 都拿不到）`); continue }
  const figs = extractFigures(got.html)
  const saved = []
  for (const f of figs) {
    const base = `${id}-fig${f.n}`
    if (f.kind === 'svg') {
      const file = `${base}.svg`
      fs.writeFileSync(path.join(outDir, file), f.data)
      saved.push({ fig: f.n, file, caption: f.caption, bytes: f.data.length })
    } else {
      const abs = /^https?:\/\//.test(f.data) ? f.data : `https://arxiv.org/html/${f.data}`
      const buf = http(abs, true)
      if (!buf) { console.log(`   Fig.${f.n} 下载失败: ${abs}`); continue }
      const ext = /\.png(?:\?|$)/i.test(abs) ? 'png' : (/\.jpe?g(?:\?|$)/i.test(abs) ? 'jpg' : 'img')
      const file = `${base}.${ext}`
      fs.writeFileSync(path.join(outDir, file), buf)
      saved.push({ fig: f.n, file, caption: f.caption, bytes: buf.length, url: abs })
    }
  }
  manifest[id] = { source: got.source, figures: saved }
  console.log(`${id}: ✓ ${got.source} · ${figs.length} 张架构图`)
  for (const s of saved) console.log(`   Fig.${s.fig} ${(s.bytes / 1024).toFixed(0)}KB · ${s.caption.slice(0, 78)}`)
}
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nmanifest → figures/manifest.json`)
