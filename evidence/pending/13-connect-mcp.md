# 第 13 篇待登记引证

正文引证里已在 `evidence/sources.md` 登记过的条目（复用，未在此重复列出）：

`deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:35-43`
`deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:86-86`
`deepseek-ai/deepseek-harness@da0d984 · README.zh.md:11-13`

以下是本章新增、需要合并进 `evidence/sources.md` 的条目。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | docs/user/guide/mcp-memory.zh.md | 11 | 11 | DSH 负责什么、不负责什么：不下载服务器、不初始化数据库、不监管独立 HTTP 服务，上游必须已经在跑——「接进来的是别人的服务」这条地基 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 28 | 28 | 传输方式：本地程序走 stdio、远端服务走 Streamable HTTP，SDK 优先选可用协议并回退旧版 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 88 | 92 | 同名工具共存于各自 namespace；重复 serverName 后加载的那条以明确错误失败；工具列表冲突整体拒绝而非部分可用 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 290 | 290 | 公开名称算法是被测试固定的 v1 约定，发布后更改会破坏会话历史与权限规则——命名稳定这件事的代价 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 76 | 76 | 初始连接失败时 harness 仍会启动，但该服务器的工具不会出现并记录一条错误 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 61 | 61 | toolCallTimeoutMs 默认 60000：每次调用或资源请求的超时 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 96 | 98 | 调用可取消；服务器报错则调用明确失败，模型不会看到虚假的成功；图片支持与诊断行为 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 104 | 104 | 断线后从 500 毫秒起翻倍重连、上限 30 秒；中断期间工具仍列出但调用失败；连续失败十次后工具被移除 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/mcp.zh.md | 58 | 58 | 失败有结构：McpToolError 的 code 告诉调用方这次请求的结果知不知道（MCP_TOOL_ERROR / MCP_CONNECTION_CLOSED / MCP_TIMEOUT） | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 66 | 66 | failOnStartupError 默认 false：启动失败不拒绝插件激活，是默认宽容策略的原文 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 187 | 187 | stdio 子进程环境清洗：启动前删除凭据类变量与所有 DSH_* 变量，再合并配置里的 env | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | docs/user/guide/mcp-memory.zh.md | 13 | 13 | 密钥写进配置项的 config.env，不要直接写进 YAML | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 217 | 217 | 工具描述与输入 schema 会进入每一次请求：工具列表撑大上下文的账 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 109 | 109 | toolLoading: on-demand 的机制：工具不进列表，系统提示词只列名字与描述首行，模型用 load_tools 按需加载 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-manager/README.zh.md | 116 | 116 | 有问题的服务器行只让自己失败，宿主给一条警告，其他服务器照常启动 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-manager/README.zh.md | 243 | 243 | 反例：servers 字典整体校验，一个条目不合法会让所有服务器都不启动 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 293 | 293 | 固定的 MCP SDK 仍在演化，上游破坏性变更需要更新桥接：诚实交代接口会变 | 2026-12-07 |
| github/spec-kit | be0c8d6 | docs/overview/mcp.md | 11 | 16 | 真实的 MCP 服务器只走 stdio；stdout 被协议帧占着，所以不打印横幅、富输出、启动消息、警告和日志 | 2026-12-07 |
| github/spec-kit | be0c8d6 | docs/overview/mcp.md | 18 | 21 | 工具全部只读、只在本地、不联网，并拒绝多余参数 | 2026-12-07 |
| github/spec-kit | be0c8d6 | docs/overview/mcp.md | 53 | 54 | 不暴露修改类操作、安装更新、工作流执行与确认 | 2026-12-07 |
| github/spec-kit | be0c8d6 | docs/overview/mcp.md | 3 | 5 | 实验性警告：命令清单与工具契约在接口稳定之前都可能变 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/managed-mcp-hipaa.json | 1 | 3 | 组织可以把 MCP 整个关掉：文件只有一个空的 mcpServers 字典 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README-hipaa.md | 43 | 45 | 把审过的 MCP 服务器加进 allowedMcpServers；出厂三个列表全空，空的 allowedMcpServers 挡掉一切 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | mods/sec-default/hooks/policy/has-mcp-allowlist.ts | 3 | 11 | 白名单的代码证据：有没有设 allowedMcpServers（空数组也算），有就是组织在决定哪些服务器能加工具 | 2026-12-07 |
| anthropics/claude-code | 2bc9f90 | examples/settings/README-hipaa.md | 142 | 143 | 被批准的 MCP 服务器跑在沙箱外面：宿主自己的围栏管不到接进来的那一段 | 2026-12-07 |
