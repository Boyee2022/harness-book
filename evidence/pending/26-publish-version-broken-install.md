# 第 26 篇待登记引证

正文引证均为本章新增，需要合并进 `evidence/sources.md`。登记键是（仓库、commit、路径、起、止）。

| 仓库 | commit | 路径 | 起 | 止 | 为什么引 | 核对日期 |
|---|---|---|---|---|---|---|
| deepseek-ai/deepseek-harness | da0d984 | README.zh.md | 11 | 13 | 开发者预览阶段的明文：未来会出现破坏兼容性的变更 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/user/develop/basic/publish.zh.md | 66 | 66 | 组合包用 engines.dsh 的 SemVer 范围声明支持的宿主版本；安装与启动会拒绝不满足范围的包 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 54 | 56 | 版本检查发生在导入之前；不声明范围就不施加约束；不兼容的包被跳过后列入 skippedBundles，拒绝会报包名、版本与风险 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | apps/cli/reference/README.zh.md | 75 | 77 | 启动诊断的输出：失败插件与原始堆栈、等待中的插件与缺失服务、日志路径、退出码 1 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/upgrade-guide/v0.2.3-alpha.3/session-store-package/guide.zh.md | 10 | 45 | 一份完整迁移指南的结构：变更、旧版会看到的报错原文、迁移步骤、迁移后的验证；并声明持久化数据不变 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | packages/boot/app-boot/README.zh.md | 58 | 58 | 版本豁免是精确的包名@版本，插件升级和宿主升级都不继承，放行一次不等于永久放行 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/user/develop/basic/publish.zh.md | 122 | 134 | 层按顺序应用，后应用的层按行胜出，patch 替换整行 config 而不做深度合并；两个包用同一个 id 会互相覆盖 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | docs/user/develop/basic/publish.zh.md | 113 | 118 | 先用 --dump-config 看这一层有没有进来，再启动；remove 同时移除依赖和对应的层 | 2026-12-08 |
| deepseek-ai/deepseek-harness | da0d984 | package.json | 2 | 10 | 仓库根清单里的当前版本 0.2.3-alpha.4，用来给数字卡一个可核对的具体版本 | 2026-12-08 |
| obra/superpowers | 22f0b46 | RELEASE-NOTES.md | 720 | 732 | v5.0.0 把破坏性变更单独成节，写明改了什么，并给出一行迁移说明：把旧文件挪到新位置 | 2026-12-08 |
| obra/superpowers | 22f0b46 | RELEASE-NOTES.md | 1548 | 1573 | 升级说明把全新安装与从 v1.x 升级分开，升级前先备份个人技能，再更新插件，再迁移 | 2026-12-08 |
| github/spec-kit | be0c8d6 | docs/installation.md | 20 | 31 | 推荐的源码安装方式钉在一个发布标签上，命令里写 vX.Y.Z | 2026-12-08 |
| github/spec-kit | be0c8d6 | docs/installation.md | 155 | 161 | specify version 只确认命令可用并报出版本，不证明可执行文件来自 PyPI 还是 GitHub | 2026-12-08 |
| github/spec-kit | be0c8d6 | docs/upgrade.md | 9 | 21 | 升级分两层：命令行工具与项目文件；CLI 可以钉一个发布标签，项目文件要单独刷新 | 2026-12-08 |
| github/spec-kit | be0c8d6 | docs/upgrade.md | 25 | 33 | CLI 与项目文件是分开的；重复跑一次安装命令不会升级已有的安装 | 2026-12-08 |
| github/spec-kit | be0c8d6 | docs/installation.md | 55 | 57 | 旧版 CLI 的具体失败症状：No such option: --integration 与 No matching release asset found，文档把报错原文写出来供人搜索 | 2026-12-08 |
