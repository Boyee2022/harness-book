import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { collectChapters, splitFences } from './lib/md.mjs'

export function parseRegistry(text) {
  const lines = text.split(/\r?\n/)
  const head = []
  const rows = []
  for (const line of lines) {
    if (!line.trim().startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells.length < 5) continue
    if (cells[0] === '仓库' || /^-+$/.test(cells[0])) continue
    rows.push({ repo: cells[0], commit: cells[1], path: cells[2], start: Number(cells[3]), end: Number(cells[4]), why: cells[5] ?? '', date: cells[6] ?? '' })
  }
  return { rows }
}

export function mergePending(text, pendingFiles) {
  const seen = new Set(text.split(/\r?\n/).filter((l) => l.trim().startsWith('|')).map((l) => l.trim()))
  const added = []
  for (const file of pendingFiles) {
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const t = line.trim()
      if (!t.startsWith('|')) continue
      const cells = t.split('|').slice(1, -1).map((c) => c.trim())
      if (cells.length < 5) continue
      if (cells[0] === '仓库' || /^-+$/.test(cells[0])) continue
      if (seen.has(t)) continue
      seen.add(t)
      added.push(t)
    }
  }
  return added
}

export function renderRegistry(rows) {
  const out = []
  out.push('# 引用源清单')
  out.push('')
  out.push('每条引证登记成一行，键是（仓库、commit、路径、起、止）。正文里引的行区间必须落在这里某一条之内，否则检查器会失败。')
  out.push('')
  out.push('| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |')
  out.push('|---|---|---|---|---|---|---|')
  for (const r of rows) {
    out.push('| ' + [r.repo, r.commit, r.path, r.start, r.end, r.why, r.date].join(' | ') + ' |')
  }
  out.push('')
  return out.join('\n')
}

