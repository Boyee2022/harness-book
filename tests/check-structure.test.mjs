import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkStructure } from '../scripts/check-structure.mjs'

const good = [
  '---',
  'kind: chapter',
  'order: 1',
  'title: 甲',
  'lead: 副标题',
  'takeaway: 带走什么',
  '---',
  '',
  '## 卡点',
  '',
  '场景。',
  '',
  '![图1-1 说明](images/fig1-1.svg)',
  '',
  '**一句能被记住的话。**',
  '',
  '> **反例**：反例。',
  '',
  '**实验 1-1 ★★** 做个实验。',
  '',
  '## 蓝本怎么解',
  '',
  '解法。',
  '',
  '## 落到你的仓库',
  '',
  '做法。',
  '',
  '## 你的最小版本',
  '',
  '(a) 甲。',
  '',
  '(b) 乙。',
  '',
  '(c) 丙。',
  '',
  '(d) 丁。',
  '',
  '## 自检清单',
  '',
  '- [ ] 一',
  '- [ ] 二',
  '',
  '## 思考题',
  '',
  '1. ★★ 一题。',
  '2. ★★ 两题。'
].join('\n')

test('完整的章不报问题', () => {
  assert.deepEqual(checkStructure(good, 'x.md', 'book'), [])
})

test('缺实验会被指出', () => {
  const md = good.replace('**实验 1-1 ★★** 做个实验。', '做个实验。')
  const problems = checkStructure(md, 'x.md', 'book')
  assert.ok(problems.some((p) => p.includes('实验')))
})

test('缺记忆锚会被指出', () => {
  const md = good.replace('**一句能被记住的话。**', '普通一句话。')
  assert.ok(checkStructure(md, 'x.md', 'book').some((p) => p.includes('记忆锚')))
})

test('反例框是可选的，缺了不报错', () => {
  const md = good.replace('> **反例**：反例。', '普通引用。')
  assert.ok(!checkStructure(md, 'x.md', 'book').some((p) => p.includes('反例')))
})

test('front matter 缺 lead 与 takeaway 会被指出', () => {
  const md = good.replace('lead: 副标题\n', '').replace('takeaway: 带走什么\n', '')
  const problems = checkStructure(md, 'x.md', 'book')
  assert.ok(problems.some((p) => p.includes('lead')))
  assert.ok(problems.some((p) => p.includes('takeaway')))
})

test('配图文件不存在会被指出', () => {
  const md = good.replace('images/fig1-1.svg', 'images/fig9-9.svg')
  assert.ok(checkStructure(md, 'x.md', 'book').some((p) => p.includes('配图文件不存在')))
})

test('只读部分选项太少会被指出', () => {
  const md = good.replace('(d) 丁。\n', '')
  assert.ok(checkStructure(md, 'x.md', 'book').some((p) => p.includes('只读部分')))
})

test('出现第二组选项会被指出', () => {
  const md = good.replace('## 自检清单', '答案是 (a)。\n\n(a) 又一组。\n\n(b) 又一条。\n\n(c) 再一条。\n\n## 自检清单')
  assert.ok(checkStructure(md, 'x.md', 'book').some((p) => p.includes('组选项')))
})
