import { existsSync, readFileSync } from 'node:fs'
import { join, basename } from 'node:path'
import { pathToFileURL } from 'node:url'

export const CLONE_DIR = process.env.HB_BLUEPRINTS || '/tmp/hb-blueprints'

// 官网文章没有 git 仓库，快照存在 evidence/anthropic/，按内容哈希当版本号。
const SNAPSHOT_REPOS = { 'anthropic/engineering': 'evidence/anthropic' }

export function repoClone(repo) {
  if (SNAPSHOT_REPOS[repo]) return SNAPSHOT_REPOS[repo]
  return join(CLONE_DIR, basename(repo))
}

export function verifyRow(row) {
  const root = repoClone(row.repo)
  const file = join(root, row.path)
  if (!existsSync(root)) return { ok: false, reason: '仓库未克隆：' + root }
  if (!existsSync(file)) return { ok: false, reason: '文件不存在：' + row.path }
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  if (row.end > lines.length) {
    return { ok: false, reason: '行区间越界：文件只有 ' + lines.length + ' 行，引到 ' + row.end }
  }
  if (row.end - row.start + 1 > 40) {
    return { ok: false, reason: '超过 40 行：' + (row.end - row.start + 1) }
  }
  const body = lines.slice(row.start - 1, row.end).join('\n')
  if (!body.trim()) return { ok: false, reason: '区间内容为空' }
  return { ok: true, head: lines[row.start - 1].trim().slice(0, 120), total: lines.length }
}

function main() {
  const text = readFileSync('evidence/sources.md', 'utf8')
  const rows = []
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) continue
    const c = line.split('|').slice(1, -1).map((x) => x.trim())
    if (c.length < 5) continue
    if (c[0] === '仓库' || /^-+$/.test(c[0])) continue
    rows.push({ repo: c[0], commit: c[1], path: c[2], start: Number(c[3]), end: Number(c[4]), why: c[5] })
  }
  const bad = []
  for (const row of rows) {
    const v = verifyRow(row)
    if (!v.ok) bad.push(row.repo + ' · ' + row.path + ':' + row.start + '-' + row.end + ' —— ' + v.reason)
  }
  for (const b of bad) console.error(b)
  if (bad.length > 0) {
    console.error('verify-citations: ' + bad.length + ' / ' + rows.length + ' 条引证对不上')
    process.exitCode = 1
    return
  }
  console.log('verify-citations: ' + rows.length + ' 条引证全部对得上本地克隆')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
