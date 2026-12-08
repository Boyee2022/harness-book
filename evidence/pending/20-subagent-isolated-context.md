# 第 20 篇待登记引证

本章全部引证都是新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 10 | 10 | 为什么要派子代理：带隔离上下文的专门代理，永远不继承会话历史，需要的东西由你构造 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 10 | 10 | 同一句话在并行派发技能里重复出现，说明它是两个技能共同的地基 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 220 | 224 | 派单只描述一个任务、不粘会话历史；真实会话里一次派单 42k 字符、99% 是粘贴的历史；新鲜子代理只需要任务、接口、全局约束 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 203 | 215 | 派单该有的五样东西（位置、任务书路径、前面的接口与决定、歧义处理、报告格式），以及永远不要让子代理读整份计划 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 216 | 219 | 报告写进文件，回来只带状态、提交、一行测试摘要、顾虑 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 183 | 185 | 粘进派单的和子代理打回来的都留在你的上下文里，产物用文件交接 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 261 | 267 | 评审包打成文件、输出不经过你的上下文，评审看的是差异而不是会话 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 271 | 274 | 任务评审拿到三条路径：任务书、报告、评审包，外加约束 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/subagent-driven-development/SKILL.md | 235 | 235 | 永远不要并行派多个实现子代理，会冲突 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 131 | 134 | 四种不该并行的情况：失败相关、需要看整个系统、还在探路、共享状态 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/tests/fixtures/agent-spawned.ts | 12 | 19 | 派子代理的真实输入形状：提示词、描述、子代理类型、父级模型、权限模式、后台与否、是否 fork | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/agents-md/README.md | 95 | 95 | fork 共享父级提示词前缀、已交付的文件复制过去；没有工具调用起的 fork 从空集开始 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/agents-md/README.md | 155 | 158 | 非 fork 的子代理有自己的指令集：自己第一次读该目录时才拿到，引擎不会因为父级有就再递一次 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/agents-md/README.md | 36 | 37 | 有些代理不拿项目指令：Explore、Plan，或声明 omitClaudeMd 的自定义代理 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/README.md | 462 | 463 | 上下文可以隔离，权限不隔离：被问到的规则是会话的，不是子代理自己的 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 123 | 124 | 派单不写约束的后果：它可能顺手重构一切；约束就是「只改这里，别的别碰」 | 2026-12-08 |
