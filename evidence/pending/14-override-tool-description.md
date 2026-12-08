# 第 14 篇待登记引证

正文引证里已在 `evidence/sources.md` 登记过的条目（复用，未在此重复列出）：

`deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:217-217`
`deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:109-109`

以下是本章新增、需要合并进 `evidence/sources.md` 的条目。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/src/schema.ts | 487 | 488 | defineTool 的 description 注释：发给模型的人类可读描述——描述是给模型看的，不是给人看的说明书 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/src/schema.ts | 647 | 652 | projectToolSchema 只保留 name、description、parameters：模型真正看到的只有三样 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/src/schema.ts | 12 | 21 | 参数注解四类，default 与 examples 明确标着「非校验注解」：写在 schema 里的默认值不会替模型填参数 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 30 | 30 | 官方说法：用工具的描述与参数描述向模型说明该工具 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 65 | 65 | guidance 是跟随工具可用性的系统提示词段，更近的同名定义会把它一起隐藏；新增使用指引不被鼓励 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 72 | 72 | 较近的注册与引入遮蔽较远的；同一作用域同名两个不同定义以 INVALID_TOOL_COMPOSITION 失败——覆盖描述的做法与它的两条硬规矩 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 177 | 177 | 普通模式下模型看到每个可见工具的确切名称、描述与 JSON Schema，限制、遮蔽与扩展注册改变最终工具集合 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/tools.zh.md | 307 | 307 | 工具在自身的 schema 中描述自己；新增使用指引不被鼓励——DSH 自己的取舍 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/subsystems/tools.zh.md | 309 | 309 | 每个模型步骤之前重新捕获工具清单并由提示词声明这些条目：描述在什么时候被读到 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/src/tool-loading.ts | 113 | 131 | 按需目录的实现：只取描述第一行、压平空白、超过上限截断——第一行决定模型会不会点开这个工具 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/README.zh.md | 72 | 72 | catalogDescriptionMaxLength 默认 160：目录摘要的长度上限 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/mcp/mcp-client/src/tools.ts | 257 | 262 | MCP 工具的描述原样取自服务器（tool.description ?? ''）：接进来的工具描述不是你的 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/tool-catalog.zh.md | 118 | 133 | 已交付工具 im_read 的真实描述与参数描述（省略参数时的行为写在参数说明里）：可直接照抄的写法 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/types/claude-code.d.ts | 21124 | 21136 | tool.describe 的输入：引擎第一次为模型渲染工具 schema 时给出的那份描述 | 2026-12-08 |
| anthropics/claude-code | 2bc9f90 | mods/types/claude-code.d.ts | 21165 | 21180 | tool.describe 的返回：模型看到的描述就是它；isDeferred 挪位置；改描述会重写提示词缓存并丢掉模型之前的思考 | 2026-12-08 |
| github/spec-kit | be0c8d6 | templates/commands/implement.md | 2 | 2 | 命令描述就一句话，说清这条命令会干什么：模型靠这一句挑命令 | 2026-12-08 |
