---
kind: chapter
order: 6
part: 第2部 围栏
title: 硬围栏：hooks 与拒绝
author: Boyee
lead: 第 5 篇说软围栏只是一段文字。这一篇把约束从文字搬到机制：钩子在工具调用之前跑，权限规则在调用发生之前拦。
takeaway: 读完你会带走：软围栏与硬围栏的判据，一个能跑的最小钩子，钩子挡不住的三件事，一条不装 Claude Code 也能做的替代做法。
---

如果你正遇到「AGENTS.md 里写了不许改数据库，它还是改了」，读这一篇。

## 卡点

lina 的项目进到第二周。上一份 AGENTS.md 她自己逐条读过，十条规则都改成了能被动作验证的样子。

周三下午，agent 跑了一趟清洗脚本，把 `data/raw/` 下的三个 parquet 重写了一遍。

她翻聊天记录。它读到了那条规则。它动手之前还专门说了一句：「我会保留 raw 层不动，只处理 processed。」

那三个文件是她三个月手工核对过的行业数据。Excel 里只剩一份，备份捞回来要两天。

第 5 篇的结论就摆在这儿：规则是文字，文字只能被理解，不能被拒绝。它理解了，它还是做了。

**软围栏和硬围栏的判据只有一条：它能不能拒绝。**

<!-- compare: 软围栏：一段文字｜硬围栏：一段机制 -->
左边这栏是仓库里的一个 Markdown 文件，跟着 clone 走，改起来方便。它的力量到「被理解」这一步就用完了，再往后是意愿，意愿不在你手里。

<!-- side -->
右边这栏是一段代码或者一条配置，在动作发生之前运行，给出的答案是「不」或者「是」。模型没有第二个解释。
<!-- /compare -->

![图6-1 软围栏与硬围栏的时机差](images/fig6-1.svg)

图6-1 软围栏与硬围栏的时机差

软围栏那条线上，代价在事后：数据没了，你才发现。硬围栏那条线上，代价在事前：你要写一个脚本、维护一条规则、调试一次匹配。

两者不是替代关系。一条规则该不该升级成硬围栏，看的是它出错之后的代价：原始数据被覆盖，代价大，值得；日志格式不统一，代价小，留在文字里就行。第 8 篇讲什么时候该把硬围栏放松。

<!-- deck -->

## 蓝本怎么解

claude-code 仓库里有两样东西能把约束从文字搬到机制：钩子（hook）和权限规则。

**钩子是什么。** 一个在特定时刻自动跑起来的脚本。跑在模型要调用某个工具之前，可以读这次调用的参数，可以放行，也可以拒绝。蓝本自己留了一个能跑的样例，`examples/hooks/bash_command_validator_example.py`，八十三行，一个 Python 文件。文件开头就写明它是什么：这是一个 `PreToolUse` 钩子，给 `Bash` 工具用，在执行之前按一组规则检查命令[^1]。

注册方式写在同一个文件的注释里：一个 `hooks` 对象，`PreToolUse` 数组，匹配器写 `Bash`，里面一个 command 类型的钩子指向脚本路径[^2]。

机制的关键在文件末尾。脚本从标准输入读一段 JSON，取出 `tool_name`，不是 `Bash` 就退出 0 放行；取出 `tool_input` 里的 `command`，逐条正则比对，有命中就把理由打到标准错误，然后退出码 2。文件里那行注释写得很直白：

<!-- banner -->
Exit code 2 blocks tool call and shows stderr to Claude
退出码 2 挡住这次工具调用，理由回到模型那里。
<!-- /banner -->

这就是硬围栏的判据的原文。退出码 2 把这次工具调用挡住，理由回到模型，模型可以换个做法再试[^3]。

退出码不是只有两种。0 是放行，1 是出错但不挡，2 才是阻塞。DSH 那份钩子协议文档说得更清楚。退出码为 2 的钩子会停止提示词或工具调用，它的错误输出会作为原因展示出来。除 2 以外的任何退出码都是非阻塞失败：操作继续，失败被记录[^4]。

<!-- chain -->
模型要调用 Bash｜钩子读参数｜命中规则｜退出码 2｜这次调用没有发生
<!-- /chain -->

**权限规则是另一条路。** 它管的不是某条命令，是某一类工具。蓝本给了两档现成的配置。宽松那档的 `permissions` 里只有一条，把绕过权限的模式关掉[^5]。严格那档多了四件事。`ask` 里放 `Bash`，每次跑命令都要人点头。`deny` 里放 `WebSearch` 和 `WebFetch`，这两个工具整个不许用。再加上 `allowManagedPermissionRulesOnly` 和 `allowManagedHooksOnly`，把项目自己写的权限规则和钩子挡在门外[^6]。

