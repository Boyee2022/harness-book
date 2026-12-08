# 第 18 篇待登记引证

本章全部引证都是新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 1 | 4 | 技能的触发条件写在 description：当你要声称完成、修好、通过，在提交和开 PR 之前——触发决定它会不会被加载 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 10 | 12 | 核心原则：证据在声明之前；违反这条规则的字面就是违反它的精神，用来挡抠字眼 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 16 | 20 | 铁律原文：没有这一次的验证证据不许有完成声明；在「这条消息」里没跑过就不能说通过 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 24 | 36 | 五步验证法（Gate Function）：认出命令、跑完整、读完整、对一下、才开口；跳步等于撒谎 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 40 | 48 | 什么算证据的对照表：测试通过要这一次的输出零失败；上一次跑过、假定修好、子代理说成功都不算 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 52 | 59 | 红旗清单：应该、大概、看起来，以及验证之前先表达满意 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 63 | 72 | 借口与现实对照表：我有把握、就这一次、检查过一半够了吧 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 100 | 104 | 子代理回报成功不算证据：先看版本控制差异，再自己验一遍，然后才如实汇报 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/finishing-a-development-branch/SKILL.md | 14 | 26 | 收尾技能第一步就是跑全套测试，失败就停下贴失败，菜单要等绿了才给 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/finishing-a-development-branch/SKILL.md | 216 | 216 | 一次绿的运行只证明它跑过的那棵树——过去那次通过不能搬到现在 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/requesting-code-review/SKILL.md | 8 | 10 | 评审子代理拿到的是为评审组装的上下文，不是主会话历史：评的是产物 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/test-driven-development/SKILL.md | 10 | 12 | 没有亲眼看它失败，就不知道它测的是不是那个东西：通过要有意义 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | .claude/hooks/block-test-output-filtering.sh | 34 | 43 | 机制部分：检查类命令接上 head/tail/grep 等过滤就直接 exit 2，要求完整跑、输出太大去读落盘文件 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | CLAUDE.md | 30 | 37 | 门自己也有边界：workflow 检查看不见用别的方式调模型的任务，所以还要人看；且不许跳过或改弱 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | .claude/hooks/stop-checks.sh | 10 | 25 | 把 prebuild、质量检查、类型检查串成一道门：任一步非零就 exit 2，输出打到错误流 | 2026-12-08 |
