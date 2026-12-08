# Harness 工作流手册 · 骨架与校准章 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 `/Users/boyee/Documents/work/dev/harness_book` 建起这本书的仓库与写作流水线，并产出序章与第 1 章，使整个仓库能推上 GitHub、跑通 CI、在 Pages 上被读到。

**Architecture:** Markdown 是唯一内容源（`book/`），`book/manifest.json` 是目录与进度的唯一清单，四个零依赖的 Node 检查器守住格式与引证，一个生成器把清单变成站点导航、README 目录与已发布/未发布清单（消灭目录漂移），VitePress 只做渲染层。所有检查用 `node --test` 与 fixture 驱动，不引入测试框架。

**Tech Stack:** Node 22（内置 `node --test`、`node:fs`）、VitePress 1.x（唯一 npm 依赖，仅站点用）、GitHub Actions + GitHub Pages。

**修订（2026-12-07，v5）：** 本计划执行完之后，按第 1 篇试写反馈取消了两条判据——字数上下限、段式强制。Task 1 里关于五段结构与字数的实现要点与对应测试已失效，检查器以 `scripts/check-chapters.mjs` 的现状为准：只守配图、代码块长度与语言标识、标点、感叹号、术语双写。

**Spec:** `docs/superpowers/specs/2026-12-07-harness-workflow-book-design.md`（v5）

## Global Constraints

- 正文：CC BY-SA 4.0；代码与示例：MIT。两个许可证文件都要有。
- 不设字数上下限，写够就停；代码块每块 ≤30 行且必须带语言标识。
- 每章建议按六段写（卡点、蓝本怎么解、落到你的仓库、你的最小版本、自检清单、思考题），不强制，检查器不查段式；另需一张 `图N-M` 与一处带星级的 `实验 N-M`。
- 术语表 ≤40 条；只有标「双写 = 是」的术语要求首次出现写成 `中文（english）`。
- 引证格式：`<repo>@<7位commit> · <路径>:<起>-<止>`；repo 只能是七个蓝本之一（六个方法论蓝本加 `deepseek-ai/deepseek-harness`）；单条连续引用 ≤40 行；每个引证必须登记进 `evidence/sources.md`，登记以（仓库、commit、路径、起、止）为键，正文区间必须落在已登记区间内。
- 中文简体、全角标点、中英文之间一个空格、正文不出现感叹号。
- Markdown 是唯一源：断网 clone 后不装任何东西也能读完全部内容。
- 目录、侧边栏与「已发布/未发布」清单只能由 `scripts/gen-nav.mjs` 从 `book/manifest.json` 生成，禁止手改生成块。
- 脚本不得依赖第三方 npm 包（VitePress 除外，只用于站点构建）。
- 测试命令用 `node --test "tests/**/*.test.mjs"`。**不要写 `node --test tests/`**——Node 22 会把目录当模块加载，直接失败（已实测：`Cannot find module '<cwd>/tests'`）。

## Review Focus

按「最可能咬到读者」排序。每一条都在它所属的任务里有对应测试。

1. **半角标点混进正文**：中文句子里出现 `,` `.` `!` `:` `?`，读者读到的是「机翻感」。检查器必须能抓到，且不误伤代码块、行内代码、链接 URL、英文括号。
2. **front matter 缺失或 `order` 重复**：导航生成错乱或整章在站点上消失（本地能读到、线上没有）。
3. **引证漂移**：正文写了 `superpowers@abc1234 · x.md:5-9`，但 `evidence/sources.md` 里没有覆盖这段区间的条目，或行号超出上限。半年后没人能查。
4. **Windows 路径**：用 `path.join` 而不是字符串拼 `/`；fixture 与目录遍历在 Windows 上也要能跑。
5. **占位章被当正文发布**：目录里列了 27 篇、只写了 2 篇，站点必须把它们标成「未发布」，而不是给出空白页。
6. **导航与清单漂移**：`nav.json`、README 目录块、状态清单都是生成物；有人手改或忘了重新生成时，CI 必须失败。

---

### Task 1: 共用解析库、章节检查器与仓库骨架

**Files:**
- Create: `package.json`, `.gitignore`, `LICENSE`, `LICENSE-CONTENT`, `README.md`（骨架）
- Create: `book/manifest.json`
- Create: `scripts/lib/md.mjs`
- Create: `scripts/check-chapters.mjs`
- Create: `tests/fixtures/chapters/ok.md`, `missing-section.md`, `long-code-block.md`, `halfwidth-punct.md`, `inline-code-punct.md`, `preface.md`
- Test: `tests/check-chapters.test.mjs`

**Interfaces:**
- Produces（`scripts/lib/md.mjs`，Task 2/3/4/8 共用）:
  - `parseFrontMatter(text): { kind, order, title, part, body }` — 只支持 `key: value` 单行；无 front matter 返回空字段
  - `countCjk(text): number`
  - `splitFences(text): { outside: string, blocks: Array<{ lang: string, lines: string[] }> }`
  - `stripInline(text): string` — 把行内代码与链接 URL 换成等长空格
  - `extractH2(text): string[]`
  - `collectChapters(dir): string[]` — 按字典序的 `.md` 绝对路径
