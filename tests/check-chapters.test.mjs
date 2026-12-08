import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkChapter, MAX_CHAPTER_NUMBER } from '../scripts/check-chapters.mjs'
import { collectChapters, stripInline } from '../scripts/lib/md.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const fx = (name) => readFileSync(join(here, 'fixtures/chapters', name), 'utf8')

const base = (body) =>
  ['---', 'kind: chapter', 'order: 1', 'part: 第1部 许愿', '---', '', ...body].join('\n')

const withImage = (body) => base(['![图1-1 示例](fig.svg)', '', ...body])

test('合格章节没有问题', () => {
  assert.deepEqual(checkChapter(fx('ok.md'), 'ok.md'), [])
})

test('不强制段式：缺一段不会报错', () => {
  assert.deepEqual(checkChapter(fx('missing-section.md'), 'missing-section.md'), [])
})

test('不强制段式：只有一个小标题也能通过', () => {
  const text = withImage(['## 卡点', '', '就写了这么一段。'])
  assert.deepEqual(checkChapter(text, 'one-section.md'), [])
})

test('不设字数下限：很短也能通过', () => {
  const text = withImage(['## 卡点', '', '一句话。'])
  assert.deepEqual(checkChapter(text, 'short.md'), [])
})

test('不设字数上限：很长也能通过', () => {
  const text = withImage(['## 卡点', '', '一段话。'.repeat(3000)])
  assert.deepEqual(checkChapter(text, 'long.md'), [])
})

test('超过 30 行的代码块会被指出', () => {
  const problems = checkChapter(fx('long-code-block.md'), 'long-code-block.md')
  assert.ok(problems.some((p) => p.includes('代码块')))
})

test('正文里的半角标点会被指出，代码块里的不会', () => {
  const problems = checkChapter(fx('halfwidth-punct.md'), 'halfwidth-punct.md')
  assert.ok(problems.some((p) => p.includes('半角标点')))
})

test('行内代码与链接里的半角标点不误报', () => {
  assert.deepEqual(checkChapter(fx('inline-code-punct.md'), 'inline-code-punct.md'), [])
})

test('preface 不要求任何结构', () => {
  assert.deepEqual(checkChapter(fx('preface.md'), 'preface.md'), [])
})

test('缺少配图会被指出', () => {
  const problems = checkChapter(base(['## 卡点', '', '一段话。']), 'no-image.md')
  assert.ok(problems.some((p) => p.includes('配图')))
})

test('自检清单不足 5 项会被指出', () => {
  const text = withImage(['## 自检清单', '', '- [ ] 一', '- [ ] 二'])
  const problems = checkChapter(text, 'thin-checklist.md')
  assert.ok(problems.some((p) => p.includes('自检清单')))
})

test('有图有自检清单的章节通过', () => {
  const text = withImage(['## 卡点', '', '一段话。', '', '## 自检清单', '', '- [ ] 一', '- [ ] 二', '- [ ] 三', '- [ ] 四', '- [ ] 五'])
  assert.deepEqual(checkChapter(text, 'full.md'), [])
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
