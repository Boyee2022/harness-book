# 待登记引证：04-what-you-installed.md

每条新引证一行。登记进 evidence/sources.md 时，键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | README.zh.md | 11 | 13 | 开发者预览声明：未来会出现破坏兼容性的变更，用于说明本篇结构描述绑 commit 而非「最新版」 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 9 | 11 | 一切皆插件：插件贡献服务与副作用，没有需要打补丁的特权内核，用于解释「插件」的字面含义 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/tools.zh.md | 9 | 11 | ToolDefinition 是一条注册进去的工具定义，注册表持有这些定义，用于说明工具从哪来 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 17 | 21 | profile 是具名组装，组合包是配置项与挂载代码的分发格式，两者用 package.json 的 dsh 字段声明 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 23 | 25 | dsh-base 是共享第一层，以及各层 patch 的叠放顺序与「按 id 定位、替换整条 config」的规则 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 86 | 86 | 组合包是一份应用到空 profile 根之上的 insert 列表，不挂服务、不发事件、不持有状态 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/cordis.patch.yml | 15 | 25 | 组合包实体的真实配置样例：一行一个插件 id 与名字 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 88 | 90 | 组合机制：patch 替换目标行整个 config，后面的层按 id 覆盖行，最后一次写入生效 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 35 | 43 | 最小自定义 profile：一个 package.json，在 dsh.profile.bundles 里列出组合包 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/README.zh.md | 32 | 32 | 树外组合包通过 dsh plugin --profile <name> add <package> 装进 profile | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/preset/agent-preset/README.zh.md | 29 | 37 | 预设的声明方式：在 Cordis YAML 里写死 Agent 的子插件列表，可同时声明多个由会话选 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 35 | 43 | MCP 最小配置：每台服务器一条配置项，工具随即进入模型工具列表 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 86 | 86 | 工具名带服务器前缀 mcp__<serverName>__<tool>，名称稳定所以会话历史与权限规则重启后仍有效 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/architecture.zh.md | 31 | 37 | dsh --profile web --dump-config 打印本机真正启动的配置树，任何一条都可用自己的 patch 替换 | 2026-12-07 |
