// 容器：把 md 里的成对注释变成块面，和单文件版共用 scripts/lib/md-containers.mjs 的写法。
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { grid, steps, numbers, timeline, banner, reveal, note, bigquote, chain, bars, compare, ladder, terminal, splitSides } from '../scripts/lib/md-containers.mjs'

const OPENERS = [
  { name: 'grid', re: /^<!--\s*grid:\s*(two|three)\s*-->$/, arg: (m) => m[1] },
  { name: 'steps', re: /^<!--\s*steps\s*-->$/ },
  { name: 'numbers', re: /^<!--\s*numbers\s*-->$/ },
  { name: 'timeline', re: /^<!--\s*timeline\s*-->$/ },
  { name: 'banner', re: /^<!--\s*banner\s*-->$/ },
  { name: 'reveal', re: /^<!--\s*reveal:\s*(.+?)\s*-->$/, arg: (m) => m[1] },
  { name: 'chat', re: /^<!--\s*chat\s*-->$/ },
  { name: 'deck', re: /^<!--\s*deck\s*-->$/ },
  { name: 'note', re: /^<!--\s*note\s*-->$/ },
  { name: 'bigquote', re: /^<!--\s*bigquote\s*-->$/ },
  { name: 'chain', re: /^<!--\s*chain\s*-->$/ },
  { name: 'bars', re: /^<!--\s*bars\s*-->$/ },
  { name: 'compare', re: /^<!--\s*compare:\s*(.+?)\s*-->$/, arg: (m) => m[1] },
  { name: 'ladder', re: /^<!--\s*ladder\s*-->$/ },
  { name: 'terminal', re: /^<!--\s*terminal:\s*(.+?)\s*-->$/, arg: (m) => m[1] }
]

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// 容器里的正文是纯文本，转义后只补行内代码与粗体
function miniMd(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function inlineContent(tokens) {
  const t = tokens.find((x) => x.type === 'inline')
  return t ? t.content.trim() : ''
}

function splitBlocks(tokens) {
  const blocks = []
  let cur = null
  let depth = 0
  for (const t of tokens) {
    if (t.nesting === 1 && t.type.endsWith('_open')) {
      if (depth === 0) cur = []
      depth += 1
    }
    if (cur) cur.push(t)
    if (t.nesting === -1 && t.type.endsWith('_close')) {
      depth -= 1
      if (depth === 0 && cur) { blocks.push(cur); cur = null }
    }
  }
  if (cur && cur.length) blocks.push(cur)
  return blocks
}

// terminal 容器要保留 <!-- next --> 分隔符：它是 html_block，rawText 取不到。
function rawTextWithMarkers(tokens) {
  const out = []
  for (const t of tokens) {
    if (t.type === 'html_block') out.push(t.content.trim())
    else if (t.type === 'inline') out.push(t.content.trim())
    else if (t.type === 'softbreak') out.push('')
  }
  return out.filter((x) => x !== undefined).join('\n')
}

function rawText(tokens) {
  return splitBlocks(tokens)
    .map((b) => inlineContent(b))
    .filter(Boolean)
    .join('\n')
}

function chatHtml(blocks, md) {
  const out = ['<div class="chat">']
  // 一段引用里可能有多轮对话，要按行拆成多个气泡，
  // 否则整段挤进一个气泡里，看不出谁说了什么。
  const lines = []
  for (const b of blocks) {
    for (const l of inlineContent(b).split('\n')) {
      const t = l.trim()
      if (t) lines.push(t)
    }
  }
  for (const line of lines) {
    const at = line.indexOf('：')
    const who = at > 0 ? line.slice(0, at) : ''
    const msg = at > 0 ? line.slice(at + 1) : line
    const side = who === '我' ? 'q' : 'a'
    out.push('<div class="msg ' + side + '">' + (who ? '<span class="who">' + esc(who) + '</span>' : '') + miniMd(msg) + '</div>')
  }
  out.push('</div>')
  return out.join('')
}

function deckHtml(sidecar) {
  if (!sidecar || !sidecar.deck) return ''
  const d = sidecar.deck
  const out = ['<div class="card">']
  if (d.kicker) out.push('<div class="kicker">' + d.kicker + '</div>')
  if (d.intro) out.push('<p style="margin-top:8px">' + d.intro + '</p>')
  out.push('<div class="deck" id="deck">')
  for (const item of d.items || []) out.push('<div class="card-slot">' + item + '</div>')
  out.push('</div>')
  out.push('<div class="deckbar"><button class="btn" id="draw">再抽一次</button>')
  if (d.note) out.push('<span class="deck-note">' + d.note + '</span>')
  out.push('</div></div>')
  return out.join('')
}

export function sidecarFor(state) {
  const env = state.env || {}
  const candidates = [env.relativePath, env.path, env.filePath].filter(Boolean)
  for (const c of candidates) {
    const base = String(c).split('/').pop().replace(/\.md$/, '')
    const file = resolve(process.cwd(), 'book/interactive', base + '.json')
    if (!existsSync(file)) continue
    try { return JSON.parse(readFileSync(file, 'utf8')) } catch (e) { return null }
  }
  return null
}

export function bookQuoteChat(md) {
  md.core.ruler.push('book_quote_chat', (state) => {
    const tokens = state.tokens
    const out = []
    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i]
      if (t.type !== 'blockquote_open') { out.push(t); continue }
      const inner = []
      let k = i + 1
      for (; k < tokens.length; k += 1) {
        if (tokens[k].type === 'blockquote_close') { k += 1; break }
        inner.push(tokens[k])
      }
      const blocks = splitBlocks(inner)
      const lines = blocks.flatMap((b) => inlineContent(b).split('\n')).map((l) => l.trim()).filter(Boolean)
      const isChat = lines.length >= 2 && lines.every((l) => /^(我|[^：\n*]{1,8})：/.test(l))
      if (!isChat) { out.push(...tokens.slice(i, k)); i = k - 1; continue }
      const html = chatHtml(blocks, md)
      const token = new state.Token('html_block', '', 0)
      token.content = html
      out.push(token)
      i = k - 1
    }
    state.tokens = out
  })
}

