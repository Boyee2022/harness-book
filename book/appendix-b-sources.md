---
kind: appendix
order: 102
part: 附录
title: 引用源清单
---

# 引用源清单

这一篇讲三件事：本书怎么引、引了哪些、你自己怎么核。

## 本书怎么引

格式是一行：`<仓库>@<七位 commit> · <路径>:<起>-<止>`。看一个真的：

`obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:1-33`

三条规矩，缺一条就不算合格引证。

第一，只引七个蓝本仓库，白名单之外一律不引。这条看着死板，但它保证你半年后顺着链接还能找回原文。

第二，单条连续引用不超过四十行。超了就改成结构描述，再附原文链接。别人的十万星仓库不是本书的资料库，读者不需要在你的书里读第二遍原文。

第三，每条正文引证都要登记进 `evidence/sources.md`，键是仓库、commit、路径、起、止五项。正文里写的行区间必须落在某条已登记的区间之内，只对上路径不算命中。这一条由 `scripts/check-evidence.mjs` 守着，登记漏了，CI 直接红。

为什么绑 commit 而不绑分支：这些仓库半个月一版，绑分支的话，半年后读者照着书里的行号翻主分支，看到的完全是另一段内容，而且没有任何地方会报错。commit 是不可变的，这一点比「最新版」值钱得多。

还有一条没写进检查器的约定：引机制，不引宣传语。仓库首页那句「效率提升十倍」对我们没有用，配置文件和技能文件里写的步骤才有用。宣传语会变，机制不会。

为什么按行区间登记而不只记文件：只记文件的话，正文写一个 1 到 200 行的区间也能过检查，四十行上限在正文那边就失效了。按区间包含来判，上限才真的被执行。

## 七个蓝本

| 仓库 | 它给这本书什么 | 它缺什么 |
|---|---|---|
| obra/superpowers | 方法论主干：把流程做成会自动触发的技能 | 英文技能文件，没有「按顺序给新人讲一遍」的入口 |
| anthropics/claude-code | hooks、权限、设置的权威事实来源 | 是产品文档，不是方法论 |
| github/spec-kit | 规格驱动：先写规格，再拆任务，最后实现 | 只覆盖「已经有规格」那一段 |
| bmad-code-org/BMAD-METHOD | 角色分工与流程分档：快速通道与全深度 | 体系较重，新人容易只抄角色不抄判断 |
| agentsmd/agents.md | AGENTS.md 这个约定的源头 | 只给格式，不给写法 |
| humanlayer/humanlayer | 上下文工程：什么该进上下文 | 偏概念，缺落到笔头的步骤 |
| deepseek-ai/deepseek-harness | 「一切皆插件」的公开实现：包、预设、工具注册 | 开发者预览，接口会破坏性变更 |

## 已经登记的三条

| 仓库 | commit | 路径 | 起 | 止 |
|---|---|---|---|---|
| obra/superpowers | 22f0b46 | `skills/brainstorming/SKILL.md` | 1 | 33 |
| obra/superpowers | 22f0b46 | `skills/verification-before-completion/SKILL.md` | 10 | 38 |
| humanlayer/humanlayer | 08f6748 | `apps/riptide-ui/src/components/ContextWarningBanner.tsx` | 9 | 14 |

三条都在 2026-12-07 用下面这条命令逐行核过，不是凭记忆写的。

## 你自己怎么核

随便挑一条，把仓库、commit、路径换成表里的值：

```bash
curl -s https://raw.githubusercontent.com/obra/superpowers/22f0b46/skills/brainstorming/SKILL.md | sed -n '1,33p'
```

拉下来的三十三行，和你手边那本书里引的语义对不对得上，一眼就知道。对不上，就说明这本书错了，或者这个仓库在自己头上动过手。两种都值得在仓库里提一个 issue。

## 复核节奏

半年一次，按当时的 commit 把每条重新拉一遍，核对语义有没有变。结果记进 `evidence/CHANGELOG.md`，不记等于没核。

复核不是仪式。这些蓝本里有三个在十万星量级，改动频率高，一篇写完放三个月，引证大概率要重挑。