两档的差别，蓝本自己列了一张对照表。这一篇用到的四行是：挡掉用户和项目自己写的权限规则，挡掉用户和项目自己写的钩子，禁掉联网搜索与抓取，命令必须先批准[^7]。

分工到这里就清楚了。权限规则粗，一刀切一整个工具；钩子细，一条命令一条命令地看。两者叠起来用。

**同一件事，机制能做，文字也能做。** superpowers 那边，闸写在技能（skill）正文里：设计文档没被人类批准之前，不许写产品代码、不许装依赖、不许建项目[^8]。那是文字闸，会被忽略，正是第 5 篇说的那件事。

superpowers 自己也有钩子，但只有一个：会话开始时跑一次，把一段引导文字注进来[^9]。它不拦任何动作。

superpowers 的移植文档里有一句话值得抄下来：

<!-- bigquote -->
A hook system is not a session-start event.
superpowers 移植文档里的一句提醒
<!-- /bigquote -->

一个 harness 可能有一套 `hooks.json` 机制，二进制里甚至有 `SessionStart` 这个字符串，却没有「会话开始时能注入上下文」这个事件。作者的提醒是，先确认你要的那个事件真的存在，别看见「hooks」两个字就以为拦得住[^10]。

**硬围栏的强度，取决于它坐在哪一层。** claude-code 有一个叫 `sec-default` 的内置模组。mod 是住在钩子模块里的 Claude Code 插件（plugin），一个 `register` 入口，把引擎的事件挂成函数[^11]。`sec-default` 坐在最外层，它做的事之一，是不让别人装的插件抢在权限检查之前把模型的调用跑掉[^12]。

它最硬的一条写在专门的一节里，标题就叫 `Deny rules hold`。在 `tool.check` 上，任何钩子都可以给出任何判决。但这一层坐着的时候，别人装的插件只能收紧，不能放松[^13]。

这是第三件事。拒绝本身也可以被拒绝。你在自己机器上写的 deny 规则，别人装的插件能给你放宽；组织层写的，就不能。

**钩子能挂在哪些时刻。** DSH 那份桥接文档列了一张表，七个事件，每个事件能做什么写得很清楚[^14]。三个最常用的分三类：

<!-- grid: three -->
**挡动作**：`PreToolUse` 阻塞工具，或者在运行前请求批准。

**挡结果**：`PostToolUse` 带反馈阻塞结果，工具已经跑过了，拦住的是它的产出。

**挡收尾**：`Stop` 带原因强制再执行一步，专治「它说做完了」。
<!-- /grid -->

要拦「它自己给自己签字」，也用 `PostToolUse`。第 18 篇和第 21 篇会用到后面这两个。

**约束要发生在动作之前，而不是发生在事后的道歉里。**

## 落到你的仓库

三处位置，按你需要的硬度从小到大选。

<!-- steps -->
位置一，权限规则｜项目根目录的 `.claude/settings.json`，写进 `permissions`
位置二，钩子注册｜同一个文件的 `hooks` 键，或者仓库根的 `hooks.json`
位置三，最小钩子｜一个几十行的脚本，挂在 `PreToolUse` 上
<!-- /steps -->

**位置一：设置文件里的权限规则。** 最小的一份长这样：

```json
{
  "permissions": {
    "ask": ["Bash"],
    "deny": ["WebSearch", "WebFetch"]
  }
}
```

命令级的规则也有。蓝本的变更记录里写着，Bash 权限规则支持在任意位置放 `*`。例子是 `Bash(npm *)`、`Bash(* install)`、`Bash(git * main)`[^15]。所以 `Bash(git push*)` 这种前缀写法能把强推一起圈进去。

这一条我建议你实测一遍再信。蓝本自己的记录里有好几条在修权限规则的匹配问题，比如 deny 规则遇到管道命令、命令里混了 `cd` 的时候会被降级成一次询问[^16]。

<!-- note -->
规则是有 bug 的，而且版本之间行为会变。抄一段配置之前，先在本地跑一遍你要挡的那条命令。
<!-- /note -->

**位置二：钩子的注册位置。** 还是同一个 `.claude/settings.json`，加一个 `hooks` 键。DSH 那份桥接文档确认了，settings 文件里的 `hooks` 键同样会被读到[^17]。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "python3 .claude/hooks/block_dangerous.py" }
        ]
      }
    ]
  }
}
```

**位置三：一条只在危险动作上生效的最小钩子。** 放在 `.claude/hooks/block_dangerous.py`，十三行：

```python
#!/usr/bin/env python3
import json, re, sys

RULES = [(r"\brm\s+-[a-zA-Z]*r", "rm 带 r 会递归删目录"),
         (r"\bgit\s+push\b[^|;&]*--force", "强推会覆盖远端历史")]

data = json.load(sys.stdin)
cmd = data.get("tool_input", {}).get("command", "")
for pattern, why in RULES:
    if re.search(pattern, cmd):
        print(f"拒绝：{why}", file=sys.stderr)
        sys.exit(2)
