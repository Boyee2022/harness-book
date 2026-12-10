---
kind: appendix
order: 102
part: 附录
title: 引用源清单
author: Boyee
generated: true
---

这本书只引七个公开仓库，全部绑 commit。每一行是一处引证：仓库、commit、路径、行区间、用在哪几篇、为什么引它、什么时候核对的。

核对方式：把 commit 换成全长，用 `raw.githubusercontent.com/<仓库>/<全长>/<路径>` 打开，核对那几行是不是正文说的那件事。七个仓库的全长 commit 在 `evidence/commits.json`。

| 仓库 | commit | 路径 | 行区间 | 用在 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 1-33 | 1 许愿的三分钟、3 把「做好」说成一句能判断的话 | 技能自述「你建的是你以为对方想要的东西」，以及动手前的四步门槛 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 114-119 | 1 许愿的三分钟 | 要求开放式提问、不带示例答案：对方自己的话带着意图，选项给不了 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 269-283 | 1 许愿的三分钟、6 硬围栏：hooks 与拒绝、16 先问再写：五道闸 | 硬闸：设计文档没被批准之前，不许写产品代码、装依赖、建项目 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 285-294 | 1 许愿的三分钟、16 先问再写：五道闸 | 红旗表：给菜单会引导，没听过的默认值无法否决 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 10-38 | 3 把「做好」说成一句能判断的话 | 「没有新证据不许声称完成」的原文，以及五步闸的写法 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `.claude/skills/grill-me/SKILL.md` | 5-9 | 1 许愿的三分钟、3 把「做好」说成一句能判断的话、16 先问再写：五道闸 | grill-me 的三条规则：走完设计树、一次只问一个、能查的不要问人 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-ui/src/components/ContextWarningBanner.tsx` | 9-14 | — | 产品界面上「上下文快满了，另开会话」这句提示，是上下文预算的现场证据 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-ui/src/lib/context-warning.ts` | 3-18 | — | 上下文告警阈值按模型大小取不同刻度，说明产品把上下文当有刻度的预算而不是靠感觉 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `CLAUDE.md` | 63-72 | 2 上下文就是内存 | 仓库自述：把几千条警告倒进上下文会淹掉窗口，解法是只查一个路径、输出落到文件再 grep | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `.claude/skills/grind-research/SKILL.md` | 12-15 | — | 事实要完整读进来再分头查，说明事实与决策可以分层 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `.claude/skills/grind-research/SKILL.md` | 108-112 | — | 派子代理分头查，尽量少占上下文，是少占位置的直接做法 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-claude-code-plugin/README.md` | 51-53 | 2 上下文就是内存 | 任务文件夹的地址随提示词送进来、压缩之后再送一次，压缩命令也在同一段 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-claude-code-plugin/hooks/mod.ts` | 238-241 | — | 代码层证据：提示词里补一段指针，压缩之后重发，指针代替全文 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/anthropic-best-practices.md` | 13-20 | 2 上下文就是内存 | 上下文窗口是公共资源，技能与系统提示、历史、元数据、请求抢同一个池子 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/SKILL.md` | 79-80 | 2 上下文就是内存 | 自己看 diff 会烧掉推进工作要用的上下文；交出去的是精确裁剪的上下文，不是整段历史 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `docs/quickstart.md` | 42-52 | 3 把「做好」说成一句能判断的话 | 完整路径里 clarify、checklist、analyze 被列为质量关卡，说明尺子定在动手之前 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 106-118 | 3 把「做好」说成一句能判断的话 | 成功标准是必填段，注释要求与技术无关且可度量；SC-001 到 SC-004 的写法 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 88-99 | 3 把「做好」说成一句能判断的话、17 规格驱动：从一句话到可执行的任务 | 功能要求带编号，FR-006 把「没定」写成 NEEDS CLARIFICATION 而不是猜一个 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 180-190 | — | 强制用待澄清标记标出歧义、最多三个、只问会改变做法的决定 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/plan-template.md` | 33-37 | 3 把「做好」说成一句能判断的话 | 计划层的性能目标、约束、规模三个字段，每个例子尾巴上都缀着待澄清出口 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 194-204 | — | 把规格自检清单称作需求的单元测试，含「要求可测」「成功标准可度量」两条 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/checklist-template.md` | 8-9 | 3 把「做好」说成一句能判断的话 | 打勾只表示要求的质量被复核通过，不表示实现做完了 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 79-84 | 3 把「做好」说成一句能判断的话 | 实现前读清单状态当闸门，有未勾项就停下来问人 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 56-60 | 3 把「做好」说成一句能判断的话 | 澄清流程预期在出计划之前跑完，尺子写在动手之前 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 322-343 | 3 把「做好」说成一句能判断的话 | 成功标准指南把「API 响应时间低于 200 毫秒」列为反面例子 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 109-146 | — | 仓库自述的 12 小时对 15 分钟对账，正文明确不拿它当事实 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 38-48 | 3 把「做好」说成一句能判断的话 | 常见失败表最后一行：需求被满足需要逐行对清单，光测试通过不够 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `README.zh.md` | 11-13 | 4 你每天在用的那个东西是什么、13 接一个：MCP 不改代码就扩能力、26 发布、版本、别人装坏了怎么办 | 开发者预览声明：未来会出现破坏兼容性的变更，用于说明本篇结构描述绑 commit 而非「最新版」 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 9-11 | 4 你每天在用的那个东西是什么 | 一切皆插件：插件贡献服务与副作用，没有需要打补丁的特权内核，用于解释「插件」的字面含义 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/tools.zh.md` | 9-11 | 4 你每天在用的那个东西是什么 | ToolDefinition 是一条注册进去的工具定义，注册表持有这些定义，用于说明工具从哪来 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 17-21 | 4 你每天在用的那个东西是什么 | profile 是具名组装，组合包是配置项与挂载代码的分发格式，两者用 package.json 的 dsh 字段声明 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 23-25 | 4 你每天在用的那个东西是什么 | dsh-base 是共享第一层，以及各层 patch 的叠放顺序与「按 id 定位、替换整条 config」的规则 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 86-86 | 4 你每天在用的那个东西是什么 | 组合包是一份应用到空 profile 根之上的 insert 列表，不挂服务、不发事件、不持有状态 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/cordis.patch.yml` | 15-25 | 4 你每天在用的那个东西是什么 | 组合包实体的真实配置样例：一行一个插件 id 与名字 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 88-90 | 4 你每天在用的那个东西是什么 | 组合机制：patch 替换目标行整个 config，后面的层按 id 覆盖行，最后一次写入生效 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 35-43 | 4 你每天在用的那个东西是什么 | 最小自定义 profile：一个 package.json，在 dsh.profile.bundles 里列出组合包 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/README.zh.md` | 32-32 | 4 你每天在用的那个东西是什么、25 做你自己的第一个包（bundle） | 树外组合包通过 dsh plugin --profile &lt;name&gt; add &lt;package&gt; 装进 profile | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/preset/agent-preset/README.zh.md` | 29-37 | 4 你每天在用的那个东西是什么 | 预设的声明方式：在 Cordis YAML 里写死 Agent 的子插件列表，可同时声明多个由会话选 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 35-43 | 4 你每天在用的那个东西是什么、13 接一个：MCP 不改代码就扩能力 | MCP 最小配置：每台服务器一条配置项，工具随即进入模型工具列表 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 86-86 | 4 你每天在用的那个东西是什么、13 接一个：MCP 不改代码就扩能力 | 工具名带服务器前缀 mcp__&lt;serverName&gt;__&lt;tool&gt;，名称稳定所以会话历史与权限规则重启后仍有效 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 31-37 | 4 你每天在用的那个东西是什么、24 什么是包（bundle）：装的那一层，拆开长什么样 | dsh --profile web --dump-config 打印本机真正启动的配置树，任何一条都可用自己的 patch 替换 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/FAQSection.tsx` | 13-15 | 5 软围栏：AGENTS.md 到底该写什么 | AGENTS.md 没有必填字段，标题随你写，agent 只是解析文本：软围栏「不被强制」的第一手依据 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/WhySection.tsx` | 18-26 | 5 软围栏：AGENTS.md 到底该写什么 | README 给人看，AGENTS.md 装 agent 需要但会弄脏 README 的构建步骤、测试与约定：解释为什么放在仓库里 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/FAQSection.tsx` | 23-25 | 5 软围栏：AGENTS.md 到底该写什么 | FAQ 答「会尝试执行相关的程序化检查」：软围栏会被忽略的原文 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/FAQSection.tsx` | 18-20 | 5 软围栏：AGENTS.md 到底该写什么 | FAQ 答规则冲突时最近的文件赢、聊天里的话压过一切：软围栏会被绕过的原文 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 131-139 | 5 软围栏：AGENTS.md 到底该写什么 | 嵌套文件只随文本读取附上、压缩后不恢复、中途改动不再通报：软围栏换会话就忘与规则过时的原文 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/FAQSection.tsx` | 28-29 | 5 软围栏：AGENTS.md 到底该写什么 | FAQ 答「把 AGENTS.md 当活文档」：规则过时需要人养的原文 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/WhySection.tsx` | 57-59 | 5 软围栏：AGENTS.md 到底该写什么 | 不引入专有文件、选一个谁都能用的名字和格式：开放格式的原文 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/HowToUseSection.tsx` | 35-38 | 5 软围栏：AGENTS.md 到底该写什么 | 子包各放一份、最近的优先：落点位置二的原文 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `AGENTS.md` | 8-15 | 5 软围栏：AGENTS.md 到底该写什么 | 蓝本自己的 AGENTS.md：用 npm run dev 而不是 npm run build，并给出理由 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `AGENTS.md` | 30-37 | 5 软围栏：AGENTS.md 到底该写什么 | 蓝本自己的 AGENTS.md：命令与用途两列的命令表 | 2026-12-07 |
| agentsmd/agents.md | d001185 | `components/HowToUseSection.tsx` | 16-26 | 5 软围栏：AGENTS.md 到底该写什么 | 推荐写的五类内容：项目概览、构建与测试命令、代码风格、测试说明、安全注意事项 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 3-19 | 5 软围栏：AGENTS.md 到底该写什么 | claude-code 把 AGENTS.md 当 CLAUDE.md 读，四档模式、默认档的判定 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 30-41 | 5 软围栏：AGENTS.md 到底该写什么 | 文件由引擎渲染进上下文并按名字报出：软围栏的机制底牌 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 5-8 | 5 软围栏：AGENTS.md 到底该写什么 | 仓库自己的 CLAUDE.md 写「三条防护别破坏」 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 30-37 | 5 软围栏：AGENTS.md 到底该写什么、18 验收门：声称完成前必须跑的那一遍 | 让那条文字不塌的是 workflow-hardening.yml 这个会失败的检查 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 3-7 | 6 硬围栏：hooks 与拒绝 | 蓝本自带的 hook 样例开头：PreToolUse 钩子、给 Bash 工具用、在执行之前按规则检查命令 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 13-27 | 6 硬围栏：hooks 与拒绝 | hook 的注册写法：hooks 对象、PreToolUse 数组、matcher 写 Bash、command 类型指向脚本 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 56-79 | 6 硬围栏：hooks 与拒绝 | 硬围栏的机制原文：从标准输入读 JSON 取 command，正则命中后退出码 2 挡住工具调用并把理由回给模型 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-lax.json` | 2-5 | 6 硬围栏：hooks 与拒绝 | 宽松档：permissions 里只有 disableBypassPermissionsMode 一条 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 2-13 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 严格档：ask 放 Bash、deny 放 WebSearch 与 WebFetch，加上 allowManagedPermissionRulesOnly 与 allowManagedHooksOnly | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 13-21 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 蓝本自列的两档对照表：挡权限规则、挡钩子、禁联网、命令先批准 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 27-27 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | sandbox 只作用于 Bash 工具，不作用于 Read、Write、WebSearch、WebFetch、MCP、hooks 与内部命令：钩子管不到 harness 之外 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/README.md` | 3-6 | 6 硬围栏：hooks 与拒绝 | mod 的定义：住在 hooks 模块里的 Claude Code 插件，一个 register 入口把引擎事件挂成函数 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/README.md` | 10-10 | 6 硬围栏：hooks 与拒绝 | sec-default 坐在最外层，不让别人装的插件抢在权限检查之前跑掉模型的调用 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/README.md` | 253-257 | 6 硬围栏：hooks 与拒绝 | Deny rules hold 一节：插件只能收紧拒绝，不能放松，拒绝本身也可以被拒绝 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 11672-11672 | 6 硬围栏：hooks 与拒绝 | Bash 权限规则支持在任意位置放通配符，例子 Bash(npm *)、Bash(* install)、Bash(git * main) | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 10083-10084 | 6 硬围栏：hooks 与拒绝 | 权限规则匹配有 bug：管道命令里混 cd 时 deny 规则会被降级成一次询问 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 9832-9834 | 6 硬围栏：hooks 与拒绝 | 三条连着的修补：危险删除路径、外壳包装命令、find -exec 与 -delete：围栏与模型是长跑 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `hooks/hooks.json` | 1-18 | 6 硬围栏：hooks 与拒绝 | superpowers 唯一的 hook：SessionStart 注一段引导文字，不拦任何动作 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 245-251 | 6 硬围栏：hooks 与拒绝 | 「A hook system is not a session-start event.」提醒先确认要的那个事件真的存在 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/experimental/hook-protocol/README.zh.md` | 34-40 | 6 硬围栏：hooks 与拒绝 | 退出码语义：2 阻塞提示词或工具调用并展示原因，其余退出码是非阻塞失败 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/experimental/hooks-claude-code/README.zh.md` | 34-34 | 6 硬围栏：hooks 与拒绝 | settings 文件里的 hooks 键同样会被读到：钩子可以注册在 settings 里 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/experimental/hooks-claude-code/README.zh.md` | 58-66 | 6 硬围栏：hooks 与拒绝 | 七个 hook 事件各能做什么：SessionStart 到 SubagentStop 的完整表 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-lax.json` | 1-6 | 7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 最松的一档：只关掉跳过权限模式并堵住插件市场 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 2-13 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 严格的一档：Bash 每次都要问、联网工具直接拒、用户与项目自写的权限规则不生效 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-bash-sandbox.json` | 1-18 | 7 只读与最小权限：让「不能」替代「别」 | 沙箱的一档：命令关进受限环境跑，且不留逃出口 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 5-5 | 7 只读与最小权限：让「不能」替代「别」 | 设置文件可以放在层级里的任一层：权限配置的三个落点 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 13-21 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 三档设置的对照表：问、拒、关是三种做法不是三个强度 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-hipaa.json` | 18-47 | 7 只读与最小权限：让「不能」替代「别」 | deny 列表里 Read 与 Edit 成对出现：读和写是两种能力，凭据要同拒 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README-hipaa.md` | 46-47 | 7 只读与最小权限：让「不能」替代「别」 | denyWrite 只管沙箱里的命令，不管 Claude 自己的文件编辑，所以要补 Edit 规则 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/hooks/policy/permission-policy-set.ts` | 13-22 | 7 只读与最小权限：让「不能」替代「别」 | 权限策略的判定只看键在不在不看值：让「不能」比「别」更硬的第一手依据 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/hooks/policy/deny-rules-hold.ts` | 6-19 | 7 只读与最小权限：让「不能」替代「别」 | deny 规则默认压得住用户装的插件，写错的值放松不了任何东西 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/hipaa-default/README.md` | 41-42 | 7 只读与最小权限：让「不能」替代「别」 | 一条 Read 规则罩住的目录，Grep 与 Glob 整个算不可读：覆盖面比想象中宽 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/hipaa-default/README.md` | 64-68 | 7 只读与最小权限：让「不能」替代「别」 | 内容规则只管命令的表面写法，管不住程序跑起来之后做的事：机制本身的边界 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `.claude/commands/commit-push-pr.md` | 1-3 | 7 只读与最小权限：让「不能」替代「别」 | 列出具体子命令的命令白名单写法 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `.claude/commands/triage-issue.md` | 1-3 | 7 只读与最小权限：让「不能」替代「别」 | 只准一个脚本的命令白名单写法 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 17-24 | 7 只读与最小权限：让「不能」替代「别」 | 蓝本给自己写的规矩：只给这次活需要的工具，保留 disallowedTools 列表 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `plugins/README.md` | 25-25 | 7 只读与最小权限：让「不能」替代「别」 | 项目级设置放在 .claude/settings.json：落点一的依据 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/sandbox.md` | 9-11 | 7 只读与最小权限：让「不能」替代「别」 | 另一套 harness 的三档沙箱模式：read-only、workspace-write、danger-full-access | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/sandbox.md` | 30-30 | 7 只读与最小权限：让「不能」替代「别」 | 执行力度是报告出来的事实，full 与 partial 要说清：只写「已开启沙箱」不算数 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-lax.json` | 1-6 | 7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 松档配置只有两行：分档而不是一刀切的实物 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 1-28 | 8 围栏的代价：拦太死也会坏事 | 严档配置共二十八行：围栏加重的规模是可以数的 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 2-13 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 严档多出的三件事：Bash 全要问、拒绝 WebSearch 与 WebFetch、屏蔽用户与项目自写的 allow/ask/deny | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 3-3 | 8 围栏的代价：拦太死也会坏事 | 「当起点，按需要调」：蓝本对围栏松紧的态度 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 10-11 | 8 围栏的代价：拦太死也会坏事 | 警告：这些片段可能不受支持或不正确，配置的正确性由使用者负责 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 13-21 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 三档配置的对照表：给的是分档，不是一份最严配置 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 24-24 | 8 围栏的代价：拦太死也会坏事 | 「合并片段以达到你想要的配置」：目标是想要什么，不是拦住什么 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 27-27 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | sandbox 只作用于 Bash，不覆盖 Read/Write/WebSearch/WebFetch/MCP/hooks：围栏的覆盖面必须写出来 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 36-45 | 8 围栏的代价：拦太死也会坏事 | 两条按命令字符串匹配的正则：第二类误伤（挡住字面、放过真正的风险）的实物 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 74-79 | 8 围栏的代价：拦太死也会坏事 | 命中后以退出码 2 拒绝这次工具调用：硬围栏的动作本身 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 2200-2200 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | 没人能问的时候直接拒绝：误伤在无人值守时最贵 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 5632-5632 | 8 围栏的代价：拦太死也会坏事 | 危险的 rm 等两分钟再答、然后拒绝并给改写提示，让无人值守会话继续：蓝本给硬拒绝加的兜底 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 1844-1844 | 8 围栏的代价：拦太死也会坏事 | ExitWorktree 在没人能回答时拒绝：清理工作树被挡的原文 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 9540-9540 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | bypass 模式绕过对 .claude/、.git/、.vscode/ 与 shell 配置的写入提示：逃生舱边界在往回收 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 10084-10084 | 8 围栏的代价：拦太死也会坏事 | deny 规则在混了 cd 的管道命令里被降级成提示：字符串判断不可靠的原文 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 8738-8738 | 8 围栏的代价：拦太死也会坏事 | hook 的 if 条件在每一条含 $() 或 $VAR 的命令上都触发：同一类问题 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 10-12 | 8 围栏的代价：拦太死也会坏事 | 「永远不要跟 harness 较劲」：不跟围栏硬碰的原则 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 100-100 | 8 围栏的代价：拦太死也会坏事 | 沙箱拒绝时的 fallback：告诉用户被挡了并在原地干活 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 155-155 | 8 围栏的代价：拦太死也会坏事 | 速查表里的「创建时权限错误 → 沙箱退路，就在原地干」 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 629-634 | 8 围栏的代价：拦太死也会坏事 | 权限门会让 detached 的 tmux 会话静默卡住、不报任何错：围栏的第三种代价 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 720-731 | 8 围栏的代价：拦太死也会坏事 | 打包方剥掉可执行位，解法是改调用形式而不是 chmod：改调用形式不改权限 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 12-18 | 8 围栏的代价：拦太死也会坏事 | 微测结果：禁止式 4.4 差于不给指导的 3.6，正面配方 3.0 且零方差 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 20-33 | 8 围栏的代价：拦太死也会坏事 | 五条判据：禁止句何时反噬、细化条款会让配方变差、每次重读都付费 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 35-47 | 8 围栏的代价：拦太死也会坏事 | 三十来个技能与提示词模板的审计结果：政策型禁令留、塑形型禁令降级 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 148-158 | 8 围栏的代价：拦太死也会坏事 | 结论是不动它，因为「反事实不可测」：你没法总知道一条规则是否在挣自己的饭 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/test-driven-development/SKILL.md` | 330-330 | 8 围栏的代价：拦太死也会坏事 | 「没有你的人类伙伴的许可，不许有例外」：越权型禁令留着的原文 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/stumbles.md` | 22-23 | 8 围栏的代价：拦太死也会坏事 | 权限拒绝与 hook 失败被列为会话的「踉跄」：误伤要记账 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 1-4 | 9 一段按需加载的指令 | 技能头部长什么样：描述只写「什么时候用」，一个字不说「怎么用」 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 18-24 | 9 一段按需加载的指令 | 规矩是动手之前先调用技能并宣布用哪一条：加载发生在动作之前 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 33-50 | 9 一段按需加载的指令 | 红旗表：不加载技能的理由，几乎都是自己给自己找的 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 12-12 | 9 一段按需加载的指令 | 个人技能放在 harness 的技能目录里：落点位置三的原文 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 22-28 | 9 一段按需加载的指令 | 技能是已经验证过的技术的参考手册，不是一次经历：正文该写什么 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 47-59 | 9 一段按需加载的指令 | 什么时候不要建技能：一次性解法、项目专属约定、机械约束该自动化 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 61-70 | 9 一段按需加载的指令 | 技能分技术、模式、参考三类，参考型放 API 文档与语法指南：只读部分选项 (e) 的依据 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 93-98 | 9 一段按需加载的指令 | 描述只写触发条件，绝不概括流程：概括了 agent 会照概括做而不读技能 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 248-263 | 9 一段按需加载的指令 | 写法要跟基线失败类型对上；条件挂在可观察的判据上而不是附例外条款 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 313-320 | 9 一段按需加载的指令 | 叙事型反例：把一次经历写成技能，太具体，不能复用 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/discovery.md` | 12-16 | 9 一段按需加载的指令 | 描述字段的规矩：第三人称、只写什么时候用、尽量不超过五百字符 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/discovery.md` | 63-71 | 9 一段按需加载的指令 | 可复现现象：描述里概括流程，agent 只做一次评审，跳过正文里的流程图 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/discovery.md` | 95-110 | 9 一段按需加载的指令 | 触发句的好坏对照：太抽象、第一人称、误报技术、说症状 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/discovery.md` | 126-134 | 9 一段按需加载的指令 | 词数预算：按需加载省的是上下文，每一个 token 都要算 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 49-55 | 9 一段按需加载的指令 | 引导件是整个集成：没有它，技能文件在磁盘上却永远不被调用 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `hooks/session-start` | 48-49 | 9 一段按需加载的指令 | 会话开始时注入的那段话：其余技能用技能工具去调 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | `.claude/skills/grill-me/SKILL.md` | 1-4 | 9 一段按需加载的指令 | 触发写坏的反例：描述概括了流程，触发条件只认「用户点名」 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill/src/index.ts` | 60-78 | 9 一段按需加载的指令 | 注册表只对外露摘要：名字、路由用的描述、额外路由指引 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill/src/index.ts` | 90-96 | 9 一段按需加载的指令 | 完整正文另走一个接口才拿得到：按需加载在代码里的样子 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 10-18 | 10 把一次成功冻成技能 | 写技能就是给流程文档做测试驱动开发，加上「必须先懂测试驱动」的前提：方法论总纲 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 163-182 | 10 把一次成功冻成技能、12 技能的质检：触发、误触发、失效 | 铁律：没有先失败的测试就不许写技能，先写了再测就删掉重来 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 186-209 | 10 把一次成功冻成技能 | 技能分类型，测法不同：纪律型用压力场景，技术型用应用场景——决定这条技能该从失败里冻还是从做对里冻 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 272-293 | 10 把一次成功冻成技能 | 技能版 RED-GREEN-REFACTOR：不带技能跑一次并逐字记下借口，只写针对这些借口的最小技能 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 313-332 | 10 把一次成功冻成技能 | 四个反例：叙事型反例（太具体不能复用）、多语言稀释、流程图里塞代码、泛化标签——反例框的依据 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 334-345 | 10 把一次成功冻成技能 | 一条一条来：写完任何一条技能都要停下完成验证，不许批量写 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 72-80 | 10 把一次成功冻成技能 | 技能是一个目录，主文件叫 SKILL.md，辅助文件只在需要时放——放哪的依据 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/anthropic-best-practices.md` | 762-768 | 10 把一次成功冻成技能 | 先不带技能把活做完一遍，找出你反复补充的可复用模式，再让 AI 写成技能：做对里冻那条路的原文 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/anthropic-best-practices.md` | 774-780 | 10 把一次成功冻成技能 | 后续三步：删掉多余解释、把长内容挪进单独文件、在相近的活上试一遍 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/references/anthropic-best-practices.md` | 549-578 | 10 把一次成功冻成技能 | 不要写会过时的时间敏感信息，旧做法收进折叠的小节：剔掉一次性的与过时的内容的依据 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/test-driven-development/SKILL.md` | 10-14 | 10 把一次成功冻成技能、19 如果让你重写一遍 | 测试驱动的核心原则：没看着它失败，就不知道这条测试测的是不是对的东西 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/executing-plans/SKILL.md` | 115-123 | 10 把一次成功冻成技能 | 会话记忆扛不过上下文压缩，台账才是记录，待办只是活视图——为什么要当场留证据 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/executing-plans/SKILL.md` | 32-37 | 10 把一次成功冻成技能、16 先问再写：五道闸 | 把每个决定记成三段：决定了什么、为什么这么定、错了要付什么代价——复盘的写法 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `tools/skill-authoring.md` | 20-24 | 10 把一次成功冻成技能 | 写给只看见当前文件的人看，别抄工单来龙去脉和改动历史：变更历史不该进技能 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/toolsmith/bmad-toolsmith/lenses/lens-leanness.md` | 20-21 | 10 把一次成功冻成技能 | 模型自己翻得到的内容不要复制进技能：只读部分 (d) 的依据 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill-filesystem/README.zh.md` | 36-38 | 10 把一次成功冻成技能 | 技能可以是目录也可以是平铺文件，frontmatter 必填名字与描述，另有几个可选开关管谁能调用 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/SKILL.md` | 23-28 | 11 蒸馏：从会话日志里长出规则 | 钉住问题优先于扫历史：「它太慢了」是抱怨，不是问题陈述 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/SKILL.md` | 10-17 | 11 蒸馏：从会话日志里长出规则 | 读磁盘上的会话记录并带证据汇报；核心原则是每条结论标出路径与行号，数字不能来自记忆 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/repeated-work.md` | 8-20 | 11 蒸馏：从会话日志里长出规则 | 工具调用拆成行号、轮次、工具、键四元组并按键分组；重复的阈值表：读与搜索三次、编辑两次、命令行两次、派子代理两次且描述相同 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/repeated-work.md` | 21-25 | 11 蒸馏：从会话日志里长出规则 | 给重复归因：改完之后再读不算，压缩之后再读算压缩的账，中间什么都没变就重读本身就是发现 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/repeated-work.md` | 26-30 | 11 蒸馏：从会话日志里长出规则 | 重新得出前面已经说过的结论也算重复，两处都要引出来 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/stumbles.md` | 8-23 | 11 蒸馏：从会话日志里长出规则 | 日志能看出的行为清单：工具报错、失败命令、重试、改了又改回去、助手文本里的回头、人的纠正、权限拒绝、上下文溢出 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/references/context-safety.md` | 22-22 | 11 蒸馏：从会话日志里长出规则 | 只读：会话文件永远不许修改、移动、删除 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/references/context-safety.md` | 8-13 | 11 蒸馏：从会话日志里长出规则 | 先量再读：一行记录可能有一兆字节，先数行数、字节数与最长行 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/references/session-discovery.md` | 12-15 | 11 蒸馏：从会话日志里长出规则 | 确认会话身份：最近不等于确认，要把它和它的子会话、无关候选区分开 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/references/session-discovery.md` | 21-25 | 11 蒸馏：从会话日志里长出规则 | 不许拿别的 harness 的格式套过来，也不许把缺失的字段当成零 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md` | 25-30 | 11 蒸馏：从会话日志里长出规则 | 有字段级细节的参考资料只覆盖在磁盘上核对过的格式，其余走发现流程，并且要明说哪些读到、哪些没读到 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session/session-persistence-jsonl/README.zh.md` | 57-75 | 11 蒸馏：从会话日志里长出规则 | 会话日志的磁盘布局：按工作目录分项目目录、按会话 id 分会话目录，目录里是 session.vN.jsonl | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session/session-persistence-jsonl/README.zh.md` | 43-49 | 11 蒸馏：从会话日志里长出规则 | 根目录必填且无默认值；物理编码可设为换行分隔的纯文本，方便逐行读日志 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session/session-persistence-jsonl/README.zh.md` | 169-169 | 11 蒸馏：从会话日志里长出规则 | 会话文件不删除，日志在根目录下累积，这个接口没有删除动作 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session-query/session-log-export/README.zh.md` | 32-34 | 11 蒸馏：从会话日志里长出规则 | 导出 Markdown 时推理块、system 与 developer 消息、被注入的上下文、请求头都被省略：日志看不出动机的直接依据 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session-query/session-log-export/README.zh.md` | 12-12 | 11 蒸馏：从会话日志里长出规则 | 导出的 ZIP 不含侧栏对话与普通 fork：日志里没有不等于没发生 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session-query/session-query/README.zh.md` | 34-46 | 11 蒸馏：从会话日志里长出规则 | 查询服务的入口：列会话、读完整日志、过滤事件、读事件连同上下文、搜索会话与事件 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/session/session-turn-outline/README.zh.md` | 44-47 | 11 蒸馏：从会话日志里长出规则 | 提示词只从带人类来源的事件里填，注入的上下文与工具结果绝不进导航，预览有字数上限 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 10-16 | 12 技能的质检：触发、误触发、失效、19 如果让你重写一遍 | 写技能即测试驱动开发；核心原则：没看着它在没有技能时失败，就不知道技能教得对不对 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 30-45 | 12 技能的质检：触发、误触发、失效 | TDD 映射表：测试用例=压力场景，生产代码=技能文档，RED=违规，GREEN=照做 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 163-182 | 10 把一次成功冻成技能、12 技能的质检：触发、误触发、失效 | 铁律：没有先失败的测试不许写技能；改旧技能同样算，例外清单 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 184-198 | 12 技能的质检：触发、误触发、失效 | 纪律型技能的测法：学术问题、压力场景、多重压力；判据是最大压力下仍守规矩 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 211-231 | 12 技能的质检：触发、误触发、失效 | 模式型技能要测反例（知不知道何时不该用）；参考型测检索与应用 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 233-246 | 12 技能的质检：触发、误触发、失效 | 不测的常见借口与现实：一看就清楚、测试过度、学术审阅够 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 295-305 | 12 技能的质检：触发、误触发、失效 | 微测规矩：新上下文、不给指引的对照组、至少五次、五次五种解释说明措辞没咬住 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 24-24 | 12 技能的质检：触发、误触发、失效 | 加载后要宣布用哪条技能做什么：让「有没有加载」在对话里看得见 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/skill-layout/test-no-dev-files-in-skills.sh` | 2-8 | 12 技能的质检：触发、误触发、失效 | 布局测试的理由：助手会读和 grep 技能目录，压力场景可能被当成活指令 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/skill-size/test-skill-size.sh` | 2-11 | 12 技能的质检：触发、误触发、失效 | 体量测试的理由：压缩后技能被截到两万字符，偶尔才用的内容应放 references | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/diagnosing-superpowers/test-skill-structure.sh` | 2-5 | 12 技能的质检：触发、误触发、失效 | 该脚本自述：行为由另存的情景评测来测，此脚本只查 shell 能查的东西 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/diagnosing-superpowers/test-skill-structure.sh` | 31-48 | 12 技能的质检：触发、误触发、失效 | 命名与头字段检查：描述须以 Use when 开头、不超 1024 字符、不含流程词 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/explicit-skill-requests/run-test.sh` | 81-95 | 12 技能的质检：触发、误触发、失效 | 真的在测加载：从流式日志里找 Skill 工具调用，并列出实际触发了哪几条 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/explicit-skill-requests/run-test.sh` | 97-121 | 12 技能的质检：触发、误触发、失效 | 抢跑检测：技能加载之前就调了别的工具 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `tests/writing-skills/test-render-graphs.sh` | 85-108 | 12 技能的质检：触发、误触发、失效 | 目录名会骗人：这个测试测的是画图脚本能否渲染，不是技能表现 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `AGENTS.md` | 84-88 | 12 技能的质检：触发、误触发、失效 | 新 harness 的验收测试：干净会话发一句 react 待办列表，须自动触发 brainstorming | 2026-12-07 |
| obra/superpowers | 22f0b46 | `AGENTS.md` | 99-110 | 12 技能的质检：触发、误触发、失效 | 技能行为评测在另一个仓库；tests/ 里放的是插件基础设施测试 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 575-576 | 12 技能的质检：触发、误触发、失效 | 静默失效：接了引导件却永远不触发别的技能，也不报错 | 2026-12-07 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 596-599 | 12 技能的质检：触发、误触发、失效 | 自动化测试覆盖接线，真正证明会触发的是下一步实跑 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/toolsmith/bmad-toolsmith/lenses/lens-trigger.md` | 3-15 | 12 技能的质检：触发、误触发、失效 | 触发透镜：要在真请求上响、在邻居请求上保持安静；近邻反例各八到十条 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `evals/toolsmith/bmad-toolsmith/triggers.json` | 58-92 | 12 技能的质检：触发、误触发、失效 | 不触发那一列的真实近邻用例：共享词汇但不是同一件事 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `tools/validate_skills.py` | 13-29 | 12 技能的质检：触发、误触发、失效 | 确定性规则先行、其余交给判断：校验分两层的做法 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/guide/mcp-memory.zh.md` | 11-11 | 13 接一个：MCP 不改代码就扩能力 | DSH 负责什么、不负责什么：不下载服务器、不初始化数据库、不监管独立 HTTP 服务，上游必须已经在跑——「接进来的是别人的服务」这条地基 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 28-28 | 13 接一个：MCP 不改代码就扩能力 | 传输方式：本地程序走 stdio、远端服务走 Streamable HTTP，SDK 优先选可用协议并回退旧版 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 88-92 | 13 接一个：MCP 不改代码就扩能力 | 同名工具共存于各自 namespace；重复 serverName 后加载的那条以明确错误失败；工具列表冲突整体拒绝而非部分可用 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 290-290 | 13 接一个：MCP 不改代码就扩能力 | 公开名称算法是被测试固定的 v1 约定，发布后更改会破坏会话历史与权限规则——命名稳定这件事的代价 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 76-76 | 13 接一个：MCP 不改代码就扩能力 | 初始连接失败时 harness 仍会启动，但该服务器的工具不会出现并记录一条错误 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 61-61 | 13 接一个：MCP 不改代码就扩能力 | toolCallTimeoutMs 默认 60000：每次调用或资源请求的超时 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 96-98 | 13 接一个：MCP 不改代码就扩能力 | 调用可取消；服务器报错则调用明确失败，模型不会看到虚假的成功；图片支持与诊断行为 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 104-104 | 13 接一个：MCP 不改代码就扩能力 | 断线后从 500 毫秒起翻倍重连、上限 30 秒；中断期间工具仍列出但调用失败；连续失败十次后工具被移除 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/mcp.zh.md` | 58-58 | 13 接一个：MCP 不改代码就扩能力 | 失败有结构：McpToolError 的 code 告诉调用方这次请求的结果知不知道（MCP_TOOL_ERROR / MCP_CONNECTION_CLOSED / MCP_TIMEOUT） | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 66-66 | 13 接一个：MCP 不改代码就扩能力 | failOnStartupError 默认 false：启动失败不拒绝插件激活，是默认宽容策略的原文 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 187-187 | 13 接一个：MCP 不改代码就扩能力 | stdio 子进程环境清洗：启动前删除凭据类变量与所有 DSH_* 变量，再合并配置里的 env | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/guide/mcp-memory.zh.md` | 13-13 | 13 接一个：MCP 不改代码就扩能力 | 密钥写进配置项的 config.env，不要直接写进 YAML | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 217-217 | 13 接一个：MCP 不改代码就扩能力、14 改一个：覆盖工具的描述与默认行为 | 工具描述与输入 schema 会进入每一次请求：工具列表撑大上下文的账 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 109-109 | 13 接一个：MCP 不改代码就扩能力、14 改一个：覆盖工具的描述与默认行为 | toolLoading: on-demand 的机制：工具不进列表，系统提示词只列名字与描述首行，模型用 load_tools 按需加载 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-manager/README.zh.md` | 116-116 | 13 接一个：MCP 不改代码就扩能力 | 有问题的服务器行只让自己失败，宿主给一条警告，其他服务器照常启动 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-manager/README.zh.md` | 243-243 | 13 接一个：MCP 不改代码就扩能力 | 反例：servers 字典整体校验，一个条目不合法会让所有服务器都不启动 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 293-293 | 13 接一个：MCP 不改代码就扩能力 | 固定的 MCP SDK 仍在演化，上游破坏性变更需要更新桥接：诚实交代接口会变 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `docs/overview/mcp.md` | 11-16 | 13 接一个：MCP 不改代码就扩能力 | 真实的 MCP 服务器只走 stdio；stdout 被协议帧占着，所以不打印横幅、富输出、启动消息、警告和日志 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `docs/overview/mcp.md` | 18-21 | 13 接一个：MCP 不改代码就扩能力 | 工具全部只读、只在本地、不联网，并拒绝多余参数 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `docs/overview/mcp.md` | 53-54 | 13 接一个：MCP 不改代码就扩能力 | 不暴露修改类操作、安装更新、工作流执行与确认 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `docs/overview/mcp.md` | 3-5 | 13 接一个：MCP 不改代码就扩能力 | 实验性警告：命令清单与工具契约在接口稳定之前都可能变 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/managed-mcp-hipaa.json` | 1-3 | 13 接一个：MCP 不改代码就扩能力 | 组织可以把 MCP 整个关掉：文件只有一个空的 mcpServers 字典 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README-hipaa.md` | 43-45 | 13 接一个：MCP 不改代码就扩能力 | 把审过的 MCP 服务器加进 allowedMcpServers；出厂三个列表全空，空的 allowedMcpServers 挡掉一切 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/hooks/policy/has-mcp-allowlist.ts` | 3-11 | 13 接一个：MCP 不改代码就扩能力 | 白名单的代码证据：有没有设 allowedMcpServers（空数组也算），有就是组织在决定哪些服务器能加工具 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README-hipaa.md` | 142-143 | 13 接一个：MCP 不改代码就扩能力 | 被批准的 MCP 服务器跑在沙箱外面：宿主自己的围栏管不到接进来的那一段 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-lax.json` | 1-6 | 7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 最松的一档：只关掉跳过权限模式并堵住插件市场 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 2-13 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 严格的一档：Bash 每次都要问、联网工具直接拒、用户与项目自写的权限规则不生效 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-bash-sandbox.json` | 1-18 | 7 只读与最小权限：让「不能」替代「别」 | 沙箱的一档：命令关进受限环境跑，且不留逃出口 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 13-21 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 三档设置的对照表：问、拒、关是三种做法不是三个强度 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-hipaa.json` | 18-47 | 7 只读与最小权限：让「不能」替代「别」 | deny 列表里 Read 与 Edit 成对出现：读和写是两种能力，凭据要同拒 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README-hipaa.md` | 46-47 | 7 只读与最小权限：让「不能」替代「别」 | denyWrite 只管沙箱里的命令，不管 Claude 自己的文件编辑，所以要补 Edit 规则 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/hooks/policy/permission-policy-set.ts` | 13-22 | 7 只读与最小权限：让「不能」替代「别」 | 权限策略的判定只看键在不在不看值：让「不能」比「别」更硬的第一手依据 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/hooks/policy/deny-rules-hold.ts` | 6-19 | 7 只读与最小权限：让「不能」替代「别」 | deny 规则默认压得住用户装的插件，写错的值放松不了任何东西 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/hipaa-default/README.md` | 41-42 | 7 只读与最小权限：让「不能」替代「别」 | 一条 Read 规则罩住的目录，Grep 与 Glob 整个算不可读：覆盖面比想象中宽 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/hipaa-default/README.md` | 64-68 | 7 只读与最小权限：让「不能」替代「别」 | 内容规则只管命令的表面写法，管不住程序跑起来之后做的事：机制本身的边界 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `.claude/commands/commit-push-pr.md` | 1-3 | 7 只读与最小权限：让「不能」替代「别」 | 列出具体子命令的命令白名单写法 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `.claude/commands/triage-issue.md` | 1-3 | 7 只读与最小权限：让「不能」替代「别」 | 只准一个脚本的命令白名单写法 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 17-24 | 7 只读与最小权限：让「不能」替代「别」 | 蓝本给自己写的规矩：只给这次活需要的工具，保留 disallowedTools 列表 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/sandbox.md` | 9-11 | 7 只读与最小权限：让「不能」替代「别」 | 另一套 harness 的三档沙箱模式：read-only、workspace-write、danger-full-access | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/sandbox.md` | 30-30 | 7 只读与最小权限：让「不能」替代「别」 | 执行力度是报告出来的事实，full 与 partial 要说清：只写「已开启沙箱」不算数 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `plugins/README.md` | 25-25 | 7 只读与最小权限：让「不能」替代「别」 | 项目级设置放在 .claude/settings.json：落点一的依据 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 5-5 | 7 只读与最小权限：让「不能」替代「别」 | 设置文件可以放在层级里的任一层：权限配置的三个落点 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-lax.json` | 1-6 | 7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 松档配置只有两行：分档而不是一刀切的实物 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 1-28 | 8 围栏的代价：拦太死也会坏事 | 严档配置共二十八行：围栏加重的规模是可以数的 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 2-13 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 严档多出的三件事：Bash 全要问、拒绝 WebSearch 与 WebFetch、屏蔽用户与项目自写的 allow/ask/deny | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 3-3 | 8 围栏的代价：拦太死也会坏事 | 「当起点，按需要调」：蓝本对围栏松紧的态度 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 10-11 | 8 围栏的代价：拦太死也会坏事 | 警告：这些片段可能不受支持或不正确，配置的正确性由使用者负责 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 13-21 | 6 硬围栏：hooks 与拒绝、7 只读与最小权限：让「不能」替代「别」、8 围栏的代价：拦太死也会坏事 | 三档配置的对照表：给的是分档，不是一份最严配置 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 24-24 | 8 围栏的代价：拦太死也会坏事 | 「合并片段以达到你想要的配置」：目标是想要什么，不是拦住什么 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/README.md` | 27-27 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | sandbox 只作用于 Bash，不覆盖 Read/Write/WebSearch/WebFetch/MCP/hooks：围栏的覆盖面必须写出来 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 36-45 | 8 围栏的代价：拦太死也会坏事 | 两条按命令字符串匹配的正则：第二类误伤（挡住字面、放过真正的风险）的实物 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/hooks/bash_command_validator_example.py` | 74-79 | 8 围栏的代价：拦太死也会坏事 | 命中后以退出码 2 拒绝这次工具调用：硬围栏的动作本身 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 2200-2200 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | 没人能问的时候直接拒绝：误伤在无人值守时最贵 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 5632-5632 | 8 围栏的代价：拦太死也会坏事 | 危险的 rm 等两分钟再答、然后拒绝并给改写提示，让无人值守会话继续：蓝本给硬拒绝加的兜底 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 1844-1844 | 8 围栏的代价：拦太死也会坏事 | ExitWorktree 在没人能回答时拒绝：清理工作树被挡的原文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 9540-9540 | 6 硬围栏：hooks 与拒绝、8 围栏的代价：拦太死也会坏事 | bypass 模式绕过对 .claude/、.git/、.vscode/ 与 shell 配置的写入提示：逃生舱边界在往回收 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 10084-10084 | 8 围栏的代价：拦太死也会坏事 | deny 规则在混了 cd 的管道命令里被降级成提示：字符串判断不可靠的原文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 8738-8738 | 8 围栏的代价：拦太死也会坏事 | hook 的 if 条件在每一条含 $() 或 $VAR 的命令上都触发：同一类问题 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 10-12 | 8 围栏的代价：拦太死也会坏事 | 「永远不要跟 harness 较劲」：不跟围栏硬碰的原则 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 100-100 | 8 围栏的代价：拦太死也会坏事 | 沙箱拒绝时的 fallback：告诉用户被挡了并在原地干活 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/using-git-worktrees/SKILL.md` | 155-155 | 8 围栏的代价：拦太死也会坏事 | 速查表里的「创建时权限错误 → 沙箱退路，就在原地干」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 629-634 | 8 围栏的代价：拦太死也会坏事 | 权限门会让 detached 的 tmux 会话静默卡住、不报任何错：围栏的第三种代价 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/porting-to-a-new-harness.md` | 720-731 | 8 围栏的代价：拦太死也会坏事 | 打包方剥掉可执行位，解法是改调用形式而不是 chmod：改调用形式不改权限 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 12-18 | 8 围栏的代价：拦太死也会坏事 | 微测结果：禁止式 4.4 差于不给指导的 3.6，正面配方 3.0 且零方差 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 20-33 | 8 围栏的代价：拦太死也会坏事 | 五条判据：禁止句何时反噬、细化条款会让配方变差、每次重读都付费 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 35-47 | 8 围栏的代价：拦太死也会坏事 | 三十来个技能与提示词模板的审计结果：政策型禁令留、塑形型禁令降级 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md` | 148-158 | 8 围栏的代价：拦太死也会坏事 | 结论是不动它，因为「反事实不可测」：你没法总知道一条规则是否在挣自己的饭 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/test-driven-development/SKILL.md` | 330-330 | 8 围栏的代价：拦太死也会坏事 | 「没有你的人类伙伴的许可，不许有例外」：越权型禁令留着的原文 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/diagnosing-superpowers/prompts/stumbles.md` | 22-23 | 8 围栏的代价：拦太死也会坏事 | 权限拒绝与 hook 失败被列为会话的「踉跄」：误伤要记账 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 1-4 | 9 一段按需加载的指令 | 对照的正面例子：描述把场景写进去，把动作留在正文里——触发该怎么写的依据 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 129-135 | 3 把「做好」说成一句能判断的话 | 澄清问题最多五个、必须短选项或短词作答、只问会实质影响架构与合规的问题 | 2026-12-07 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 303-306 | 3 把「做好」说成一句能判断的话 | 待澄清标记最多三个，只给真正关键、有多种合理解释、没有合理默认值的决定 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/src/schema.ts` | 487-488 | 14 改一个：覆盖工具的描述与默认行为 | defineTool 的 description 注释：发给模型的人类可读描述——描述是给模型看的，不是给人看的说明书 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/src/schema.ts` | 647-652 | 14 改一个：覆盖工具的描述与默认行为 | projectToolSchema 只保留 name、description、parameters：模型真正看到的只有三样 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/src/schema.ts` | 12-21 | 14 改一个：覆盖工具的描述与默认行为 | 参数注解四类，default 与 examples 明确标着「非校验注解」：写在 schema 里的默认值不会替模型填参数 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 30-30 | 14 改一个：覆盖工具的描述与默认行为、15 造一个：给 harness 加自己的工具 | 官方说法：用工具的描述与参数描述向模型说明该工具 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 65-65 | 14 改一个：覆盖工具的描述与默认行为 | guidance 是跟随工具可用性的系统提示词段，更近的同名定义会把它一起隐藏；新增使用指引不被鼓励 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 72-72 | 14 改一个：覆盖工具的描述与默认行为 | 较近的注册与引入遮蔽较远的；同一作用域同名两个不同定义以 INVALID_TOOL_COMPOSITION 失败——覆盖描述的做法与它的两条硬规矩 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 177-177 | 14 改一个：覆盖工具的描述与默认行为 | 普通模式下模型看到每个可见工具的确切名称、描述与 JSON Schema，限制、遮蔽与扩展注册改变最终工具集合 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/tools.zh.md` | 307-307 | 14 改一个：覆盖工具的描述与默认行为 | 工具在自身的 schema 中描述自己；新增使用指引不被鼓励——DSH 自己的取舍 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/tools.zh.md` | 309-309 | 14 改一个：覆盖工具的描述与默认行为 | 每个模型步骤之前重新捕获工具清单并由提示词声明这些条目：描述在什么时候被读到 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/src/tool-loading.ts` | 113-131 | 14 改一个：覆盖工具的描述与默认行为 | 按需目录的实现：只取描述第一行、压平空白、超过上限截断——第一行决定模型会不会点开这个工具 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/README.zh.md` | 72-72 | 14 改一个：覆盖工具的描述与默认行为 | catalogDescriptionMaxLength 默认 160：目录摘要的长度上限 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/mcp/mcp-client/src/tools.ts` | 257-262 | 14 改一个：覆盖工具的描述与默认行为 | MCP 工具的描述原样取自服务器（tool.description ?? ''）：接进来的工具描述不是你的 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/tool-catalog.zh.md` | 118-133 | 14 改一个：覆盖工具的描述与默认行为 | 已交付工具 im_read 的真实描述与参数描述（省略参数时的行为写在参数说明里）：可直接照抄的写法 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/types/claude-code.d.ts` | 21124-21136 | 14 改一个：覆盖工具的描述与默认行为 | tool.describe 的输入：引擎第一次为模型渲染工具 schema 时给出的那份描述 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/types/claude-code.d.ts` | 21165-21180 | 14 改一个：覆盖工具的描述与默认行为 | tool.describe 的返回：模型看到的描述就是它；isDeferred 挪位置；改描述会重写提示词缓存并丢掉模型之前的思考 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 2-2 | 14 改一个：覆盖工具的描述与默认行为 | 命令描述只有一句，说清这条命令干什么；执行方式写在同一文件的 scripts 段，不写进描述 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 101-105 | 16 先问再写：五道闸 | 闸一的边界：只在答案会改变「建什么」时才问，流程上的事自己定并说出来——闸不是无限提问 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 156-167 | 16 先问再写：五道闸 | 闸二的原文：把几种做法单独放一条消息，去掉弱的，留两三个，写清代价，推荐一个，问对方走哪条；只有一种做法说得通时直说 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 10-10 | 16 先问再写：五道闸、17 规格驱动：从一句话到可执行的任务、19 如果让你重写一遍 | 闸四的判据：计划写给没见过这个代码库、也没读过规格的人；他猜不到的是你做的那些决定 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 45-50 | 16 先问再写：五道闸 | 每一步是一个动作、一个可检验的结果：写失败的测试、跑一遍看它失败、最小实现、再跑、提交 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 157-158 | 16 先问再写：五道闸 | 计划是执行者自己定不了的那些决定；比代码还长的计划是把代码先写了一遍 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 179-185 | 16 先问再写：五道闸 | 计划写完后请人看一遍、确认它抓到想要的东西，再进入实现 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/executing-plans/SKILL.md` | 39-43 | 16 先问再写：五道闸 | 执行中只有四种情况停下来问：不可逆或破坏性操作、涉安全动作、工作树外的副作用、计划坏到没法走 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 5-7 | 17 规格驱动：从一句话到可执行的任务 | 代码是王、规格是脚手架的历史叙述：规格驱动的起点是把权力关系倒过来 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 11-11 | 17 规格驱动：从一句话到可执行的任务 | 规格成为主产物，代码是它在某种语言里的表达 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 21-21 | 17 规格驱动：从一句话到可执行的任务 | 起点是一个常常又模糊又不完整的想法；靠来回对话问澄清问题、找边界、定验收标准 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/quickstart.md` | 42-51 | 17 规格驱动：从一句话到可执行的任务 | 完整命令链：章程、规格、澄清、计划、清单、任务、分析、实现 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 286-288 | 17 规格驱动：从一句话到可执行的任务 | 规格只写做什么与为什么，不写怎么做；写给业务方而不是开发 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 11-17 | 17 规格驱动：从一句话到可执行的任务 | 用户场景必填；每个故事必须能独立测试，只做一个也是一个能交的最小版本 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 34-37 | 17 规格驱动：从一句话到可执行的任务 | 验收场景的写法：给定、当、那么 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 106-113 | 17 规格驱动：从一句话到可执行的任务 | 成功标准必填，必须可测且与实现技术无关 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 127-133 | 17 规格驱动：从一句话到可执行的任务 | 待澄清最多三条，按影响排序：范围、安全隐私、体验、技术细节 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 298-305 | 17 规格驱动：从一句话到可执行的任务 | 拿不准的靠合理默认值补，补了什么写进假设那一段 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 129-137 | 17 规格驱动：从一句话到可执行的任务 | 澄清一次最多五个问题，不许一口气全抛；优先问能减少返工风险的 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 152-156 | 17 规格驱动：从一句话到可执行的任务 | 澄清时把推荐选项放在最上面并给一两句理由 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/plan-template.md` | 39-41 | 17 规格驱动：从一句话到可执行的任务 | 章程检查是一道闸：研究之前必须通过，设计完再查一遍 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/plan.md` | 162-164 | 17 规格驱动：从一句话到可执行的任务 | 闸不过或还有没解决的待澄清，直接报错 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/plan-template.md` | 106-108 | 17 规格驱动：从一句话到可执行的任务 | 违反章程必须逐条写清理由，填进复杂度追踪表 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/tasks-template.md` | 16-20 | 17 规格驱动：从一句话到可执行的任务 | 任务格式：编号、能否并行、属于哪个用户故事、描述；描述必须带确切文件路径 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/tasks-template.md` | 37-44 | 17 规格驱动：从一句话到可执行的任务 | 任务按用户故事分段，每个故事能独立实现、测试、交付；示例任务必须全部替换 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/tasks.md` | 142-142 | 17 规格驱动：从一句话到可执行的任务 | 任务单要能立刻执行，每条具体到模型不看别的资料也能做完 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/tasks.md` | 177-180 | 17 规格驱动：从一句话到可执行的任务 | 四种错法，含「有编号、有故事、没路径」 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 56-57 | 17 规格驱动：从一句话到可执行的任务 | 清单勾选状态是只读的闸，只扫不改 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 79-81 | 17 规格驱动：从一句话到可执行的任务 | 有没勾的项就停下来问：还要继续吗（是或否） | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 165-169 | 17 规格驱动：从一句话到可执行的任务 | 非并行任务失败就停下；做完的任务标成已完成 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 165-167 | 17 规格驱动：从一句话到可执行的任务 | 模板是一段精心写过的提示，把模型输出往某个方向压 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 169-178 | 17 规格驱动：从一句话到可执行的任务 | 模板堵住过早的实现细节：只写用户要什么与为什么 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 29-29 | 17 规格驱动：从一句话到可执行的任务 | 规格不必完整就能开始生成；故事会变成接口，验收场景会变成测试 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 1-4 | 18 验收门：声称完成前必须跑的那一遍 | 技能的触发条件写在 description：当你要声称完成、修好、通过，在提交和开 PR 之前——触发决定它会不会被加载 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 10-12 | 18 验收门：声称完成前必须跑的那一遍 | 核心原则：证据在声明之前；违反这条规则的字面就是违反它的精神，用来挡抠字眼 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 16-20 | 18 验收门：声称完成前必须跑的那一遍、19 如果让你重写一遍 | 铁律原文：没有这一次的验证证据不许有完成声明；在「这条消息」里没跑过就不能说通过 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 24-36 | 18 验收门：声称完成前必须跑的那一遍 | 五步验证法（Gate Function）：认出命令、跑完整、读完整、对一下、才开口；跳步等于撒谎 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 40-48 | 18 验收门：声称完成前必须跑的那一遍 | 什么算证据的对照表：测试通过要这一次的输出零失败；上一次跑过、假定修好、子代理说成功都不算 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 52-59 | 18 验收门：声称完成前必须跑的那一遍 | 红旗清单：应该、大概、看起来，以及验证之前先表达满意 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 63-72 | 18 验收门：声称完成前必须跑的那一遍 | 借口与现实对照表：我有把握、就这一次、检查过一半够了吧 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 100-104 | 18 验收门：声称完成前必须跑的那一遍 | 子代理回报成功不算证据：先看版本控制差异，再自己验一遍，然后才如实汇报 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/finishing-a-development-branch/SKILL.md` | 14-26 | 18 验收门：声称完成前必须跑的那一遍 | 收尾技能第一步就是跑全套测试，失败就停下贴失败，菜单要等绿了才给 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/finishing-a-development-branch/SKILL.md` | 216-216 | 18 验收门：声称完成前必须跑的那一遍 | 一次绿的运行只证明它跑过的那棵树——过去那次通过不能搬到现在 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/SKILL.md` | 8-10 | 18 验收门：声称完成前必须跑的那一遍 | 评审子代理拿到的是为评审组装的上下文，不是主会话历史：评的是产物 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/test-driven-development/SKILL.md` | 10-12 | 18 验收门：声称完成前必须跑的那一遍 | 没有亲眼看它失败，就不知道它测的是不是那个东西：通过要有意义 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `.claude/hooks/block-test-output-filtering.sh` | 34-43 | 18 验收门：声称完成前必须跑的那一遍 | 机制部分：检查类命令接上 head/tail/grep 等过滤就直接 exit 2，要求完整跑、输出太大去读落盘文件 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `.claude/hooks/stop-checks.sh` | 10-25 | 18 验收门：声称完成前必须跑的那一遍 | 把 prebuild、质量检查、类型检查串成一道门：任一步非零就 exit 2，输出打到错误流 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/develop/basic/tool.zh.md` | 11-34 | 15 造一个：给 harness 加自己的工具 | 最小的一个工具：name、description、parameters、output.schema、output.render、execute——一个工具的五样东西在真实教程里长什么样 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/develop/basic/tool.zh.md` | 36-36 | 15 造一个：给 harness 加自己的工具 | 分工那一句：defineTool 推导并校验 args，execute 返回规范值，output.render 转成模型看见的内容 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/cookbook/adding-a-tool.zh.md` | 39-39 | 15 造一个：给 harness 加自己的工具 | 注册基于副作用：dispose 插件 fiber 即注销该工具，schema 自动流入系统提示词的组装过程 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/cookbook/adding-a-tool.zh.md` | 43-43 | 15 造一个：给 harness 加自己的工具 | 参数在执行前已被统一 schema 校验；schema 表达不了的约束要手检并以 ToolArgsError 拒绝 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 35-35 | 15 造一个：给 harness 加自己的工具 | 模型参数在执行前被校验，无效输入变成普通错误结果——坏的输入进不到工具正文 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/cookbook/adding-a-tool.zh.md` | 47-47 | 15 造一个：给 harness 加自己的工具 | 抛出异常或返回无效值意味着 isError；每种预期失败都应抛带稳定 code 的 HarnessError 子类 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `.agents/skills/dsh-error-handling/SKILL.md` | 20-20 | 15 造一个：给 harness 加自己的工具 | 注册表只在生产者给出时保留 error.name 与 error.code；其它抛出的值只留下无法路由的文字 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/shell/tool-bash/src/render.ts` | 18-22 | 15 造一个：给 harness 加自己的工具 | 非零退出是报告出来不是错误，只有起进程失败与取消才是 isError——什么算失败由工具作者定 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/fs/tool-fs/src/error.ts` | 29-42 | 15 造一个：给 harness 加自己的工具 | 失败时换一句带补救动作的话，原错误挂在 cause 上，错误码保持不变 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 211-211 | 15 造一个：给 harness 加自己的工具 | 定义中的 timeoutMs 仅作声明，注册表不会强制执行；要生效必须挂超时策略包装层 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 181-181 | 15 造一个：给 harness 加自己的工具 | 每次请求的固定成本与可见定义数量成正比——加工具不是免费的 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/core/tools/README.zh.md` | 185-185 | 15 造一个：给 harness 加自己的工具 | 可见定义不变前缀才稳定；注册、dispose 或作用域限制会让前缀缓存从第一个变化的 schema token 起失效 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `src/specify_cli/artifacts/mcp_list.py` | 243-252 | 15 造一个：给 harness 加自己的工具 | 工具给自己的返回划了大小上限，超了就换成一次错误结果而不是截断后假装成功 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `src/specify_cli/artifacts/mcp_list.py` | 227-241 | 15 造一个：给 harness 加自己的工具 | 超限错误的形状：code、上限、这次要了多少、retryable 标记 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `src/specify_cli/artifacts/mcp_list.py` | 35-38 | 15 造一个：给 harness 加自己的工具 | 工具描述里写清分页的接续协议：truncated 为真时把 next_cursor 传回 cursor | 2026-12-08 |
| github/spec-kit | be0c8d6 | `src/specify_cli/artifacts/mcp_list.py` | 55-62 | 15 造一个：给 harness 加自己的工具 | 工具输入模型 extra="forbid"：多传一个字段直接拒 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/spec-template.md` | 88-99 | 3 把「做好」说成一句能判断的话、17 规格驱动：从一句话到可执行的任务 | 需求用 MUST 一条一个能力；拿不准的写成待澄清，不许当需求写 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 10-10 | 16 先问再写：五道闸、17 规格驱动：从一句话到可执行的任务、19 如果让你重写一遍 | 计划写给没见过这个仓库、也没看过这份规格的工程师：接手的人不问也能做完 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 30-37 | 5 软围栏：AGENTS.md 到底该写什么、18 验收门：声称完成前必须跑的那一遍 | 门自己也有边界：workflow 检查看不见用别的方式调模型的任务，所以还要人看；且不许跳过或改弱 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `README.md` | 342-365 | 19 如果让你重写一遍 | 技能库分四组共十五条：测试、调试、协作、元。用来数出「15」和「四组」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `README.md` | 308-324 | 19 如果让你重写一遍 | 主线七步的原文。用来对照主线之外还有七个技能，并说明七步里点到八个名字 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 163-167 | 19 如果让你重写一遍 | 铁律：没有一次失败的测试，不许写技能 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 55-59 | 19 如果让你重写一遍 | 四种不该写技能的情况：仓库约定进指令文件、机械约束做成自动检查 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `hooks/hooks.json` | 3-15 | 19 如果让你重写一遍 | 全仓只有一条钩子：会话开始、清空、压缩时跑一次脚本 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `hooks/session-start` | 49-49 | 19 如果让你重写一遍 | 加载器由钩子整段注入上下文，所以「让技能活过来的不是技能」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 11-15 | 19 如果让你重写一遍 | 提示条英文原句：不能商量，也没法靠说服自己绕过去 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/using-superpowers/SKILL.md` | 33-45 | 19 如果让你重写一遍 | 十二行借口表，含「先自己翻翻代码」那一行，用来说明自我说服要逐条堵 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/executing-plans/SKILL.md` | 12-14 | 19 如果让你重写一遍 | 子代理路线与串行路线的成本账：任务少时串行更便宜，这是能砍的依据 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `tests/skill-layout/test-no-dev-files-in-skills.sh` | 1-10 | 19 如果让你重写一遍 | 技能目录会被模型读写，压力剧本会被当成活指令，所以有一条测试守着 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 8-15 | 19 如果让你重写一遍 | 你以为他要的东西比你以为的薄：先问再写的理由 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/systematic-debugging/SKILL.md` | 10-18 | 19 如果让你重写一遍 | 没有查清原因不许改：调试那条铁律 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/finishing-a-development-branch/SKILL.md` | 10-10 | 19 如果让你重写一遍 | 收尾的核心原则：先验测试，再给合并与开 PR 的选项 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 3-3 | 19 如果让你重写一遍、23 扇出、并行与合并顺序 | 触发行自带门槛：两件以上互不依赖的活才轮到并行派发 | 2026-12-08 |
| agentsmd/agents.md | d001185 | `README.md` | 7-8 | 19 如果让你重写一遍 | AGENTS.md 是给 agent 看的 README：只属于这个仓库的约定写在这里 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 10-10 | 20 子代理：隔离的上下文 | 为什么要派子代理：带隔离上下文的专门代理，永远不继承会话历史，需要的东西由你构造 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 10-10 | 20 子代理：隔离的上下文 | 同一句话在并行派发技能里重复出现，说明它是两个技能共同的地基 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 220-224 | 20 子代理：隔离的上下文 | 派单只描述一个任务、不粘会话历史；真实会话里一次派单 42k 字符、99% 是粘贴的历史；新鲜子代理只需要任务、接口、全局约束 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 203-215 | 20 子代理：隔离的上下文 | 派单该有的五样东西（位置、任务书路径、前面的接口与决定、歧义处理、报告格式），以及永远不要让子代理读整份计划 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 216-219 | 20 子代理：隔离的上下文 | 报告写进文件，回来只带状态、提交、一行测试摘要、顾虑 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 183-185 | 20 子代理：隔离的上下文 | 粘进派单的和子代理打回来的都留在你的上下文里，产物用文件交接 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 261-267 | 20 子代理：隔离的上下文 | 评审包打成文件、输出不经过你的上下文，评审看的是差异而不是会话 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 271-274 | 20 子代理：隔离的上下文 | 任务评审拿到三条路径：任务书、报告、评审包，外加约束 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 235-235 | 20 子代理：隔离的上下文、23 扇出、并行与合并顺序 | 永远不要并行派多个实现子代理，会冲突 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 131-134 | 20 子代理：隔离的上下文 | 四种不该并行的情况：失败相关、需要看整个系统、还在探路、共享状态 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/tests/fixtures/agent-spawned.ts` | 12-19 | 20 子代理：隔离的上下文 | 派子代理的真实输入形状：提示词、描述、子代理类型、父级模型、权限模式、后台与否、是否 fork | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 95-95 | 20 子代理：隔离的上下文 | fork 共享父级提示词前缀、已交付的文件复制过去；没有工具调用起的 fork 从空集开始 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 155-158 | 20 子代理：隔离的上下文 | 非 fork 的子代理有自己的指令集：自己第一次读该目录时才拿到，引擎不会因为父级有就再递一次 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/agents-md/README.md` | 36-37 | 20 子代理：隔离的上下文 | 有些代理不拿项目指令：Explore、Plan，或声明 omitClaudeMd 的自定义代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `mods/sec-default/README.md` | 462-463 | 20 子代理：隔离的上下文 | 上下文可以隔离，权限不隔离：被问到的规则是会话的，不是子代理自己的 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 123-124 | 20 子代理：隔离的上下文 | 派单不写约束的后果：它可能顺手重构一切；约束就是「只改这里，别的别碰」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/SKILL.md` | 8-8 | 21 只读评分器：默认 FAIL | 评审拿到的是为评审专门拼的上下文，永远不是主会话历史：评的是产物 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/SKILL.md` | 80-80 | 21 只读评分器：默认 FAIL | 预判「评审需要整段会话」这个借口：那会让评审去评思路而不是产物 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/code-reviewer.md` | 50-52 | 21 只读评分器：默认 FAIL | 只读评审原文：不许动工作树、索引、HEAD 和分支状态，要看别的版本另开临时目录 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 261-270 | 21 只读评分器：默认 FAIL | 差异以文件交给评审，输出不进协调者上下文；没有差异文件不许派评审 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/task-reviewer-prompt.md` | 64-71 | 21 只读评分器：默认 FAIL | 不要相信报告：报告是未经验证的说法，设计理由也是实施者给自己打分 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/task-reviewer-prompt.md` | 165-170 | 21 只读评分器：默认 FAIL | 判词三个出口：通过、不通过、无法从差异里判定 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/code-reviewer.md` | 43-48 | 21 只读评分器：默认 FAIL | 拒绝评判：给判词前列出考虑过又放下的每一条，空列表表示什么都没放下 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/requesting-code-review/code-reviewer.md` | 131-136 | 21 只读评分器：默认 FAIL | 判词只有三个选项：可以合并、不可以、改完可以，后面跟技术判断 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 253-260 | 21 只读评分器：默认 FAIL | 任务评审是流程里的位置：实施者自查永远不能代替任务评审 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 317-320 | 21 只读评分器：默认 FAIL | 评审没清干净不许开下一个任务：Critical 与 Important 未修也未裁决就停住 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 285-290 | 21 只读评分器：默认 FAIL | 派活的人不许预判评审结论：不许写「这条别报」「这个不算问题」 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/review-artifact-comments/SKILL.md` | 17-29 | 21 只读评分器：默认 FAIL | 评审的输入是产物文件加评论块：评论带文件名并引用被评原文，评审挂在文件上 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/implement-plan/SKILL.md` | 76-78 | 21 只读评分器：默认 FAIL | 冷水与对照：续跑计划时信任已勾选条目，因为每条重验的成本会拖住整件事 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 140-142 | 22 按价格与角色分工 | 模型选择的总原则：用能胜任这个角色的最弱模型，省成本也更快 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 144-150 | 22 按价格与角色分工 | 三档分工：机械实现用便宜模型，整合与判断用标准模型，架构与设计用最强模型；整条分支终审也不该用会话默认 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 164-170 | 22 按价格与角色分工 | 轮次比单价重要：最便宜的模型在多步活上常多跑两到三倍轮次，总价反而更高；并给出便宜档的地板 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 172-175 | 22 按价格与角色分工 | 机械活的复杂度信号：一到两个文件、规格写全，配便宜模型 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 160-162 | 22 按价格与角色分工 | 派子代理时必须写出模型；不写就继承会话模型，通常是最贵的那档，悄悄让整节失效 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `docs/agents/agents.md` | 8-10 | 22 按价格与角色分工 | 六个专门角色加一个总调度；小的清楚改动直接找开发，大的项目才走研究、产品、设计、架构、切片 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `docs/agents/agents.md` | 18-25 | 22 按价格与角色分工 | 角色表的三列：角色、你想干什么的时候找她、她通常交出什么——角色说明书的路由表写法 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/method/bmad-agent-dev/SKILL.md` | 1-3 | 22 按价格与角色分工 | 角色自述的写法：一句身份，加上一串「你说哪句话时找我」的触发句 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `docs/agents/amelia-dev.md` | 8-8 | 22 按价格与角色分工 | 流程按风险配档：从一个人的快功能到团队的计划 epic，计划与评审的档次跟着改动风险走 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `docs/agents/amelia-dev.md` | 50-51 | 22 按价格与角色分工 | 不是每件活都值得派出去：明显错字与一行改动不需要任何技能 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CLAUDE.md` | 17-23 | 22 按价格与角色分工 | 价格之外的能力下限：跑 Claude 的 workflow 要用 claude-opus-4-6 或更新，旧模型会退回默认权限模式 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `docs/toolsmith/subagent-patterns.md` | 45-47 | 22 按价格与角色分工 | 没有子代理时的兜底：每个角色串着跑，并告诉用户这次退回了串行 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 16-20 | 18 验收门：声称完成前必须跑的那一遍、19 如果让你重写一遍 | 第 18 篇那条铁律的原文，用来指出它在库里被归到调试组，不在主线上 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 10-16 | 12 技能的质检：触发、误触发、失效、19 如果让你重写一遍 | 写技能就是把测试驱动搬到流程文档上：先写压力场景、先看基线失败 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/test-driven-development/SKILL.md` | 10-14 | 10 把一次成功冻成技能、19 如果让你重写一遍 | 没亲眼看它红过，就不知道它测的是不是那个东西 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-plans/SKILL.md` | 10-10 | 16 先问再写：五道闸、17 规格驱动：从一句话到可执行的任务、19 如果让你重写一遍 | 计划写给没见过这个仓库的人：写计划的前提是有别人接手 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 36-45 | 23 扇出、并行与合并顺序 | 独立性的四条判据，以及「不要用」的三行：相关、要全系统状态、会互相干扰 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 68-77 | 23 扇出、并行与合并顺序 | 几条派活写进同一条回复才算并行，一条回复派一个是串行 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 79-85 | 23 扇出、并行与合并顺序 | 回来后的四步：读小结、查冲突、跑全量、合起来 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 161-166 | 23 扇出、并行与合并顺序 | 验证一节把冲突检查写成了问句：是不是改到了同一处代码 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 187-191 | 23 扇出、并行与合并顺序 | 等子代理的规矩：不要短超时轮询，手上有活就先做，结果自己回来 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md` | 8-8 | 23 扇出、并行与合并顺序 | 研究技能开头把两半并列：派并行子代理，然后合成它们的发现 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md` | 65-70 | 23 扇出、并行与合并顺序 | 拆的三条规矩：相关问题合一路、二到六路、先定位再分析 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md` | 74-82 | 23 扇出、并行与合并顺序 | 合成前等全部子代理完成，再摊开、以现行代码为准、跨组件连线 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md` | 102-105 | 23 扇出、并行与合并顺序 | 更新进原文档不要追加；最多补一轮，答不上的留成开放问题 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `.claude/skills/subagent-orchestrator/SKILL.md` | 14-14 | 23 扇出、并行与合并顺序 | 独立判据的短版：可以并行，但不要把很可能重叠的活拆给两个子代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 7789-7789 | 23 扇出、并行与合并顺序 | 并发子代理默认封顶二十个，免得一条消息扇出没有上限的后台代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `CHANGELOG.md` | 6281-6281 | 23 扇出、并行与合并顺序 | 工作流每次运行的并发代理上限可调，一到二百五十六 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `.agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md` | 13-13 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 包的定义：声明 dsh.bundle.patch 的 npm 包；dsh.profile 与 dsh.bundle 分居两个键，profile 按序叠包 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `.agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md` | 23-23 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 在 profile 里直接 pnpm add 只装进一个库，不激活任何 patch：装与启用是两件事 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 52-52 | 24 什么是包（bundle）：装的那一层，拆开长什么样、25 做你自己的第一个包（bundle） | dsh.bundle.patch 可以是一个文件或一组有序文件；坏包被跳过并列入 skippedBundles | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/package.json` | 49-59 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | web-app 的清单是五个文件：一个主 patch 加四份预设 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.md` | 86-86 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 包的实体是一份静态 patch 文档，不挂服务、不发事件、不持有状态（英文原文，篇中大字引述） | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/cordis.patch.yml` | 15-30 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 主清单开头的覆盖行：system-prompt 加 persona 前缀，会话索引换成内存 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/cordis.patch.yml` | 40-56 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 插入段的形状：一条 id 加一个包名，一行指向一个插件 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/cordis.patch.yml` | 577-586 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 把 base 的 agent 平面行逐条禁用，以及「只禁用不删除」的理由 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/cordis.patch.yml` | 595-616 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 禁用行的真实样例：tool-plugin-manager、tool-bash、tool-fs | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/cordis.patch.yml` | 693-699 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 预设登记表默认选 standard | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/presets/standard.patch.yml` | 4-19 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 预设是一条 agent-preset 插入行，config.plugins 里再列一串子行 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/README.zh.md` | 23-32 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 这一组六个包的职责表，以及树外包的安装命令 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/sdk-minimal/README.zh.md` | 12-12 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | sdk-minimal 一个包给完整配置树，不叠 base，并整块排除 Web、设置、遥测 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 56-56 | 24 什么是包（bundle）：装的那一层，拆开长什么样 | 组合包本身不是配置树里的一行 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 30-46 | 25 做你自己的第一个包（bundle） | 最小自定义 profile 的 package.json 与运行命令；添加包用 dsh plugin | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 12-12 | 25 做你自己的第一个包（bundle） | base 已经装好模型连接、工具、会话与安全默认值；它不是供导入的库 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/base/README.zh.md` | 76-76 | 25 做你自己的第一个包（bundle） | 改默认值改自己的 patch；在沙箱化文件系统提供方之上再挂普通提供方会让 profile 加载失败 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 65-65 | 25 做你自己的第一个包（bundle） | 用户 patch 层在包层之后应用；patch 替换整行 config；空 patch 文件会让启动失败，禁用要写 [] | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill-filesystem/README.zh.md` | 36-36 | 25 做你自己的第一个包（bundle） | 技能的形状：&lt;name&gt;/SKILL.md 或 &lt;name&gt;.md，frontmatter 必填 name 与 description | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill-filesystem/README.zh.md` | 50-53 | 25 做你自己的第一个包（bundle） | 四个扫描根与优先级：项目 .dsh/skills 排在最前，用户 ~/.dsh/skills 排在后面 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/preset/agent-preset/skills/dsh-doc/SKILL.md` | 1-4 | 25 做你自己的第一个包（bundle） | 真实技能的全部头部只有 name 与 description；描述里明说加载它不授予改文件或 profile 的权限 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/web-app/presets/standard.patch.yml` | 37-41 | 25 做你自己的第一个包（bundle） | 真实预设内部挂载 skill-filesystem，说明技能行可以写进预设 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/skill/skill-filesystem/src/index.ts` | 182-182 | 25 做你自己的第一个包（bundle） | customSkillDirs 用 path.resolve 解析，相对路径跟着启动目录走 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/develop/basic/publish.zh.md` | 66-66 | 26 发布、版本、别人装坏了怎么办 | 组合包用 engines.dsh 的 SemVer 范围声明支持的宿主版本；安装与启动会拒绝不满足范围的包 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 54-56 | 26 发布、版本、别人装坏了怎么办 | 版本检查发生在导入之前；不声明范围就不施加约束；不兼容的包被跳过后列入 skippedBundles，拒绝会报包名、版本与风险 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `apps/cli/reference/README.zh.md` | 75-77 | 26 发布、版本、别人装坏了怎么办 | 启动诊断的输出：失败插件与原始堆栈、等待中的插件与缺失服务、日志路径、退出码 1 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/upgrade-guide/v0.2.3-alpha.3/session-store-package/guide.zh.md` | 10-45 | 26 发布、版本、别人装坏了怎么办 | 一份完整迁移指南的结构：变更、旧版会看到的报错原文、迁移步骤、迁移后的验证；并声明持久化数据不变 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 58-58 | 26 发布、版本、别人装坏了怎么办 | 版本豁免是精确的包名@版本，插件升级和宿主升级都不继承，放行一次不等于永久放行 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/develop/basic/publish.zh.md` | 122-134 | 26 发布、版本、别人装坏了怎么办 | 层按顺序应用，后应用的层按行胜出，patch 替换整行 config 而不做深度合并；两个包用同一个 id 会互相覆盖 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/user/develop/basic/publish.zh.md` | 113-118 | 26 发布、版本、别人装坏了怎么办 | 先用 --dump-config 看这一层有没有进来，再启动；remove 同时移除依赖和对应的层 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `package.json` | 2-10 | 26 发布、版本、别人装坏了怎么办 | 仓库根清单里的当前版本 0.2.3-alpha.4，用来给数字卡一个可核对的具体版本 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `RELEASE-NOTES.md` | 720-732 | 26 发布、版本、别人装坏了怎么办 | v5.0.0 把破坏性变更单独成节，写明改了什么，并给出一行迁移说明：把旧文件挪到新位置 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `RELEASE-NOTES.md` | 1548-1573 | 26 发布、版本、别人装坏了怎么办 | 升级说明把全新安装与从 v1.x 升级分开，升级前先备份个人技能，再更新插件，再迁移 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/installation.md` | 20-31 | 26 发布、版本、别人装坏了怎么办 | 推荐的源码安装方式钉在一个发布标签上，命令里写 vX.Y.Z | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/installation.md` | 155-161 | 26 发布、版本、别人装坏了怎么办 | specify version 只确认命令可用并报出版本，不证明可执行文件来自 PyPI 还是 GitHub | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/upgrade.md` | 9-21 | 26 发布、版本、别人装坏了怎么办 | 升级分两层：命令行工具与项目文件；CLI 可以钉一个发布标签，项目文件要单独刷新 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/upgrade.md` | 25-33 | 26 发布、版本、别人装坏了怎么办 | CLI 与项目文件是分开的；重复跑一次安装命令不会升级已有的安装 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `docs/installation.md` | 55-57 | 26 发布、版本、别人装坏了怎么办 | 旧版 CLI 的具体失败症状：No such option: --integration 与 No matching release asset found，文档把报错原文写出来供人搜索 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 3-3 | 19 如果让你重写一遍、23 扇出、并行与合并顺序 | 触发条件：两件以上互相独立、不共享状态、无先后依赖的活才并行 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/subagent-driven-development/SKILL.md` | 235-235 | 20 子代理：隔离的上下文、23 扇出、并行与合并顺序 | 同一仓库明写永远不要并行派多个实现子代理，会冲突 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/boot/app-boot/README.zh.md` | 52-52 | 24 什么是包（bundle）：装的那一层，拆开长什么样、25 做你自己的第一个包（bundle） | profile 是 $DSH_HOME/profiles/&lt;name&gt; 目录，由可安装的包加自己的 patch 组成 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/bundle/README.zh.md` | 32-32 | 4 你每天在用的那个东西是什么、25 做你自己的第一个包（bundle） | 树外包的安装命令：dsh plugin --profile &lt;name&gt; add &lt;package&gt; | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `README.zh.md` | 11-13 | 4 你每天在用的那个东西是什么、13 接一个：MCP 不改代码就扩能力、26 发布、版本、别人装坏了怎么办 | 开发者预览阶段的明文：未来会出现破坏兼容性的变更 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 1-32 | — | 开工前四步：摆方案、写设计文档、等批准、再调用写计划；先问维度的主证据 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 1-2 | — | clarify 命令的说明写明最多问五个澄清问题并写回规格 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/method/bmad-agent-analyst/SKILL.md` | 5-7 | — | 分析师角色负责项目承诺之前的研究与判断 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/docs/reference/skills-workflows.md` | 9-16 | — | 四档流程的相列表，RPI 以问题开头 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/plan.zh.md` | 1-5 | — | 计划模式自称软性指引，不读写沙箱与审批状态 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 10-20 | 16 先问再写：五道闸 | 没有当场验证输出就不许声称完成，围栏写在技能正文里 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `examples/settings/settings-strict.json` | 1-14 | — | ask、deny、禁绕过模式与只允许受管规则：权限档位样例 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 21-31 | — | 命令执行前读扩展 hook，必跑的要跑完 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `AGENTS.md` | 20-22 | — | 报告完成前必须跑 quality.py，跑不过不算完 | 2026-12-08 |
| agentsmd/agents.md | d001185 | `components/FAQSection.tsx` | 13-20 | — | 无必填字段；最近的文件赢；聊天里的话压过一切 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-claude-code-plugin/README.md` | 1-13 | — | 插件把会话镜像到网页端，可在网页里回答权限提示 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/approval.zh.md` | 1-5 | — | 审批结果只有 allowed-once 放行，其余一律拒绝 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `plugins/README.md` | 29-43 | — | 插件目录结构：命令、专门化代理、技能、hook、MCP 并列 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 48-53 | — | 技能模式下命令被装成 /skill: 开头，需人真的敲 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/method/bmad-agent-analyst/SKILL.md` | 1-3 | — | 角色技能的名称与描述，写明触发条件 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/docs/reference/skills-workflows.md` | 22-31 | — | 技能按 /rpi: 前缀排命令，create 写新件、iterate 原地改 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/skills.zh.md` | 5-5 | — | 技能是可选的指令而非会话事件，由提供方注册目录 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `package.json` | 15-22 | — | 包的清单只声明技能目录与一个扩展入口，不新增工具 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/specify.md` | 7-10 | — | 命令头部声明 sh、ps、py 三条前置脚本 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/toolsmith/bmad-toolsmith/SKILL.md` | 1-3 | — | Toolsmith 技能负责建、改、评、瘦身技能与模块 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/executing-plans/SKILL.md` | 8-10 | — | 计划在会话内逐条执行，最后统一评审一次 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `workflows/speckit/workflow.yml` | 1-7 | — | workflow 把 specify、plan、tasks、implement 串起来并带评审门 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/method/bmad-build/SKILL.md` | 1-3 | — | 构建技能包办计划、编码、评审、验证，并写明跳过条件 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/goal/README.zh.md` | 10-12 | — | 每会话一个持久完成目标，只记状态不调度工作 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/dispatching-parallel-agents/SKILL.md` | 8-14 | — | 一个独立问题派一个子代理，各自隔离上下文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `.claude-plugin/marketplace.json` | 22-25 | — | 代码评审插件用多个专门化代理打分过滤误报 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/tasks-template.md` | 18-18 | — | [P] 标记表示可并行，只是清单上的标记 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `skills/method/bmod-method/roster.toml` | 1-6 | — | roster 列出提供的人与他们组成的组，派对模式按表选人 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | `apps/docs/reference/subagent-models.md` | 3-12 | — | RPI 技能为聚焦任务起子代理，模型与力气另有规则 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `packages/experimental/tool-subagent-oar/README.zh.md` | 10-12 | — | subagent_oar 为每个任务选一个已配置运行时，独立上下文 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `README.md` | 58-81 | — | 安装方式是从插件市场装插件 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `.claude-plugin/marketplace.json` | 1-10 | — | 仓库挂着一份插件市场清单 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `bundles/assess/bundle.yml` | 1-20 | — | bundle 声明 id、provides 的扩展与工作流 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | `README.md` | 35-35 | — | 前提是工具支持技能，分发单位是技能集合 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 9-9 | — | 产品每一部分都是插件，包括模型适配器与工具注册表 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/architecture.zh.md` | 23-23 | — | 组合包与 preset patch 决定装进来什么、覆盖什么 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `hooks/hooks.json` | 1-17 | — | 会话启动时注入提醒的 hook：技能没有它就不会被读 | 2026-12-08 |
| github/spec-kit | be0c8d6 | `templates/commands/implement.md` | 2-2 | 14 改一个：覆盖工具的描述与默认行为 | 命令描述就一句话，说清这条命令会干什么：模型靠这一句挑命令 | 2026-12-08 |
| obra/superpowers | 22f0b46 | `skills/writing-skills/SKILL.md` | 10-16 | 12 技能的质检：触发、误触发、失效、19 如果让你重写一遍 | 写技能就是给流程文档做 TDD：先看 agent 失败再写 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | `docs/subsystems/tools.zh.md` | 9-11 | 4 你每天在用的那个东西是什么 | 工具定义、注册表与带守卫的执行流水线 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | `.claude/commands/commit-push-pr.md` | 1-3 | 7 只读与最小权限：让「不能」替代「别」 | 仓库自带的零散命令示例：提交、推送、开 PR | 2026-12-08 |
| anthropic/engineering | 0f59cc0 | `effective-context-engineering-for-ai-agents.txt` | 57-57 | 2 上下文就是内存 | Claude Code 用混合策略：CLAUDE.md 载入上下文，glob 与 grep 按需导航取文件，绕开索引过期与复杂语法树 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `spec-driven.md` | 3-11 | 3 把「做好」说成一句能判断的话 | 权力反转：规格是主要产物，代码是它在某种语言和框架里的表达 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `README.md` | 21-23 | 3 把「做好」说成一句能判断的话 | 仓库自述：给 AI 编程助手成型的流程、可复用模板与有记录的产出 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `README.md` | 76-83 | 3 把「做好」说成一句能判断的话 | 安装命令行工具并初始化项目的三行终端命令 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `README.md` | 105-119 | 3 把「做好」说成一句能判断的话 | 最小流程六条命令，以及在助手对话里一次发一条、发完先看结果 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `templates/commands/clarify.md` | 117-127 | 3 把「做好」说成一句能判断的话 | 扫描类目里的完成信号与模糊形容词：假标准的检测口径 | 2026-12-10 |
| github/spec-kit | be0c8d6 | `templates/commands/checklist.md` | 9-37 | 3 把「做好」说成一句能判断的话 | 清单是需求的单元测试：测要求写得好不好，不是测实现对不对；打勾语义 | 2026-12-10 |
