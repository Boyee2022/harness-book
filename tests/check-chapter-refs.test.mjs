import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkChapter, MAX_CHAPTER_NUMBER } from '../scripts/check-chapters.mjs'

const wrap = (body) => [
  '---',
  'kind: chapter',
  'order: 1',
  'title: 甲',
  '---',
  '',
  '## 卡点',
  '',
  body,
  '',
  '![图1-1 说明](images/fig1-1.svg)'
].join('\n')

test('正文里提到不存在的篇号会被指出', () => {
  const problems = checkChapter(wrap('这个问题第 ' + (MAX_CHAPTER_NUMBER + 1) + ' 篇讲过。'), 'x.md')
  assert.ok(problems.some((p) => p.includes('篇')))
})

test('提到真实篇号不算问题', () => {
  assert.deepEqual(checkChapter(wrap('这个问题第 2 篇讲过，第 26 篇也提过。'), 'x.md'), [])
})
