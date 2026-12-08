# 第 15 篇待登记引证

正文引证里已在 `evidence/sources.md` 登记过的条目（复用，未在此重复列出）：

`deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:30-30`

以下是本章新增、需要合并进 `evidence/sources.md` 的条目。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | docs/user/develop/basic/tool.zh.md | 11 | 34 | 最小的一个工具：name、description、parameters、output.schema、output.render、execute——一个工具的五样东西在真实教程里长什么样 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/user/develop/basic/tool.zh.md | 36 | 36 | 分工那一句：defineTool 推导并校验 args，execute 返回规范值，output.render 转成模型看见的内容 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/cookbook/adding-a-tool.zh.md | 39 | 39 | 注册基于副作用：dispose 插件 fiber 即注销该工具，schema 自动流入系统提示词的组装过程 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/cookbook/adding-a-tool.zh.md | 43 | 43 | 参数在执行前已被统一 schema 校验；schema 表达不了的约束要手检并以 ToolArgsError 拒绝 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 35 | 35 | 模型参数在执行前被校验，无效输入变成普通错误结果——坏的输入进不到工具正文 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/cookbook/adding-a-tool.zh.md | 47 | 47 | 抛出异常或返回无效值意味着 isError；每种预期失败都应抛带稳定 code 的 HarnessError 子类 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | .agents/skills/dsh-error-handling/SKILL.md | 20 | 20 | 注册表只在生产者给出时保留 error.name 与 error.code；其它抛出的值只留下无法路由的文字 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/shell/tool-bash/src/render.ts | 18 | 22 | 非零退出是报告出来不是错误，只有起进程失败与取消才是 isError——什么算失败由工具作者定 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/fs/tool-fs/src/error.ts | 29 | 42 | 失败时换一句带补救动作的话，原错误挂在 cause 上，错误码保持不变 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 211 | 211 | 定义中的 timeoutMs 仅作声明，注册表不会强制执行；要生效必须挂超时策略包装层 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 181 | 181 | 每次请求的固定成本与可见定义数量成正比——加工具不是免费的 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/core/tools/README.zh.md | 185 | 185 | 可见定义不变前缀才稳定；注册、dispose 或作用域限制会让前缀缓存从第一个变化的 schema token 起失效 | 2026-12-08 |
| github/spec-kit | be0c8d6 | src/specify_cli/artifacts/mcp_list.py | 243 | 252 | 工具给自己的返回划了大小上限，超了就换成一次错误结果而不是截断后假装成功 | 2026-12-08 |
| github/spec-kit | be0c8d6 | src/specify_cli/artifacts/mcp_list.py | 227 | 241 | 超限错误的形状：code、上限、这次要了多少、retryable 标记 | 2026-12-08 |
| github/spec-kit | be0c8d6 | src/specify_cli/artifacts/mcp_list.py | 35 | 38 | 工具描述里写清分页的接续协议：truncated 为真时把 next_cursor 传回 cursor | 2026-12-08 |
| github/spec-kit | be0c8d6 | src/specify_cli/artifacts/mcp_list.py | 55 | 62 | 工具输入模型 extra="forbid"：多传一个字段直接拒 | 2026-12-08 |
