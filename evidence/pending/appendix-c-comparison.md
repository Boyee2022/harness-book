# 附录 C 待登记引证

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/brainstorming/SKILL.md | 1 | 32 | 开工前四步：摆方案、写设计文档、等批准、再调用写计划；先问维度的主证据 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/commands/clarify.md | 1 | 2 | clarify 命令的说明写明最多问五个澄清问题并写回规格 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/method/bmad-agent-analyst/SKILL.md | 5 | 7 | 分析师角色负责项目承诺之前的研究与判断 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/docs/reference/skills-workflows.md | 9 | 16 | 四档流程的相列表，RPI 以问题开头 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/plan.zh.md | 1 | 5 | 计划模式自称软性指引，不读写沙箱与审批状态 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/verification-before-completion/SKILL.md | 10 | 20 | 没有当场验证输出就不许声称完成，围栏写在技能正文里 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | examples/settings/settings-strict.json | 1 | 14 | ask、deny、禁绕过模式与只允许受管规则：权限档位样例 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/commands/clarify.md | 21 | 31 | 命令执行前读扩展 hook，必跑的要跑完 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | AGENTS.md | 20 | 22 | 报告完成前必须跑 quality.py，跑不过不算完 | 2026-12-08 |
| agentsmd/agents.md | d001185 | components/FAQSection.tsx | 13 | 20 | 无必填字段；最近的文件赢；聊天里的话压过一切 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/riptide-claude-code-plugin/README.md | 1 | 13 | 插件把会话镜像到网页端，可在网页里回答权限提示 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/approval.zh.md | 1 | 5 | 审批结果只有 allowed-once 放行，其余一律拒绝 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/writing-skills/SKILL.md | 10 | 16 | 写技能就是给流程文档做 TDD：先看 agent 失败再写 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | plugins/README.md | 29 | 43 | 插件目录结构：命令、专门化代理、技能、hook、MCP 并列 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/commands/clarify.md | 48 | 53 | 技能模式下命令被装成 /skill: 开头，需人真的敲 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/method/bmad-agent-analyst/SKILL.md | 1 | 3 | 角色技能的名称与描述，写明触发条件 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/docs/reference/skills-workflows.md | 22 | 31 | 技能按 /rpi: 前缀排命令，create 写新件、iterate 原地改 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/skills.zh.md | 5 | 5 | 技能是可选的指令而非会话事件，由提供方注册目录 | 2026-12-08 |
| obra/superpowers | 22f0b46 | package.json | 15 | 22 | 包的清单只声明技能目录与一个扩展入口，不新增工具 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/commands/specify.md | 7 | 10 | 命令头部声明 sh、ps、py 三条前置脚本 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/toolsmith/bmad-toolsmith/SKILL.md | 1 | 3 | Toolsmith 技能负责建、改、评、瘦身技能与模块 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/tools.zh.md | 9 | 11 | 工具定义、注册表与带守卫的执行流水线 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/executing-plans/SKILL.md | 8 | 10 | 计划在会话内逐条执行，最后统一评审一次 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | .claude/commands/commit-push-pr.md | 1 | 3 | 仓库自带的零散命令示例：提交、推送、开 PR | 2026-12-08 |
| github/spec-kit | be0c8d6 | workflows/speckit/workflow.yml | 1 | 7 | workflow 把 specify、plan、tasks、implement 串起来并带评审门 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/method/bmad-build/SKILL.md | 1 | 3 | 构建技能包办计划、编码、评审、验证，并写明跳过条件 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/goal/README.zh.md | 10 | 12 | 每会话一个持久完成目标，只记状态不调度工作 | 2026-12-08 |
| obra/superpowers | 22f0b46 | skills/dispatching-parallel-agents/SKILL.md | 8 | 14 | 一个独立问题派一个子代理，各自隔离上下文 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | .claude-plugin/marketplace.json | 22 | 25 | 代码评审插件用多个专门化代理打分过滤误报 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/tasks-template.md | 18 | 18 | [P] 标记表示可并行，只是清单上的标记 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | skills/method/bmod-method/roster.toml | 1 | 6 | roster 列出提供的人与他们组成的组，派对模式按表选人 | 2026-12-08 |
| humanlayer/humanlayer | 08f6748 | apps/docs/reference/subagent-models.md | 3 | 12 | RPI 技能为聚焦任务起子代理，模型与力气另有规则 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/experimental/tool-subagent-oar/README.zh.md | 10 | 12 | subagent_oar 为每个任务选一个已配置运行时，独立上下文 | 2026-12-08 |
| obra/superpowers | 22f0b46 | README.md | 58 | 81 | 安装方式是从插件市场装插件 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | .claude-plugin/marketplace.json | 1 | 10 | 仓库挂着一份插件市场清单 | 2026-12-08 |
| github/spec-kit | be0c8d6 | bundles/assess/bundle.yml | 1 | 20 | bundle 声明 id、provides 的扩展与工作流 | 2026-12-08 |
| bmad-code-org/BMAD-METHOD | 5b9138e | README.md | 35 | 35 | 前提是工具支持技能，分发单位是技能集合 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 9 | 9 | 产品每一部分都是插件，包括模型适配器与工具注册表 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 23 | 23 | 组合包与 preset patch 决定装进来什么、覆盖什么 | 2026-12-08 |
| obra/superpowers | 22f0b46 | hooks/hooks.json | 1 | 17 | 会话启动时注入提醒的 hook：技能没有它就不会被读 | 2026-12-08 |
