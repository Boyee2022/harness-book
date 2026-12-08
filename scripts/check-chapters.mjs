import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  collectChapters,
  parseFrontMatter,
  splitFences,
  stripInline
} from './lib/md.mjs'

export const MAX_BLOCK_LINES = 30
export const MAX_CHAPTER_NUMBER = 26
export const MIN_CHECKLIST_ITEMS = 5
const HALFWIDTH = /[\u4e00-\u9fff][,.:;!?]|[,.:;!?][\u4e00-\u9fff]/g
const BANG = /[!！]/

// 这里只守排版与配图，不守结构与篇幅。
// 段式和字数是写作者的事：spec §6.2 的六段只是建议骨架，检查器不查。
export function checkChapter(text, file) {
  const problems = []
  const push = (msg) => problems.push(`${file}: ${msg}`)

  const { kind, body } = parseFrontMatter(text)
  const { outside, blocks } = splitFences(body)
  const plain = stripInline(outside.replace(/!\[[^\]]*\]\([^)\s]+\)/g, (m) => ' '.repeat(m.length)))
  const isChapter = kind === 'chapter'

  for (const [i, block] of blocks.entries()) {
    if (block.lang === '') push(`第 ${i + 1} 个代码块缺少语言标识`)
    if (block.lines.length > MAX_BLOCK_LINES) {
      push(`第 ${i + 1} 个代码块 ${block.lines.length} 行，超过 ${MAX_BLOCK_LINES} 行`)
    }
  }

  if (isChapter && !/!\[[^\]]*\]\([^)\s]+\)/.test(outside)) {
    push('缺少配图（每章至少一张，写成 ![图N-M 说明](路径)）')
  }

  // VitePress 会把 md 渲染成 Vue 模板：正文里裸露的 <xxx 会被当成 HTML 标签，构建直接失败。
  // 代码块、行内代码、HTML 注释里的尖括号不算。
  const bare = outside
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/`[^`\n]*`/g, '')
    .split(/\r?\n/)
  for (const line of bare) {
    const m = line.match(/<\/?[A-Za-z][A-Za-z0-9-]*/)
    if (m) push('正文里出现裸露的尖括号「' + m[0] + '」，Vue 会当成标签导致站点构建失败；用行内代码包起来')
  }

  const badPunct = new Set()
  for (const m of plain.matchAll(HALFWIDTH)) badPunct.add(m[0].trim())
  for (const ch of badPunct) push(`正文里出现半角标点「${ch}」`)
  if (BANG.test(plain)) push('正文里出现感叹号')

  if (isChapter) {
    for (const m of plain.matchAll(/第\s*(\d+)\s*篇/g)) {
      const n = Number(m[1])
      if (n < 1 || n > MAX_CHAPTER_NUMBER) push('正文里提到第 ' + n + ' 篇，但全书只有 ' + MAX_CHAPTER_NUMBER + ' 篇')
    }
  }

  if (isChapter) {
    const at = body.indexOf('## 自检清单')
    if (at !== -1) {
      const items = body
        .slice(at)
        .split(/\r?\n/)
        .slice(1)
        .filter((line) => /^\s*- \[ \]/.test(line)).length
      if (items < MIN_CHECKLIST_ITEMS) {
        push(`自检清单只有 ${items} 项，少于 ${MIN_CHECKLIST_ITEMS} 项`)
      }
    }
  }

  return problems
}

function main() {
  const dir = process.argv[2] ?? 'book'
  const files = collectChapters(dir)
  const all = files.flatMap((f) => checkChapter(readFileSync(f, 'utf8'), relative(process.cwd(), f)))
  for (const problem of all) console.error(problem)
  if (all.length > 0) process.exitCode = 1
  else console.log(`check-chapters: ${files.length} 个文件通过`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