- Produces（`scripts/check-chapters.mjs`）:
  - `checkChapter(text, file, opts?): string[]`

- [ ] **Step 1: 写 package.json、两个许可证、README 骨架与清单**

`package.json` 只声明脚本，不装依赖：

```json
{
  "name": "harness-book",
  "private": true,
  "type": "module",
  "scripts": {
    "check": "node --test \"tests/**/*.test.mjs\" && node scripts/check-chapters.mjs book/ && node scripts/check-terms.mjs book/ && node scripts/check-evidence.mjs && node scripts/check-links.mjs && node scripts/gen-nav.mjs --check",
    "docs:dev": "vitepress dev",
    "docs:build": "vitepress build"
  }
}
```

`LICENSE` 用 MIT 全文，版权行：`Copyright (c) 2026 Harness Book contributors`。
`LICENSE-CONTENT` 用 CC BY-SA 4.0 全文（从 https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt 取，粘贴全文）。
`.gitignore` 写：`node_modules/`、`.vitepress/dist/`、`.vitepress/cache/`、`.DS_Store`。

`README.md` 先只建骨架：书名一行，加两对生成块标记 `<!-- toc:start -->`/`<!-- toc:end -->` 与 `<!-- status:start -->`/`<!-- status:end -->`。手写内容留给 Task 8 补；先有标记，Task 4 的生成器才不会因为找不到标记而失败。

`book/manifest.json` 是目录与进度的唯一源，形状如下：

```json
{
  "title": "从许愿到插件",
  "entries": [
    { "order": 0, "file": "00-preface.md", "kind": "preface", "part": "序", "title": "为什么你说了它不听", "status": "planned" },
    { "order": 1, "file": "01-wishful-three-minutes.md", "kind": "chapter", "part": "第1部 许愿", "title": "许愿的三分钟", "status": "planned" },
    { "order": 101, "file": "appendix-a-glossary.md", "kind": "appendix", "part": "附录", "title": "术语表", "status": "planned" }
  ]
}
```

条目要写全：序 + 26 篇 + 附录 A–E，共 32 条，初始全部 `status: planned`。标题与 `part` 从设计文档 §6.1 的表抄；`file` 用 `NN-英文短名.md`（序与第 1 篇的名字已定：`00-preface.md`、`01-wishful-three-minutes.md`；其余按标题起短名，全小写、连字符分隔）。`part` 用设计文档的部名（`第1部 许愿`、`第2部 围栏`……），附录统一 `附录`。写完这一份之后，后续任务只改 `status`，不改结构。

- [ ] **Step 2: 写六个 fixture**

`ok.md` — 一份最小合格章（front matter `kind: chapter`、五个二级标题齐、五个 `- [ ]` 自检项、一小段带语言标识的代码块）。正文用 300 字左右的中文占位内容。检查器不查字数，这里只是让 fixture 短一点。

`missing-section.md` — 删掉 `## 你的最小版本` 一节。
`long-code-block.md` — 一个 31 行的 ```js 代码块。
`halfwidth-punct.md` — 正文里写 `这是一句, 用半角逗号的句子。`
`inline-code-punct.md` — 复制 `ok.md`，在正文里加一句：写成 ``kind: chapter`` 就行，参数见 [文档](https://example.com/?a=1)。其余不动，**不应**报任何标点或感叹号问题。
`preface.md` — `kind: preface`，只有 200 字，没有五段结构。

- [ ] **Step 3: 写失败的测试**

`tests/check-chapters.test.mjs` 覆盖八件事，每条一个 `test()`：

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkChapter } from '../scripts/check-chapters.mjs'
import { collectChapters, stripInline } from '../scripts/lib/md.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const fx = (name) => readFileSync(join(here, 'fixtures/chapters', name), 'utf8')

test('合格章节没有问题', () => {
  assert.deepEqual(checkChapter(fx('ok.md'), 'ok.md', { minCjk: 50 }), [])
})

test('缺一段会被指出', () => {
  const problems = checkChapter(fx('missing-section.md'), 'missing-section.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('你的最小版本')))
})

test('超过 30 行的代码块会被指出', () => {
  const problems = checkChapter(fx('long-code-block.md'), 'long-code-block.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('代码块')))
})

test('正文里的半角标点会被指出，代码块里的不会', () => {
  const problems = checkChapter(fx('halfwidth-punct.md'), 'halfwidth-punct.md', { minCjk: 50 })
  assert.ok(problems.some((p) => p.includes('半角标点')))
})

test('行内代码与链接里的半角标点不误报', () => {
  assert.deepEqual(checkChapter(fx('inline-code-punct.md'), 'inline-code-punct.md', { minCjk: 50 }), [])
})

test('preface 不要求五段结构', () => {
  assert.deepEqual(checkChapter(fx('preface.md'), 'preface.md', { minCjk: 50 }), [])
})

test('collectChapters 只收 .md 且按字典序', () => {
  const files = collectChapters(join(here, 'fixtures/chapters'))
  assert.ok(files.every((f) => f.endsWith('.md')))
  assert.deepEqual(files, [...files].sort())
})

test('stripInline 把行内代码换成等长空格', () => {
  const s = '写成 `kind: chapter` 就行'
  assert.equal(stripInline(s).length, s.length)
  assert.ok(!stripInline(s).includes(':'))
})
```

