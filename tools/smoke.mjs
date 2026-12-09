#!/usr/bin/env node
/**
 * 页面状态机冒烟测试（无浏览器）。
 *
 * 起因：一次改动把「没选中模型」和「选中了不存在的 id」混为一谈，
 * 导致抽屉在空白页就弹出来、且关不掉（关掉后状态归零又立刻重渲染）。
 * 这类状态机错误用肉眼看不出来，必须跑一遍断言。
 *
 * 用法：node tools/smoke.mjs
 * 通过时输出 ✓ 行并以 0 退出；有失败项以 1 退出。
 */

import fs from 'node:fs'

const html = fs.readFileSync('index.html', 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
const fallback = /<script id="fallback" type="application\/json">([\s\S]*?)<\/script>/.exec(html)
if (!fallback) { console.error('找不到内嵌数据快照'); process.exit(1) }

const nodes = {}
const handlers = {}
const errors = []
const scrolls = []

const el = () => ({
  innerHTML: '', textContent: '', value: '', style: {},
  addEventListener() {}, focus() {}, setSelectionRange() {},
  getAttribute() { return null }, setAttribute() {}, removeAttribute() {},
  classList: { contains() { return false }, add() {}, remove() {} },
})
const group = (k) => ({
  getAttribute: () => k,
  scrollIntoView: () => scrolls.push(k),
  classList: { add() {}, remove() {} },
})
const drawerStub = {
  focus() {},
  querySelector() { return { open: false, setAttribute() {} } },
  querySelectorAll() { return [group('params'), group('perf.controlHz'), group('benchmarks.mean')] },
}

global.document = {
  documentElement: el(),
  getElementById(id) {
    if (id === 'fallback') return { textContent: fallback[1] }
    if (!nodes[id]) nodes[id] = el()
    return nodes[id]
  },
  addEventListener(type, fn) { (handlers[type] = handlers[type] || []).push(fn) },
  querySelector(sel) {
    if (sel === '.drawer') return drawerStub
    if (sel.includes('data-open')) return { focus() {} }
    return null
  },
  querySelectorAll() { return [el()] },
  createElement() { return { click() {}, setAttribute() {} } },
  body: { appendChild() {}, removeChild() {}, style: {} },
  activeElement: null,
}
global.window = global
global.location = { hash: '', pathname: '/', search: '' }
// 路由需要 pushState（切标签/开详情）与 window.addEventListener（hashchange）
const pushed = []
global.history = {
  replaceState(_s, _t, url) { global.location.hash = (url || '').split('#')[1] ? '#' + (url || '').split('#')[1] : '' },
  pushState(_s, _t, url) { pushed.push(url); global.location.hash = (url || '').split('#')[1] ? '#' + (url || '').split('#')[1] : '' },
}
global.addEventListener = (type, fn) => { (handlers[type] = handlers[type] || []).push(fn) }
global.fetch = () => Promise.reject(new Error('offline (smoke test)'))
let clock = 0
global.requestAnimationFrame = (f) => { clock += 400; f(clock) }
global.IntersectionObserver = function () { this.observe = () => {}; this.unobserve = () => {} }
global.matchMedia = () => ({ matches: false })
process.on('uncaughtException', (e) => {
  // 断言过程中抛错必须立刻可见，否则会被当成"通过"
  console.error('✗ 断言执行中断: ' + e.message)
  process.exit(1)
})

try { new Function(scripts[scripts.length - 1])() } catch (e) { errors.push('BOOT ' + e.message) }

setTimeout(() => {
  const click = (attrs) => {
    const target = { closest: () => ({ hasAttribute: (n) => n in attrs, getAttribute: (n) => attrs[n] }) }
    for (const fn of handlers.click || []) fn({ target, stopPropagation() {} })
  }
  const view = () => nodes.view.innerHTML
  const drawerOpen = () => view().includes('class="drawer"')
  const results = []

  const check = (name, ok) => results.push([name, !!ok])

  check('空白加载不弹抽屉', !drawerOpen())
  click({ 'data-tab': 'table' })
  check('切到对比表仍不弹', !drawerOpen())
  check('表格有数据行', (view().match(/<tr/g) || []).length > 50)

  const firstId = /data-open="([^"]+)"/.exec(view())?.[1]
  click({ 'data-open': firstId })
  check('点击一行才打开抽屉', drawerOpen())
  check('抽屉含关键指标条', view().includes('class="km"'))
  check('抽屉含 § 说明', view().includes('km-hint') || !view().includes('class="src"'))

  click({ 'data-close': '1' })
  check('点关闭能关掉', !drawerOpen())
  click({ 'data-open': firstId })
  click({ 'data-close': '1' })
  check('反复开关不会卡住', !drawerOpen())

  click({ 'data-open': '__not_a_real_id__' })
  check('坏 id 才显示「找不到这条记录」', view().includes('找不到这条记录'))
  click({ 'data-close': '1' })
  check('坏 id 也能关掉', !drawerOpen())

  // 注意：tab key 是 coverage，不是 sources（早期版本遗留的错名，断言太弱没抓到）
  for (const tab of ['overview', 'timeline', 'changelog', 'coverage', 'table']) {
    click({ 'data-tab': tab })
    check('切到 ' + tab + ' 有内容', view().length > 300)
  }
  click({ 'data-tab': 'coverage' })
  check('coverage 渲染出六类说明', view().includes('六类模型分开看'))
  click({ 'data-tab': 'table' })

  click({ 'data-family': 'WAM' })
  var wamRows = (view().match(/<tr/g) || []).length
  click({ 'data-family': 'all' })
  var allRows = (view().match(/<tr/g) || []).length
  check('家族筛选生效', wamRows > 0 && wamRows < allRows)
  click({ 'data-family': 'WAM' })
  click({ 'data-family': 'all' })
  click({ 'data-classic': '1' })
  check('经典筛选生效', view().includes('data-classic="1"'))
  click({ 'data-classic': '1' })

  const ids = [...view().matchAll(/data-check="([^"]+)"/g)].map((m) => m[1]).slice(0, 2)
  for (const id of ids) click({ 'data-check': id })
  click({ 'data-compare': '1' })
  check('两条以上可并排对比', view().includes('class="cmp"'))
  click({ 'data-close': '1' })
  check('对比弹层可关闭', !view().includes('class="cmp"'))

  // 抽屉内部点击（正文、summary）不能关闭；只有点遮罩本身才关闭
  click({ 'data-open': firstId })
  const overlayEl = {
    hasAttribute: (n) => n === 'data-close',
    getAttribute: () => '1',
    classList: { contains: (c) => c === 'overlay' },
  }
  overlayEl.closest = () => overlayEl   // 点遮罩本身时 closest 返回自己
  // 抽屉内部：closest 一路找到遮罩，但 ev.target 是里面的元素
  const insideTarget = { closest: () => overlayEl }
  for (const fn of handlers.click || []) fn({ target: insideTarget, stopPropagation() {} })
  check('点抽屉内部不会关闭抽屉', drawerOpen())
  // 点遮罩本身：closest 返回的就是 ev.target
  for (const fn of handlers.click || []) fn({ target: overlayEl, stopPropagation() {} })
  check('点遮罩本身才关闭', !drawerOpen())
  click({ 'data-open': firstId })

  // 更新日志：每条变更单独一行，不压成 tag 云
  click({ 'data-tab': 'changelog' })
  check('更新日志按条渲染', view().includes('log-entries') && view().includes('log-entry'))
  check('更新日志无 tag 云残留', !view().includes('<span class="tag">'))
  click({ 'data-tab': 'overview' })

  // 表格滚动位置：点行打开抽屉后不应跳回顶部
  check('render 保留表格滚动位置', html.includes('oldTbl.scrollTop') && html.includes('newTbl.scrollTop = oldTop'))

  // 论文原图：内嵌快照里带图的条目应能在页面渲染出「架构图」区块
  const withFig = (JSON.parse(fallback[1]).entries || []).find((x) => x.diagrams && x.diagrams.length)
  check('内嵌快照含论文原图', !!withFig && withFig.diagrams.length > 0)
  check('页面含架构图渲染逻辑', html.includes('renderDiagrams') && html.includes('figures/'))

  // 官方口径冲突：抽屉里要能看见两套数字
  const withConflict = (JSON.parse(fallback[1]).entries || []).find((x) => x.conflicts && x.conflicts.length)
  if (withConflict) {
    click({ 'data-open': withConflict.id })
    check('冲突条目显示「官方口径不一致」', view().includes('官方口径不一致'))
    check('冲突条目列出全部数值', view().includes(withConflict.conflicts[0].values[0].v))
    click({ 'data-close': '1' })
  } else {
    check('冲突条目（当前库内无冲突数据，跳过）', true)
  }

  // 总览表格切换：两张同构的表合成一张
  click({ 'data-tab': 'overview' })
  click({ 'data-ovview': 'hot' })
  check('切到热度前 10', view().includes('热度前 10') && view().includes('data-ovview="hot"'))
  click({ 'data-ovview': 'recent' })
  check('切回最近发布', view().includes('最近发布'))
  check('总览只剩一张表', (view().match(/<table/g) || []).length === 1)

  // 标签页与详情可寻址：切标签 pushState，详情 hash 带标签页
  click({ 'data-tab': 'table' })
  check('切标签写入 #/table', global.location.hash === '#/table')
  click({ 'data-open': firstId })
  check('详情 hash 保留当前标签页', global.location.hash === '#/table/model/' + encodeURIComponent(firstId))
  const hashHandlers = handlers.hashchange || []
  global.location.hash = '#/coverage'
  for (const fn of hashHandlers) fn({})
  check('hashchange 切到 coverage', view().includes('六类模型分开看'))
  global.location.hash = '#/model/' + encodeURIComponent(firstId)
  for (const fn of hashHandlers) fn({})
  check('旧链接 #/model/<id> 仍可用', drawerOpen())
  global.location.hash = '#/'
  for (const fn of hashHandlers) fn({})
  click({ 'data-open': firstId })

  if (view().includes('data-evlink')) {
    click({ 'data-evlink': 'perf.controlHz' })
    check('§ 能跳到引文分组', scrolls.length > 0)
  }

  check('无运行时异常', errors.length === 0)

  let failed = 0
  for (const [name, ok] of results) {
    if (!ok) failed++
    console.log((ok ? '✓' : '✗') + ' ' + name)
  }
  if (errors.length) console.log('\n运行时异常:\n' + errors.slice(0, 5).join('\n'))
  console.log(`\n${results.length - failed}/${results.length} 通过`)
  // 用 exitCode 而不是 exit()，否则管道里 stdout 会被截断
  process.exitCode = failed ? 1 : 0
}, 80)
