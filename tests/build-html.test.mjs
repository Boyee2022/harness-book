import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseBlocks,
  groupBlocks,
  normalizeMarkers,
  inline,
  parseCitation,
  citationUrl,
  eyebrowOf,
  buildHtml
} from '../scripts/build-html.mjs'

const COMMITS = {
  'obra/superpowers': { sha: '22f0b463e7a5e579904dd6211a520321035526f7', branch: 'main' }
}

const CTX = { commits: COMMITS, sidecar: null, bookDir: 'book', id: 'test' }
const CITE = '`obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:1-33`'

test('parseBlocks 认出标题、段落、列表、代码块、引用与表格', () => {
  const blocks = parseBlocks([
    '## 卡点',
    '',
    '第一段。',
    '',
    '- 一条',
    '- 两条',
    '',
    '> 一句引用',
    '',
    '| 列一 | 列二 |',
    '|---|---|',
    '| a | b |',
    '',
    '```md',
    '第一行',
    '第二行',
    '```'
  ].join('\n'))
  const types = blocks.map((b) => b.type)
  assert.ok(types.includes('h2'))
  assert.ok(types.includes('p'))
  assert.ok(types.includes('ul'))
  assert.ok(types.includes('quote'))
  assert.ok(types.includes('table'))
  assert.ok(types.includes('code'))
})

test('代码块保留语言标识与行数', () => {
  const blocks = parseBlocks('```md\n第一行\n第二行\n```')
  assert.equal(blocks[0].type, 'code')
  assert.equal(blocks[0].lang, 'md')
  assert.equal(blocks[0].lines.length, 2)
})

test('normalizeMarkers 让标记行独占一段', () => {
  const body = '前面\n\n<!-- grid: two -->\n\n内容\n\n<!-- /grid -->\n\n后面'
  const blocks = parseBlocks(normalizeMarkers(body))
  const texts = blocks.filter((b) => b.type === 'p').map((b) => b.text.trim())
  assert.ok(texts.includes('<!-- grid: two -->'))
  assert.ok(texts.includes('<!-- /grid -->'))
})

test('groupBlocks 把成对标记收成容器', () => {
  const body = '<!-- grid: two -->\n\n甲\n\n乙\n\n<!-- /grid -->'
  const blocks = groupBlocks(parseBlocks(normalizeMarkers(body)))
  assert.equal(blocks.length, 1)
  assert.equal(blocks[0].type, 'container')
  assert.equal(blocks[0].name, 'grid')
  assert.equal(blocks[0].arg, 'two')
  assert.equal(blocks[0].blocks.length, 2)
})

test('引证行内代码变成可点的标签，指向该 commit 的原文', () => {
  const out = inline('引证是 ' + CITE + '。', CTX)
  assert.ok(out.includes('class="cite"'))
  assert.ok(out.includes('https://raw.githubusercontent.com/obra/superpowers/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming/SKILL.md'))
  assert.ok(out.includes('obra/superpowers@22f0b46'))
})

test('引证外层的中文括号被标签吸收', () => {
  const out = inline('（' + CITE + '）', CTX)
  assert.ok(!out.includes('（'))
  assert.ok(!out.includes('）'))
})

test('不是引证的行内代码仍然是代码', () => {
  const out = inline('放 `notes/brief.md` 里。', CTX)
  assert.ok(out.includes('<code>notes/brief.md</code>'))
  assert.ok(!out.includes('class="cite"'))
})

test('parseCitation 认格式也拒格式', () => {
  const c = parseCitation('obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:1-33')
  assert.equal(c.repo, 'obra/superpowers')
  assert.equal(c.start, 1)
  assert.equal(c.end, 33)
  assert.equal(parseCitation('普通代码'), null)
})

test('citationUrl 查不到仓库时不编链接', () => {
  const c = parseCitation('nobody/nothing@abcdef0 · a/b.md:1-2')
  assert.equal(citationUrl(c, COMMITS), null)
})

test('eyebrowOf 分三种篇章', () => {
  assert.equal(eyebrowOf({ kind: 'chapter', order: 3, part: '第1部 许愿' }), '第 1 部 · 许愿 · 第 3 篇')
  assert.equal(eyebrowOf({ kind: 'preface', order: 0 }), '序')
  assert.equal(eyebrowOf({ kind: 'appendix', order: 101 }), '附录 A')
})

const MD = [
  '---',
  'kind: chapter',
  'order: 1',
  'part: 第1部 许愿',
  'title: 测试篇',
  'lead: 副标题',
  'takeaway: 带走什么',
  '---',
  '',
  '## 卡点',
  '',
  '第一段。',
  '',
  '**一句能被记住的话。**',
  '',
  '**实验 1-1 ★★** 先盘问，再动手。40 分钟。',
  '',
  '1. 做第一件事。',
  '2. 做第二件事。',
  '',
  '## 自检清单',
  '',
  '- [ ] 甲',
  '- [ ] 乙',
  '',
  '## 思考题',
  '',
  '1. ★★ 一道题。'
].join('\n')

test('buildHtml 出首屏、侧边目录、自检清单与思考题', () => {
  const html = buildHtml(MD, CTX)
  assert.ok(html.includes('<h1>测试篇</h1>'))
  assert.ok(html.includes('副标题'))
  assert.ok(html.includes('id="toc"'))
  assert.ok(html.includes('class="check"'))
  assert.ok(html.includes('class="q-list"'))
  assert.ok(html.includes('class="pull"'))
  assert.ok(html.includes('class="card white"'))
  assert.ok(html.includes('实验 1-1 ★★'))
})

test('buildHtml 里自检清单是可勾选的输入框', () => {
  const html = buildHtml(MD, CTX)
  assert.ok(html.includes('<input type="checkbox">'))
})

test('buildHtml 的产物是完整 html 文档', () => {
  const html = buildHtml(MD, CTX)
  assert.ok(html.startsWith('<!doctype html>'))
  assert.ok(html.trimEnd().endsWith('</html>'))
})