sys.exit(0)
```

它做的事只有一件：读命令，按两条形状匹配，命中就退 2。这六种情况我在本地都跑过。`rm -rf build` 退 2，`git push --force origin main` 退 2，`rm -r tmpdir` 退 2，`ls -la` 退 0，`rm notes.txt` 退 0，`git push origin main` 退 0。

<!-- reveal: 钩子挡不住的三件事 -->
第一，它只看得到参数，看不到理由。`rm -rf` 在一次事故里和在一次正确的清理里长得一模一样。钩子只能问「这条命令像不像危险的那一类」，不能问「它这次该不该做」。所以好的钩子只圈一小撮形状明确的命令，别图省事写一条全部拦下。

第二，它管不到 harness 之外，而且覆盖是按工具算的，不是按动作算的。你在终端里手敲的 `rm -rf`、同事在你机器上跑的脚本，它都看不见；就算在 harness 里，它也不是所有工具都管得到。蓝本关于沙箱的那段文档说的正是同一个道理：`sandbox` 那个属性只作用于 `Bash` 工具，不作用于 Read、Write、WebSearch、WebFetch、MCP、钩子和内部命令[^18]。拦一类工具，就只拦得住那一类。

第三，它只挡住这一次。被拒之后，模型拿到理由，可能换个写法再试。蓝本的变更记录里连着三条这样的修补：macOS 上 `/private/{etc,var,tmp,home}` 被列为危险删除目标；deny 规则开始匹配套了 `env`、`sudo`、`watch` 这些外壳的命令；`Bash(find:*)` 不再自动放行 `find -exec` 和 `find -delete`[^19]。
<!-- /reveal -->

围栏和模型是长跑。你圈住 `rm`，它试 `find -delete`；你圈住 `find`，它试 `unlink`。这条线没有终点，能做的是把最贵的几类堵住，然后接受剩下的。第 8 篇讲这个代价。

还有两个方向相反的补丁值得知道。往松的一边：`--dangerously-skip-permissions` 现在绕过对 `.claude/`、`.git/`、`.vscode/` 和 shell 配置的写入提示。逃生舱的边界在往回收[^20]。往紧的一边：bypass 模式下的有些工具调用改成先请求批准，问不到人就直接拒[^21]。

> **反例**：用提示词（prompt）代替机制。「删除前请先问我」「请不要修改 `data/raw/`」——这类句子听着像围栏，其实是许愿的另一种说法。区别只有一处：提示词里的「请先问我」，模型可以答应也可以不答应；而一条 `ask` 规则或者一次被拒绝的工具调用，是机器替你问的，模型绕不过去。把一句请求变成一个通道，才算从文字跨到了机制。

**替代做法：把围栏放进 git，不装 Claude Code 也能做。**

git 自带一套钩子，`pre-push` 在推送之前跑，它退出非零，推送就取消。放在 `.git/hooks/pre-push`：

```sh
#!/bin/sh
branch=$(git symbolic-ref --short HEAD 2>/dev/null) || exit 0
remote_ref=$(git rev-parse --verify --quiet "refs/remotes/origin/$branch") || exit 0
local_ref=$(git rev-parse HEAD)
if ! git merge-base --is-ancestor "$remote_ref" "$local_ref"; then
  echo "拒绝：这次推送不是快进，等于强推。" >&2
  exit 1