- [ ] **Step 4: 跑测试确认失败**

Run: `node --test tests/check-chapters.test.mjs`
Expected: 全部 FAIL，报 `Cannot find module '../scripts/lib/md.mjs'`

- [ ] **Step 5: 实现 `scripts/lib/md.mjs` 与 `scripts/check-chapters.mjs`**

`lib/md.mjs` 要点：

- `parseFrontMatter`：只支持 `key: value` 单行，`---` 之间；无 front matter 返回 `{kind:'', order:0, title:'', part:'', body:text}`。
- `countCjk`：`(text.match(/[\u4e00-\u9fff]/g) ?? []).length`。
- `splitFences`：按三个反引号切段，奇数段是块内；每块记下首行（语言标识）与行数。
- `stripInline`：把行内代码与 `](...)` 里的 URL 换成等长空格。只用于「这段算不算正文」的判断，长度不变便于定位。
- `extractH2`：抓 `^## (.+)$`。
- `collectChapters`：遍历目录、只收 `.md`、绝对路径、按字典序。

`check-chapters.mjs` 规则（照抄这些判据，不要发明别的）：

- 六段结构：仅当 `kind === 'chapter'` 检查；用 `## 卡点`、`## 蓝本怎么解`、`## 落到你的仓库`、`## 你的最小版本`、`## 自检清单`、`## 思考题` 六个字面量，顺序错位也要报。
- 字数：`kind === 'preface' || kind === 'appendix'` 用 6000 上限，否则 4000 上限；默认不设下限；`opts.minCjk`/`opts.maxCjk` 可覆盖。
- `kind === 'index'`（站点首页）：跳过字数、六段结构与自检清单，仍查标点与代码块。
- 代码块：块内首行必须是语言标识（非空、非纯空格），块内行数 > 30 报错。
- 半角标点与感叹号：先取 `splitFences().outside`，再过 `stripInline`，然后检查——紧邻中文字符（`[\u4e00-\u9fff]`）的半角 `, . ! ? : ;` 报错；出现 `！` 或 `!` 报错。
- 自检清单：`## 自检清单` 之后至少有 5 行以 `- [ ]` 开头。
- `file` 参数只用于报错前缀，格式 `file: 问题`。
- 可执行入口：用 `pathToFileURL(process.argv[1]).href === import.meta.url` 判断是否被直接执行（不要拼 `file://` 字符串，路径含空格会断）。是则对 `process.argv[2]` 目录跑 `collectChapters`，有任一问题 `process.exitCode = 1` 并打印。

- [ ] **Step 6: 跑测试确认通过**

Run: `node --test tests/check-chapters.test.mjs`
Expected: 8 个测试全 PASS

- [ ] **Step 7: 初始化仓库并提交**

```bash
cd /Users/boyee/Documents/work/dev/harness_book
git init -b main
git add package.json .gitignore LICENSE LICENSE-CONTENT README.md book/manifest.json scripts tests
git commit -m "chore: scaffold repo with manifest, shared md lib and chapter checker"
```

---

### Task 2: 术语表与术语检查器

**Files:**
- Create: `scripts/check-terms.mjs`
- Create: `book/appendix-a-glossary.md`
- Create: `tests/fixtures/terms/glossary.md`, `good-chapter.md`, `bad-chapter.md`
- Test: `tests/check-terms.test.mjs`

**Interfaces:**
- Consumes: `splitFences`、`stripInline`、`collectChapters`（Task 1）
- Produces:
  - `parseGlossary(md): Array<{ zh, en, bilingual: boolean, note }>`
  - `checkTerms(text, glossary): string[]` — 只检查 `bilingual === true` 的条目
  - `checkGlossarySize(entries): string[]` — 超过 40 条报错

- [ ] **Step 1: 写 glossary 与两份章节 fixture**

`tests/fixtures/terms/glossary.md` 用表格，表头固定四列：

```markdown
| 中文 | English | 双写 | 一句话 |
|---|---|---|---|
| 子代理 | subagent | 是 | 一次派出去、带着自己上下文的独立执行者 |
| 提交 | commit | 否 | 一次可回滚的变更记录 |
```

`good-chapter.md` 首次出现写成 `子代理（subagent）`。
`bad-chapter.md` 首次出现写成 `subagent` 且前面没有中文。

- [ ] **Step 2: 写失败的测试（六条）**

