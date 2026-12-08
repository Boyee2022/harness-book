# 第 8 篇待登记引证

核对日期一律为 2026-12-08，核对方式：在本地克隆上逐条打开该 commit 的文件，按行号核对内容；重写本篇时又用 `node scripts/verify-citations.mjs` 过了一遍行号。

本次重写没有新增引证，编号 [^1] 到 [^27] 与上一版一一对应，行号未动。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-lax.json | 1 | 6 | 松档配置只有两行：分档而不是一刀切的实物 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-strict.json | 1 | 28 | 严档配置共二十八行：围栏加重的规模是可以数的 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-strict.json | 2 | 13 | 严档多出的三件事：Bash 全要问、拒绝 WebSearch 与 WebFetch、屏蔽用户与项目自写的 allow/ask/deny | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 3 | 3 | 「当起点，按需要调」：蓝本对围栏松紧的态度 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 10 | 11 | 警告：这些片段可能不受支持或不正确，配置的正确性由使用者负责 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 13 | 21 | 三档配置的对照表：给的是分档，不是一份最严配置 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 24 | 24 | 「合并片段以达到你想要的配置」：目标是想要什么，不是拦住什么 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README.md | 27 | 27 | sandbox 只作用于 Bash，不覆盖 Read/Write/WebSearch/WebFetch/MCP/hooks：围栏的覆盖面必须写出来 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/hooks/bash_command_validator_example.py | 36 | 45 | 两条按命令字符串匹配的正则：第二类误伤（挡住字面、放过真正的风险）的实物 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/hooks/bash_command_validator_example.py | 74 | 79 | 命中后以退出码 2 拒绝这次工具调用：硬围栏的动作本身 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 2200 | 2200 | 没人能问的时候直接拒绝：误伤在无人值守时最贵 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 5632 | 5632 | 危险的 rm 等两分钟再答、然后拒绝并给改写提示，让无人值守会话继续：蓝本给硬拒绝加的兜底 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 1844 | 1844 | ExitWorktree 在没人能回答时拒绝：清理工作树被挡的原文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 9540 | 9540 | bypass 模式绕过对 .claude/、.git/、.vscode/ 与 shell 配置的写入提示：逃生舱边界在往回收 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 10084 | 10084 | deny 规则在混了 cd 的管道命令里被降级成提示：字符串判断不可靠的原文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 8738 | 8738 | hook 的 if 条件在每一条含 $() 或 $VAR 的命令上都触发：同一类问题 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/using-git-worktrees/SKILL.md | 10 | 12 | 「永远不要跟 harness 较劲」：不跟围栏硬碰的原则 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/using-git-worktrees/SKILL.md | 100 | 100 | 沙箱拒绝时的 fallback：告诉用户被挡了并在原地干活 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/using-git-worktrees/SKILL.md | 155 | 155 | 速查表里的「创建时权限错误 → 沙箱退路，就在原地干」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/porting-to-a-new-harness.md | 629 | 634 | 权限门会让 detached 的 tmux 会话静默卡住、不报任何错：围栏的第三种代价 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/porting-to-a-new-harness.md | 720 | 731 | 打包方剥掉可执行位，解法是改调用形式而不是 chmod：改调用形式不改权限 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md | 12 | 18 | 微测结果：禁止式 4.4 差于不给指导的 3.6，正面配方 3.0 且零方差 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md | 20 | 33 | 五条判据：禁止句何时反噬、细化条款会让配方变差、每次重读都付费 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md | 35 | 47 | 三十来个技能与提示词模板的审计结果：政策型禁令留、塑形型禁令降级 | 2026-12-08 |
| obra/superpowers | 22f0b46 | docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md | 148 | 158 | 结论是不动它，因为「反事实不可测」：你没法总知道一条规则是否在挣自己的饭 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/test-driven-development/SKILL.md | 330 | 330 | 「没有你的人类伙伴的许可，不许有例外」：越权型禁令留着的原文 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/prompts/stumbles.md | 22 | 23 | 权限拒绝与 hook 失败被列为会话的「踉跄」：误伤要记账 | 2026-12-08 |