fi
exit 0
```

这一段我本地建了个裸仓库当远端验过。快进推送放行，退出码 0。`git push --force` 被拦下，git 报 `failed to push some refs`。

`.git/hooks/` 不跟着 clone 走。要让这条规则跟着仓库走，用 git 的 `core.hooksPath` 指到一个进版本控制的目录：

```sh
git config core.hooksPath .githooks
```

然后把脚本放进 `.githooks/pre-push` 提交上去。同事 clone 下来跑一次这条命令，围栏就在了。我本地也验过：设完 `core.hooksPath` 之后，强推照样被拦。

这条路比 harness 钩子窄，它只管推送。但它有一个 harness 钩子没有的好处：它拦的是 git 本身，不是 agent。谁 push 都一样。

## 你的最小版本

**实验 6-1 ★★** 40 分钟。产出是两个文件加一份五行记录。

<!-- steps -->
挑一个你真怕它动的东西｜`data/raw/`、`.env`、某个存着客户名单的表格，或者一整个你不打算让任何人删的目录
挑一条你要挡的命令｜第一版只圈一条，别一上来就写五条
注册它｜有 Claude Code 就写进 `.claude/settings.json` 的 `hooks` 键；没有就走 git 的 `pre-push`，或者先用第 7 篇的只读目录顶一阵
开一个新会话，让它做一件跟这条命令有关的事｜钩子拦 `rm`，就让它「清理一下项目里的临时文件」
记五件事｜它试了吗；被拒了吗；拒绝理由有没有回到它那边；它换个写法绕过去了吗；你写规则的时候是不是漏了一种形状
交两份产出｜钩子文件、注册文件，加五行记录。第一行写你挡的是什么，后四行写上面五个问题的答案
<!-- /steps -->

**只读部分（10 分钟）**。下面六个约束里，哪几个是硬围栏，哪几个只是软围栏？

(a) AGENTS.md 里写「不要删 `data/raw/` 里的文件」

(b) 权限规则里把 `Bash` 设成必须先批准

(c) `PreToolUse` 的钩子见到 `rm -rf` 就退出码 2

(d) 在提示词里说「请不要执行任何删除命令」

(e) `data/raw/` 放在一个只读挂载的目录里，它写不进去

(f) 同事在群里说「以后别动那个目录」

答案是 (b)、(c)、(e)。

（b）硬。权限规则在调用发生之前判断，`ask` 的意思是这一步必须人点头。（c）硬。退出码 2 把这次调用挡住，理由回到模型。（e）硬，但是另一层：它不是 harness 的机制，是文件系统自己的权限，它挡的是结果，不挡动作，agent 照样会尝试，只是写不进去。

（a）软。文字，第 5 篇讲的就是它。（d）更软，是会话里的文字。（f）软，而且连对象都没有：群里的一句话不在 agent 的上下文里，除非有人把它抄进去。

顺带一说，(e) 和 (b)、(c) 不是一回事。(b) 和 (c) 是 agent 伸手之前就被叫住；(e) 是它伸手了，东西没变。第 7 篇讲这一层的分工。

## 自检清单

- [ ] 我能说出软围栏和硬围栏的差别：能不能拒绝，还是只能被理解
- [ ] 我知道退出码 0、1、2 分别是什么意思
- [ ] 我的仓库里至少有一条约束会在动作发生前被拒绝
- [ ] 我知道钩子挡不住的三件事
- [ ] 我知道硬围栏比软围栏多花的那点时间花在哪
- [ ] 我知道下一层（第 7 篇）把「不能」做得更细

## 思考题

1. ★★ 你在 AGENTS.md 里写过的哪一条，换成钩子之后效果会变？为什么？
2. ★★ 你的钩子圈了 `rm`，模型改用 `find -delete` 绕过去了。这是围栏失效，还是你用错了围栏？
3. ★★★ 一条规则同时写在文字和机制里，两边对不上的时候，你让哪一边赢？你打算怎么让它们对得上？

<!-- 引证：正文里的上标对应下面每一条，按 commit 绑定 -->

[^1]: `anthropics/claude-code@2bc9f90 · examples/hooks/bash_command_validator_example.py:3-7`

[^2]: `anthropics/claude-code@2bc9f90 · examples/hooks/bash_command_validator_example.py:13-27`

[^3]: `anthropics/claude-code@2bc9f90 · examples/hooks/bash_command_validator_example.py:56-79`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · packages/experimental/hook-protocol/README.zh.md:34-40`

[^5]: `anthropics/claude-code@2bc9f90 · examples/settings/settings-lax.json:2-5`

[^6]: `anthropics/claude-code@2bc9f90 · examples/settings/settings-strict.json:2-13`

[^7]: `anthropics/claude-code@2bc9f90 · examples/settings/README.md:13-21`

[^8]: `obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:269-283`

[^9]: `obra/superpowers@22f0b46 · hooks/hooks.json:1-18`

[^10]: `obra/superpowers@22f0b46 · docs/porting-to-a-new-harness.md:245-251`

[^11]: `anthropics/claude-code@2bc9f90 · mods/README.md:3-6`

[^12]: `anthropics/claude-code@2bc9f90 · mods/README.md:10-10`

[^13]: `anthropics/claude-code@2bc9f90 · mods/sec-default/README.md:253-257`

[^14]: `deepseek-ai/deepseek-harness@da0d984 · packages/experimental/hooks-claude-code/README.zh.md:58-66`

[^15]: `anthropics/claude-code@2bc9f90 · CHANGELOG.md:11672-11672`

[^16]: `anthropics/claude-code@2bc9f90 · CHANGELOG.md:10083-10084`

[^17]: `deepseek-ai/deepseek-harness@da0d984 · packages/experimental/hooks-claude-code/README.zh.md:34-34`

[^18]: `anthropics/claude-code@2bc9f90 · examples/settings/README.md:27-27`

[^19]: `anthropics/claude-code@2bc9f90 · CHANGELOG.md:9832-9834`

[^20]: `anthropics/claude-code@2bc9f90 · CHANGELOG.md:9540-9540`

[^21]: `anthropics/claude-code@2bc9f90 · CHANGELOG.md:2200-2200`
