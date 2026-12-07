import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  collectChapters,
  countCjk,
  extractH2,
  parseFrontMatter,
  splitFences,
  stripInline
} from './lib/md.mjs'

export const SECTIONS = ['卡点', '蓝本怎么解', '落到你的仓库', '你的最小版本', '自检清单', '思考题']
export const MAX_BLOCK_LINES = 30
export const MIN_CHECKLIST_ITEMS = 5
const HALFWIDTH = /[\u4e00-\u9fff][,.:;!?]|[,.:;!?][\u4e00-\u9fff]/g
const BANG = /[!！]/

export function checkChapter(text, file, opts = {}) {
  const problems = []
  const push = (msg) => problems.push(`${file}: ${msg}`)

  const { kind, body } = parseFrontMatter(text)
  const { outside, blocks } = splitFences(body)
  const plain = stripInline(outside.replace(/!\[[^\]]*\]\([^)\s]+\)/g, (m) => ' '.repeat(m.length)))
  const isChapter = kind === 'chapter'
  const isIndex = kind === 'index'

  if (isChapter) {
    const h2 = extractH2(body)
    let last = -1
    for (const section of SECTIONS) {
      const at = h2.indexOf(section)
      if (at === -1) {
        push(`缺少二级标题「## ${section}」`)
      } else if (at < last) {
        push(`二级标题「## ${section}」顺序不对`)
      } else {
        last = at
      }
    }
  }

  for (const [i, block] of blocks.entries()) {
    if (block.lang === '') push(`第 ${i + 1} 个代码块缺少语言标识`)
    if (block.lines.length > MAX_BLOCK_LINES) {
      push(`第 ${i + 1} 个代码块 ${block.lines.length} 行，超过 ${MAX_BLOCK_LINES} 行`)
    }
  }

  if (isChapter && !/!\[[^\]]*\]\([^)\s]+\)/.test(outside)) {
    push('缺少配图（每章至少一张，写成 ![图N-M 说明](路径)）')
  }

  const isAppendix = kind === 'preface' || kind === 'appendix'
  const max = opts.maxCjk ?? (isAppendix ? 6000 : 4000)
  const min = opts.minCjk ?? 0
  if (!isIndex) {
    const n = countCjk(plain)
    if (min > 0 && n < min) push(`正文 ${n} 个中文字，少于 ${min}`)
    if (n > max) push(`正文 ${n} 个中文字，多于 ${max}`)
  }

  const badPunct = new Set()
  for (const m of plain.matchAll(HALFWIDTH)) badPunct.add(m[0].trim())
  for (const ch of badPunct) push(`正文里出现半角标点「${ch}」`)
  if (BANG.test(plain)) push('正文里出现感叹号')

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
