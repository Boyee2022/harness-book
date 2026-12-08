# 待登记引证：03-make-done-judgeable.md

正文引证里已在 `evidence/sources.md` 登记过的条目（复用，未在此重复列出）：
`obra/superpowers@22f0b46 · skills/verification-before-completion/SKILL.md:10-38`

以下是本章新增、需要合并进 `evidence/sources.md` 的条目。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| github/spec-kit | be0c8d6 | docs/quickstart.md | 42 | 52 | 完整路径里 clarify、checklist、analyze 被列为质量关卡，说明尺子定在动手之前 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/spec-template.md | 106 | 118 | 成功标准是必填段，注释要求与技术无关且可度量；SC-001 到 SC-004 的写法 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/spec-template.md | 88 | 99 | 功能要求带编号，FR-006 把「没定」写成 NEEDS CLARIFICATION 而不是猜一个 | 2026-12-07 |
| github/spec-kit | be0c8d6 | spec-driven.md | 180 | 190 | 强制用待澄清标记标出歧义、最多三个、只问会改变做法的决定 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/plan-template.md | 33 | 37 | 计划层的性能目标、约束、规模三个字段，每个例子尾巴上都缀着待澄清出口 | 2026-12-07 |
| github/spec-kit | be0c8d6 | spec-driven.md | 194 | 204 | 把规格自检清单称作需求的单元测试，含「要求可测」「成功标准可度量」两条 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/checklist-template.md | 8 | 9 | 打勾只表示要求的质量被复核通过，不表示实现做完了 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/commands/implement.md | 79 | 84 | 实现前读清单状态当闸门，有未勾项就停下来问人 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/commands/clarify.md | 56 | 60 | 澄清流程预期在出计划之前跑完，尺子写在动手之前 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/commands/specify.md | 322 | 343 | 成功标准指南把「API 响应时间低于 200 毫秒」列为反面例子 | 2026-12-07 |
| github/spec-kit | be0c8d6 | spec-driven.md | 109 | 146 | 仓库自述的 12 小时对 15 分钟对账，正文明确不拿它当事实 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 38 | 48 | 常见失败表最后一行：需求被满足需要逐行对清单，光测试通过不够 | 2026-12-07 |

| github/spec-kit | be0c8d6 | templates/commands/clarify.md | 129 | 135 | 澄清问题最多五个、必须短选项或短词作答、只问会实质影响架构与合规的问题 | 2026-12-07 |
| github/spec-kit | be0c8d6 | templates/commands/specify.md | 303 | 306 | 待澄清标记最多三个，只给真正关键、有多种合理解释、没有合理默认值的决定 | 2026-12-07 |
