import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildNav,
  readManifest,
  renderReadmeToc,
  renderStatusLists,
  validateBook
} from '../scripts/gen-nav.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const navDir = join(here, 'fixtures/nav')
const entries = readManifest(join(navDir, 'manifest.json'))

test('条目按 order 升序进 sidebar', () => {
  const { sidebar } = buildNav(entries)
  const flat = sidebar.flatMap((g) => g.items)
  assert.ok(flat[0].text.startsWith('1.'))
  assert.ok(flat[1].text.startsWith('2.'))
})

test('未发布条目保留标题并带（未发布），但没有 link', () => {
  const { sidebar } = buildNav(entries)
  const item = sidebar.flatMap((g) => g.items).find((i) => i.text.includes('上下文是一笔预算'))
  assert.ok(item)
  assert.ok(item.text.includes('（未发布）'))
  assert.equal(item.link, undefined)
})

test('缺 order 的条目被跳过，且进 warnings', () => {
  const { sidebar, warnings } = buildNav(entries)
  assert.ok(warnings.some((w) => w.includes('没有 order')))
  assert.ok(!sidebar.flatMap((g) => g.items).some((i) => i.text.includes('没有 order')))
})

test('renderReadmeToc 只含已发布条目，链接形如 book/01-a.md', () => {
  const toc = renderReadmeToc(entries)
  assert.equal(toc, '- [1. 许愿的三分钟](book/01-a.md)\n- [附录 A 术语表](book/appendix-a.md)')
})

test('renderStatusLists 同时给出已发布与未发布两张清单', () => {
  const text = renderStatusLists(entries)
  assert.ok(text.includes('已发布（2 / 3）'))
  assert.ok(text.includes('未发布（1）'))
})

test('kind: appendix 的条目归到附录分组', () => {
  const { sidebar } = buildNav(entries)
  const appendix = sidebar.find((g) => g.text === '附录')
  assert.ok(appendix)
  assert.ok(appendix.items.some((i) => i.text.includes('术语表')))
})

test('published 但文件缺失会被 validateBook 指出', () => {
  const problems = validateBook(
    [{ order: 3, file: '03-missing.md', kind: 'chapter', part: '第1部 许愿', title: '缺文件', status: 'published' }],
    join(navDir, 'book')
  )
  assert.ok(problems.some((p) => p.includes('文件不存在')))
})

test('book/ 下有 .md 不在清单会被 validateBook 指出', () => {
  const problems = validateBook(entries, join(navDir, 'book'))
  assert.ok(problems.some((p) => p.includes('stray.md')))
})