```js
test('解析术语表表格', () => {
  const entries = parseGlossary(readFileSync(join(here, 'fixtures/terms/glossary.md'), 'utf8'))
  assert.equal(entries.length, 2)
  assert.deepEqual(entries[0], { zh: '子代理', en: 'subagent', bilingual: true, note: '一次派出去、带着自己上下文的独立执行者' })
})

test('首次出现写成 中文（english） 通过', () => {
  assert.deepEqual(checkTerms(readFileSync(join(here, 'fixtures/terms/good-chapter.md'), 'utf8'), GLOSSARY), [])
})

test('只写英文不写中文会被指出', () => {
  const problems = checkTerms(readFileSync(join(here, 'fixtures/terms/bad-chapter.md'), 'utf8'), GLOSSARY)
  assert.ok(problems.some((p) => p.includes('subagent')))
})

test('双写标否的术语不检查', () => {
  assert.deepEqual(checkTerms('先 git commit 一次。', [{ zh: '提交', en: 'commit', bilingual: false, note: '' }]), [])
})

test('引证串与行内代码里的英文不误报', () => {
  const text = '见 `superpowers@a1b2c3d · skills/brainstorming/SKILL.md:1-20`，以及技能（skill）的定义。'
  assert.deepEqual(checkTerms(text, [{ zh: '技能', en: 'skill', bilingual: true, note: '' }]), [])
})

test('术语表超过 40 条会被指出', () => {
  assert.ok(checkGlossarySize(new Array(41).fill({})).length > 0)
})
```

- [ ] **Step 3: 跑测试确认失败**

Run: `node --test tests/check-terms.test.mjs`
Expected: FAIL，`Cannot find module`

- [ ] **Step 4: 实现 `scripts/check-terms.mjs`**

判据：

- `parseGlossary`：抓表格行（以 `|` 开头、不是表头、不是分隔行），按 `|` 切四段并 `trim`；`bilingual = 第三段 === '是'`。
- `checkTerms`：先把正文过 `splitFences().outside` 与 `stripInline`（引证串通常在行内代码里，一并剥掉），再对每个 `bilingual === true` 的术语取 `en` 首次出现的下标 `i`；不出现则跳过。要求 `i` 之前紧邻 `zh + '（'`，即 `text.slice(i - zh.length - 1, i) === zh + '（'`。**注意方向**：是「中文（」在前，不是「（中文」。
- `checkGlossarySize`：`entries.length > 40` 返回一条。
- 入口：解析 `book/appendix-a-glossary.md`，再逐章跑 `checkTerms`；失败 `exitCode = 1`。

- [ ] **Step 5: 写 `book/appendix-a-glossary.md` 首批 20 条**

front matter：`kind: appendix`、`order: 101`、`part: 附录`、`title: 术语表`（必须与 manifest 里附录 A 那条一致）。表头四列同上。首批 20 条必须覆盖：子代理、技能、工作流、插件、包（bundle）、预设、上下文、验收标准、规则、机制、只读评分器、子任务、工作树、提交、快照、版本复核、触发、提示词、验收门、编排。每条一句话解释，不写「赋能」这类词。

「双写」列的取值规则：英文在正文或引证里会真的出现，才标 `是`。首批里标 `是` 的只有这十条：子代理、技能、插件、包、预设、工作树、提示词、编排、只读评分器、验收门；其余十条标 `否`。

写完把 `book/manifest.json` 里附录 A 那条的 `status` 改成 `published`。

- [ ] **Step 6: 跑测试与真实检查**

Run: `node --test tests/check-terms.test.mjs && node scripts/check-terms.mjs book/`
Expected: 测试 PASS；对 `book/` 的检查此时只有术语表本身，PASS

- [ ] **Step 7: 提交**

```bash
git add scripts/check-terms.mjs tests book/appendix-a-glossary.md book/manifest.json
git commit -m "feat: glossary and term checker"
```

---

### Task 3: 引证清单与引证检查器（多源）

**Files:**
- Create: `scripts/check-evidence.mjs`
- Create: `evidence/sources.md`, `evidence/CHANGELOG.md`
- Create: `tests/fixtures/evidence/ok.md`, `bad-format.md`, `too-long.md`, `bad-repo.md`, `book-with-citation.md`, `book-with-unknown-citation.md`, `book-with-out-of-range.md`
- Test: `tests/check-evidence.test.mjs`

**Interfaces:**
- Consumes: `collectChapters`（Task 1）
- Produces:
  - `SOURCES: string[]` — 允许的七个仓库：`obra/superpowers`、`anthropics/claude-code`、`github/spec-kit`、`bmad-code-org/BMAD-METHOD`、`agentsmd/agents.md`、`humanlayer/humanlayer`、`deepseek-ai/deepseek-harness`
  - `parseEvidence(md): Array<{ repo, commit, path, start, end, why, checkedAt }>`
  - `checkEvidence(entries, opts?): string[]`
  - `extractCitations(text): Array<{ repo, commit, path, start, end }>`
  - `checkCitationsRegistered(citations, entries): string[]` — 区间包含，不是路径命中

- [ ] **Step 1: 定表结构并写 fixture**

`evidence/sources.md` 表头固定：`| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |`。正文引证写法：``superpowers@a1b2c3d · skills/brainstorming/SKILL.md:1-20``。

fixture 覆盖四种坏样本：commit 不是 7 位、起止倒置、区间跨 41 行、仓库不在 `SOURCES` 里；另加三份正文 fixture：区间落在已登记条目内（通过）、完全未登记（报错）、路径与 commit 相同但区间落在已登记条目之外（报错）。

- [ ] **Step 2: 写失败的测试（七条）**

