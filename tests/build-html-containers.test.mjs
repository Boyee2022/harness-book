import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseBlocks,
  groupBlocks,
  normalizeMarkers
} from '../scripts/build-html.mjs'

// 容器边界的三种踩坑方式，都是真出过问题的：
// 1 闭合标记紧跟内容行 -> 被并进上一段，容器一路吞到文末
// 2 闭合标记后面挂脚注 -> 同样被并进去
// 3 行内代码以单反引号开头 -> 被误判成代码围栏

test('闭合标记紧跟内容行时，容器不会吞到文末', () => {
  const md = [
    '<!-- steps -->',
    '',
    '第一步｜做一件事',
    '',
    '第二步｜做另一件事',
    '<!-- /steps -->',
    '',
    '容器外面的第一段。',
    '',
    '容器外面的第二段。'
  ].join('\n')
  const blocks = groupBlocks(parseBlocks(normalizeMarkers(md)))
  const container = blocks.find((b) => b.type === 'container')
  assert.ok(container, '应该有一个 steps 容器')
  assert.equal(container.name, 'steps')
  assert.equal(container.blocks.length, 2, '容器内部只有两步，不该吞掉后面的段落')
  const after = blocks.slice(blocks.indexOf(container) + 1).filter((b) => b.type === 'p')
  assert.equal(after.length, 2, '容器后面还有两段')
  assert.match(after[0].text, /容器外面的第一段/)
})

test('闭合标记后面挂脚注时，容器边界仍然正确', () => {
  const md = [
    '<!-- timeline -->',
    '',
    '连不上｜harness 仍然启动｜不是你的代码坏了[^1]',
    '',
    '重连十次还不行｜工具被移除，重连停止',
    '',
    '<!-- /timeline -->[^1]'
  ].join('\n')
  const blocks = groupBlocks(parseBlocks(normalizeMarkers(md)))
  const container = blocks.find((b) => b.type === 'container')
  assert.ok(container, '应该有一个 timeline 容器')
  assert.equal(container.name, 'timeline')
  assert.equal(container.blocks.length, 2, '容器内部只有两行')
})

test('单反引号开头的行内代码不会被当成代码围栏', () => {
  const md = [
    '<!-- compare: 甲 | 乙 -->',
    '',
    '`throw new Error(1)`',
    '',
    '结果里只剩这段文字。',
    '',
    '<!-- side -->',
    '`throw new FsError(2)`',
    '',
    '结果里保住 error.name。',
    '',
    '<!-- /compare -->',
    '',
    '容器外面的一段。'
  ].join('\n')
  const blocks = groupBlocks(parseBlocks(normalizeMarkers(md)))
  const container = blocks.find((b) => b.type === 'container')
  assert.ok(container, '应该有一个 compare 容器')
  assert.equal(container.name, 'compare')
  assert.ok(container.blocks.length <= 6, 'compare 内部不该吞到文末，实际 ' + container.blocks.length)
  const after = blocks.slice(blocks.indexOf(container) + 1).filter((b) => b.type === 'p')
  assert.ok(after.length >= 1, '容器后面还有段落')
  assert.match(after[after.length - 1].text, /容器外面的一段/)
})

test('标记行前后补了空行', () => {
  const out = normalizeMarkers('内容行\n<!-- /steps -->\n后面一行')
  const lines = out.split('\n')
  const at = lines.indexOf('<!-- /steps -->')
  assert.ok(at > 0 && lines[at - 1].trim() === '', '标记前要有空行')
  assert.ok(lines[at + 1].trim() === '', '标记后要有空行')
})
