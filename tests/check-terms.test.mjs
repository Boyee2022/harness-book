import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkGlossarySize, checkTerms, parseGlossary } from '../scripts/check-terms.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const fx = (name) => readFileSync(join(here, 'fixtures/terms', name), 'utf8')
const GLOSSARY = parseGlossary(fx('glossary.md'))

test('解析术语表表格', () => {
  const entries = parseGlossary(fx('glossary.md'))
  assert.equal(entries.length, 2)
  assert.deepEqual(entries[0], {
    zh: '子代理',
    en: 'subagent',
    bilingual: true,
    note: '一次派出去、带着自己上下文的独立执行者'
  })
})

test('首次出现写成 中文（english） 通过', () => {
  assert.deepEqual(checkTerms(fx('good-chapter.md'), GLOSSARY), [])
})

test('只写英文不写中文会被指出', () => {
  const problems = checkTerms(fx('bad-chapter.md'), GLOSSARY)
  assert.ok(problems.some((p) => p.includes('subagent')))
})

test('双写标否的术语不检查', () => {
  assert.deepEqual(checkTerms('先 git commit 一次。', [
    { zh: '提交', en: 'commit', bilingual: false, note: '' }
  ]), [])
})

test('引证串与行内代码里的英文不误报', () => {
  const text = '见 `superpowers@a1b2c3d · skills/brainstorming/SKILL.md:1-20`，以及技能（skill）的定义。'
  assert.deepEqual(checkTerms(text, [
    { zh: '技能', en: 'skill', bilingual: true, note: '' }
  ]), [])
})

test('术语表超过 40 条会被指出', () => {
  assert.ok(checkGlossarySize(new Array(41).fill({})).length > 0)
})
