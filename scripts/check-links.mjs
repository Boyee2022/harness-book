import { existsSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { collectChapters, splitFences } from './lib/md.mjs'

export function extractLinks(md) {
  const { outside } = splitFences(md)
  return [...outside.matchAll(/\[([^\]]*)\]\(([^)\s]+)\)/g)].map((m) => ({ text: m[1], href: m[2] }))
}

function headingsOf(md) {
  return new Set([...md.matchAll(/^#{1,6} (.+)$/gm)].map((m) => m[1].trim()))
}

export function checkRelativeLinks(root, files) {
  const missing = []
  let external = 0
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const label = relative(root, file)
    for (const { href } of extractLinks(text)) {
      if (/^https?:\/\//i.test(href)) {
        external += 1
        continue
      }
      if (/^(mailto|tel):/i.test(href)) continue
      const [target, anchor] = href.split('#')
      if (target === '') {
        if (anchor && !headingsOf(text).has(anchor)) missing.push(`${label}: ${href}`)
        continue
      }
      const full = resolve(dirname(file), target)
      if (!existsSync(full)) missing.push(`${label}: ${href}`)
    }
  }
  return { missing, external }
}

function main() {
  const root = resolve('.')
  const files = collectChapters('book')
  const { missing, external } = checkRelativeLinks(root, files)
  for (const m of missing) console.error(`站内链接不可达：${m}`)
  if (missing.length > 0) process.exitCode = 1
  else console.log(`check-links: ${files.length} 个文件通过，外部链接 ${external} 条未校验`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()
