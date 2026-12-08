# 待登记引证：06-hard-fence-hooks.md

正文引证里已在 `evidence/sources.md` 登记过的条目（复用，未在此重复列出）：
`obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:269-283`

以下是本章新增、需要合并进 `evidence/sources.md` 的条目。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| anthropics/claude-code | 2bc9f90 | examples/hooks/bash_command_validator_example.py | 3 | 7 | 蓝本自带的 hook 样例开头：PreToolUse 钩子、给 Bash 工具用、在执行之前按规则检查命令 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/hooks/bash_command_validator_example.py | 13 | 27 | hook 的注册写法：hooks 对象、PreToolUse 数组、matcher 写 Bash、command 类型指向脚本 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/hooks/bash_command_validator_example.py | 56 | 79 | 硬围栏的机制原文：从标准输入读 JSON 取 command，正则命中后退出码 2 挡住工具调用并把理由回给模型 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-lax.json | 2 | 5 | 宽松档：permissions 里只有 disableBypassPermissionsMode 一条 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-strict.json | 2 | 13 | 严格档：ask 放 Bash、deny 放 WebSearch 与 WebFetch，加上 allowManagedPermissionRulesOnly 与 allowManagedHooksOnly | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 13 | 21 | 蓝本自列的两档对照表：挡权限规则、挡钩子、禁联网、命令先批准 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 27 | 27 | sandbox 只作用于 Bash 工具，不作用于 Read、Write、WebSearch、WebFetch、MCP、hooks 与内部命令：钩子管不到 harness 之外 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/README.md | 3 | 6 | mod 的定义：住在 hooks 模块里的 Claude Code 插件，一个 register 入口把引擎事件挂成函数 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/README.md | 10 | 10 | sec-default 坐在最外层，不让别人装的插件抢在权限检查之前跑掉模型的调用 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/README.md | 253 | 257 | Deny rules hold 一节：插件只能收紧拒绝，不能放松，拒绝本身也可以被拒绝 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 11672 | 11672 | Bash 权限规则支持在任意位置放通配符，例子 Bash(npm *)、Bash(* install)、Bash(git * main) | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 10083 | 10084 | 权限规则匹配有 bug：管道命令里混 cd 时 deny 规则会被降级成一次询问 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 9832 | 9834 | 三条连着的修补：危险删除路径、外壳包装命令、find -exec 与 -delete：围栏与模型是长跑 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 9540 | 9540 | bypass 模式绕过对 .claude/、.git/、.vscode/ 与 shell 配置的写入提示：逃生舱边界在往回收 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 2200 | 2200 | 没人能问的时候直接拒绝：误伤在无人值守时最贵 | 2026-12-07 |
| obra/superpowers | 22f0b46 | hooks/hooks.json | 1 | 18 | superpowers 唯一的 hook：SessionStart 注一段引导文字，不拦任何动作 | 2026-12-07 |
| obra/superpowers | 22f0b46 | docs/porting-to-a-new-harness.md | 245 | 251 | 「A hook system is not a session-start event.」提醒先确认要的那个事件真的存在 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/experimental/hook-protocol/README.zh.md | 34 | 40 | 退出码语义：2 阻塞提示词或工具调用并展示原因，其余退出码是非阻塞失败 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/experimental/hooks-claude-code/README.zh.md | 34 | 34 | settings 文件里的 hooks 键同样会被读到：钩子可以注册在 settings 里 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/experimental/hooks-claude-code/README.zh.md | 58 | 66 | 七个 hook 事件各能做什么：SessionStart 到 SubagentStop 的完整表 | 2026-12-07 |
