import { existsSync, readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { collectChapters, parseFrontMatter, splitFences } from './lib/md.mjs'

const EXPERIMENT = /\*\*\s*实验\s*\d+-\d+[^*]*\*\*/
const OPTION = /^\(([a-f])\)\s/
const FIGURE = /!\[([^\]]*)\]\(([^)\s]+)\)/g

export function checkStructure(text, file, bookDir) {
  const problems = []
  const fm = parseFrontMatter(text)
  const { outside } = splitFences(fm.body)
  const push = (m) => problems.push(file + ': ' + m)

  if (fm.kind === 'chapter') {
    if (!fm.fields.lead) push('front matter 缺 lead（首屏副标题）')
    if (!fm.fields.takeaway) push('front matter 缺 takeaway（首屏底部那行）')
  }

  const h2 = [...outside.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim())
  if (fm.kind === 'chapter' && h2.length < 4) push('只有 ' + h2.length + ' 个二级标题，一篇至少要有卡点、怎么解、落到仓库、最小版本四段')

  const figures = [...outside.matchAll(FIGURE)]
  if (fm.kind === 'chapter' && figures.length < 1) push('没有配图')
  for (const f of figures) {
    if (!existsSync(bookDir + '/' + f[2])) push('配图文件不存在：' + f[2])
    if (!/^图\d+-\d+/.test(f[1])) push('配图说明要以「图N-M」开头：' + f[1])
  }
  if (figures.length > 1) {
    const nums = figures.map((f) => (f[1].match(/图(\d+)-(\d+)/) || []).slice(1, 3).join('-'))
    if (new Set(nums).size !== nums.length) push('同一篇里出现了重复的图号')
  }

  if (fm.kind === 'chapter' && !EXPERIMENT.test(outside)) push('没有带星级的实验')

  const paragraphs = outside.split(/\r?\n\s*\r?\n/)
  const hasCounter = paragraphs.some((p) => /^\s*>\s*\*\*反例\*\*/.test(p))
  if (fm.kind === 'chapter' && !hasCounter) push('没有反例框（> **反例**：…）')

  const hasPull = paragraphs.some((p) => /^\s*\*\*[^*\n]+\*\*\s*$/.test(p))
  if (fm.kind === 'chapter' && !hasPull) push('没有记忆锚（整段粗体一句）')

  const optionRuns = []
  let run = []
  for (const p of paragraphs.map((x) => x.trim())) {
    if (OPTION.test(p)) { run.push(p); continue }
    if (run.length) { optionRuns.push(run); run = [] }
  }
  if (run.length) optionRuns.push(run)
  const bigRuns = optionRuns.filter((r) => r.length >= 3)
  if (fm.kind === 'chapter') {
    const first = optionRuns[0]
    if (!first || first.length < 4) push('只读部分的选项少于 4 条')
    else if (!/^\(a\)/.test(first[0])) push('只读部分的第一组选项没有从 (a) 开始')
    if (bigRuns.length > 1) push('只读部分出现了 ' + bigRuns.length + ' 组选项，答案段要用全角括号「（a）」')
  }

  const at = outside.indexOf('## 思考题')
  if (fm.kind === 'chapter' && at !== -1) {
    const items = outside.slice(at).split(/\r?\n/).filter((l) => /^\s*\d+\.\s/.test(l))
    if (items.length < 2) push('思考题少于 2 条')
  }
  const qAt = outside.indexOf('## 自检清单')
  if (fm.kind === 'chapter' && qAt === -1) push('没有自检清单')

  return problems
}

function main() {
  const dir = process.argv[2] ?? 'book'
  const files = collectChapters(dir)
  const all = files.flatMap((f) => checkStructure(readFileSync(f, 'utf8'), relative(process.cwd(), f), dir))
  for (const p of all) console.error(p)
  if (all.length > 0) {
    console.error('check-structure: ' + all.length + ' 处问题')
    process.exitCode = 1
    return
  }
  console.log('check-structure: ' + files.length + ' 个文件通过')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
