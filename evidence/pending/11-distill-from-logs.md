# 第 11 篇待登记引证

核对日期一律为 2026-12-07，核对方式：在本地克隆上逐条打开该 commit 的文件，按行号核对内容。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/SKILL.md | 23 | 28 | 钉住问题优先于扫历史：「它太慢了」是抱怨，不是问题陈述 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/SKILL.md | 10 | 17 | 读磁盘上的会话记录并带证据汇报；核心原则是每条结论标出路径与行号，数字不能来自记忆 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/prompts/repeated-work.md | 8 | 20 | 工具调用拆成行号、轮次、工具、键四元组并按键分组；重复的阈值表：读与搜索三次、编辑两次、命令行两次、派子代理两次且描述相同 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/prompts/repeated-work.md | 21 | 25 | 给重复归因：改完之后再读不算，压缩之后再读算压缩的账，中间什么都没变就重读本身就是发现 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/prompts/repeated-work.md | 26 | 30 | 重新得出前面已经说过的结论也算重复，两处都要引出来 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/prompts/stumbles.md | 8 | 23 | 日志能看出的行为清单：工具报错、失败命令、重试、改了又改回去、助手文本里的回头、人的纠正、权限拒绝、上下文溢出 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/references/context-safety.md | 22 | 22 | 只读：会话文件永远不许修改、移动、删除 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/references/context-safety.md | 8 | 13 | 先量再读：一行记录可能有一兆字节，先数行数、字节数与最长行 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/references/session-discovery.md | 12 | 15 | 确认会话身份：最近不等于确认，要把它和它的子会话、无关候选区分开 | 2026-12-07 |
| obra/superpowers | 22f0b46 | skills/diagnosing-superpowers/references/session-discovery.md | 21 | 25 | 不许拿别的 harness 的格式套过来，也不许把缺失的字段当成零 | 2026-12-07 |
| obra/superpowers | 22f0b46 | docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md | 25 | 30 | 有字段级细节的参考资料只覆盖在磁盘上核对过的格式，其余走发现流程，并且要明说哪些读到、哪些没读到 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session/session-persistence-jsonl/README.zh.md | 57 | 75 | 会话日志的磁盘布局：按工作目录分项目目录、按会话 id 分会话目录，目录里是 session.vN.jsonl | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session/session-persistence-jsonl/README.zh.md | 43 | 49 | 根目录必填且无默认值；物理编码可设为换行分隔的纯文本，方便逐行读日志 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session/session-persistence-jsonl/README.zh.md | 169 | 169 | 会话文件不删除，日志在根目录下累积，这个接口没有删除动作 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session-query/session-log-export/README.zh.md | 32 | 34 | 导出 Markdown 时推理块、system 与 developer 消息、被注入的上下文、请求头都被省略：日志看不出动机的直接依据 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session-query/session-log-export/README.zh.md | 12 | 12 | 导出的 ZIP 不含侧栏对话与普通 fork：日志里没有不等于没发生 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session-query/session-query/README.zh.md | 34 | 46 | 查询服务的入口：列会话、读完整日志、过滤事件、读事件连同上下文、搜索会话与事件 | 2026-12-07 |
| deepseek-ai/deepseek-harness | da0d984 | packages/session/session-turn-outline/README.zh.md | 44 | 47 | 提示词只从带人类来源的事件里填，注入的上下文与工具结果绝不进导航，预览有字数上限 | 2026-12-07 |
