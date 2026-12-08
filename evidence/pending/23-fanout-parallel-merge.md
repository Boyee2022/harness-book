# 第 23 篇待登记引证

本章全部引证都是新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 3 | 3 | 触发条件：两件以上互相独立、不共享状态、无先后依赖的活才并行 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 36 | 45 | 独立性的四条判据，以及「不要用」的三行：相关、要全系统状态、会互相干扰 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 68 | 77 | 几条派活写进同一条回复才算并行，一条回复派一个是串行 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 79 | 85 | 回来后的四步：读小结、查冲突、跑全量、合起来 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 161 | 166 | 验证一节把冲突检查写成了问句：是不是改到了同一处代码 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 235 | 235 | 同一仓库明写永远不要并行派多个实现子代理，会冲突 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 187 | 191 | 等子代理的规矩：不要短超时轮询，手上有活就先做，结果自己回来 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md | 8 | 8 | 研究技能开头把两半并列：派并行子代理，然后合成它们的发现 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md | 65 | 70 | 拆的三条规矩：相关问题合一路、二到六路、先定位再分析 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md | 74 | 82 | 合成前等全部子代理完成，再摊开、以现行代码为准、跨组件连线 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-rpi-claude-plugin/skills/create-research/SKILL.md | 102 | 105 | 更新进原文档不要追加；最多补一轮，答不上的留成开放问题 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | .claude/skills/subagent-orchestrator/SKILL.md | 14 | 14 | 独立判据的短版：可以并行，但不要把很可能重叠的活拆给两个子代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 7789 | 7789 | 并发子代理默认封顶二十个，免得一条消息扇出没有上限的后台代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CHANGELOG.md | 6281 | 6281 | 工作流每次运行的并发代理上限可调，一到二百五十六 | 2026-12-08 |
