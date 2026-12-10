import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseFrontMatter } from './lib/md.mjs'
import { THEME_CSS, THEME_JS } from './lib/html-theme.mjs'
import { grid, steps, numbers, timeline, banner, reveal, note, bigquote, chain, bars, compare, terminal, splitSides, splitLines } from './lib/md-containers.mjs'

const CITE_RE = /^([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@([0-9a-f]{7}) · (.+):(\d+)-(\d+)$/
const OPTION_RE = /^\(([a-f])\)\s+(.+)$/
const BLOCK_START = /^(##\s|###\s|####\s|>\s?|\|\s|!\[\s|~~~)|^\s*[-*]\s|^\s*\d+\.\s/

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function parseCitation(code) {
  const m = CITE_RE.exec(String(code).trim())
  if (!m) return null
  return { repo: m[1], short: m[2], path: m[3], start: Number(m[4]), end: Number(m[5]) }
}

export function citationUrl(cite, commits) {
  const entry = commits && commits[cite.repo]
  if (!entry || !entry.sha) return null
  // 官网文章没有 git 仓库，链接指向原文页面。
  if (entry.urlBase) {
    return entry.urlBase + cite.path.replace(/[.]txt$/, '')
  }
  return 'https://raw.githubusercontent.com/' + cite.repo + '/' + entry.sha + '/' + cite.path
}

function isBlockStart(line) {
  return BLOCK_START.test(line)
}

export function parseBlocks(body) {
  const lines = String(body).replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; continue }
    // 代码围栏要三个反引号。单反引号开头的是行内代码，
    // 误判成围栏会一路吞到文末，容器随之失守。
    if (/^\s*```/.test(line)) {
      const lang = line.replace(/^\s*```/, '').trim()
      const buf = []
      i += 1
      while (i < lines.length && !/^\s*```/.test(lines[i])) { buf.push(lines[i]); i += 1 }
      i += 1
      blocks.push({ type: 'code', lang, lines: buf })
      continue
    }
    if (/^####\s/.test(line)) { blocks.push({ type: 'h4', text: line.slice(5).trim() }); i += 1; continue }
    if (/^###\s/.test(line)) { blocks.push({ type: 'h3', text: line.slice(4).trim() }); i += 1; continue }
    if (/^##\s/.test(line)) { blocks.push({ type: 'h2', text: line.slice(3).trim() }); i += 1; continue }
    if (/^!\[/.test(line)) {
      const m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/)
      if (m) { blocks.push({ type: 'image', alt: m[1], src: m[2] }); i += 1; continue }
      i += 1
      continue
    }
    if (/^\|/.test(line)) {
      const buf = []
      while (i < lines.length && /^\|/.test(lines[i])) { buf.push(lines[i]); i += 1 }
      blocks.push({ type: 'table', lines: buf })
      continue
    }
    if (/^>\s?/.test(line)) {
      const buf = []
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i += 1 }
      blocks.push({ type: 'quote', lines: buf })
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const buf = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { buf.push(lines[i].replace(/^\s*[-*]\s+/, '')); i += 1 }
      blocks.push({ type: 'ul', items: buf })
      continue
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const buf = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { buf.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i += 1 }
      blocks.push({ type: 'ol', items: buf })
      continue
    }
    const buf = []
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) { buf.push(lines[i]); i += 1 }
    blocks.push({ type: 'p', text: buf.join('\n') })
  }
  return blocks
}

const CONTAINERS = {
  grid: /^<!--\s*grid:\s*(two|three)\s*-->$/,
  chat: /^<!--\s*chat\s*-->$/,
  timeline: /^<!--\s*timeline\s*-->$/,
  banner: /^<!--\s*banner\s*-->$/,
  steps: /^<!--\s*steps\s*-->$/,
  numbers: /^<!--\s*numbers\s*-->$/,
  reveal: /^<!--\s*reveal:\s*(.+?)\s*-->$/,
  compare: /^<!--\s*compare:\s*(.+?)\s*-->$/,
  chain: /^<!--\s*chain\s*-->$/,
  note: /^<!--\s*note\s*-->$/,
  bigquote: /^<!--\s*bigquote\s*-->$/,
  bars: /^<!--\s*bars\s*-->$/,
  ladder: /^<!--\s*ladder\s*-->$/,
  terminal: /^<!--\s*terminal:\s*(.+?)\s*-->$/
}

const MARKER_LINE_ONLY = /^[ \t]*<!--[ \t]*\/?(?:grid|chat|timeline|banner|steps|numbers|reveal|deck|compare|chain|note|bigquote|bars|ladder|terminal|side|next)(?::[ \t]*[^\n]*?)?[ \t]*-->[ \t]*(?:\[\^[^\]]+\])*[ \t]*$/

export function normalizeMarkers(body) {
  // 逐行处理：容器标记单独占一行时，前后补空行。
  // markdown 只靠空行断段，标记紧跟内容行会被并进上一段，容器就收不到边界。
  const lines = String(body).split('\n')
  const out = []
  for (const line of lines) {
    if (MARKER_LINE_ONLY.test(line)) {
      if (out.length && out[out.length - 1].trim() !== '') out.push('')
      out.push(line.trim())
      out.push('')
      continue
    }
    out.push(line)
  }
  return out.join('\n')
}

// 闭合标记可能被并进段落，所以按行文本找：段落里只要有一行正好是标记，就在那里断开。
// 标记后面可能还挂着脚注引用，判定时要把脚注去掉。
// 返回它在段落里的行号，找不到返回 -1。
export function closeMarkerAt(block, name) {
  const want = '<!-- /' + name + ' -->'
  const text = block.type === 'p' ? block.text : (block.content || '')
  const lines = String(text).split('\n')
  for (let i = 0; i < lines.length; i += 1) {
    const bare = lines[i].trim().replace(/(?:\[\^[^\]]+\])+$/, '').trim()
    if (bare === want) return i
  }
  return -1
}

export function groupBlocks(blocks) {
  const out = []
  let i = 0
  while (i < blocks.length) {
    const b = blocks[i]
    if (b.type === 'p') {
      const t = b.text.trim()
      let matched = null
      for (const name of Object.keys(CONTAINERS)) {
        const m = CONTAINERS[name].exec(t)
        if (m) { matched = { name, arg: m[1] }; break }
      }
      if (matched) {
        const inner = []
        let k = i + 1
        let cut = null
        while (k < blocks.length) {
          const ib = blocks[k]
          // 闭合标记可能被并进段落。段落里含标记时，把标记之前的内容留下，标记之后的内容继续用。
          const at = closeMarkerAt(ib, matched.name)
          if (at >= 0) {
            // 闭合标记那一行本身不进容器；标记之前的内容留下。
            const lines = String(ib.text).split('\n')
            const head = lines.slice(0, at).join('\n').trim()
            if (head) inner.push({ type: 'p', text: head })
            cut = { block: ib, at }
            break
          }
          inner.push(ib)
          k += 1
        }
        out.push({ type: 'container', name: matched.name, arg: matched.arg, blocks: inner })
        if (cut) {
          // 闭合标记之后如果还有内容，把它作为独立的段落放回去，别丢了。
          const rest = cut.block.text.split('\n').slice(cut.at + 1).join('\n').trim()
          if (rest) out.push({ type: 'p', text: rest })
          i = k + 1
        } else {
          i = k + 1
        }
        continue
      }
    }
    out.push(b)
    i += 1
  }
  return out
}

export function extractFootnotes(body) {
  const defs = new Map()
  const cleaned = String(body).replace(/^\[\^([^\]]+)\]:[ \t]*(.*)$/gm, (m, id, text) => {
    defs.set(id, text.trim())
    return ''
  })
  return { cleaned: cleaned.replace(/\n{3,}/g, '\n\n'), defs }
}

export function inline(text, ctx) {
  let s = escapeHtml(text)
  s = s.replace(/（?`([^`]+)`）?/g, (m, code) => {
    const cite = parseCitation(code)
    const parens = (m.startsWith('（') ? '（' : '') + (m.endsWith('）') ? '）' : '')
    if (!cite) return parens + '<code>' + code + '</code>'
    const label = cite.repo + '@' + cite.short + ' · ' + cite.path.replace(/\//g, '/<wbr>') + ':' + cite.start + '-' + cite.end
    const href = citationUrl(cite, ctx.commits)
    if (!href) return '<span class="cite">' + label + '</span>'
    return '<a class="cite" href="' + href + '" target="_blank" rel="noopener">' + label + '</a>'
  })
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => '<a href="' + u + '">' + t + '</a>')
  s = s.replace(/\[\^([^\]]+)\]/g, (m, id) => {
    if (!ctx.fnMap) return m
    if (!ctx.fnMap.has(id)) ctx.fnMap.set(id, ctx.fnMap.size + 1)
    const n = ctx.fnMap.get(id)
    return '<sup class="fnref"><a href="#fn-' + id + '" id="fnref-' + id + '">' + n + '</a></sup>'
  })
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
  return s
}

function tableRows(lines) {
  const cells = (row) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
  const rows = lines.filter((l) => !/^\|[\s:-]+\|?\s*$/.test(l)).map(cells)
  if (rows.length === 0) return { head: [], body: [] }
  return { head: rows[0], body: rows.slice(1) }
}

function renderTable(block, ctx) {
  const { head, body } = tableRows(block.lines)
  const out = ['<table><thead><tr>']
  for (const c of head) out.push('<th>' + inline(c, ctx) + '</th>')
  out.push('</tr></thead><tbody>')
  for (const row of body) {
    out.push('<tr>')
    for (const c of row) out.push('<td>' + inline(c, ctx) + '</td>')
    out.push('</tr>')
  }
  out.push('</tbody></table>')
  return out.join('')
}

function renderQuote(block, ctx) {
  const text = block.lines.join('\n')
  const m = /^\*\*反例\*\*[：:]?\s*([\s\S]*)$/.exec(text.trim())
  if (m) return '<div class="quote"><b>反例</b>：' + inline(m[1], ctx) + '</div>'
  const lines = block.lines.map((l) => l.trim()).filter(Boolean)
  if (lines.length >= 2 && lines.every((l) => /^[^：]{1,8}：/.test(l))) {
    const out = ['<div class="chat">']
    for (const line of lines) {
      const at = line.indexOf('：')
      const who = line.slice(0, at)
      const msg = line.slice(at + 1)
      const side = who === '我' ? 'q' : 'a'
      out.push('<div class="msg ' + side + '"><span class="who">' + escapeHtml(who) + '</span>' + inline(msg, ctx) + '</div>')
    }
    out.push('</div>')
    return out.join('')
  }
  return '<div class="quote">' + inline(text, ctx) + '</div>'
}

function renderList(block, ctx, section) {
  const isCheck = block.items.length > 0 && block.items.every((t) => /^\[ \]\s/.test(t))
  if (isCheck) {
    // 不写死 id：一页可能有多张清单，重复 id 是无效 HTML。脚本按 class 取。
    const out = ['<div class="check">']
    for (const item of block.items) {
      out.push('<label><input type="checkbox"><span>' + inline(item.replace(/^\[ \]\s*/, ''), ctx) + '</span></label>')
    }
    out.push('</div>')
    return out.join('')
  }
  if (section === '思考题') {
    const out = ['<div class="q-list">']
    for (const item of block.items) {
      const stars = /^(★+)\s*([\s\S]*)$/.exec(item)
      const mark = stars ? stars[1] : ''
      const rest = stars ? stars[2] : item
      out.push('<div class="q-item">' + (mark ? '<span class="stars">' + mark + '</span>' : '') + inline(rest, ctx) + '</div>')
    }
    out.push('</div>')
    return out.join('')
  }
  const tag = block.type === 'ol' ? 'ol' : 'ul'
  const out = ['<' + tag + '>']
  for (const item of block.items) out.push('<li>' + inline(item, ctx) + '</li>')
  out.push('</' + tag + '>')
  return out.join('')
}

function renderFigure(block, caption, ctx) {
  const path = join(ctx.bookDir, block.src)
  if (!existsSync(path)) {
    return '<figure><figcaption>' + escapeHtml('图缺失：' + block.src) + '</figcaption></figure>'
  }
  const svg = readFileSync(path, 'utf8').trim()
  return '<figure>' + svg + '<figcaption>' + escapeHtml(caption || block.alt) + '</figcaption></figure>'
}

function renderQuiz(items, ctx) {
  const out = ['<div class="quiz" id="quiz">']
  for (const it of items) {
    const meta = (ctx.sidecar && ctx.sidecar.quiz && ctx.sidecar.quiz[it.key]) || {}
    const why = meta.why ? '<span class="why">' + inline(meta.why, ctx) + '</span>' : ''
    out.push('<button class="opt" data-ok="' + (meta.ok ? '1' : '0') + '"><span class="k">' + it.key + '</span><span class="t">' + inline(it.text, ctx) + '</span>' + why + '</button>')
  }
  out.push('</div>')
  return out.join('')
}

function renderDeck(ctx) {
  const deck = ctx.sidecar && ctx.sidecar.deck
  if (!deck) return ''
  const out = ['<div class="card">']
  if (deck.kicker) out.push('<div class="kicker">' + escapeHtml(deck.kicker) + '</div>')
  if (deck.intro) out.push('<p style="margin-top:8px">' + inline(deck.intro, ctx) + '</p>')
  out.push('<div class="deck" id="deck">')
  for (const item of deck.items || []) out.push('<div class="card-slot">' + escapeHtml(item) + '</div>')
  out.push('</div>')
  out.push('<div class="deckbar"><button class="btn" id="draw">再抽一次</button>')
  if (deck.note) out.push('<span style="font-size:14px;color:var(--ink3)">' + inline(deck.note, ctx) + '</span>')
  out.push('</div></div>')
  return out.join('')
}

function renderContainer(block, ctx) {
  const raw = block.blocks.map((b) => (b.type === 'p' ? b.text : '')).join('\n')
  if (block.name === 'grid') {
    const children = block.blocks.map((inner) => renderBody([inner], ctx))
    return grid(children, block.arg)
  }
  if (block.name === 'steps') return steps(inline(raw, ctx))
  if (block.name === 'numbers') return numbers(inline(raw, ctx))
  if (block.name === 'timeline') return timeline(inline(raw, ctx))
  if (block.name === 'banner') return banner(inline(raw, ctx))
  if (block.name === 'reveal') return reveal(renderBody(block.blocks, ctx), escapeHtml(block.arg))
  if (block.name === 'note') return note(renderBody(block.blocks, ctx))
  if (block.name === 'bigquote') return bigquote(inline(raw, ctx))
  if (block.name === 'chain') return chain(inline(raw, ctx))
  if (block.name === 'bars') return bars(inline(raw, ctx))
  if (block.name === 'ladder') return ladder(inline(raw, ctx))
  if (block.name === 'terminal') return terminal(inline(raw, ctx))
  if (block.name === 'compare') {
    const [before, after] = splitSides(block.blocks.map((b) => (b.type === 'p' ? b.text : '')))
    return compare(inline(before.join('\n'), ctx), inline(after.join('\n'), ctx), block.arg)
  }
  if (block.name === 'chat') {
    const out = ['<div class="chat">']
    for (const inner of block.blocks) {
      const text = inner.type === 'p' ? inner.text.trim() : ''
      const at = text.indexOf('：')
      const who = at > 0 ? text.slice(0, at) : ''
      const msg = at > 0 ? text.slice(at + 1) : text
      const side = who === '我' ? 'q' : 'a'
      out.push('<div class="msg ' + side + '">' + (who ? '<span class="who">' + escapeHtml(who) + '</span>' : '') + inline(msg, ctx) + '</div>')
    }
    out.push('</div>')
    return out.join('')
  }
  return ''
}

export function renderBody(blocks, ctx) {
  const out = []
  const sections = []
  let section = ctx.section || ''
  let leadNext = false
  let i = 0

  const findQuizRun = (from) => {
    if (ctx.state && ctx.state.quizUsed) return null
    const run = []
    let k = from
    while (k < blocks.length && blocks[k].type === 'p') {
      const m = OPTION_RE.exec(blocks[k].text.trim())
      if (!m) break
      run.push({ key: m[1], text: m[2] })
      k += 1
      if (run.length >= 6) break
    }
    if (run.length < 3) return null
    const letters = run.map((r) => r.key)
    const expected = ['a', 'b', 'c', 'd', 'e', 'f'].slice(0, run.length)
    if (letters.join('') !== expected.join('')) return null
    const quiz = ctx.sidecar && ctx.sidecar.quiz
    if (!quiz) return null
    for (const item of run) if (!quiz[item.key]) return null
    return run
  }

  while (i < blocks.length) {
    const block = blocks[i]
    if (block.type === 'container') {
      out.push(renderContainer(block, ctx))
      i += 1
      continue
    }
    if (block.type === 'h2') {
      section = block.text
      const id = 'p' + (sections.length + 1)
      sections.push({ id, title: section })
      out.push('<h2 id="' + id + '">' + inline(block.text, ctx) + '</h2>')
      leadNext = true
      i += 1
      continue
    }
    if (block.type === 'h3') { out.push('<h3>' + inline(block.text, ctx) + '</h3>'); i += 1; continue }
    if (block.type === 'h4') { out.push('<h4>' + inline(block.text, ctx) + '</h4>'); i += 1; continue }
    if (block.type === 'code') {
      const lang = block.lang ? ' class="language-' + escapeHtml(block.lang) + '"' : ''
      out.push('<pre><code' + lang + '>' + escapeHtml(block.lines.join('\n')) + '</code></pre>')
      i += 1
      continue
    }
    if (block.type === 'table') { out.push(renderTable(block, ctx)); i += 1; continue }
    if (block.type === 'quote') { out.push(renderQuote(block, ctx)); i += 1; continue }
    if (block.type === 'ul' || block.type === 'ol') { out.push(renderList(block, ctx, section)); i += 1; continue }
    if (block.type === 'image') {
      let caption = block.alt
      const next = blocks[i + 1]
      if (next && next.type === 'p' && /^图\d+-\d+/.test(next.text.trim())) {
        caption = next.text.trim()
        i += 1
      }
      out.push(renderFigure(block, caption, ctx))
      i += 1
      continue
    }

    const raw = block.text.trim()
    if (raw === '<!-- deck -->') {
      out.push(renderDeck(ctx))
      i += 1
      continue
    }
    if (/^<!--[\s\S]*-->$/.test(raw)) { i += 1; continue }

    const quizRun = findQuizRun(i)
    if (quizRun) {
      out.push(renderQuiz(quizRun, ctx))
      if (ctx.state) ctx.state.quizUsed = true
      i += quizRun.length
      continue
    }

    const exp = /^\*\*\s*(实验\s*\d+-\d+[^*]*?)\s*\*\*\s*([\s\S]*)$/.exec(raw)
    if (exp) {
      const body = []
      let k = i + 1
      while (k < blocks.length && blocks[k].type !== 'h2' && blocks[k].type !== 'h3') { body.push(blocks[k]); k += 1 }
      const card = ['<div class="card white"><div class="kicker">' + escapeHtml(exp[1]) + '</div>']
      const rest = exp[2].trim()
      const dot = rest.indexOf('。')
      if (dot > 0 && dot < 24) {
        card.push('<h3 style="margin-top:10px">' + inline(rest.slice(0, dot), ctx) + '</h3>')
        const tail = rest.slice(dot + 1).trim()
        if (tail) card.push('<p>' + inline(tail, ctx) + '</p>')
      } else if (rest) {
        card.push('<h3 style="margin-top:10px">' + inline(rest, ctx) + '</h3>')
      }
      card.push(renderBody(body, Object.assign({}, ctx, { section: section, leadNext: false })))
      card.push('</div>')
      out.push(card.join(''))
      i = k
      continue
    }

    const whole = /^\*\*([^*\n]+)\*\*$/.exec(raw)
    if (whole) {
      out.push('<div class="pull">' + inline(whole[1], ctx) + '</div>')
      i += 1
      continue
    }

    const boldHead = /^\*\*([^*\n]{1,30})\*\*\s*[。，、：]?\s*([\s\S]*)$/.exec(raw)
    if (boldHead) {
      out.push('<h3>' + inline(boldHead[1], ctx) + '</h3>')
      const tail = boldHead[2].trim()
      if (tail) out.push('<p>' + inline(tail, ctx) + '</p>')
      i += 1
      continue
    }

    const cls = leadNext ? ' class="lead"' : ''
    out.push('<p' + cls + '>' + inline(block.text, ctx) + '</p>')
    leadNext = false
    i += 1
  }
  return out.join('\n')
}

export function eyebrowOf(fm) {
  if (fm.kind === 'preface') return '序'
  if (fm.kind === 'appendix') return '附录 ' + String.fromCharCode(64 + fm.order - 100)
  const m = /^第(\d+)部\s*(.+)$/.exec(fm.part || '')
  const part = m ? '第 ' + m[1] + ' 部 · ' + m[2] : (fm.part || '')
  return part + ' · 第 ' + fm.order + ' 篇'
}

export function renderChapter(mdText, ctx) {
  const fm = parseFrontMatter(mdText)
  const { cleaned, defs } = extractFootnotes(fm.body)
  const blocks = groupBlocks(parseBlocks(normalizeMarkers(cleaned)))
  const inner = Object.assign({}, ctx, { state: { quizUsed: false }, fnMap: new Map() })
  const body = renderBody(blocks, inner)
  const sections = []
  let n = 0
  for (const b of blocks) {
    if (b.type === 'h2') { n += 1; sections.push({ id: 'p' + n, title: b.text }) }
  }
  return { fm, body, sections, fnMap: inner.fnMap, fnDefs: defs }
}

export function renderFootnoteList(fnMap, defs, ctx) {
  if (!fnMap || fnMap.size === 0) return ''
  const out = ['<div class="fn-list" id="fn-list">']
  out.push('<div class="fn-title">引证</div>')
  out.push('<ol>')
  for (const [id] of fnMap) {
    const raw = String(defs.get(id) || '').replace(/`/g, '').trim()
    const cite = parseCitation(raw)
    let label
    if (cite) {
      const href = citationUrl(cite, ctx.commits)
      const text = cite.repo + '@' + cite.short + ' · ' + cite.path + ':' + cite.start + '-' + cite.end
      label = href
        ? '<a href="' + href + '" target="_blank" rel="noopener">' + escapeHtml(text) + '</a>'
        : escapeHtml(text)
    } else {
      label = escapeHtml(raw)
    }
    out.push('<li id="fn-' + id + '">' + label + ' <a class="fnback" href="#fnref-' + id + '">↩</a></li>')
  }
  out.push('</ol></div>')
  return out.join('')
}

export function buildHtml(mdText, ctx) {
  const { fm, body, sections, fnMap, fnDefs } = renderChapter(mdText, ctx)
  const title = fm.title
  const eyebrow = eyebrowOf(fm)
  const lead = fm.fields.lead || ''
  const takeaway = fm.fields.takeaway || ''
  const navLinks = sections.slice(0, 4)
  const target = sections.find((s) => s.title.includes('最小版本')) || sections[sections.length - 1] || { id: 'p1' }
  const pills = sections.slice(0, 3)
  const data = {
    id: ctx.id,
    quiz: (ctx.sidecar && ctx.sidecar.quiz) || null,
    deck: (ctx.sidecar && ctx.sidecar.deck) || null
  }

  const h = []
  h.push('<!doctype html>')
  h.push('<html lang="zh-CN">')
  h.push('<head>')
  h.push('<meta charset="utf-8">')
  h.push('<meta name="viewport" content="width=device-width, initial-scale=1">')
  h.push('<title>' + escapeHtml(title + ' · Happy Coding') + '</title>')
  h.push('<meta name="description" content="' + escapeHtml(lead || title) + '">')
  h.push('<style>')
  h.push(THEME_CSS)
  h.push('</style>')
  h.push('</head>')
  h.push('<body>')
  h.push('<div class="progress" id="bar"></div>')
  h.push('<nav class="nav" id="nav">')
  h.push('<span class="logo">')
  h.push('<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">')
  h.push('<path d="M2 11c0-3 2-5 3-5s2 10 4 10 2-10 4-10 2 10 4 10 3-2 3-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')
  h.push('</svg>')
  h.push('Happy Coding')
  h.push('</span>')
  h.push('<span class="links">')
  for (const s of navLinks) h.push('<a href="#' + s.id + '">' + escapeHtml(s.title) + '</a>')
  h.push('</span>')
  h.push('<a class="cta" href="#' + target.id + '">做实验</a>')
  h.push('</nav>')
  h.push('<header class="hero">')
  h.push('<div class="wrap">')
  h.push('<div class="eyebrow">' + escapeHtml(eyebrow) + '</div>')
  h.push('<h1>' + escapeHtml(title) + '</h1>')
  if (lead) h.push('<p class="sub">' + escapeHtml(lead) + '</p>')
  if (pills.length) {
    h.push('<div class="pills">')
    for (const s of pills) h.push('<a class="pill" href="#' + s.id + '">' + escapeHtml(s.title) + '</a>')
    h.push('</div>')
  }
  if (takeaway) h.push('<div class="meta">' + escapeHtml(takeaway) + '</div>')
  h.push('</div>')
  h.push('</header>')
  h.push('<nav class="toc" id="toc">')
  for (const s of sections) h.push('<a href="#' + s.id + '">' + escapeHtml(s.title) + '</a>')
  h.push('</nav>')
  h.push('<main class="wrap">')
  h.push(body)
  h.push(renderFootnoteList(fnMap, fnDefs, ctx))
  h.push('</main>')
  h.push('<footer class="wrap">')
  h.push('<div>Happy Coding · ' + escapeHtml(eyebrow) + (ctx.author ? ' · ' + escapeHtml(ctx.author) : '') + '</div>')
  h.push('<div class="foot-nav">')
  if (ctx.prev) h.push('<a href="' + escapeHtml(ctx.prev.href) + '">上一篇：' + escapeHtml(ctx.prev.title) + '</a>')
  if (ctx.next) h.push('<a href="' + escapeHtml(ctx.next.href) + '">下一篇：' + escapeHtml(ctx.next.title) + '</a>')
  h.push('<span>引证按 commit 绑定，链接指向原文</span>')
  h.push('<span>正文 CC BY-SA 4.0 · 代码 MIT</span>')
  h.push('</div>')
  h.push('</footer>')
  h.push('<script>window.__BOOK__ = ' + JSON.stringify(data) + ';</script>')
  h.push('<script>')
  h.push(THEME_JS)
  h.push('</script>')
  h.push('</body>')
  h.push('</html>')
  return h.join('\n') + '\n'
}

function readJson(file, fallback) {
  if (!existsSync(file)) return fallback
  try { return JSON.parse(readFileSync(file, 'utf8')) } catch (e) { return fallback }
}

export function buildAll(opts = {}) {
  const check = opts.check === true
  const bookDir = opts.bookDir || 'book'
  const outDir = opts.outDir || 'html'
  const manifest = readJson('book/manifest.json', { entries: [] })
  const commits = readJson('evidence/commits.json', {})
  const author = manifest.author || ''
  const entries = manifest.entries || []
  const usable = entries
    .filter((e) => e.file && existsSync(join(bookDir, e.file)))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const problems = []
  const written = []

  for (let i = 0; i < usable.length; i += 1) {
    const entry = usable[i]
    const mdPath = join(bookDir, entry.file)
    const md = readFileSync(mdPath, 'utf8')
    const id = entry.file.replace(/\.md$/, '')
    const sidecarPath = join(bookDir, 'interactive', id + '.json')
    const sidecar = readJson(sidecarPath, null)
    const ctx = {
      id,
      commits,
      sidecar,
      author,
      bookDir,
      prev: i > 0 ? { href: usable[i - 1].file.replace(/\.md$/, '.html'), title: usable[i - 1].title } : null,
      next: i < usable.length - 1 ? { href: usable[i + 1].file.replace(/\.md$/, '.html'), title: usable[i + 1].title } : null
    }
    const html = buildHtml(md, ctx)
    const outPath = join(outDir, entry.file.replace(/\.md$/, '.html'))
    written.push(outPath)
    if (check) {
      if (!existsSync(outPath)) problems.push(outPath + ' 不存在，请跑 node scripts/build-html.mjs')
      else if (readFileSync(outPath, 'utf8') !== html) problems.push(outPath + ' 与 md 不一致，请跑 node scripts/build-html.mjs')
    } else {
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, html)
    }
  }

  if (existsSync(outDir)) {
    for (const f of readdirSync(outDir)) {
      if (!f.endsWith('.html')) continue
      const full = join(outDir, f)
      if (!written.includes(full)) problems.push(full + ' 不在清单里，可能是旧产物')
    }
  }

  return { problems, written }
}

function main() {
  const check = process.argv.includes('--check')
  const { problems, written } = buildAll({ check })
  for (const p of problems) console.error(p)
  if (problems.length > 0) {
    process.exitCode = 1
    return
  }
  console.log(check ? 'build-html: ' + written.length + ' 个 HTML 与 md 一致' : 'build-html: 写出 ' + written.length + ' 个 HTML')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main()


