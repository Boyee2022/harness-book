import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkPage, checkQuizKeys } from '../scripts/check-interactive.mjs'
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// 这道闸守的是两次真实事故：
// ① 站点侧没有客户端脚本，交互全是死的
// ② 附录 E 二十六张清单都写 id="check"，只有第一张能勾

test('交互 id 重复时报错', () => {
  const p = []
  checkPage('<div class="check" id="check"></div><div class="check" id="check"></div>', p, 'x.html')
  assert.equal(p.length, 1)
  assert.match(p[0], /id="check".*2 次/)
})

test('脚注的重复 id 不算问题', () => {
  const p = []
  checkPage('<sup class="fnref"><a id="fnref-1" href="#fn-1">1</a></sup><sup class="fnref"><a id="fnref-1" href="#fn-1">1</a></sup>', p, 'x.html')
  assert.deepEqual(p, [], '同一条脚注被引用两次是正常用法')
})

test('选项缺 data-ok 时报错', () => {
  const p = []
  checkPage('<div class="quiz" id="quiz"><button class="opt">A</button><button class="opt" data-ok="1">B</button></div>', p, 'x.html')
  assert.equal(p.length, 1)
  assert.match(p[0], /缺 data-ok/)
})

test('抽卡的按钮与卡面必须成对', () => {
  const p = []
  checkPage('<div class="deck" id="deck"><div class="card-slot">x</div></div>', p, 'x.html')
  assert.equal(p.length, 1)
  assert.match(p[0], /没有 id="draw" 按钮/)

  const q = []
  checkPage('<button id="draw">再抽一次</button>', q, 'x.html')
  assert.equal(q.length, 1)
  assert.match(q[0], /没有卡面/)
})

test('复选框必须成组', () => {
  const p = []
  checkPage('<input type="checkbox">', p, 'x.html')
  assert.equal(p.length, 1)
  assert.match(p[0], /没有 class="check" 容器/)
})

test('正常的页面不报错', () => {
  const p = []
  checkPage([
    '<div class="check"><input type="checkbox"></div>',
    '<div class="quiz" id="quiz"><button class="opt" data-ok="0">A</button><button class="opt" data-ok="1">B</button></div>',
    '<div class="deck" id="deck"><div class="card-slot">x</div></div><button id="draw">再抽一次</button>'
  ].join(''), p, 'x.html')
  assert.deepEqual(p, [])
})

// 判定键与正文选项的对应关系：少一个键，那个选项在页面上会被判成错的
test('sidecar 缺判定键时报错', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hbq-'))
  mkdirSync(join(dir, 'interactive'))
  writeFileSync(join(dir, '01-x.md'), '(a) 甲\n\n(b) 乙\n\n(c) 丙\n')
  writeFileSync(join(dir, 'interactive', '01-x.json'), JSON.stringify({ quiz: { a: { ok: true, why: 'x' }, b: { ok: false, why: 'y' } } }))
  const p = []
  checkQuizKeys(dir, p)
  assert.equal(p.length, 1)
  assert.match(p[0], /选项 \(c\).*没有判定/)
})

test('sidecar 有正文没有的键时报错', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hbq-'))
  mkdirSync(join(dir, 'interactive'))
  writeFileSync(join(dir, '01-x.md'), '(a) 甲\n\n(b) 乙\n')
  writeFileSync(join(dir, 'interactive', '01-x.json'), JSON.stringify({ quiz: { a: { ok: true, why: 'x' }, b: { ok: false, why: 'y' }, c: { ok: true, why: 'z' } } }))
  const p = []
  checkQuizKeys(dir, p)
  assert.equal(p.length, 1)
  assert.match(p[0], /sidecar 里有选项 \(c\)/)
})

test('判定键齐全时不报错', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hbq-'))
  mkdirSync(join(dir, 'interactive'))
  writeFileSync(join(dir, '01-x.md'), '(a) 甲\n\n(b) 乙\n')
  writeFileSync(join(dir, 'interactive', '01-x.json'), JSON.stringify({ quiz: { a: { ok: true, why: 'x' }, b: { ok: false, why: 'y' } } }))
  const p = []
  checkQuizKeys(dir, p)
  assert.deepEqual(p, [])
})

// 站点侧曾把选项文字放进 why，点击后重复显示一遍选项。
// 这里是纯文本检查：why 的内容必须来自 sidecar 的理由。
test('why 的内容来自 sidecar，不是选项文字', () => {
  const root = join(import.meta.dirname, '..')
  const side = join(root, 'book/interactive/03-make-done-judgeable.json')
  if (!existsSync(side)) return
  const quiz = JSON.parse(readFileSync(side, 'utf8')).quiz || {}
  const reasons = Object.values(quiz).map((v) => String(v.why || '')).filter(Boolean)
  assert.ok(reasons.length > 0, 'sidecar 里应该有理由')
  const html = readFileSync(join(root, '.vitepress/dist/03-make-done-judgeable.html'), 'utf8')
  const whys = [...html.matchAll(/class="why"[^>]*>([\s\S]{0,80}?)<\/span>/g)].map((m) => m[1].replace(/<[^>]*>/g, '').trim())
  assert.ok(whys.length > 0, '产物里应该有 why')
  for (const w of whys) {
    assert.ok(reasons.some((r) => w && r.startsWith(w.slice(0, 12))), 'why 的开头必须能在 sidecar 的理由里找到：' + w.slice(0, 20))
  }
})
