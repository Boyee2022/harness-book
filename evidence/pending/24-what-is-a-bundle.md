# 第 24 篇待登记引证

本章引证全部来自 `deepseek-ai/deepseek-harness@da0d984`，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。`docs/architecture.zh.md:31-37` 已登记过，不再重复列。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | .agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md | 13 | 13 | 包的定义：声明 dsh.bundle.patch 的 npm 包；dsh.profile 与 dsh.bundle 分居两个键，profile 按序叠包 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | .agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md | 23 | 23 | 在 profile 里直接 pnpm add 只装进一个库，不激活任何 patch：装与启用是两件事 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 52 | 52 | dsh.bundle.patch 可以是一个文件或一组有序文件；坏包被跳过并列入 skippedBundles | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/package.json | 49 | 59 | web-app 的清单是五个文件：一个主 patch 加四份预设 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/base/README.md | 86 | 86 | 包的实体是一份静态 patch 文档，不挂服务、不发事件、不持有状态（英文原文，篇中大字引述） | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/cordis.patch.yml | 15 | 30 | 主清单开头的覆盖行：system-prompt 加 persona 前缀，会话索引换成内存 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/cordis.patch.yml | 40 | 56 | 插入段的形状：一条 id 加一个包名，一行指向一个插件 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/cordis.patch.yml | 577 | 586 | 把 base 的 agent 平面行逐条禁用，以及「只禁用不删除」的理由 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/cordis.patch.yml | 595 | 616 | 禁用行的真实样例：tool-plugin-manager、tool-bash、tool-fs | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/cordis.patch.yml | 693 | 699 | 预设登记表默认选 standard | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/web-app/presets/standard.patch.yml | 4 | 19 | 预设是一条 agent-preset 插入行，config.plugins 里再列一串子行 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/README.zh.md | 23 | 32 | 这一组六个包的职责表，以及树外包的安装命令 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/bundle/sdk-minimal/README.zh.md | 12 | 12 | sdk-minimal 一个包给完整配置树，不叠 base，并整块排除 Web、设置、遥测 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 56 | 56 | 组合包本身不是配置树里的一行 | 2026-12-08 |
