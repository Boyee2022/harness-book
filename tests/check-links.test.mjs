import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkRelativeLinks, extractLinks } from '../scripts/check-links.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const linksDir = join(here, 'fixtures/links')

test('指向存在的文件不报问题', () => {
  const { missing } = checkRelativeLinks(linksDir, [join(linksDir, 'good.md')])
  assert.deepEqual(missing, [])
})

test('指向不存在的文件会被指出', () => {
  const { missing } = checkRelativeLinks(linksDir, [join(linksDir, 'bad.md')])
  assert.ok(missing.some((m) => m.includes('nope.md')))
})

test('外部链接只计数不报错，代码块里的链接不算', () => {
  const { missing, external } = checkRelativeLinks(linksDir, [join(linksDir, 'external.md')])
  assert.equal(external, 2)
  assert.deepEqual(missing, [])
})

test('#anchor 只校验同文件内是否有对应标题', () => {
  assert.deepEqual(checkRelativeLinks(linksDir, [join(linksDir, 'anchor.md')]).missing, [])
})

test('extractLinks 抓出文本与地址', () => {
  assert.deepEqual(extractLinks('见[目标](./target.md)。'), [{ text: '目标', href: './target.md' }])
})
