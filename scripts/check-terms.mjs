import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { collectChapters, parseFrontMatter, splitFences, stripInline } from './lib/md.mjs'

export const MAX_GLOSSARY_ENTRIES = 40

export function parseGlossary(md) {
  const rows = []
  for (const line of md.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells.length < 4) continue
    if (cells[0] === '中文' || /^-+$/.test(cells[0])) continue
    rows.push({
      zh: cells[0],
      en: cells[1],
      bilingual: cells[2] === '是',
      note: cells[3]
    })
  }
  return rows
}

export function checkTerms(text, glossary) {
  const problems = []
  const plain = stripInline(splitFences(text).outside)
  for (const term of glossary) {
    if (!term.bilingual || !term.en) continue
    const i = plain.indexOf(term.en)
    if (i === -1) continue
    const before = plain.slice(i - term.zh.length - 1, i)
    if (before !== `${term.zh}（`) {
      problems.push(`术语「${term.zh}」首次出现要写成 ${term.zh}（${term.en}）`)
    }
  }
  return problems
}

export function checkGlossarySize(entries) {
  if (entries.length <= MAX_GLOSSARY_ENTRIES) return []
  return [`术语表 ${entries.length} 条，超过上限 ${MAX_GLOSSARY_ENTRIES} 条`]
}

function main() {
  const dir = process.argv[2] ?? 'book'
  const glossaryPath = resolve('book/appendix-a-glossary.md')
  const glossary = parseGlossary(readFileSync(glossaryPath, 'utf8'))
  const problems = checkGlossarySize(glossary)
  const files = collectChapters(dir).filter((f) => {
    if (resolve(f) === glossaryPath) return false
    const fm = parseFrontMatter(readFileSync(f, 'utf8'))
    return fm.fields?.generated !== 'true'
  })
  for (const file of files) {
    const label = relative(process.cwd(), file)
    for (const problem of checkTerms(readFileSync(file, 'utf8'), glossary)) {
      problems.push(`${label}: ${problem}`)
    }
  }
  for (const problem of problems) console.error(problem)
  if (problems.length > 0) process.exitCode = 1
  else console.log(`check-terms: ${glossary.length} 条术语，${files.length} 个文件通过`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
