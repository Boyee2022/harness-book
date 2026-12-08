# 第 19 篇待登记引证

本章全部引证都是新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | README.md | 342 | 365 | 技能库分四组共十五条：测试、调试、协作、元。用来数出「15」和「四组」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | README.md | 308 | 324 | 主线七步的原文。用来对照主线之外还有七个技能，并说明七步里点到八个名字 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 16 | 20 | 第 18 篇那条铁律的原文，用来指出它在库里被归到调试组，不在主线上 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 10 | 16 | 写技能就是把测试驱动搬到流程文档上：先写压力场景、先看基线失败 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 163 | 167 | 铁律：没有一次失败的测试，不许写技能 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 55 | 59 | 四种不该写技能的情况：仓库约定进指令文件、机械约束做成自动检查 | 2026-12-08 |
| obra/superpowers | 22f0b46 | hooks/hooks.json | 3 | 15 | 全仓只有一条钩子：会话开始、清空、压缩时跑一次脚本 | 2026-12-08 |
| obra/superpowers | 22f0b46 | hooks/session-start | 49 | 49 | 加载器由钩子整段注入上下文，所以「让技能活过来的不是技能」 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/using-superpowers/SKILL.md | 11 | 15 | 提示条英文原句：不能商量，也没法靠说服自己绕过去 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/using-superpowers/SKILL.md | 33 | 45 | 十二行借口表，含「先自己翻翻代码」那一行，用来说明自我说服要逐条堵 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/executing-plans/SKILL.md | 12 | 14 | 子代理路线与串行路线的成本账：任务少时串行更便宜，这是能砍的依据 | 2026-12-08 |
| obra/superpowers | 22f0b46 | tests/skill-layout/test-no-dev-files-in-skills.sh | 1 | 10 | 技能目录会被模型读写，压力剧本会被当成活指令，所以有一条测试守着 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/brainstorming/SKILL.md | 8 | 15 | 你以为他要的东西比你以为的薄：先问再写的理由 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/systematic-debugging/SKILL.md | 10 | 18 | 没有查清原因不许改：调试那条铁律 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/test-driven-development/SKILL.md | 10 | 14 | 没亲眼看它红过，就不知道它测的是不是那个东西 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/writing-plans/SKILL.md | 10 | 10 | 计划写给没见过这个仓库的人：写计划的前提是有别人接手 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/finishing-a-development-branch/SKILL.md | 10 | 10 | 收尾的核心原则：先验测试，再给合并与开 PR 的选项 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 3 | 3 | 触发行自带门槛：两件以上互不依赖的活才轮到并行派发 | 2026-12-08 |
| agentsmd/agents.md | d001185 | README.md | 7 | 8 | AGENTS.md 是给 agent 看的 README：只属于这个仓库的约定写在这里 | 2026-12-08 |
