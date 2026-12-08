import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parseRegistry, mergePending, renderRegistry, collectChecklists, renderChecklists } from '../scripts/gen-evidence.mjs'

const HEAD = [
  '# 引用源清单',
  '',
  '| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |',
  '|---|---|---|---|---|---|---|',
  '| obra/superpowers | 22f0b46 | skills/brainstorming/SKILL.md | 1 | 33 | 自述 | 2026-12-07 |',
  ''
].join('\n')

test('parseRegistry 读出登记行', () => {
  const { rows } = parseRegistry(HEAD)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].repo, 'obra/superpowers')
  assert.equal(rows[0].start, 1)
  assert.equal(rows[0].end, 33)
})

test('mergePending 追加新行且不重复', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hb-ev-'))
  const a = join(dir, 'a.md')
  const b = join(dir, 'b.md')
  writeFileSync(a, '| agentsmd/agents.md | d001185 | AGENTS.md | 1 | 20 | 规范 | 2026-12-07 |\n')
  writeFileSync(b, '| agentsmd/agents.md | d001185 | AGENTS.md | 1 | 20 | 规范 | 2026-12-07 |\n')
  const added = mergePending(HEAD, [a, b])
  assert.equal(added.length, 1)
  assert.ok(added[0].includes('agentsmd/agents.md'))
})

test('mergePending 跳过表头与分隔行', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hb-ev-'))
  const a = join(dir, 'a.md')
  writeFileSync(a, '| 仓库 | commit | 路径 | 起 | 止 |\n|---|---|---|---|---|\n')
  assert.equal(mergePending(HEAD, [a]).length, 0)
})

test('renderRegistry 保留全部列', () => {
  const { rows } = parseRegistry(HEAD)
  const text = renderRegistry(rows)
  assert.ok(text.includes('| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |'))
  assert.ok(text.includes('| obra/superpowers | 22f0b46 | skills/brainstorming/SKILL.md | 1 | 33 | 自述 | 2026-12-07 |'))
})

test('collectChecklists 收出各章清单', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hb-book-'))
  mkdirSync(join(dir, 'images'), { recursive: true })
  writeFileSync(join(dir, '01-x.md'), [
    '---',
    'kind: chapter',
    'order: 1',
    'title: 甲章',
    '---',
    '',
    '## 自检清单',
    '',
    '- [ ] 第一条',
    '- [ ] 第二条',
    ''
  ].join('\n'))
  writeFileSync(join(dir, '02-y.md'), [
    '---',
    'kind: chapter',
    'order: 2',
    'title: 乙章',
    '---',
    '',
    '## 正文',
    '',
    '没有清单。',
    ''
  ].join('\n'))
  const groups = collectChecklists(dir)
  assert.equal(groups.length, 1)
  assert.equal(groups[0].title, '甲章')
  assert.equal(groups[0].items.length, 2)
})

test('renderChecklists 出合订本', () => {
  const text = renderChecklists([{ file: '01-x.md', title: '甲章', order: 1, items: ['第一条', '第二条'] }])
  assert.ok(text.includes('kind: appendix'))
  assert.ok(text.includes('order: 105'))
  assert.ok(text.includes('## 甲章'))
  assert.ok(text.includes('- [ ] 第一条'))
})
