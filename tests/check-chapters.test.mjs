import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkChapter } from '../scripts/check-chapters.mjs'
import { collectChapters, stripInline } from '../scripts/lib/md.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const fx = (name) => readFileSync(join(here, 'fixtures/chapters', name), 'utf8')

test('合格章节没有问题', () => {
  assert.deepEqual(checkChapter(fx('ok.md'), 'ok.md', { minCjk: 50 }), [])
})

test('默认不设字数下限，结构合格就通过', () => {
  assert.deepEqual(checkChapter(fx('ok.md'), 'ok.md'), [])
})

test('缺一段会被指出', () => {
  const problems = checkChapter(fx('missing-section.md'), 'missing-section.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('你的最小版本')))
})

test('超过 30 行的代码块会被指出', () => {
  const problems = checkChapter(fx('long-code-block.md'), 'long-code-block.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('代码块')))
})

test('正文里的半角标点会被指出，代码块里的不会', () => {
  const problems = checkChapter(fx('halfwidth-punct.md'), 'halfwidth-punct.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('半角标点')))
})

test('行内代码与链接里的半角标点不误报', () => {
  assert.deepEqual(checkChapter(fx('inline-code-punct.md'), 'inline-code-punct.md', { minCjk: 50 }), [])
})

test('preface 不要求五段结构', () => {
  assert.deepEqual(checkChapter(fx('preface.md'), 'preface.md', { minCjk: 50 }), [])
})

test('collectChapters 只收 .md 且按字典序', () => {
  const files = collectChapters(join(here, 'fixtures/chapters'))
  assert.ok(files.every((f) => f.endsWith('.md')))
  assert.deepEqual(files, [...files].sort())
})

test('stripInline 把行内代码换成等长空格', () => {
  const s = '写成 `kind: chapter` 就行'
  assert.equal(stripInline(s).length, s.length)
  assert.ok(!stripInline(s).includes(':'))
})

const base = (body) =>
  ['---', 'kind: chapter', 'order: 1', 'part: 第1部 许愿', '---', '', ...body].join('\n')

const sections = (extra = '') => [
  '## 卡点', '', '一段话。', '',
  '## 蓝本怎么解', '', '一段话。', '',
  '## 落到你的仓库', '', '一段话。', '',
  '## 你的最小版本', '', '一段话。', '',
  '## 自检清单', '', '- [ ] 一', '- [ ] 二', '- [ ] 三', '- [ ] 四', '- [ ] 五', '',
  '## 思考题', '', '1. ★ 一道题。', extra
]

test('缺少配图会被指出', () => {
  const problems = checkChapter(base(sections()), 'no-image.md')
  assert.ok(problems.some((p) => p.includes('配图')))
})

test('缺少思考题会被指出', () => {
  const text = base(sections()).replace(/## 思考题[\s\S]*$/, '')
  const problems = checkChapter(text, 'no-question.md')
  assert.ok(problems.some((p) => p.includes('思考题')))
})

test('有图有思考题、六段齐的章节通过', () => {
  const text = base(['![图1-1 示例](fig.svg)', '', ...sections()])
  assert.deepEqual(checkChapter(text, 'full.md'), [])
})
