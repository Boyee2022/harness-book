// 站点侧的块面：反例框、大字金句、思考题卡片。
// 单文件版在 scripts/build-html.mjs 里做同样的事，两边产出同一套结构。

import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// 行内代码与粗体，只补这两个
function miniMd(s) {
  const tick = String.fromCharCode(96)
  const codeRe = new RegExp(tick + '([^' + tick + ']+)' + tick, 'g')
  const strongRe = new RegExp(String.fromCharCode(92, 92) + '([^*]+)' + String.fromCharCode(92, 92), 'g')
  return esc(s).replace(codeRe, '<code>$1</code>').replace(strongRe, '<strong>$1</strong>')
}

function contentOf(tokens, from, to) {
  // 逐行收集：inline 的 content 里带换行，对话块靠它拆行。
  const out = []
  for (let i = from; i < to && i < tokens.length; i += 1) {
    const t = tokens[i]
    if (t.type === 'inline' || t.type === 'text') out.push(t.content)
    else if (t.type === 'softbreak') out.push('\n')
  }
  return out.join('').replace(/\n{2,}/g, '\n').trim()
}

export function bookBlocks(md) {
  md.core.ruler.push('book_blocks', (state) => {
    const tokens = state.tokens
    const out = []

    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i]

      // 引用块：反例框，或普通引述
      if (t.type === 'blockquote_open') {
        const inner = []
        let k = i + 1
        for (; k < tokens.length; k += 1) {
          if (tokens[k].type === 'blockquote_close') { k += 1; break }
          inner.push(tokens[k])
        }
        const text = contentOf(inner, 0, inner.length)
        const m = /^\*\*反例\*\*[：:]?\s*([\s\S]*)$/.exec(text)
        let html
        if (m) {
          html = '<div class="quote"><b>反例</b>：' + miniMd(m[1]) + '</div>'
        } else {
          const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
          if (lines.length >= 2 && lines.every((l) => /^[^：\n]{1,8}：/.test(l))) {
            // 对话气泡：谁：说了什么
            const msgs = []
            for (const line of lines) {
              const at = line.indexOf('：')
              const who = line.slice(0, at)
              const msg = line.slice(at + 1)
              const side = who === '我' ? 'q' : 'a'
              msgs.push('<div class="msg ' + side + '"><span class="who">' + esc(who) + '</span>' + miniMd(msg) + '</div>')
            }
            html = '<div class="chat">' + msgs.join('') + '</div>'
          } else {
            html = '<div class="quote">' + miniMd(text) + '</div>'
          }
        }
        const token = new state.Token('html_block', '', 0)
        token.content = html
        out.push(token)
        i = k - 1
        continue
      }

      // 有序列表：思考题卡片
      if (t.type === 'ordered_list_open') {
        const items = []
        let k = i + 1
        let depth = 1
        let cur = null
        while (k < tokens.length) {
          const tk = tokens[k]
          if (tk.type === 'ordered_list_open') depth += 1
          else if (tk.type === 'ordered_list_close') {
            depth -= 1
            if (depth === 0) break
          }
          if (depth === 1 && tk.type === 'list_item_open') {
            cur = []
            items.push(cur)
          } else if (depth === 1 && cur && tk.type === 'inline') {
            cur.push(tk.content)
          }
          k += 1
        }
        const isQuestion = items.length > 0 && items.every((lines) => {
          const t2 = lines.join(' ').trim()
          return /^★+/.test(t2)
        })
        if (isQuestion) {
          const html = ['<div class="q-list">']
          for (const lines of items) {
            const raw = lines.join(' ').trim()
            const m = /^(★+)\s*([\s\S]*)$/.exec(raw)
            const mark = m ? m[1] : ''
            const rest = m ? m[2] : raw
            html.push('<div class="q-item">' + (mark ? '<span class="stars">' + mark + '</span>' : '') + miniMd(rest) + '</div>')
          }
          html.push('</div>')
          const token = new state.Token('html_block', '', 0)
          token.content = html.join('')
          out.push(token)
          i = k
          continue
        }
      }

      // 实验卡片：**实验 N-M ★★** 开头的一段，标题进卡片，正文留在外面
      if (t.type === 'paragraph_open') {
        const body0 = tokens[i + 1]
        const close0 = tokens[i + 2]
        if (body0 && body0.type === 'inline' && close0 && close0.type === 'paragraph_close') {
          const raw0 = body0.content.trim()
          const exp = /^\*\*\s*(实验\s*\d+-\d+[^*]*?)\s*\*\*\s*([\s\S]*)$/.exec(raw0)
          if (exp) {
            const card = ['<div class="card white"><div class="kicker">' + esc(exp[1]) + '</div>']
            const rest = exp[2].trim()
            const dot = rest.indexOf('。')
            if (dot > 0 && dot < 24) {
              card.push('<h3 style="margin-top:10px">' + miniMd(rest.slice(0, dot)) + '</h3>')
              const tail = rest.slice(dot + 1).trim()
              if (tail) card.push('<p>' + miniMd(tail) + '</p>')
            } else if (rest) {
              card.push('<h3 style="margin-top:10px">' + miniMd(rest) + '</h3>')
            }
            card.push('</div>')
            const token = new state.Token('html_block', '', 0)
            token.content = card.join('')
            out.push(token)
            i = i + 2
            continue
          }
        }
      }

      // 整段粗体：大字金句块
      if (t.type === 'paragraph_open') {
        const body = tokens[i + 1]
        const close = tokens[i + 2]
        if (body && body.type === 'inline' && close && close.type === 'paragraph_close') {
          const raw = body.content.trim()
          const whole = /^\*\*([^*\n]+)\*\*$/.exec(raw)
          if (whole) {
            const token = new state.Token('html_block', '', 0)
            token.content = '<div class="pull">' + miniMd(whole[1]) + '</div>'
            out.push(token)
            i = i + 2
            continue
          }
        }
      }

      out.push(t)
    }
    state.tokens = out
  })
}
