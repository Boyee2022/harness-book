// 一道闸：页面上该有的交互元素，得真的在。
//
// 之前出过两次事故，两次都是九道闸全绿：
// ① 站点侧没有客户端脚本，测验按钮不响应、清单勾不上
// ② 附录 E 二十六张清单都写 id="check"，getElementById 只拿到第一张，
//    185 个复选框里 178 个是死的
//
// 这道闸查三样：
// 重复 id（限定在交互元素上，脚注的 fnref-N 重复是正常用法）
// 该有的交互标记成对出现
// sidecar 的判定键与正文选项一一对应（少一个键，那个选项就会被静默判成错）

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

// 脚注的 id 会被同一个引用重复输出，那是正常的，不查。
// 只查我们自己的交互元素：抽卡、测验、清单。
const INTERACTIVE_IDS = ['deck', 'draw', 'quiz', 'check']

export function checkPage(html, problems, label) {
  const push = (m) => problems.push(label + ': ' + m)

  // 重复 id 会让脚本只拿到第一个
  for (const id of INTERACTIVE_IDS) {
    const n = (html.match(new RegExp('id="' + id + '"', 'g')) || []).length
    if (n > 1) {
      push('id="' + id + '" 在本页出现 ' + n + ' 次，重复 id 会让脚本只拿到第一个')
    }
  }

  // 测验：每个选项都要有 data-ok，否则点了不知道对错
  const opts = [...html.matchAll(/class="opt"([^>]*)>/g)]
  for (const [i, m] of opts.entries()) {
    if (!/data-ok="[01]"/.test(m[1])) push('第 ' + (i + 1) + ' 个选项缺 data-ok 属性')
  }

  // 清单：复选框要成组，不能只有一个孤零零的
  const boxes = (html.match(/<input type="checkbox"/g) || []).length
  if (boxes > 0 && !/class="check"/.test(html)) push('有 ' + boxes + ' 个复选框，但没有 class="check" 容器')

  // 抽卡：按钮和卡面要同时在
  if (/id="draw"/.test(html) && !/class="card-slot"/.test(html)) push('有抽卡按钮，但没有卡面')
  if (/class="card-slot"/.test(html) && !/id="draw"/.test(html)) push('有抽卡卡面，但没有 id="draw" 按钮')

  return problems
}

export function checkDir(dir, problems) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.html'))
  for (const f of files) {
    checkPage(readFileSync(join(dir, f), 'utf8'), problems, f)
  }
  return problems
}

// 正文里的 (a) 到 (f) 选项，与 sidecar 里 quiz 的键必须一一对应。
// 少一个键，那个选项在页面上会被渲染成 data-ok="0"，即正确答案被判成错的。
export function checkQuizKeys(bookDir, problems) {
  for (const f of readdirSync(bookDir).filter((x) => /^[0-9][0-9]-.*[.]md$/.test(x))) {
    const md = readFileSync(join(bookDir, f), 'utf8')
    const keys = [...md.matchAll(/^\(([a-f])\)\s/gm)].map((m) => m[1])
    if (!keys.length) continue
    const side = join(bookDir, 'interactive', f.replace(/[.]md$/, '.json'))
    if (!existsSync(side)) {
      problems.push(f + ': 有 ' + keys.length + ' 个选项，但没有对应的 sidecar（interactive/' + f.replace(/[.]md$/, '.json') + '）')
      continue
    }
    let q = {}
    try {
      q = JSON.parse(readFileSync(side, 'utf8')).quiz || {}
    } catch (e) {
      problems.push(f + ': sidecar 解析失败')
      continue
    }
    for (const k of keys) {
      if (!q[k]) problems.push(f + ': 选项 (' + k + ') 在 sidecar 里没有判定，页面上会被判成错的')
      else if (typeof q[k].ok !== 'boolean' || !q[k].why) {
        problems.push(f + ': sidecar 里选项 (' + k + ') 缺 ok 或 why')
      }
    }
    for (const k of Object.keys(q)) {
      if (!keys.includes(k)) problems.push(f + ': sidecar 里有选项 (' + k + ')，正文里没有')
    }
  }
  return problems
}

function main() {
  const problems = []
  const siteDir = '.vitepress/dist'
  const singleDir = 'html'

  // 单文件版始终在产物里，先查它。
  if (existsSync(singleDir)) checkDir(singleDir, problems)
  else problems.push('单文件产物不存在：请先跑 node scripts/build-html.mjs')

  // 站点产物要先构建；没构建就跳过这一边，不算失败。
  if (existsSync(siteDir)) checkDir(siteDir, problems)

  // 判定键与正文选项的对应关系
  checkQuizKeys('book', problems)

  for (const p of problems) console.error(p)
  if (problems.length) {
    console.error('check-interactive: ' + problems.length + ' 处问题')
    process.exitCode = 1
    return
  }
  console.log('check-interactive: 交互元素齐全，判定键与正文对得上')
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) main()
