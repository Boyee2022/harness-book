import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkPage } from '../scripts/check-interactive.mjs'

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
