// 站点侧的交互：只读部分的判断题与自检清单。
// 单文件版在 scripts/build-html.mjs 里做同样的事，两边产出同一套结构。
import { sidecarFor } from './md-containers.mjs'

const OPTION_RE = /^\(([a-f])\)\s+(.+)$/

// 判断题：一串连续的 (a) (b) (c) 段落 → 一组按钮
function renderQuiz(run, md, state, sidecar) {
  const quiz = (sidecar && sidecar.quiz) || {}
  const out = ['<div class="quiz" id="quiz">']
  for (const it of run) {
    const meta = quiz[it.key] || {}
    // why 里放 sidecar 的理由，不是选项文字；放错了点击后会重复显示一遍选项。
    const why = meta.why ? '<span class="why">' + md.renderInline(meta.why, md.options, state.env) + '</span>' : ''
    out.push(
      '<button class="opt" data-ok="' + (meta.ok ? '1' : '0') + '">' +
      '<span class="k">' + it.key + '</span>' +
      '<span class="t">' + md.renderInline(it.text, md.options, state.env) + '</span>' +
      why +
      '</button>'
    )
  }
  out.push('</div>')
  return out.join('')
}

// 自检清单：全部条目都是 [ ] 开头 → 一组复选框
function isCheckList(items) {
  return items.length > 0 && items.every((t) => /^\[ \]\s/.test(t))
}

function renderCheck(items, md, state) {
  // 不写死 id：一页可能有多张清单，重复 id 是无效 HTML。脚本按 class 取。
  const out = ['<div class="check">']
  for (const item of items) {
    out.push(
      '<label><input type="checkbox"><span>' +
      md.renderInline(item.replace(/^\[ \]\s*/, ''), md.options, state.env) +
      '</span></label>'
    )
  }
  out.push('</div>')
  return out.join('')
}

export function bookInteractive(md) {
  md.core.ruler.push('book_interactive', (state) => {
    const tokens = state.tokens
    const out = []

    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i]

      // 判断题：连续的选项段落
      if (t.type === 'paragraph_open') {
        const first = tokens[i + 1]
        const inline = first && first.type === 'inline' ? first : null
        const m = inline ? OPTION_RE.exec(inline.content.trim()) : null
        if (m) {
          const run = []
          let j = i
          while (j < tokens.length) {
            const open = tokens[j]
            const body = tokens[j + 1]
            const close = tokens[j + 2]
            if (open.type !== 'paragraph_open' || !body || body.type !== 'inline' || close.type !== 'paragraph_close') break
            const mm = OPTION_RE.exec(body.content.trim())
            if (!mm) break
            run.push({ key: mm[1], text: mm[2] })
            j += 3
          }
          if (run.length >= 3) {
            const token = new state.Token('html_block', '', 0)
            token.content = renderQuiz(run, md, state, sidecarFor(state))
            out.push(token)
            i = j - 1
            continue
          }
        }
      }

      // 自检清单
      if (t.type === 'bullet_list_open') {
        const items = []
        let j = i + 1
        let ok = true
        while (j < tokens.length && tokens[j].type !== 'bullet_list_close') {
          if (tokens[j].type === 'inline') {
            items.push(tokens[j].content)
            if (!/^\[ \]\s/.test(tokens[j].content)) ok = false
          }
          j += 1
        }
        if (ok && isCheckList(items)) {
          const token = new state.Token('html_block', '', 0)
          token.content = renderCheck(items, md, state)
          out.push(token)
          i = j
          continue
        }
      }

      out.push(t)
    }
    state.tokens = out
  })
}