```js
test('合法条目返回空问题列表', () => assert.deepEqual(checkEvidence(parseEvidence(fx('ok.md'))), []))
test('commit 格式不对', () => assert.ok(checkEvidence(parseEvidence(fx('bad-format.md'))).some(p => p.includes('commit'))))
test('区间超过 40 行', () => assert.ok(checkEvidence(parseEvidence(fx('too-long.md'))).some(p => p.includes('40'))))
test('仓库不在白名单', () => assert.ok(checkEvidence(parseEvidence(fx('bad-repo.md'))).some(p => p.includes('仓库'))))
test('正文引证落在已登记区间内则通过', () => assert.deepEqual(checkCitationsRegistered(
  extractCitations(fx('book-with-citation.md')), parseEvidence(fx('ok.md'))), []))
test('正文引证未登记会被指出', () => assert.ok(checkCitationsRegistered(
  extractCitations(fx('book-with-unknown-citation.md')), parseEvidence(fx('ok.md'))).length > 0))
test('路径相同但区间越界会被指出', () => assert.ok(checkCitationsRegistered(
  extractCitations(fx('book-with-out-of-range.md')), parseEvidence(fx('ok.md'))).length > 0))
```

- [ ] **Step 3: 跑测试确认失败**

Run: `node --test tests/check-evidence.test.mjs` → FAIL（模块不存在）

- [ ] **Step 4: 实现 `scripts/check-evidence.mjs`**

判据：

- `commit` 匹配 `/^[0-9a-f]{7,40}$/`；`repo` 必须在 `SOURCES` 里；`start`/`end` 为正整数且 `start <= end`；`end - start + 1 <= 40`（`opts.maxLines` 可改）。
- `checkedAt` 匹配 `/^\d{4}-\d{2}-\d{2}$/`。
- `extractCitations` 正则：`/([A-Za-z0-9._-]+\/[A-Za-z0-9._-]+)@([0-9a-f]{7,40})\s*·\s*([^\s:]+):(\d+)-(\d+)/g`。
- `checkCitationsRegistered`：对每条正文引证，找 `repo`、`commit`、`path` 相同且 `entry.start <= c.start && c.end <= entry.end` 的登记条目；找不到就报「未登记」。**只对上路径不算命中**——否则 40 行上限在正文侧失效。
- 入口：先校验 `evidence/sources.md`，再遍历 `book/` 抽引证做登记校验。用 `pathToFileURL` 判断直接执行。

- [ ] **Step 5: 填 `evidence/sources.md` 首批 3 条真实引证**

P0 只登记第 1 章真会用到的那几条，不要一次造 12 条孤儿：

1. humanlayer · 上下文工程的核心主张
2. superpowers · brainstorming 技能要求「先问再写」的前置触发语
3. superpowers · verification-before-completion 的「先跑再声称」

核对方式：`curl -s https://raw.githubusercontent.com/<repo>/<commit>/<path> | sed -n '<起>,<止>p'`，逐条确认语义。行号与 commit 必须实测，不许凭记忆。`evidence/CHANGELOG.md` 首行写 `2026-12-07 初版，3 条`。

**待登记清单**（随 P1–P4 对应章节写作时再登记，现在不核、不写）：claude-code 的 hooks 配置位置与可拒绝语义、claude-code 的权限 deny 规则、spec-kit 的 specify → plan → tasks → implement 四段、spec-kit 的扩展机制、BMAD 的快速通道与全深度分档、BMAD 的角色分工、agents.md 的最小 AGENTS.md 段落结构、agents.md 的「README for agents」定位原话、superpowers 的 writing-plans「计划即任务清单」。

- [ ] **Step 6: 跑测试与真实检查**

Run: `node --test tests/check-evidence.test.mjs && node scripts/check-evidence.mjs`
Expected: PASS，且 3 条全部通过格式、白名单与行数校验（此时 `book/` 里还没有正文引证，登记校验为空）

- [ ] **Step 7: 提交**

```bash
git add scripts/check-evidence.mjs tests evidence
git commit -m "feat: seven-source evidence registry with range-aware lookup"
```

### Task 4: 清单驱动的导航生成器

**Files:**
- Create: `scripts/gen-nav.mjs`
- Create: `tests/fixtures/nav/manifest.json`, `tests/fixtures/nav/book/01-a.md`, `book/02-b.md`, `book/appendix-a.md`, `book/stray.md`
- Test: `tests/gen-nav.test.mjs`

**Interfaces:**
- Consumes: `parseFrontMatter`、`collectChapters`（Task 1）
- Produces:
  - `readManifest(file): Array<{ order, file, kind, part, title, status }>`
  - `buildNav(entries, opts?): { sidebar: Array<{ text, items: Array<{ text, link? }> }>, nav: Array<{ text, link }>, warnings: string[] }`
  - `renderReadmeToc(entries): string` — 已发布目录块（`<!-- toc:start -->` 与 `<!-- toc:end -->` 之间）
  - `renderStatusLists(entries): string` — 已发布/未发布两张清单（`<!-- status:start -->` 与 `<!-- status:end -->` 之间）
  - `validateBook(entries, bookDir): string[]` — 三类问题：标 `published` 但文件缺失、`book/` 下有 `.md` 不在清单（`index.md` 除外）、front matter 与清单不一致

- [ ] **Step 1: 写 fixture**

