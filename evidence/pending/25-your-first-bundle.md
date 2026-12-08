# 第 25 篇待登记引证

正文引证均为本章新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。核对日期 2026-12-08。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 52 | 52 | profile 是 $DSH_HOME/profiles/<name> 目录，由可安装的包加自己的 patch 组成 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 30 | 46 | 最小自定义 profile 的 package.json 与运行命令；添加包用 dsh plugin | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 12 | 12 | base 已经装好模型连接、工具、会话与安全默认值；它不是供导入的库 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.zh.md | 76 | 76 | 改默认值改自己的 patch；在沙箱化文件系统提供方之上再挂普通提供方会让 profile 加载失败 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 65 | 65 | 用户 patch 层在包层之后应用；patch 替换整行 config；空 patch 文件会让启动失败，禁用要写 [] | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/skill/skill-filesystem/README.zh.md | 36 | 36 | 技能的形状：<name>/SKILL.md 或 <name>.md，frontmatter 必填 name 与 description | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/skill/skill-filesystem/README.zh.md | 50 | 53 | 四个扫描根与优先级：项目 .dsh/skills 排在最前，用户 ~/.dsh/skills 排在后面 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/preset/agent-preset/skills/dsh-doc/SKILL.md | 1 | 4 | 真实技能的全部头部只有 name 与 description；描述里明说加载它不授予改文件或 profile 的权限 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/presets/standard.patch.yml | 37 | 41 | 真实预设内部挂载 skill-filesystem，说明技能行可以写进预设 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/README.zh.md | 32 | 32 | 树外包的安装命令：dsh plugin --profile <name> add <package> | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/skill/skill-filesystem/src/index.ts | 182 | 182 | customSkillDirs 用 path.resolve 解析，相对路径跟着启动目录走 | 2026-12-08 |
