import { readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

export function parseFrontMatter(text) {
  const m = text.match(FRONT_MATTER)
  const empty = { kind: '', order: 0, title: '', part: '', body: text }
  if (!m) return empty
  const fields = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/)
    if (!kv) continue
    fields[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return {
    kind: fields.kind ?? '',
    order: Number.parseInt(fields.order ?? '0', 10) || 0,
    title: fields.title ?? '',
    part: fields.part ?? '',
    fields,
    body: text.slice(m[0].length)
  }
}

export function countCjk(text) {
  return (text.match(/[\u4e00-\u9fff]/g) ?? []).length
}

export function splitFences(text) {
  const lines = text.split(/\r?\n/)
  const outside = []
  const blocks = []
  let inside = null
  for (const line of lines) {
    const fence = line.match(/^\s*```(.*)$/)
    if (fence) {
      if (inside) {
        blocks.push(inside)
        inside = null
      } else {
        inside = { lang: fence[1].trim(), lines: [] }
      }
      continue
    }
    if (inside) {
      inside.lines.push(line)
    } else {
      outside.push(line)
    }
  }
  if (inside) blocks.push(inside)
  return { outside: outside.join('\n'), blocks }
}

export function stripComments(text) {
  return text.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length))
}

export function stripInline(text) {
  return stripComments(text)
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length))
    .replace(/\]\([^)\n]*\)/g, (m) => ' '.repeat(m.length))
}

export function extractH2(text) {
  return [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim())
}

export function collectChapters(dir) {
  const root = resolve(dir)
  const out = []
  const walk = (current) => {
    for (const entry of readdirSync(current)) {
      const full = join(current, entry)
      if (statSync(full).isDirectory()) {
        walk(full)
      } else if (entry.endsWith('.md')) {
        out.push(full)
      }
    }
  }
  walk(root)
  return out.sort()
}
