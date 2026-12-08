// 把 md 里的脚注写法变成正文上标 + 篇末引证表。
// VitePress 自带的 markdown-it 不启用 footnote 插件，所以这里自己实现。
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const CITE_RE = /^([A-Za-z0-9._-]+\/[A-Za-z0-9._-]+)@([0-9a-f]{7,40})\s*·\s*([^\s:]+):(\d+)-(\d+)$/

function loadCommits() {
  try {
    return JSON.parse(readFileSync(resolve(process.cwd(), 'evidence/commits.json'), 'utf8'))
  } catch (e) {
    return {}
  }
}

function citeLink(text, commits) {
  const m = CITE_RE.exec(String(text).trim())
  if (!m) return null
  const entry = commits[m[1]]
  if (!entry || !entry.sha) return null
  return {
    text: m[1] + '@' + m[2] + ' · ' + m[3] + ':' + m[4] + '-' + m[5],
    href: 'https://raw.githubusercontent.com/' + m[1] + '/' + entry.sha + '/' + m[3]
  }
}

export function bookFootnotes(md) {
  const commits = loadCommits()
  md.core.ruler.push('book_footnotes', (state) => {
    const defs = new Map()
    const kept = []
    const tokens = state.tokens
    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i]
      if (t.type === 'paragraph_open') {
        const inline = tokens[i + 1]
        const m = inline && inline.type === 'inline' ? /^\[\^([^\]]+)\]:\s*([\s\S]*)$/.exec(inline.content) : null
        if (m) {
          defs.set(m[1], m[2].replace(/\x60/g, '').trim())
          i += 2
          continue
        }
      }
      kept.push(t)
    }
    state.tokens = kept

    const order = []
    for (const t of state.tokens) {
      if (t.type !== 'inline' || !t.children) continue
      const kids = []
      for (const c of t.children) {
        if (c.type !== 'text' || c.content.indexOf('[^') === -1) { kids.push(c); continue }
        let last = 0
        const re = /\[\^([^\]]+)\]/g
        let m
        while ((m = re.exec(c.content)) !== null) {
          if (!defs.has(m[1])) continue
          if (m.index > last) {
            const plain = new state.Token('text', '', 0)
            plain.content = c.content.slice(last, m.index)
            kids.push(plain)
          }
          if (order.indexOf(m[1]) === -1) order.push(m[1])
          const n = order.indexOf(m[1]) + 1
          const html = new state.Token('html_inline', '', 0)
          html.content = '<sup class="fnref"><a href="#fn-' + m[1] + '" id="fnref-' + m[1] + '">' + n + '</a></sup>'
          kids.push(html)
          last = m.index + m[0].length
        }
        if (last < c.content.length) {
          const plain = new state.Token('text', '', 0)
          plain.content = c.content.slice(last)
          kids.push(plain)
        }
      }
      t.children = kids
    }

    if (order.length) {
      const html = ['<div class="fn-list" id="fn-list">', '<div class="fn-title">引证</div>', '<ol>']
      for (const id of order) {
        const link = citeLink(defs.get(id), commits)
        const body = link
          ? '<a href="' + link.href + '" target="_blank" rel="noopener">' + link.text + '</a>'
          : defs.get(id)
        html.push('<li id="fn-' + id + '">' + body + ' <a class="fnback" href="#fnref-' + id + '">↩</a></li>')
      }
      html.push('</ol>', '</div>')
      const token = new state.Token('html_block', '', 0)
      token.content = html.join('\n')
      state.tokens.push(token)
    }
  })
}
