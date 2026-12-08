# 第 12 篇待登记引证

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 10 | 16 | 写技能即测试驱动开发；核心原则：没看着它在没有技能时失败，就不知道技能教得对不对 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 30 | 45 | TDD 映射表：测试用例=压力场景，生产代码=技能文档，RED=违规，GREEN=照做 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 163 | 182 | 铁律：没有先失败的测试不许写技能；改旧技能同样算，例外清单 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 184 | 198 | 纪律型技能的测法：学术问题、压力场景、多重压力；判据是最大压力下仍守规矩 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 211 | 231 | 模式型技能要测反例（知不知道何时不该用）；参考型测检索与应用 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 233 | 246 | 不测的常见借口与现实：一看就清楚、测试过度、学术审阅够 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 295 | 305 | 微测规矩：新上下文、不给指引的对照组、至少五次、五次五种解释说明措辞没咬住 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/using-superpowers/SKILL.md | 24 | 24 | 加载后要宣布用哪条技能做什么：让「有没有加载」在对话里看得见 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/skill-layout/test-no-dev-files-in-skills.sh | 2 | 8 | 布局测试的理由：助手会读和 grep 技能目录，压力场景可能被当成活指令 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/skill-size/test-skill-size.sh | 2 | 11 | 体量测试的理由：压缩后技能被截到两万字符，偶尔才用的内容应放 references | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/diagnosing-superpowers/test-skill-structure.sh | 2 | 5 | 该脚本自述：行为由另存的情景评测来测，此脚本只查 shell 能查的东西 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/diagnosing-superpowers/test-skill-structure.sh | 31 | 48 | 命名与头字段检查：描述须以 Use when 开头、不超 1024 字符、不含流程词 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/explicit-skill-requests/run-test.sh | 81 | 95 | 真的在测加载：从流式日志里找 Skill 工具调用，并列出实际触发了哪几条 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/explicit-skill-requests/run-test.sh | 97 | 121 | 抢跑检测：技能加载之前就调了别的工具 | 2026-12-07 |
| obra/superpowers | 22f0b46 | tests/writing-skills/test-render-graphs.sh | 85 | 108 | 目录名会骗人：这个测试测的是画图脚本能否渲染，不是技能表现 | 2026-12-07 |
| obra/superpowers | 22f0b46 | AGENTS.md | 84 | 88 | 新 harness 的验收测试：干净会话发一句 react 待办列表，须自动触发 brainstorming | 2026-12-07 |
| obra/superpowers | 22f0b46 | AGENTS.md | 99 | 110 | 技能行为评测在另一个仓库；tests/ 里放的是插件基础设施测试 | 2026-12-07 |
| obra/superpowers | 22f0b46 | docs/porting-to-a-new-harness.md | 575 | 576 | 静默失效：接了引导件却永远不触发别的技能，也不报错 | 2026-12-07 |
| obra/superpowers | 22f0b46 | docs/porting-to-a-new-harness.md | 596 | 599 | 自动化测试覆盖接线，真正证明会触发的是下一步实跑 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/toolsmith/bmad-toolsmith/lenses/lens-trigger.md | 3 | 15 | 触发透镜：要在真请求上响、在邻居请求上保持安静；近邻反例各八到十条 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | evals/toolsmith/bmad-toolsmith/triggers.json | 58 | 92 | 不触发那一列的真实近邻用例：共享词汇但不是同一件事 | 2026-12-07 |
| bmad-code-org/BMAD-METHOD | 5b9138e | tools/validate_skills.py | 13 | 29 | 确定性规则先行、其余交给判断：校验分两层的做法 | 2026-12-07 |