// 闭合标记单独占一行时，markdown-it 解析成 html_block；有时又被包进段落。两种都要认。
function isCloseMarker(token, name) {
  const want = '<!-- /' + name + ' -->'
  if (token.type === 'html_block') return token.content.trim() === want
  if (token.type === 'paragraph_open') {
    const inline = token.content && token.content.trim()
    return inline === want
  }
  return false
}

export function bookContainers(md) {
  md.core.ruler.push('book_containers', (state) => {
    // 交互插件要读 sidecar，这里挂到 state 上共用一份
    state.__bookSidecar = sidecarFor(state)
    const tokens = state.tokens
    const out = []
    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i]
      const content = t.type === 'html_block'
        ? t.content.trim()
        : (t.type === 'paragraph_open' ? inlineContent(tokens.slice(i, i + 2)) : '')
      const spec = OPENERS.find((s) => s.re.test(content))
      if (!spec) { out.push(t); continue }

      const inner = []
      let k = i + 1
      if (spec.name !== 'deck') {
        for (; k < tokens.length; k += 1) {
          if (isCloseMarker(tokens[k], spec.name)) { k += 1; break }
          inner.push(tokens[k])
        }
      } else {
        // deck 没有闭合标记，它的内容来自 sidecar，不占后面的 token。
        // k 必须停在 i+1，后面循环靠 i = k - 1 继续；这里不能让它往后跑。
        k = i + 1
      }

      const blocks = splitBlocks(inner)
      const rendered = blocks.map((b) => md.renderer.render(b, md.options, state.env))
      const text = rawText(inner)
      let html = ''
      if (spec.name === 'grid') html = grid(rendered, spec.arg ? spec.arg(spec.re.exec(content)) : '')
      else if (spec.name === 'steps') html = steps(miniMd(text))
      else if (spec.name === 'numbers') html = numbers(miniMd(text))
      else if (spec.name === 'timeline') html = timeline(miniMd(text))
      else if (spec.name === 'banner') html = banner(miniMd(text))
      else if (spec.name === 'reveal') html = reveal(rendered.join(''), spec.arg ? spec.arg(spec.re.exec(content)) : '')
      else if (spec.name === 'chat') html = chatHtml(blocks, md)
      else if (spec.name === 'deck') html = deckHtml(sidecarFor(state))
      else if (spec.name === 'note') html = note(rendered.join(''))
      else if (spec.name === 'bigquote') html = bigquote(miniMd(text))
      else if (spec.name === 'chain') html = chain(miniMd(text))
      else if (spec.name === 'bars') html = bars(miniMd(text))
      else if (spec.name === 'ladder') html = ladder(miniMd(text))
      else if (spec.name === 'terminal') html = terminal(miniMd(rawTextWithMarkers(inner)))
      else if (spec.name === 'compare') {
        let cut = -1
        for (let j = 0; j < inner.length; j += 1) {
          if (inner[j].type === 'html_block' && inner[j].content.trim() === '<!-- side -->') { cut = j; break }
        }
        const leftTokens = cut >= 0 ? inner.slice(0, cut) : inner
        const rightTokens = cut >= 0 ? inner.slice(cut + 1) : []
        const left = md.renderer.render(leftTokens, md.options, state.env)
        const right = md.renderer.render(rightTokens, md.options, state.env)
        html = compare(left, right, spec.arg ? spec.arg(spec.re.exec(content)) : '')
      }

      const token = new state.Token('html_block', '', 0)
      token.content = html
      out.push(token)
      i = k - 1
    }
    state.tokens = out
  })
}

export function bookDeck(md) {
  md.core.ruler.push('book_deck', (state) => {
    const html = deckHtml(sidecarFor(state))
    if (!html) return
    const token = new state.Token('html_block', '', 0)
    token.content = html
    state.tokens.push(token)
  })
}
