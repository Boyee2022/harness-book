---
kind: appendix
order: 103
part: 附录
title: 蓝本对照表
author: Boyee
lead: 同一件事，七家怎么做：四十九格逐项对照，每格一句话，句末指回一段能打开核对的原文件。
---

# 蓝本对照表

全书用到的七个蓝本，各锁在一个 commit 上。

| 蓝本 | commit |
|---|---|
| obra/superpowers | 22f0b46 |
| anthropics/claude-code | 2bc9f90 |
| github/spec-kit | be0c8d6 |
| bmad-code-org/BMAD-METHOD | 5b9138e |
| agentsmd/agents.md | d001185 |
| humanlayer/humanlayer | 08f6748 |
| deepseek-ai/deepseek-harness | da0d984 |

## 怎么读这张表

这张表按维度切成七块，每块七行。为什么不做成一张七乘七的大表：四十九格挤进一个屏幕，每格只剩四个字，谁也没法核对。切成小表，你只要找自己在的那一行。

表里的写法跟术语表：技能（skill）、插件（plugin）、子代理（subagent）、包（bundle）、预设（preset）、验收门（gate）。格子内只用中文，英文留给引证。

「无对应做法」是有信息的一格。七家解决的问题不一样，agents.md 只规定一份文件的格式，它没有插件这一层，是应该的，不是没想到。硬凑一格比空着更坏，因为那会让你以为它是可以抄的。

每格句末的上标指向篇末一行引证：仓库、commit、路径、起止行。表会过期，commit 不会。

## 先问

这一维度问的是：动手之前，它逼不逼你先说清。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 创意活开工前有四步要走：摆出几条方案让你挑、写设计文档、等你批准，再调用写计划那条技能。[^1] |
| anthropics/claude-code | 无对应做法：这个仓库管的是动作前后的拦截，不管开工前该问什么。 |
| github/spec-kit | 有一条单独的命令专找没说清的地方，最多问五个问题，答案写回规格文件。[^2] |
| bmad-code-org/BMAD-METHOD | 分析师这个角色负责「项目承诺之前」那一段，包括头脑风暴、市场与竞品调研。[^3] |
| agentsmd/agents.md | 无对应做法：它只规定 agent 读哪个文件，不规定什么时候该停下来问。 |
| humanlayer/humanlayer | 任务表单把「问题」列为 RPI 的第一相，四档流程里有三档从提问开始。[^4] |
| deepseek-ai/deepseek-harness | 有计划模式，文档里却写明它只是软性指引，只往请求里加一段提示，不读写审批状态。[^5] |

## 围栏

这一维度问的是：约束发生在动作之前，还是发生在一句道歉里。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 围栏写在技能正文里，用一句硬话收口：没有当场跑过的验证输出，就不许说完成。[^6] |
| anthropics/claude-code | 权限档位能 ask、能 deny、能关掉绕过模式，另有一条会失败的 CI 检查守着三项防护。[^7] |
| github/spec-kit | 命令执行前先读扩展配置，标成必跑的 hook 要真的跑完，才允许往下走。[^8] |
| bmad-code-org/BMAD-METHOD | 规矩写成仓库里的 policy，报告完成之前必须跑一遍 `quality.py`，跑不过就不算完。[^9] |
| agentsmd/agents.md | 明文写着离被改文件最近的那份规则赢，聊天里说的话压过一切，这是软围栏的定义。[^10] |
| humanlayer/humanlayer | 权限提示被接到网页端，人可以在另一个窗口里点同意或拒绝，不必守在终端前。[^11] |
| deepseek-ai/deepseek-harness | 审批单独一层：结果只有「允许一次」放行，其余一律拒绝。[^12] |

## 技能

这一维度问的是：一段规矩怎么在需要的时候才出现。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 技能写成文件，触发写进描述，正文讲顺序；作者的要求是先看见 agent 失败，再动手写。[^13] |
| anthropics/claude-code | 技能是插件里的一个可选目录，和命令、专门化代理、hook 并列。[^14] |
| github/spec-kit | 没有技能这个词，最接近的是命令模板；同一份文件在技能模式下被装成斜杠命令，仍靠人敲。[^15] |
| bmad-code-org/BMAD-METHOD | 每个角色和每道工序都是一条技能，描述里写清什么时候用、什么时候该跳过。[^16] |
| agentsmd/agents.md | 无对应做法。 |
| humanlayer/humanlayer | 技能按 `/rpi:` 前缀排成命令，create 系列写新件，iterate 系列原地改。[^17] |
| deepseek-ai/deepseek-harness | 技能是「可选的指令」，由提供方注册进目录，不进会话事件。[^18] |

## 工具