`manifest.json` 四条：order 1（chapter，`第1部 许愿`，published）、order 2（chapter，`第1部 许愿`，planned）、order 101（appendix，published）、一条缺 `order` 的（应被跳过并告警）。`book/` 里放对应的 `01-a.md`、`02-b.md`、`appendix-a.md`（front matter 的 order/title/kind/part 与清单一致），再放一份不在清单里的 `stray.md`（应被 `validateBook` 指出）。

- [ ] **Step 2: 写失败的测试（八条）**

- 条目按 `order` 升序进 sidebar
- 未发布条目保留标题并带「（未发布）」，但没有 `link`
- 缺 `order` 的条目被跳过，且进 `warnings`
- `renderReadmeToc` 生成的链接形如 `- [1. 许愿的三分钟](book/01-wishful-three-minutes.md)`，只含已发布条目
- `renderStatusLists` 同时给出已发布与未发布两张清单
- `kind: appendix` 的条目归到「附录」分组
- `status: published` 但文件缺失 → `validateBook` 非空
- `book/` 下有 `.md` 不在清单 → `validateBook` 非空

- [ ] **Step 3: 跑测试确认失败**

Run: `node --test tests/gen-nav.test.mjs` → FAIL

- [ ] **Step 4: 实现 `scripts/gen-nav.mjs`**

要点：

- `slug` 用相对仓库根的路径（`book/01-wishful-three-minutes.md`），统一用 `path.posix.join` 保证 Windows 也产出 `/`。
- 分组规则：`kind === 'preface'` → 「序」；`kind === 'chapter'` → 按 `part` 分组，组序按该 part 首次出现的 `order`；`kind === 'appendix'` → 「附录」。
- 未发布条目：进 sidebar 的 `items`，`text` 后面加「（未发布）」，**不给 `link`**（VitePress 允许无链接条目）。这样目录页有 27 篇，但不会点出空白页。
- `nav`：首页 `/` 加每个有已发布章节的部的入口（链接到该部第一篇已发布章节）。
- 默认行为：读 `book/manifest.json`，跑 `validateBook`，写 `nav.json`，并就地替换 `README.md` 里两对标记之间的内容；缺标记则 `exitCode = 1`。
- `--check`：只比对不写盘。重新计算 `nav.json`、目录块与状态清单，与磁盘内容不一致就打印差异并 `exitCode = 1`。CI 用这个模式。

- [ ] **Step 5: 跑测试确认通过**

Run: `node --test tests/gen-nav.test.mjs` → 8 PASS

- [ ] **Step 6: 提交**

```bash
git add scripts/gen-nav.mjs tests
git commit -m "feat: manifest-driven nav generator with --check"
```

---

### Task 5: 序章

**Files:**
- Create: `book/00-preface.md`

- [ ] **Step 1: 写序章**

front matter：`kind: preface`、`order: 0`、`part: 序`、`title: 为什么你说了它不听`（与 manifest 一致）。

按此顺序写四件事：

1. 一个三分钟的场景：同一句「帮我加个通知」，第一版能跑，第二版改崩，第三版你把改动全退回去。（第二人称，≤200 字，不解释原因。）
2. 这本书不解决什么：不教提示词、不教某个工具的全部功能、不承诺提效倍数。
3. 七级地图：一张表说清七级各是「你现在能做到的事」，并在表下用一句话指出「大多数人卡在 1 级和 2 级之间」。
4. 三种读法 + 「如果你只有 30 分钟，读第 3 章和第 5 章」。第 5 章是软围栏 AGENTS.md，与第 3 章同属「先把话说清楚」这一段。**不要推荐第 11 章**——它依赖第 9、10 章，而且跳过第 2 部会丢掉这本书的核心论点（围栏先于技能）。

800–1500 字。不出现感叹号。

写完把 `book/manifest.json` 里序那条的 `status` 改成 `published`。

- [ ] **Step 2: 跑检查**

Run: `node scripts/check-chapters.mjs book/ && node scripts/check-terms.mjs book/`
Expected: 通过（序章不要求五段结构）

- [ ] **Step 3: 提交**

```bash
git add book/00-preface.md book/manifest.json
git commit -m "docs: preface"
```

---

### Task 6: 第 1 章（校准章）

**Files:**
- Create: `book/01-wishful-three-minutes.md`

- [ ] **Step 1: 写第 1 章**

front matter：`kind: chapter`、`order: 1`、`part: 第1部 许愿`、`title: 许愿的三分钟`。部名用设计文档 §6.1 的写法，不要写成别的。

五段各写什么：

- `## 卡点`：把序章那个三分钟场景拆成三个断点——没说清要什么、没给够上下文、没定什么叫完成。每个断点配一句读者真说过的话。结尾一句：这三个断点后面七级各修一个。
- `## 蓝本怎么解`：讲 humanlayer 的上下文工程主张——给 agent 的是够用的最小上下文，不是最多的上下文；以及 superpowers 的「先问再写」作为对照。**这一段必须带 2–3 条已登记引证**（从 Task 3 Step 5 那三条里挑），写成 ``humanlayer@<commit> · <path>:<起>-<止>`` 的形式并配一句语义说明。只给仓库链接不给行号，等于这一段没被检查器压过。
- `## 落到你的仓库`：三个可执行动作（一次只做一件时先写验收标准 / 把上次的成功请求存成模板 / 把无关文件排除出上下文），每个动作给「在哪个文件里写什么」。
- `## 你的最小版本`：动手部分（30 分钟，产出一张「三分钟清单」：要什么、给什么、怎么算完成，写进读者自己仓库的 `AGENTS.md` 旁边）+ 只读部分（10 分钟判断题：四个请求里哪几个会因为缺上下文必然返工，附答案与理由）。
- `## 自检清单`：≥5 条 `- [ ]`。

