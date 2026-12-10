# Happy Coding：快乐、高效、科学地与 AI 协作

> 作者：**Boyee**（[@Boyee2022](https://github.com/Boyee2022)）
>
> 在线阅读：<https://boyee2022.github.io/harness-book/>

用 AI 写软件，卡住新人的不是模型能力，是流程：你说了它不听、它写了但不对、一个脑子不够用、同样的坑踩三遍。

这本中文开源书按七部二十七篇，把「许愿 → 围栏 → 技能 → 工具 → 工作流 → 编排 → 插件」这条路走一遍。练手不要求付费 API，断网 clone 下来，只用 Git 和 Markdown 也能读全。

## 怎么读

站内是 VitePress 建的站（`/harness-book/`）；每一篇另有一份**单文件 HTML**（样式、脚本、图全部内联），放在 `html/` 目录，站点上也发了一份：`/harness-book/html/01-wishful-three-minutes.html`。想让同事看某一篇、或者断网看，直接发那个文件，不用装任何东西。

## 三种读法

1. 从头读。序，然后第 1 部一路到第 7 部。顺序是按依赖排的。
2. 按卡点跳读。每篇开头一行「如果你正遇到什么，读这篇」。
3. 只读部分。跳过动手部分，只做每篇末尾的判断题和自检清单。

如果你只有 30 分钟，读第 3 篇（把「做好」说成一句能判断的话）和第 5 篇（AGENTS.md 到底该写什么）。

## 目录

<!-- toc:start -->
- [为什么你说了它不听](book/00-preface.md)
- [1. 许愿的三分钟](book/01-wishful-three-minutes.md)
- [2. 上下文就是内存](book/02-context-is-a-budget.md)
- [3. 把「做好」说成一句能判断的话](book/03-make-done-judgeable.md)
- [4. harness 是什么：一个公式看懂 Agent](book/04-what-you-installed.md)
- [5. 软围栏：AGENTS.md 到底该写什么](book/05-soft-fence-agents-md.md)
- [6. 硬围栏：hooks 与拒绝](book/06-hard-fence-hooks.md)
- [7. 只读与最小权限：让「不能」替代「别」](book/07-readonly-least-privilege.md)
- [8. 围栏的代价：拦太死也会坏事](book/08-cost-of-fences.md)
- [9. 一段按需加载的指令](book/09-skill-on-demand.md)
- [10. 把一次成功冻成技能](book/10-freeze-a-success-into-skill.md)
- [11. 蒸馏：从会话日志里长出规则](book/11-distill-from-logs.md)
- [12. 技能的质检：触发、误触发、失效](book/12-skill-quality-gate.md)
- [13. 接一个：MCP 不改代码就扩能力](book/13-connect-mcp.md)
- [14. 改一个：覆盖工具的描述与默认行为](book/14-override-tool-description.md)
- [15. 造一个：给 harness 加自己的工具](book/15-build-your-own-tool.md)
- [16. 先问再写：五道闸](book/16-ask-before-writing.md)
- [17. 规格驱动：从一句话到可执行的任务](book/17-spec-driven.md)
- [18. 验收门：声称完成前必须跑的那一遍](book/18-acceptance-gate.md)
- [19. 如果让你重写一遍](book/19-rewrite-superpowers-backwards.md)
- [20. 子代理：隔离的上下文](book/20-subagent-isolated-context.md)
- [21. 只读评分器：默认 FAIL](book/21-readonly-grader-default-fail.md)
- [22. 按价格与角色分工](book/22-price-and-role-division.md)
- [23. 扇出、并行与合并顺序](book/23-fanout-parallel-merge.md)
- [24. 什么是包（bundle）：装的那一层，拆开长什么样](book/24-what-is-a-bundle.md)
- [25. 做你自己的第一个包（bundle）](book/25-your-first-bundle.md)
- [26. 发布、版本、别人装坏了怎么办](book/26-publish-version-broken-install.md)
- [附录 A 术语表](book/appendix-a-glossary.md)
- [附录 B 引用源清单](book/appendix-b-sources.md)
- [附录 C 蓝本对照表](book/appendix-c-comparison.md)
- [附录 D 给导师的 8 周计划](book/appendix-d-mentor-8-weeks.md)
- [附录 E 自查表总汇](book/appendix-e-checklists.md)
<!-- toc:end -->

## 进度

<!-- status:start -->
已发布（32 / 32）

- [为什么你说了它不听](book/00-preface.md)
- [1. 许愿的三分钟](book/01-wishful-three-minutes.md)
- [2. 上下文就是内存](book/02-context-is-a-budget.md)
- [3. 把「做好」说成一句能判断的话](book/03-make-done-judgeable.md)
- [4. harness 是什么：一个公式看懂 Agent](book/04-what-you-installed.md)
- [5. 软围栏：AGENTS.md 到底该写什么](book/05-soft-fence-agents-md.md)
- [6. 硬围栏：hooks 与拒绝](book/06-hard-fence-hooks.md)
- [7. 只读与最小权限：让「不能」替代「别」](book/07-readonly-least-privilege.md)
- [8. 围栏的代价：拦太死也会坏事](book/08-cost-of-fences.md)
- [9. 一段按需加载的指令](book/09-skill-on-demand.md)
- [10. 把一次成功冻成技能](book/10-freeze-a-success-into-skill.md)
- [11. 蒸馏：从会话日志里长出规则](book/11-distill-from-logs.md)
- [12. 技能的质检：触发、误触发、失效](book/12-skill-quality-gate.md)
- [13. 接一个：MCP 不改代码就扩能力](book/13-connect-mcp.md)
- [14. 改一个：覆盖工具的描述与默认行为](book/14-override-tool-description.md)
- [15. 造一个：给 harness 加自己的工具](book/15-build-your-own-tool.md)
- [16. 先问再写：五道闸](book/16-ask-before-writing.md)
- [17. 规格驱动：从一句话到可执行的任务](book/17-spec-driven.md)
- [18. 验收门：声称完成前必须跑的那一遍](book/18-acceptance-gate.md)
- [19. 如果让你重写一遍](book/19-rewrite-superpowers-backwards.md)
- [20. 子代理：隔离的上下文](book/20-subagent-isolated-context.md)
- [21. 只读评分器：默认 FAIL](book/21-readonly-grader-default-fail.md)
- [22. 按价格与角色分工](book/22-price-and-role-division.md)
- [23. 扇出、并行与合并顺序](book/23-fanout-parallel-merge.md)
- [24. 什么是包（bundle）：装的那一层，拆开长什么样](book/24-what-is-a-bundle.md)
- [25. 做你自己的第一个包（bundle）](book/25-your-first-bundle.md)
- [26. 发布、版本、别人装坏了怎么办](book/26-publish-version-broken-install.md)
- [附录 A 术语表](book/appendix-a-glossary.md)
- [附录 B 引用源清单](book/appendix-b-sources.md)
- [附录 C 蓝本对照表](book/appendix-c-comparison.md)
- [附录 D 给导师的 8 周计划](book/appendix-d-mentor-8-weeks.md)
- [附录 E 自查表总汇](book/appendix-e-checklists.md)

未发布（0）

- 无
<!-- status:end -->

## 检查

本仓库的格式与引证由八个零依赖的 Node 脚本守着，`npm run check` 一次跑完：

- `scripts/check-chapters.mjs`：配图、代码块长度与语言标识、标点、感叹号、自检清单项数
- `scripts/check-structure.mjs`：每篇的结构件（实验、记忆锚、反例框、只读部分、图号、lead/takeaway）
- `scripts/check-terms.mjs`：术语双写，只查术语表里标「是」的那十条
- `scripts/check-evidence.mjs`：引证格式、白名单、四十行上限、区间登记
- `scripts/check-links.mjs`：站内相对链接可达
- `scripts/gen-nav.mjs --check`：导航与清单一致
- `scripts/build-html.mjs --check`：`html/` 里的每份 HTML 与当前 md 一致
- `scripts/gen-evidence.mjs --check`：待登记的引证都已并入登记表

另外 `scripts/verify-citations.mjs` 会把每条引证拿去本地克隆的对应 commit 上核对行区间是否真实存在。

## 作者

作者 Boyee 负责判断与定稿：卡点真不真、结论站不站得住、哪些话该删。初稿、引证核对、版式与检查器由 agent 起草，逐条对着原文核过。

## 许可

正文按 CC BY-SA 4.0 授权，代码与示例按 MIT 授权，见 `LICENSE-CONTENT` 与 `LICENSE`。

© 2026 Boyee。本书不是任何仓库或产品的官方产物。