这一维度问的是：能力从哪里来，是接一个、改一个，还是自己造一个。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 不新增工具：`package.json` 里只声明技能目录和一个扩展入口。[^19] |
| anthropics/claude-code | 工具面靠权限清单收窄，写进 deny 的工具直接不可用。[^7] |
| github/spec-kit | 命令头部可以声明三条脚本，sh、ps、py 各一条，执行命令前先跑它们做检查。[^21] |
| bmad-code-org/BMAD-METHOD | 造工具本身是一门技能，Toolsmith 负责建、改、评、瘦身技能与模块。[^22] |
| agentsmd/agents.md | 无对应做法。 |
| humanlayer/humanlayer | 无对应做法：它站在会话这一层，工具由被托管的编码 Agent 提供。[^11] |
| deepseek-ai/deepseek-harness | 工具是注册表里的一个定义，执行走一条带把关的流水线。[^24] |

## 工作流

这一维度问的是：从一句话到一道验收门，中间有没有固定路径。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 头脑风暴、写计划、执行、完成前验证，四步各是一条独立技能。[^1][^25] |
| anthropics/claude-code | 无完整路径：命令目录里只有几个零散动作，这一条负责提交、推送、开 PR。[^26] |
| github/spec-kit | 一份 `workflow.yml` 把「规格、计划、任务、实现」串起来，中间带评审门。[^27] |
| bmad-code-org/BMAD-METHOD | 一条构建技能包办计划、编码、评审、验证，还写明哪类活该跳过。[^28] |
| agentsmd/agents.md | 无对应做法。 |
| humanlayer/humanlayer | 四档流程可选，RPI 从问题一路走到 PR，每一相都有对应命令。[^4] |
| deepseek-ai/deepseek-harness | 无对应做法：它有的是一个持久的完成目标，只记完成状态，不排步骤，路径留给你。[^30] |

## 编排

这一维度问的是：活分给几个人，谁先谁后，谁看谁的产出。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 一个独立问题派一个子代理，各自带干净上下文，同时开跑。[^31] |
| anthropics/claude-code | 插件里可以带专门化代理；市场里的代码评审插件就用多个代理打分，过滤误报。[^32] |
| github/spec-kit | 没有派活机制：并行只写在任务清单的 `[P]` 标记上，由人来分。[^33] |
| bmad-code-org/BMAD-METHOD | 一份 `roster.toml` 列出它提供的人和这些人组成的组，派对模式按这张表选人。[^34] |
| agentsmd/agents.md | 无对应做法。 |
| humanlayer/humanlayer | RPI 的技能会为聚焦任务起子代理，每个子代理用哪个模型、多少力气有单独规则。[^35] |
| deepseek-ai/deepseek-harness | 一个 `subagent_oar` 工具为每个任务选一个配好的外部运行时，各用独立上下文。[^36] |

## 插件

这一维度问的是：一次安装能带进来多少东西。

| 蓝本 | 做法 |
|---|---|
| obra/superpowers | 它以插件形式发布，从市场里装进来。[^37] |
| anthropics/claude-code | 仓库里挂着一份插件市场清单；一个插件能带命令、专门化代理、技能、hook 与 MCP。[^38][^14] |
| github/spec-kit | 包把扩展和工作流打成一件事，一条命令装进去。[^40] |
| bmad-code-org/BMAD-METHOD | 无插件包：它的分发单位是技能集合，前提是你的工具读得懂技能。[^41] |
| agentsmd/agents.md | 无对应做法。 |
| humanlayer/humanlayer | 插件把你自己开的会话镜像到网页端，另有一个技能包可以选装。[^11] |
| deepseek-ai/deepseek-harness | 每一部分都是插件；组合包决定装什么，预设决定默认行为。[^43][^44] |

## 谁走到了相反的方向

围栏这一格，两家给出了相反的答案。claude-code 把「不能」写成权限清单里的一行，deny 里的工具调用直接不可用[^7]；agents.md 在自己的 FAQ 里写，离被改文件最近的那份规则赢，聊天里说的话压过一切[^10]。同一个问题，约束放在哪，一个放进机制，一个放进文本。前者会被误伤，后者会被绕过，两种代价都真实存在。

先问这一格也一样。humanlayer 把「问题」列为流程的第一相[^4]；DSH 把计划模式写成软性指引，文档里主动声明它不读写审批状态[^5]。一个把提问当流程的一站，一个把计划当提示词（prompt）的一段。前者的代价是慢，后者的代价是可能被跳过。

编排这一格，两边连方向都不同。superpowers 遇到两个互不相关的问题，派两个子代理，各自的上下文从零开始[^31]；BMAD 先定一份名单，谁上场、谁成组写死在文件里[^34]。一个用隔离换干净，一个用固定班底换熟悉。前者每派一次都要把背景重讲一遍，后者一次只能有一个主角。

## 最容易犯的错

最常见的一种，是把这张表当排行榜，数谁的格子多。格子多只说明那家把这件事写成了文件，不说明它做得好。agents.md 只有一个格子有内容，因为它的全部主张就是「一份文件，谁都能读」[^10]。

