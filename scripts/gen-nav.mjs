import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, posix, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseFrontMatter } from './lib/md.mjs'

const TOC_START = '<!-- toc:start -->'
const TOC_END = '<!-- toc:end -->'
const STATUS_START = '<!-- status:start -->'
const STATUS_END = '<!-- status:end -->'
const STRIPPED = /\.md$/

export function readManifest(file) {
  const raw = JSON.parse(readFileSync(file, 'utf8'))
  return raw.entries ?? []
}

const hasOrder = (e) => typeof e.order === 'number' && Number.isFinite(e.order)

export function groupOf(entry) {
  if (entry.kind === 'preface') return '序'
  if (entry.kind === 'appendix') return '附录'
  return entry.part || '未分部'
}

function siteLink(entry) {
  return '/' + entry.file.replace(STRIPPED, '')
}

export function labelOf(entry) {
  if (entry.kind === 'chapter') return `${entry.order}. ${entry.title}`
  if (entry.kind === 'appendix') {
    const letter = String.fromCharCode(64 + (entry.order - 100))
    return `附录 ${letter} ${entry.title}`
  }
  return entry.title
}

export function buildNav(entries, opts = {}) {
  const warnings = []
  const usable = []
  for (const e of entries) {
    if (!hasOrder(e) || !e.file) {
      warnings.push(`跳过缺少 order 或 file 的条目：${e.title ?? '(无标题)'}`)
      continue
    }
    usable.push(e)
  }
  usable.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file))

  const groups = []
  const index = new Map()
  for (const e of usable) {
    const key = groupOf(e)
    if (!index.has(key)) {
      const group = { text: key, items: [] }
      index.set(key, group)
      groups.push(group)
    }
    const item = e.status === 'published'
      ? { text: labelOf(e), link: siteLink(e) }
      : { text: `${labelOf(e)}（未发布）` }
    index.get(key).items.push(item)
  }

  const nav = [{ text: '首页', link: '/' }]
  for (const group of groups) {
    const first = group.items.find((i) => i.link)
    if (first) nav.push({ text: group.text, link: first.link })
  }

  return { title: opts.title ?? 'Happy Coding', sidebar: groups, nav, warnings }
}

export function renderReadmeToc(entries) {
  return entries
    .filter((e) => e.status === 'published' && hasOrder(e))
    .sort((a, b) => a.order - b.order)
    .map((e) => `- [${labelOf(e)}](book/${e.file})`)
    .join('\n')
}

export function renderStatusLists(entries) {
  const usable = entries.filter((e) => hasOrder(e)).sort((a, b) => a.order - b.order)
  const published = usable.filter((e) => e.status === 'published')
  const planned = usable.filter((e) => e.status !== 'published')
  const lines = [`已发布（${published.length} / ${usable.length}）`, '']
  for (const e of published) lines.push(`- [${labelOf(e)}](book/${e.file})`)
  if (published.length === 0) lines.push('- 暂无')
  lines.push('', `未发布（${planned.length}）`, '')
  for (const e of planned) lines.push(`- ${labelOf(e)}`)
  if (planned.length === 0) lines.push('- 无')
  return lines.join('\n')
}

export function validateBook(entries, bookDir) {
  const problems = []
  const files = readdirSync(bookDir).filter((f) => f.endsWith('.md') && f !== 'index.md')
  const listed = new Set(entries.map((e) => e.file))
  for (const e of entries) {
    if (!e.file) continue
    const full = join(bookDir, e.file)
    if (e.status === 'published' && !existsSync(full)) {
      problems.push(`清单标为已发布但文件不存在：book/${e.file}`)
      continue
    }
    if (!existsSync(full)) continue
    const fm = parseFrontMatter(readFileSync(full, 'utf8'))
    if (fm.kind !== e.kind) problems.push(`front matter kind 与清单不一致：book/${e.file}`)
    if (fm.title !== e.title) problems.push(`front matter title 与清单不一致：book/${e.file}`)
    if (hasOrder(e) && fm.order !== e.order) problems.push(`front matter order 与清单不一致：book/${e.file}`)
    if (e.part && fm.part !== e.part) problems.push(`front matter part 与清单不一致：book/${e.file}`)
  }
  for (const f of files) {
    if (!listed.has(f)) problems.push(`book/${f} 不在清单里`)
  }
  return problems
}

function replaceBlock(text, start, end, inner) {
  const pattern = new RegExp(`${start}[\\s\\S]*?${end}`)
  if (!pattern.test(text)) return null
  return text.replace(pattern, `${start}\n${inner}\n${end}`)
}

function main() {
  const check = process.argv.includes('--check')
  const entries = readManifest('book/manifest.json')
  const problems = validateBook(entries, 'book')
  if (problems.length > 0) {
    for (const p of problems) console.error(p)
    process.exitCode = 1
    return
  }

  const nav = buildNav(entries)
  for (const w of nav.warnings) console.error(w)
  const manifest = JSON.parse(readFileSync('book/manifest.json', 'utf8'))
  nav.author = manifest.author || ''
  const navText = JSON.stringify(nav, null, 2) + '\n'

  const readmePath = resolve('README.md')
  const readme = readFileSync(readmePath, 'utf8')
  const withToc = replaceBlock(readme, TOC_START, TOC_END, renderReadmeToc(entries))
  const withBoth = withToc === null
    ? null
    : replaceBlock(withToc, STATUS_START, STATUS_END, renderStatusLists(entries))

  if (withBoth === null) {
    console.error('README.md 缺少 <!-- toc:start --> 或 <!-- status:start --> 标记')
    process.exitCode = 1
    return
  }

  if (check) {
    const diffs = []
    const current = existsSync('nav.json') ? readFileSync('nav.json', 'utf8') : ''
    if (current !== navText) diffs.push('nav.json 与清单不一致，请跑 node scripts/gen-nav.mjs')
    if (readme !== withBoth) diffs.push('README.md 的生成块与清单不一致，请跑 node scripts/gen-nav.mjs')
    if (diffs.length > 0) {
      for (const d of diffs) console.error(d)
      process.exitCode = 1
      return
    }
    console.log('gen-nav: 生成物与清单一致')
    return
  }

  writeFileSync('nav.json', navText)
  writeFileSync(readmePath, withBoth)
  console.log(`gen-nav: ${entries.length} 条，${nav.sidebar.length} 个分组`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
