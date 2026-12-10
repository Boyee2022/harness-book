// 容器：md 里的成对注释 → HTML 块面。站点与单文件两处共用这里的写法。

export function grid(children, arg) {
  const n = arg === 'three' ? 'three' : 'two'
  const cards = children.map((c) => '<div class="card">' + c + '</div>').join('')
  return '<div class="grid ' + n + '">' + cards + '</div>'
}

export function steps(body) {
  const items = splitLines(body).map((line) => {
    const [title, desc] = line.split('｜')
    return { title: (title || '').trim(), desc: (desc || '').trim() }
  })
  const out = ['<ol class="steps">']
  for (const it of items) {
    out.push('<li class="step"><span class="step-t">' + it.title + '</span>' + (it.desc ? '<span class="step-d">' + it.desc + '</span>' : '') + '</li>')
  }
  out.push('</ol>')
  return out.join('')
}

export function numbers(body) {
  const items = splitLines(body).map((line) => {
    const parts = line.split('｜')
    return {
      label: (parts[0] || '').trim(),
      value: (parts[1] || '').trim(),
      desc: (parts[2] || '').trim()
    }
  })
  const out = ['<div class="numbers">']
  for (const it of items) {
    out.push(
      '<div class="number"><div class="number-v">' + it.value + '</div><div class="number-l">' + it.label + '</div>' +
      (it.desc ? '<div class="number-d">' + it.desc + '</div>' : '') + '</div>'
    )
  }
  out.push('</div>')
  return out.join('')
}

export function timeline(body) {
  const items = splitLines(body).map((line) => {
    const parts = line.split('｜')
    return { label: (parts[0] || '').trim(), text: (parts[1] || '').trim(), pin: (parts[2] || '').trim() }
  })
  const out = ['<div class="timeline">']
  for (const it of items) {
    out.push('<div class="step"><div class="n">' + it.label + '</div><div>' + it.text + (it.pin ? '<div class="pin">' + it.pin + '</div>' : '') + '</div></div>')
  }
  out.push('</div>')
  return out.join('')
}

export function banner(body) {
  const lines = splitLines(body)
  const en = lines[0] || ''
  const zh = lines[1] || ''
  return '<div class="banner"><div class="en">' + en + '</div>' + (zh ? '<div class="zh">' + zh + '</div>' : '') + '</div>'
}

export function reveal(body, title) {
  return '<details class="reveal"><summary>' + title + '</summary><div class="reveal-body">' + body + '</div></details>'
}

export function note(body) {
  return '<div class="note">' + body + '</div>'
}

export function bigquote(body) {
  const lines = splitLines(body)
  const text = lines[0] || ''
  const who = lines[1] || ''
  return '<blockquote class="bigquote">' + text + (who ? '<span class="who">' + who + '</span>' : '') + '</blockquote>'
}

export function chain(body) {
  const chains = splitLines(body).map((line) =>
    line.split('｜').map((s) => s.trim()).filter(Boolean)
  )
  const out = ['<div class="chain">']
  chains.forEach((nodes, ci) => {
    if (ci > 0) out.push('<span class="arrow">·</span>')
    nodes.forEach((n, i) => {
      if (i > 0) out.push('<span class="arrow">→</span>')
      out.push('<span class="node">' + n + '</span>')
    })
  })
  out.push('</div>')
  return out.join('')
}

export function bars(body) {
  const items = splitLines(body).map((line) => {
    const parts = line.split('｜')
    return {
      label: (parts[0] || '').trim(),
      value: Number.parseFloat(parts[1] ?? '0') || 0,
      desc: (parts[2] || '').trim()
    }
  })
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 100
  const out = ['<div class="bars">']
  for (const it of items) {
    const pct = Math.max(2, Math.round((it.value / max) * 100))
    out.push(
      '<div class="bar"><div class="bar-l">' + it.label + '</div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      (it.desc ? '<div class="bar-d">' + it.desc + '</div>' : '') + '</div>'
    )
  }
  out.push('</div>')
  return out.join('')
}

