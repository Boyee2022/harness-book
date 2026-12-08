# 第 7 篇待登记引证

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-lax.json | 1 | 6 | 最松的一档：只关掉跳过权限模式并堵住插件市场 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-strict.json | 2 | 13 | 严格的一档：Bash 每次都要问、联网工具直接拒、用户与项目自写的权限规则不生效 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-bash-sandbox.json | 1 | 18 | 沙箱的一档：命令关进受限环境跑，且不留逃出口 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 5 | 5 | 设置文件可以放在层级里的任一层：权限配置的三个落点 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 13 | 21 | 三档设置的对照表：问、拒、关是三种做法不是三个强度 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-hipaa.json | 18 | 47 | deny 列表里 Read 与 Edit 成对出现：读和写是两种能力，凭据要同拒 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README-hipaa.md | 46 | 47 | denyWrite 只管沙箱里的命令，不管 Claude 自己的文件编辑，所以要补 Edit 规则 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/hooks/policy/permission-policy-set.ts | 13 | 22 | 权限策略的判定只看键在不在不看值：让「不能」比「别」更硬的第一手依据 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/hooks/policy/deny-rules-hold.ts | 6 | 19 | deny 规则默认压得住用户装的插件，写错的值放松不了任何东西 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/hipaa-default/README.md | 41 | 42 | 一条 Read 规则罩住的目录，Grep 与 Glob 整个算不可读：覆盖面比想象中宽 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/hipaa-default/README.md | 64 | 68 | 内容规则只管命令的表面写法，管不住程序跑起来之后做的事：机制本身的边界 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | .claude/commands/commit-push-pr.md | 1 | 3 | 列出具体子命令的命令白名单写法 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | .claude/commands/triage-issue.md | 1 | 3 | 只准一个脚本的命令白名单写法 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | CLAUDE.md | 17 | 24 | 蓝本给自己写的规矩：只给这次活需要的工具，保留 disallowedTools 列表 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | plugins/README.md | 25 | 25 | 项目级设置放在 .claude/settings.json：落点一的依据 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/sandbox.md | 9 | 11 | 另一套 harness 的三档沙箱模式：read-only、workspace-write、danger-full-access | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/sandbox.md | 30 | 30 | 执行力度是报告出来的事实，full 与 partial 要说清：只写「已开启沙箱」不算数 | 2026-12-07 |
