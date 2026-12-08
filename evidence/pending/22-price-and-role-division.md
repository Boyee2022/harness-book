# 第 22 篇待登记引证

正文引证均为本章新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 140 | 142 | 模型选择的总原则：用能胜任这个角色的最弱模型，省成本也更快 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 144 | 150 | 三档分工：机械实现用便宜模型，整合与判断用标准模型，架构与设计用最强模型；整条分支终审也不该用会话默认 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 164 | 170 | 轮次比单价重要：最便宜的模型在多步活上常多跑两到三倍轮次，总价反而更高；并给出便宜档的地板 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 172 | 175 | 机械活的复杂度信号：一到两个文件、规格写全，配便宜模型 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 160 | 162 | 派子代理时必须写出模型；不写就继承会话模型，通常是最贵的那档，悄悄让整节失效 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | docs/agents/agents.md | 8 | 10 | 六个专门角色加一个总调度；小的清楚改动直接找开发，大的项目才走研究、产品、设计、架构、切片 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | docs/agents/agents.md | 18 | 25 | 角色表的三列：角色、你想干什么的时候找她、她通常交出什么——角色说明书的路由表写法 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/method/bmad-agent-dev/SKILL.md | 1 | 3 | 角色自述的写法：一句身份，加上一串「你说哪句话时找我」的触发句 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | docs/agents/amelia-dev.md | 8 | 8 | 流程按风险配档：从一个人的快功能到团队的计划 epic，计划与评审的档次跟着改动风险走 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | docs/agents/amelia-dev.md | 50 | 51 | 不是每件活都值得派出去：明显错字与一行改动不需要任何技能 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CLAUDE.md | 17 | 23 | 价格之外的能力下限：跑 Claude 的 workflow 要用 claude-opus-4-6 或更新，旧模型会退回默认权限模式 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | docs/toolsmith/subagent-patterns.md | 45 | 47 | 没有子代理时的兜底：每个角色串着跑，并告诉用户这次退回了串行 | 2026-12-08 |
