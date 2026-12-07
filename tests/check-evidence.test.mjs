import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  checkCitationsRegistered,
  checkEvidence,
  extractCitations,
  parseEvidence
} from '../scripts/check-evidence.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const fx = (name) => readFileSync(join(here, 'fixtures/evidence', name), 'utf8')

test('合法条目返回空问题列表', () => {
  assert.deepEqual(checkEvidence(parseEvidence(fx('ok.md'))), [])
})

test('commit 格式不对', () => {
  assert.ok(checkEvidence(parseEvidence(fx('bad-format.md'))).some((p) => p.includes('commit')))
})

test('区间超过 40 行', () => {
  assert.ok(checkEvidence(parseEvidence(fx('too-long.md'))).some((p) => p.includes('40')))
})

test('仓库不在白名单', () => {
  assert.ok(checkEvidence(parseEvidence(fx('bad-repo.md'))).some((p) => p.includes('仓库')))
})

test('正文引证落在已登记区间内则通过', () => {
  assert.deepEqual(
    checkCitationsRegistered(extractCitations(fx('book-with-citation.md')), parseEvidence(fx('ok.md'))),
    []
  )
})

test('正文引证未登记会被指出', () => {
  const problems = checkCitationsRegistered(
    extractCitations(fx('book-with-unknown-citation.md')),
    parseEvidence(fx('ok.md'))
  )
  assert.ok(problems.length > 0)
})

test('路径相同但区间越界会被指出', () => {
  const problems = checkCitationsRegistered(
    extractCitations(fx('book-with-out-of-range.md')),
    parseEvidence(fx('ok.md'))
  )
  assert.ok(problems.length > 0)
})