上限 4000 字、不设下限；至少一个 `> **反例**：` 框。

写完把 `book/manifest.json` 里第 1 篇的 `status` 改成 `published`。

- [ ] **Step 2: 跑全套检查**

Run: `node scripts/check-chapters.mjs book/ && node scripts/check-terms.mjs book/ && node scripts/check-evidence.mjs`
Expected: 全通过，且 `check-evidence` 这次真的校验到了正文里的引证

- [ ] **Step 3: 自查三问并记录**

与序章合并写进 `docs/review/p1-opening.md`：两篇各三行（能复述卡点 / 能做出最小版本 / 知道什么时候不该用），每行一个判断加依据。

- [ ] **Step 4: 提交**

```bash
git add book/01-wishful-three-minutes.md book/manifest.json docs/review/p1-opening.md
git commit -m "docs: chapter 1 (calibration)"
```

---

### Task 7: 站点

**Files:**
- Create: `.vitepress/config.mts`, `book/index.md`, `nav.json`（生成物）
- Modify: `package.json`（加 `devDependencies.vitepress`）

**Interfaces:**
- Consumes: `nav.json`（Task 4）

- [ ] **Step 1: 加依赖并写配置**

`npm i -D vitepress@^1`。`.vitepress/config.mts`：

```ts
import { defineConfig } from 'vitepress'
import nav from '../nav.json'

export default defineConfig({
  lang: 'zh-CN',
  title: '让 AI 按你的流程干活',
  description: '从一句对话到一条生产线',
  base: '/harness-book/',
  srcDir: 'book',
  outDir: '.vitepress/dist',
  themeConfig: {
    nav: nav.nav,
    sidebar: nav.sidebar,
    outline: { level: [2, 3], label: '本页' },
    docFooter: { prev: '上一章', next: '下一章' },
    search: { provider: 'local' }
  }
})
```

**偏离说明**：设计文档 §7.1 写的是 `site/` 目录；改为仓库根 `.vitepress/` + `srcDir: 'book'`，因为 VitePress 的 `srcDir` 指到 `book/` 后，Markdown 仍是唯一源，且少一层复制。这是建作者的实现决定，不改变设计意图。

- [ ] **Step 2: 写 `book/index.md`**

站点首页，带 front matter `kind: index`、`title: 首页`（它不在 manifest 里，`validateBook` 与 `check-chapters` 都按 `index.md` 特例处理）。内容：书名、一句话定位、三个入口（从头读 / 按卡点 / 只读部分）、当前版本与「已发布 N 章 / 计划 27 篇」。

- [ ] **Step 3: 生成导航并构建**

```bash
node scripts/gen-nav.mjs
npx vitepress build
```
Expected: 构建成功，`.vitepress/dist/index.html` 存在

- [ ] **Step 4: 本地预览并肉眼检查**

```bash
npx vitepress dev --port 5173
```
打开 `http://localhost:5173/harness-book/`，确认：侧边栏有「序」和「第1部 许愿」（与 manifest 的 `part` 一致），未发布条目显示「（未发布）」且点不开，正文中文无错行，代码块有高亮。

- [ ] **Step 5: 提交**

```bash
git add .vitepress book/index.md nav.json package.json package-lock.json
git commit -m "feat: vitepress site"
```

---

### Task 8: CI 与链接检查

**Files:**
- Create: `scripts/check-links.mjs`, `tests/check-links.test.mjs`
- Create: `.github/workflows/checks.yml`, `.github/workflows/pages.yml`
- Modify: `README.md`（补手写部分，保留两对生成块标记）

**Interfaces:**
- Produces: `extractLinks(md): Array<{ text, href }>`、`checkRelativeLinks(root, files): { missing: string[], external: number }`

- [ ] **Step 1: 写链接检查的测试**

两份 fixture：一份链接指向存在的文件（通过）、一份指向 `./nope.md`（报 missing）。断言外部链接只计数不报错。

- [ ] **Step 2: 跑测试确认失败**

Run: `node --test tests/check-links.test.mjs` → FAIL

- [ ] **Step 3: 实现 `scripts/check-links.mjs`**

跳过代码块内的行；`http(s)://` 只计数；相对路径按文件所在目录解析（Windows 用 `path`）；`#anchor` 只校验同文件内存在对应标题（`## 你的最小版本` → `#你的最小版本`，中文不转义）。入口默认 `root` 为仓库根、文件为 `book/` 下全部 `.md`。

- [ ] **Step 4: 补 README.md 的手写部分**

结构：书名 + 一句话 + 三种读法 + `<!-- toc:start -->`（生成块）+ `<!-- status:start -->`（生成块）+ 许可 + 一句「本书不是任何仓库或产品的官方产物」。

