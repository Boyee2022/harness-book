<!-- 本章新增引证待并入 evidence/sources.md。已登记、直接复用的有两条，不在下表里，避免与 sources.md 冲突：
     humanlayer/humanlayer 08f6748 apps/riptide-ui/src/components/ContextWarningBanner.tsx 9-14
     humanlayer/humanlayer 08f6748 .claude/skills/grill-me/SKILL.md 5-9 -->

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| humanlayer/humanlayer | 08f6748 | apps/riptide-ui/src/lib/context-warning.ts | 3 | 18 | 上下文告警阈值按模型大小取不同刻度，说明产品把上下文当有刻度的预算而不是靠感觉 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | CLAUDE.md | 63 | 72 | 仓库自述：把几千条警告倒进上下文会淹掉窗口，解法是只查一个路径、输出落到文件再 grep | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | .claude/skills/grind-research/SKILL.md | 12 | 15 | 事实要完整读进来再分头查，说明事实与决策可以分层 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | .claude/skills/grind-research/SKILL.md | 108 | 112 | 派子代理分头查，尽量少占上下文，是少占位置的直接做法 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-claude-code-plugin/README.md | 51 | 53 | 任务文件夹的地址随提示词送进来、压缩之后再送一次，压缩命令也在同一段 | 2026-12-07 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-claude-code-plugin/hooks/mod.ts | 238 | 241 | 代码层证据：提示词里补一段指针，压缩之后重发，指针代替全文 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/references/anthropic-best-practices.md | 13 | 20 | 上下文窗口是公共资源，技能与系统提示、历史、元数据、请求抢同一个池子 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/requesting-code-review/SKILL.md | 79 | 80 | 自己看 diff 会烧掉推进工作要用的上下文；交出去的是精确裁剪的上下文，不是整段历史 | 2026-12-07 |
