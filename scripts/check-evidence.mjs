import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { collectChapters } from './lib/md.mjs'

export const SOURCES = [
  'obra/superpowers',
  'anthropics/claude-code',
  'github/spec-kit',
  'bmad-code-org/BMAD-METHOD',
  'agentsmd/agents.md',
  'humanlayer/humanlayer',
  'deepseek-ai/deepseek-harness',
  // 官网文章没有 commit，用内容哈希当版本号；快照存在 evidence/anthropic/。
  'anthropic/engineering'
]

export const MAX_CITED_LINES = 40
const COMMIT = /^[0-9a-f]{7,40}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const CITATION = /([A-Za-z0-9._-]+\/[A-Za-z0-9._-]+)@([0-9a-f]{7,40})\s*·\s*([^\s:]+):(\d+)-(\d+)/g

export function parseEvidence(md) {
  const rows = []
  for (const line of md.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells.length < 7) continue
    if (cells[0] === '仓库' || /^-+$/.test(cells[0])) continue
    rows.push({
      repo: cells[0],
      commit: cells[1],
      path: cells[2],
      start: Number.parseInt(cells[3], 10),
      end: Number.parseInt(cells[4], 10),
      why: cells[5],
      checkedAt: cells[6]
    })
  }
  return rows
}

export function checkEvidence(entries, opts = {}) {
  const maxLines = opts.maxLines ?? MAX_CITED_LINES
  const problems = []
  for (const e of entries) {
    const label = `${e.repo}@${e.commit} · ${e.path}:${e.start}-${e.end}`
    if (!COMMIT.test(e.commit)) problems.push(`${label}: commit 不是 7 到 40 位小写十六进制`)
    if (!SOURCES.includes(e.repo)) problems.push(`${label}: 仓库不在白名单里`)
    if (!Number.isInteger(e.start) || !Number.isInteger(e.end) || e.start < 1 || e.end < e.start) {
      problems.push(`${label}: 起止不合法`)
    }
    if (Number.isInteger(e.start) && Number.isInteger(e.end) && e.end - e.start + 1 > maxLines) {
      problems.push(`${label}: 区间 ${e.end - e.start + 1} 行，超过 ${maxLines} 行`)
    }
    if (!DATE.test(e.checkedAt)) problems.push(`${label}: 核对日期不是 YYYY-MM-DD`)
  }
  return problems
}

export function extractCitations(text) {
  return [...text.matchAll(CITATION)].map((m) => ({
    repo: m[1],
    commit: m[2],
    path: m[3],
    start: Number.parseInt(m[4], 10),
    end: Number.parseInt(m[5], 10)
  }))
}

export function checkCitationsRegistered(citations, entries) {
  const problems = []
  for (const c of citations) {
    const hit = entries.some(
      (e) =>
        e.repo === c.repo &&
        (e.commit.startsWith(c.commit) || c.commit.startsWith(e.commit)) &&
        e.path === c.path &&
        e.start <= c.start &&
        c.end <= e.end
    )
    if (!hit) {
      problems.push(`未登记：${c.repo}@${c.commit} · ${c.path}:${c.start}-${c.end}`)
    }
  }
  return problems
}

function main() {
  const entries = parseEvidence(readFileSync('evidence/sources.md', 'utf8'))
  const problems = checkEvidence(entries)
  for (const file of collectChapters('book')) {
    const citations = extractCitations(readFileSync(file, 'utf8'))
    for (const problem of checkCitationsRegistered(citations, entries)) {
      problems.push(`${relative(process.cwd(), file)}: ${problem}`)
    }
  }
  for (const problem of problems) console.error(problem)
  if (problems.length > 0) process.exitCode = 1
  else console.log(`check-evidence: ${entries.length} 条登记通过`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