// 左右两栏：内文里用一行 <!-- side --> 分开
export function compare(before, after, arg) {
  const [lt, rt] = String(arg || '｜').split(/[｜|]/).map((s) => s.trim())
  return (
    '<div class="compare">' +
    '<div class="side"><h4>' + (lt || '') + '</h4>' + before + '</div>' +
    '<div class="divider"></div>' +
    '<div class="side"><h4>' + (rt || '') + '</h4>' + after + '</div>' +
    '</div>'
  )
}

export function splitSides(parts) {
  const before = []
  const after = []
  let seen = false
  for (const p of parts) {
    for (const line of String(p).split(/\r?\n/)) {
      const t = line.trim()
      if (!t) continue
      if (t === '<!-- side -->') { seen = true; continue }
      ;(seen ? after : before).push(t)
    }
  }
  return [before, after]
}

export function splitLines(body) {
  return String(body)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
}

// 阶梯：每级一块，点开看要点。行格式「编号｜标题｜摘要」，要点写在下一行的缩进块里。
export function ladder(body) {
  const items = []
  let cur = null
  for (const line of splitLines(body)) {
    // 「编号｜标题｜摘要」开头的是一级，其余行归到当前一级的正文里。
    const parts = line.split('｜')
    if (parts.length >= 2 && /^\d+$/.test(parts[0].trim())) {
      cur = {
        no: parts[0].trim(),
        title: parts[1].trim(),
        desc: (parts[2] || '').trim(),
        lines: []
      }
      items.push(cur)
      continue
    }
    if (cur) cur.lines.push(line)
    else items.push({ no: '', title: line, desc: '', lines: [] })
  }
  const out = ['<div class="ladder">']
  for (const it of items) {
    out.push(
      '<details class="rung">' +
      '<summary>' +
      (it.no ? '<span class="rung-no">' + it.no + '</span>' : '') +
      '<span class="rung-t">' + it.title + '</span>' +
      (it.desc ? '<span class="rung-d">' + it.desc + '</span>' : '') +
      '</summary>'
    )
    if (it.lines.length) {
      out.push('<div class="rung-body">')
      for (const l of it.lines) out.push('<p>' + l + '</p>')
      out.push('</div>')
    }
    out.push('</details>')
  }
  out.push('</div>')
  return out.join('')
}

// 微终端：把一次交互拆成几步预设画面，读者点「下一步」看它怎么走。
// 行格式：以 ❯ 开头的是你输入的那句，其余是该步的输出。
// 每步之间用一行 <!-- next --> 分开。
const PROMPT = String.fromCharCode(0x276F)
export function terminal(body) {
  const steps = []
  let cur = null
  // 逐行处理：<!-- next --> 可能被上游当成普通文本并进内容行，所以按行切。
  for (const line of String(body).split(/\r?\n/)) {
    const t = line.trim()
    if (!t) continue
    // 上游会先把 HTML 转义，两种写法都要认。
    if (t === '<!-- next -->' || t === '&lt;!-- next --&gt;') {
      cur = null
      continue
    }
    if (!cur) {
      cur = { said: '', out: [] }
      steps.push(cur)
    }
    if (t.startsWith(PROMPT + ' ')) {
      cur.said = t.slice(2).trim()
    } else {
      cur.out.push(t)
    }
  }
  const out = ['<div class="term">']
  out.push('<div class="term-bar"><span class="term-dot"></span><span class="term-dot"></span><span class="term-dot"></span><span class="term-note">示意演示</span></div>')
  steps.forEach((st, i) => {
    out.push('<div class="term-step' + (i === 0 ? ' on' : '') + '" data-step="' + i + '">')
    if (st.said) out.push('<div class="term-said"><span class="term-prompt">' + PROMPT + '</span>' + st.said + '</div>')
    if (st.out.length) {
      out.push('<div class="term-out">')
      for (const l of st.out) out.push('<p>' + l + '</p>')
      out.push('</div>')
    }
    out.push('</div>')
  })
  out.push('<div class="term-nav">')
  out.push('<button class="term-btn" data-act="prev">上一步</button>')
  out.push('<span class="term-count"><span class="term-now">1</span> / ' + steps.length + '</span>')
  out.push('<button class="term-btn" data-act="next">下一步</button>')
  out.push('</div>')
  out.push('</div>')
  return out.join('')
}
