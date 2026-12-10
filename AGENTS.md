# AGENTS.md — 本项目的工作约定

> 这份文件是本仓库的 agent 入口。它以后会变成书里第 5 篇的活例子，所以它自己得先守规矩。

## 这是什么

一本中文开源书：《Happy Coding——快乐、高效、科学地与 AI 协作》。
讲新人怎么从"许愿式编程"走到"围栏、技能、工具、工作流、编排、插件"，以七个公开仓库为蓝本（含 DSH），DSH 同时是执行环境（非必需）。

## 现在在哪一步

- 设计：**已定稿 v6**（七部二十七篇）。见 `docs/superpowers/specs/2026-12-07-harness-workflow-book-design.md`。
- 计划：**已写**。见 `docs/superpowers/plans/2026-12-07-harness-book-skeleton-and-pilot.md`（9 个任务）。
- 骨架与检查器：**已完成**（Task 1–4、7、8）。六个脚本（`check-chapters`、`check-terms`、`check-evidence`、`check-links`、`gen-nav`、`build-html`）、53 个测试、站点配置、两套 CI 都在，`npm run check` 全绿。
- 正文：**已发布序、第 1 篇、附录 A、附录 B**。第 2–26 篇与附录 C–E 仍是 `planned`；进度只看 `book/manifest.json`，不看记忆。
- 发布：**未做**（Task 9）。本机没有 `gh` CLI 与 token，建远端要人贴一次凭据。

## 必读顺序

1. `docs/CONTEXT.md` — 为什么做这本书、放弃了什么、决定怎么来的。
2. `docs/superpowers/specs/` 的设计文档 — 结构与约束的唯一权威。
3. `docs/superpowers/plans/` 的实施计划 — 当前要执行的那份。

## 硬规则

- **Markdown 是唯一内容源。** 站点只是渲染层；断网 clone 后不装任何东西也要能读全。
- **HTML 是产物，不是第二份稿子。** 正文只写一遍 md，`html/` 由 `node scripts/build-html.mjs` 生成；改完 md 必须重跑脚本，CI 用 `--check` 守住。版式约定见 `docs/HTML-RENDER.md`（时间线、卡片网格、对话、提示条、抽卡都是 md 里的行内注释）。
- **引证格式**：`<repo>@<7位commit> · <path>:<起>-<止>`；单条 ≤40 行；每条必须登记进 `evidence/sources.md`，登记以（仓库、commit、路径、起、止）为键，正文区间必须落在已登记区间内。
- **引证不写行内**：正文只放上标 `[^1]`，完整引证写在篇末的定义行，定义之间留空行。生成器把它变成指向该 commit 原文的链接（见 `docs/HTML-RENDER.md`）。
- **七个蓝本之外不引**：`obra/superpowers`、`anthropics/claude-code`、`github/spec-kit`、`bmad-code-org/BMAD-METHOD`、`agentsmd/agents.md`、`humanlayer/humanlayer`、`deepseek-ai/deepseek-harness`。
- **官网专栏例外**：`anthropic/engineering` 可以引，只引 Anthropic 官方 Engineering 专栏文章。官网文章没有 commit，用快照文件的内容哈希前七位当版本号，快照存在 `evidence/anthropic/`，引证链接指向原文页面。
- **不使用 `bettercallzaal/ZAOOS`**，任何形式都不引。
- **正文**：中文简体、全角标点、中英文之间一个空格、不出现感叹号；不设字数上下限，写够就停。
- **每篇建议按六段写**：`## 卡点`、`## 蓝本怎么解`、`## 落到你的仓库`、`## 你的最小版本`、`## 自检清单`、`## 思考题`。这是建议骨架，不强制，顺序和取舍由文章自己定；检查器只守配图、代码块、标点与术语，不查段式，也不查字数。至少配一张图、一处带星级的实验（spec §6.2）。
- **DSH 不是必需品**：动手部分需要它的地方，必须另给一条"无 harness 替代做法"。
- **不承诺提效倍数**；可以批评蓝本，但只写可复现的现象。

## 工作方式

- 检查器脚本一律用 `node --test` + fixture 驱动，不引入测试框架；除 VitePress 外不加依赖。
- 目录与侧边栏只能由 `scripts/gen-nav.mjs` 从 `book/manifest.json` 生成，禁止手改生成块；CI 用 `node scripts/gen-nav.mjs --check` 守住。
- HTML 只能由 `scripts/build-html.mjs` 从 md 生成，禁止手改 `html/` 里的文件；CI 用 `node scripts/build-html.mjs --check` 守住。
- 提交前缀：`chore:` 骨架与配置、`feat:` 检查器、`ci:` 流水线、`docs:` 正文。
- **改设计要先改 spec，再改计划**。不按记忆写章节。

## 两个已知坑

- 本地目录叫 `harness_book`（下划线），GitHub 仓库名计划叫 `harness-book`（连字符）。VitePress 的 `base` 跟仓库名走，不跟目录名走。
- 本机没有 `gh` CLI 与 token。首次创建远端仓库需要人贴一次凭据，或手动在网页建仓。