export function citationUsage(dir) {
  const files = collectChapters(dir)
  const usage = new Map()
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
    let order = 0
    let title = ''
    if (fm) {
      const o = fm[1].match(/^order:\s*(\d+)$/m)
      const t = fm[1].match(/^title:\s*(.+)$/m)
      if (o) order = Number(o[1])
      if (t) title = t[1].trim()
    }
    const kind = fm ? (fm[1].match(/^kind:\s*(\w+)$/m) || [])[1] : ''
    if (kind === 'appendix') continue
    const label = order ? order + ' ' + title : title
    for (const m of text.matchAll(/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@([0-9a-f]{7}) · ([^\s`]+):(\d+)-(\d+)/g)) {
      const key = m[1] + '@' + m[2] + ' · ' + m[3] + ':' + m[4] + '-' + m[5]
      if (!usage.has(key)) usage.set(key, [])
      if (!usage.get(key).includes(label)) usage.get(key).push(label)
    }
  }
  return usage
}

export function escapeCell(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function renderAppendixB(rows, usage, author) {
  const out = []
  out.push('---')
  out.push('kind: appendix')
  out.push('order: 102')
  out.push('part: 附录')
  out.push('title: 引用源清单')
  if (author) out.push('author: ' + author)
  out.push('generated: true')
  out.push('---')
  out.push('')
  out.push('这本书只引七个公开仓库，全部绑 commit。每一行是一处引证：仓库、commit、路径、行区间、用在哪几篇、为什么引它、什么时候核对的。')
  out.push('')
  out.push('核对方式：把 commit 换成全长，用 `raw.githubusercontent.com/<仓库>/<全长>/<路径>` 打开，核对那几行是不是正文说的那件事。七个仓库的全长 commit 在 `evidence/commits.json`。')
  out.push('')
  out.push('| 仓库 | commit | 路径 | 行区间 | 用在 | 为什么引 | 核对日期 |')
  out.push('|---|---|---|---|---|---|---|')
  for (const r of rows) {
    const key = r.repo + '@' + r.commit + ' · ' + r.path + ':' + r.start + '-' + r.end
    const used = usage.get(key)
    out.push('| ' + [r.repo, r.commit, '`' + r.path + '`', r.start + '-' + r.end, used ? used.join('、') : '—', escapeCell(r.why), r.date].join(' | ') + ' |')
  }
  out.push('')
  return out.join('\n')
}

export function collectChecklists(dir) {
  const files = collectChapters(dir)
  const out = []
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const at = text.indexOf('## 自检清单')
    if (at === -1) continue
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
    let title = ''
    let order = 0
    if (fm) {
      const t = fm[1].match(/^title:\s*(.+)$/m)
      const o = fm[1].match(/^order:\s*(\d+)$/m)
      if (t) title = t[1].trim()
      if (o) order = Number(o[1])
    }
    const items = text
      .slice(at)
      .split(/\r?\n/)
      .slice(1)
      .filter((line) => /^\s*- \[ \]/.test(line))
      .map((line) => line.replace(/^\s*- \[ \]\s*/, '').trim())
    if (items.length === 0) continue
    out.push({ file, title, order, items })
  }
  return out.sort((a, b) => a.order - b.order)
}

export function renderChecklists(groups, author) {
  const out = []
  out.push('---')
  out.push('kind: appendix')
  out.push('order: 105')
  out.push('part: 附录')
  out.push('title: 自查表总汇')
  if (author) out.push('author: ' + author)
  out.push('generated: true')
  out.push('---')
  out.push('')
  out.push('这张表由脚本从各章的自检清单小节汇总而成，不要手改。各章的清单才是源，这里是合订本。')
  out.push('')
  for (const g of groups) {
    out.push('## ' + (g.title || g.file))
    out.push('')
    for (const item of g.items) out.push('- [ ] ' + item)
    out.push('')
  }
  return out.join('\n')
}

function main() {
  const check = process.argv.includes('--check')
  const pendingDir = 'evidence/pending'
  const registryPath = 'evidence/sources.md'
  const registry = readFileSync(registryPath, 'utf8')
  const pendingFiles = existsSync(pendingDir)
    ? readdirSync(pendingDir).filter((f) => f.endsWith('.md')).map((f) => join(pendingDir, f))
    : []
  const added = mergePending(registry, pendingFiles)
  const { rows } = parseRegistry(registry)
  const merged = rows.concat(added.map((line) => {
    const c = line.split('|').slice(1, -1).map((x) => x.trim())
    return { repo: c[0], commit: c[1], path: c[2], start: Number(c[3]), end: Number(c[4]), why: c[5] ?? '', date: c[6] ?? '' }
  }))
  if (check) {
    if (added.length > 0) {
      console.error('evidence: 有 ' + added.length + ' 条待登记引证未合并，请跑 node scripts/gen-evidence.mjs')
      process.exitCode = 1
      return
    }
    console.log('evidence: 登记表与待登记文件一致')
    return
  }
  writeFileSync(registryPath, renderRegistry(merged))
  console.log('evidence: 合并 ' + added.length + ' 条，共 ' + merged.length + ' 条')

  const usage = citationUsage('book')
  const manifest = JSON.parse(readFileSync('book/manifest.json', 'utf8'))
  const author = manifest.author || ''
  writeFileSync('book/appendix-b-sources.md', renderAppendixB(merged, usage, author))
  console.log('evidence: 附录 B 已按 ' + merged.length + ' 条重写')

  const groups = collectChecklists('book')
  const chapters = (manifest.entries || []).filter((e) => e.kind === 'chapter')
  if (groups.length >= chapters.length) {
    writeFileSync('book/appendix-e-checklists.md', renderChecklists(groups, author))
    console.log('evidence: 自查表总汇 ' + groups.length + ' 章')
  } else {
    console.log('evidence: 自查表总汇暂不生成（已有 ' + groups.length + ' / ' + chapters.length + ' 章）')
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
