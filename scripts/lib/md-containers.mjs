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
    return {
      label: (parts[0] || '').trim(),
      text: (parts[1] || '').trim(),
      pin: (parts[2] || '').trim()
    }
  })
  const out = ['<div class="timeline">']
  for (const it of items) {
    out.push(
      '<div class="step"><div class="n">' + it.label + '</div><div>' + it.text +
      (it.pin ? '<div class="pin">' + it.pin + '</div>' : '') + '</div></div>'
    )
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

export function splitLines(body) {
  return String(body)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
}