**两张清单都是生成物**：由 `gen-nav.mjs` 写进 `<!-- status:start -->`/`<!-- status:end -->` 之间，手写部分只留书名、读法、许可与声明。未发布条目的标题来自 manifest，所以不会有「手写清单忘了更新」这回事（Review Focus 第 5、6 条）。

- [ ] **Step 5: 写两个 workflow**

`checks.yml`：`on: [push, pull_request]`，`ubuntu-latest`，`actions/setup-node@v4` 且 `node-version: 22`，依次跑 `node --test "tests/**/*.test.mjs"`、`check-chapters`、`check-terms`、`check-evidence`、`check-links`、`node scripts/gen-nav.mjs --check`。不装 VitePress。

`pages.yml`：`on: push: branches: [main]` + `workflow_dispatch`，`permissions: pages: write, id-token: write`，步骤：checkout → setup-node 22 → `npm ci` → `node scripts/gen-nav.mjs` → `npx vitepress build` → `actions/upload-pages-artifact@v3`（`path: .vitepress/dist`）→ `actions/deploy-pages@v4`。

- [ ] **Step 6: 本地跑一遍完整 check**

Run: `npm run check`
Expected: 全部通过，退出码 0

- [ ] **Step 7: 提交**

```bash
git add scripts/check-links.mjs tests .github README.md nav.json
git commit -m "ci: checks and pages workflow"
```

---

### Task 9: 发布到 GitHub

**Files:**
- Modify: `.vitepress/config.mts`（确认 `base` 与仓库名一致）

- [ ] **Step 1: 确认远端仓库名与所有者**

仓库名固定 `harness-book`。`base` 必须是 `/<repo>/`；若用户用组织账号或改名，改这一行并重跑 `npx vitepress build`。

- [ ] **Step 2: 建远端并推送（需要人类凭据）**

```bash
git remote add origin git@github.com:<owner>/harness-book.git
git push -u origin main
```

若 SSH 未登记，改用 HTTPS 并由人类输入一次凭据。**不要**把 token 写进任何文件。

- [ ] **Step 3: 开启 Pages**

在仓库 Settings → Pages 选择 "GitHub Actions" 作为 Source。等 `pages.yml` 跑完。

- [ ] **Step 4: 验收**

- `https://<owner>.github.io/harness-book/` 可打开，侧边栏与正文正确，未发布条目不给出空白页
- 仓库首页 README 在 GitHub 上直接可读，目录链接可点
- `checks.yml` 在 main 上为绿

- [ ] **Step 5: 打标签**

```bash
git tag v0.0.1-skeleton && git push origin v0.0.1-skeleton
```

---

## 自检记录（写完计划后执行）

- **Spec 覆盖**：§7.1 目录结构（Task 1/2/3/4/8，含 `book/manifest.json` 与 `scripts/lib/md.mjs`）、§7.2 双通道（Task 7/8）、§7.3 许可（Task 1）、§7.4 五道闸（Task 1/2/3/4/8）、§6.2 五段模板（Task 1/6）、§6.3 两种练法（Task 6；示例仓库 `exercises/starter/` **不在 P0**，第 1 章的动手部分写在读者自己仓库里）、§6.4 多源引证（Task 3）、§6.5 术语双写（Task 2）、§8 P0（Task 1–9）、§9 验收 1–6（Task 6 Step 3、Task 8、Task 9）。第 2–7 部与 P1–P4 不在本计划内，另出计划。
- **类型一致性**：`parseFrontMatter`/`splitFences`/`stripInline`/`collectChapters` 在 Task 1 的 `scripts/lib/md.mjs` 定义，Task 2/3/4/8 消费；`nav.json` 的 `{nav, sidebar, warnings}` 形状在 Task 4 产出、Task 7 消费；`book/manifest.json` 的条目形状在 Task 1 定义、Task 2/4/5/6/8 消费。
- **Review Focus 落点**：1→Task 1 Step 5（先剥代码块与行内代码）+ `inline-code-punct.md`；2→Task 1 Step 5 与 Task 4 的 front matter 一致性校验；3→Task 3 的白名单与区间包含校验；4→Task 4 用 `path.posix`、Task 8 用 `path`；5→Task 4 的未发布条目与 Task 8 的生成块；6→Task 4 的 `--check` 与 Task 8 Step 5。
- **比例**：本计划约 450 行，spec 约 340 行，同量级；代码块只出现在测试与配置里，章节正文只给结构与要求，不代写。

## 修订记录

- **2026-12-07 去掉每章字数下限**，保留上限；检查器默认不设下限，`opts.minCjk` 仍可覆盖。
- **2026-12 讲义体四件套**（参考《深入理解 AI Agent》）：章模板由五段改为六段，新增 `## 思考题`；每章需一张 `图N-M`、一处带星级的 `实验 N-M`、一句记忆锚，个人判断标出处；章节字数上限由 4000 放宽到 6000；引证白名单不扩大，改版时再议。检查器增加「六段」与「配图」两条判据。
- **2026-12 第 1 篇改写为样章**：加图 1-1、实验 1-1、思考题两道，按样章决定其余篇目是否照此写。