更常见的错是横着抄一格。七家的每一格都嵌在它自己的加载方式里。你把 superpowers 那条「开工前先摆方案」抄进仓库，却没装那个在会话启动时注入提醒的 hook，模型根本不会去读它。[^45]表格能告诉你别人怎么解，告诉不了你把它接在哪。

还有一个错，是把「无对应做法」读成缺陷。一家没有某个东西，往往是它选了别的东西。spec-kit 不派活，因为它的任务清单默认由人来分[^33]；BMAD 不做插件包，是因为它把技能当成分发单位[^41]。读到那一格，该问的是「它拿什么替代」，不是「它怎么连这个都没有」。

## 这张表怎么维护

七个 commit 是锁死的。蓝本往前走了以后，表里的句子可能还对，行号一定不对，引证得重核一遍，术语表里管这叫版本复核。

加一格的门槛很低：找得到一个文件、一段话，就写；找不到，就写「无对应做法」。这条规矩反过来也管用，它挡住的是那种「感觉它应该有」的格子。

[^1]: `obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:1-32`

[^2]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:1-2`

[^3]: `bmad-code-org/BMAD-METHOD@5b9138e · skills/method/bmad-agent-analyst/SKILL.md:5-7`

[^4]: `humanlayer/humanlayer@08f6748 · apps/docs/reference/skills-workflows.md:9-16`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/plan.zh.md:1-5`

[^6]: `obra/superpowers@22f0b46 · skills/verification-before-completion/SKILL.md:10-20`

[^7]: `anthropics/claude-code@2bc9f90 · examples/settings/settings-strict.json:1-14`

[^8]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:21-31`

[^9]: `bmad-code-org/BMAD-METHOD@5b9138e · AGENTS.md:20-22`

[^10]: `agentsmd/agents.md@d001185 · components/FAQSection.tsx:13-20`

[^11]: `humanlayer/humanlayer@08f6748 · apps/riptide-claude-code-plugin/README.md:1-13`

[^12]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/approval.zh.md:1-5`

[^13]: `obra/superpowers@22f0b46 · skills/writing-skills/SKILL.md:10-16`

[^14]: `anthropics/claude-code@2bc9f90 · plugins/README.md:29-43`

[^15]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:48-53`

[^16]: `bmad-code-org/BMAD-METHOD@5b9138e · skills/method/bmad-agent-analyst/SKILL.md:1-3`

[^17]: `humanlayer/humanlayer@08f6748 · apps/docs/reference/skills-workflows.md:22-31`

[^18]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/skills.zh.md:5-5`

[^19]: `obra/superpowers@22f0b46 · package.json:15-22`

[^21]: `github/spec-kit@be0c8d6 · templates/commands/specify.md:7-10`

[^22]: `bmad-code-org/BMAD-METHOD@5b9138e · skills/toolsmith/bmad-toolsmith/SKILL.md:1-3`

[^24]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/tools.zh.md:9-11`

[^25]: `obra/superpowers@22f0b46 · skills/executing-plans/SKILL.md:8-10`

[^26]: `anthropics/claude-code@2bc9f90 · .claude/commands/commit-push-pr.md:1-3`

[^27]: `github/spec-kit@be0c8d6 · workflows/speckit/workflow.yml:1-7`

[^28]: `bmad-code-org/BMAD-METHOD@5b9138e · skills/method/bmad-build/SKILL.md:1-3`

[^30]: `deepseek-ai/deepseek-harness@da0d984 · packages/goal/README.zh.md:10-12`

[^31]: `obra/superpowers@22f0b46 · skills/dispatching-parallel-agents/SKILL.md:8-14`

[^32]: `anthropics/claude-code@2bc9f90 · .claude-plugin/marketplace.json:22-25`

[^33]: `github/spec-kit@be0c8d6 · templates/tasks-template.md:18-18`

[^34]: `bmad-code-org/BMAD-METHOD@5b9138e · skills/method/bmod-method/roster.toml:1-6`

[^35]: `humanlayer/humanlayer@08f6748 · apps/docs/reference/subagent-models.md:3-12`

[^36]: `deepseek-ai/deepseek-harness@da0d984 · packages/experimental/tool-subagent-oar/README.zh.md:10-12`

[^37]: `obra/superpowers@22f0b46 · README.md:58-81`

[^38]: `anthropics/claude-code@2bc9f90 · .claude-plugin/marketplace.json:1-10`

[^40]: `github/spec-kit@be0c8d6 · bundles/assess/bundle.yml:1-20`

[^41]: `bmad-code-org/BMAD-METHOD@5b9138e · README.md:35-35`

[^43]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:9-9`

[^44]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:23-23`

[^45]: `obra/superpowers@22f0b46 · hooks/hooks.json:1-17`
