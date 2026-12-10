// 站点侧的交互行为：抽卡、测验判定、自检清单勾选。
// 单文件版在 scripts/lib/html-theme.mjs 的 THEME_JS 里做同样的事。

function initDeck() {
  const deck = document.getElementById('deck')
  if (!deck) return
  const slots = Array.prototype.slice.call(deck.querySelectorAll('.card-slot'))
  if (!slots.length) return
  const pick = () => {
    slots.forEach((s) => s.classList.remove('on'))
    slots[Math.floor(Math.random() * slots.length)].classList.add('on')
  }
  pick()
  const draw = document.getElementById('draw')
  if (draw && !draw.dataset.bound) {
    draw.dataset.bound = '1'
    draw.addEventListener('click', pick)
  }
}

function initQuiz() {
  const quiz = document.getElementById('quiz')
  if (!quiz) return
  quiz.querySelectorAll('.opt').forEach((btn) => {
    if (btn.dataset.bound) return
    btn.dataset.bound = '1'
    btn.addEventListener('click', () => {
      const ok = btn.dataset.ok === '1'
      btn.classList.remove('right', 'wrong')
      btn.classList.add(ok ? 'right' : 'wrong')
      const why = btn.querySelector('.why')
      if (why) why.classList.add('show')
    })
  })
}

function initCheck() {
  // 一页可能有多张清单（附录 E 有 26 张），要按类取全部容器。
  // 用 getElementById 只会拿到第一张，其余的复选框全是死的。
  const boxes = Array.prototype.slice.call(document.querySelectorAll('.check input[type=checkbox]'))
  if (!boxes.length) return
  const key = 'harness-book-check:' + (location.pathname || 'unknown')
  let saved = []
  try {
    saved = JSON.parse(localStorage.getItem(key) || '[]')
  } catch (e) {
    saved = []
  }
  boxes.forEach((box, i) => {
    box.checked = saved[i] === true
    if (box.checked) box.parentNode.classList.add('done')
    if (box.dataset.bound) return
    box.dataset.bound = '1'
    box.addEventListener('change', () => {
      box.parentNode.classList.toggle('done', box.checked)
      const now = boxes.map((b) => b.checked)
      try {
        localStorage.setItem(key, JSON.stringify(now))
      } catch (e) {
        // 隐私模式下写不进去，勾选状态这次会话内仍然有效
      }
    })
  })
}

function initTerm() {
  document.querySelectorAll('.term').forEach((term) => {
    if (term.dataset.bound) return
    term.dataset.bound = '1'
    const steps = Array.prototype.slice.call(term.querySelectorAll('.term-step'))
    if (steps.length < 2) return
    const now = term.querySelector('.term-now')
    const prev = term.querySelector('[data-act="prev"]')
    const next = term.querySelector('[data-act="next"]')
    let i = 0
    const show = () => {
      steps.forEach((s, k) => s.classList.toggle('on', k === i))
      if (now) now.textContent = String(i + 1)
      if (prev) prev.disabled = i === 0
      if (next) next.disabled = i === steps.length - 1
    }
    if (prev) prev.addEventListener('click', () => { if (i > 0) { i -= 1; show() } })
    if (next) next.addEventListener('click', () => { if (i < steps.length - 1) { i += 1; show() } })
    show()
  })
}

export function initInteractive() {
  initDeck()
  initQuiz()
  initCheck()
  initTerm()
}
