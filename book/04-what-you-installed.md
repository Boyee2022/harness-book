---
kind: chapter
order: 4
part: 第1部 许愿
title: 你每天在用的那个东西是什么
author: Boyee
lead: 你每天用的那套东西不是玄学，是一层一层的包装。这一篇只做认路：出问题的时候，你知道该动哪一层。
takeaway: 读完你会带走：六个词各管什么，以及一张「先查哪一层」的排查顺序。
---

zoey接到一个任务，把投研部的 AI 工作台搭起来。同事在群里发来一条命令，让她照着跑。跑是跑起来了。她打开配置目录，看见一个 profile 目录、几份 .patch.yml，还有一份写着插件清单的文件。三样东西，没一样见过。她截了张图发到群里问「这也太复杂了」，等到下午也没人回。

她卡住的地方不是不会用。是不知道自己每天用的那套东西，是怎么拼起来的。

这一篇只做认路。第 4 部讲扩工具，第 7 部讲把一整套打成包，两篇都会在这几层上动手，这里不展开。

## 卡点

先说清楚这件事为什么值得花一篇。

你装的那套东西，拆开看只有两种东西：一个容器，和容器里的单元。剩下的名词都是这两种东西的包装，包装本身不带功能。

卡住你的不是功能多，是词多。六个词混在一个屏幕里，你分不清哪个是「装的东西」，哪个是「装的方式」，哪个是「接进来的来源」。

先把词认下来。每个词只回答一句：它替你省掉了哪一步。

<!-- grid: two -->

**harness**：省掉「自己写一个能跑起来的 AI 助手」这一步。模型接入、会话日志、工具注册表、agent 循环，都已经在里面了。

**插件（plugin）**：省掉「每次会话都重新说一遍我要什么工具」这一步。一个插件往宿主里挂一个能力单元，通常改的是工具、命令或者界面。

**包（bundle）**：省掉「一个个装」这一步。装一次，带进来一整套配置，你不用自己挑该装哪几件。

**预设（preset）**：省掉「每次开会话前先调一遍设置」这一步。选一个预设，等于选了默认的模型、工具和提示词（prompt）。

**profile**：它不省步骤，也不加功能。前面几层叠完之后的那一份成品，你机器上那个具体的组装，就是它。别的工具未必用这个词。

**模型上下文协议（Model Context Protocol，MCP）**：省掉「为了多一个工具去改代码」这一步。它是一个接口，接上一个外部服务，那边的手册就变成你能调用的工具。

<!-- /grid -->

MCP 在这里只需要认路。它怎么配、服务器怎么挑、权限怎么管，第 13 篇讲。

![图4-1 装的那套东西是怎么叠起来的](images/fig4-1.svg)

图4-1 装的那套东西是怎么叠起来的

认路的回报只有一个：出问题时，你知道该动哪一层。

**你装的不是一个东西，是一叠：harness 是底座，插件是底座上的能力单元，包是把它一次带进来的那一份配置，profile 是叠完的成品，预设是你从成品里挑的那一套。**

## 蓝本怎么解

DeepSeek Harness（DSH）是一个具体实现，它把这几层摆得很清楚，适合拿来当解剖标本。下面只讲机制和配置，不讲界面。

它的底座叫 Cordis。插件向共享上下文贡献服务、类型化事件和可逆的副作用，产品的每一部分都是插件，包括模型适配器、工具注册表、会话日志，以及 agent 循环本身。没有一块需要打补丁的特权内核，扩展的方式就是把插件挂到别的插件旁边。[^1]。

这一句有两个用处。一是「插件」在这里不是营销词，是字面意思。二是工具从哪来也顺带说清了：工具注册表自己也是一个插件，工具是注册进去的一条一条定义，不是一张写死的清单。[^2]。

再往上一层，它把「装的方式」也做成了可命名的东西。profile 是存放在 Harness home 里的具名组装：它列出自己叠了哪些组合包，装了哪些树外插件，还存着你自己的 patch 文件。组合包则是配置项及其挂载代码的分发格式。两者都在各自的 package.json 里用一个 dsh 字段声明自己。[^3]。

组合包是叠在最底下那层的。base 这个组合包给出模型适配器、工具、持久化、沙箱与审批策略、设置、凭据、遥测，web、headless、sdk、acp 都建在它上面。叠的顺序是：profile 里有序的组合包，然后是各自的 patch 文件，然后是 home patch，最后是命令行上的 overlay。一条 patch 按 id 定位某个条目，替换它整个配置，或者插入新条目。[^4]。

<!-- chain -->

基础组合包｜profile 里的组合包｜各自的 patch｜home patch｜命令行 overlay

<!-- /chain -->

组合包的实体就是一张 patch 文档，一份应用到空 profile 根之上的 insert 列表。它自己不挂服务、不发事件、也不持有状态，每条插入行的行为归那条行所属的包。[^5]。

里面长这样。

```yaml
- insert:
    - id: tool-plugin-manager
      name: '@deepseek-ai/dsh-plugin-manager/tools'
      disabled: true

    - id: plugin-manager
      name: '@deepseek-ai/dsh-plugin-manager'
      disabled: !!js "!ctx.get('profileContext')"

    - id: timer
      name: '@deepseek-ai/cordis-plugin-timer'
```

[^6]

往下还有模型适配器、会话存储、设置这些行，一行一个 id。文件里行的先后不携带加载语义，真正决定它跑不跑的是服务可不可用。

**这里有个坑，也是这一篇最该记住的一条规则**：patch 按 id 定位条目，替换它整个配置，不是合并进它。后面的层按 id 覆盖行，每行最后一次写入生效。所以你想改一个字段又保留其他字段，得把整条重写一遍，不能只写你改的那个。[^7]。

<!-- compare: 以为是合并｜实际是整条替换 -->

以为只写自己改动的那个字段就够了，没写的字段按原样留着。

<!-- side -->

实际是你写的那一条成了这个 id 的全部配置，没写的字段就是没有。想保住，得把原来的整条抄一遍再改。
<!-- /compare -->

装法其实很短。最小的一个自定义 profile，是一个 package.json，在 dsh 字段里列出组合包。

```json
{
  "name": "my-profile",
  "private": true,
  "dsh": {
    "profile": {
      "bundles": ["@deepseek-ai/dsh-base"]
    }
  }
}
```

[^9]
要再加别的组合包，跑 `dsh plugin --profile <name> add <package>`，树外的组合包就是这么装进 profile 的。[^8]。

预设住在配置里，写死这个 Agent 带哪些子插件。可以同时声明多个，由会话来选。

```yaml
- id: agent-preset-registry
  name: '@deepseek-ai/dsh-agent-preset-registry'
  config:
    default: standard
- id: preset-standard
  name: '@deepseek-ai/dsh-agent-preset'
  config:
    id: standard
    plugins: []
```

[^10]

MCP 是入口，不是层。接一台外部服务器，只要加一条配置。

```yaml
- id: mcp-github
  name: '@deepseek-ai/dsh-mcp-client'
  config:
    serverName: github
    transport: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-github']
    env:
      GITHUB_TOKEN: !!js process.env.GITHUB_TOKEN
```

[^12]
接完以后，服务器的工具出现在模型的工具列表里，名字带服务器前缀，比如 `mcp__github__create_issue`。名字稳定，会话历史和权限规则在重启之后还认。[^11]。

<!-- banner -->

Developer preview. Breaking compatibility changes will land.
开发者预览阶段，未来会出现破坏兼容性的变更。

<!-- /banner -->

DSH 把这句话写在 README 的最前面。[^13]。

所以这一篇里所有关于 DSH 结构的描述，都绑在一个 commit 上，不写「最新版」。你照着搭的东西，半年后接口可能已经变了。

DSH 是一个具体实现，你手上的东西未必用这些名字。要认的是三件事：哪些是开箱就有的，哪些是你加装的，加装的那一层又是被哪份配置拉起来的。

## 落到你的仓库

认路只有一个用途：出问题时，你知道该动哪一层。

给自己那套东西过三遍。

<!-- grid: three -->

**第一问，我装的是什么**：叫什么、装在哪、有几个配置目录。这层的答案通常是「一个应用加一个配置目录」。

**第二问，它自带什么**：什么都不用你做就有的能力，比如读写文件、跑命令、搜索、联网。这层是 harness 层，通常不是你该动的地方。

**第三问，你加了什么**：插件、连接器、快捷指令、权限设置。每加一样记一行：叫什么，它替你省掉了哪一步。

<!-- /grid -->

然后是一张排查顺序。从上往下查，先排掉上面的层。

<!-- timeline -->

工具不见了｜先查它有没有被注册｜插件层：工具是一条注册进去的定义

工具在，行为不对｜先查你装的那一套默认｜包层与预设层

工具多了｜先查预设，再查外部来源｜预设层与 MCP 入口

模型或提示词不对｜先查预设｜预设层

整个起不来｜先查配置与宿主｜最底下那层

<!-- /timeline -->

DSH 里有一个命令能把这棵树整个摊开。

```sh
dsh --profile web --dump-config
```

它打印你这台机器启动时真正用的那份配置树，打印出来的任何一条，都可以用你自己的 patch 换掉。[^14]。

你手上没有 DSH 也行。同一件事在你的工具上等价于三步：打开设置页看插件列表，打开配置目录看有哪些文件，然后对着上面那张排查顺序，一个一个归位。

> **反例**：照着文档装了一堆插件，却说不清自己装的是哪一层。后来工具互相打架，你既不知道该关掉哪一个，也不知道该改哪份配置，只能全部删掉重装。装的东西不一定要多，但每一件都得能说出来：它在哪一层，它替你省掉了哪一步。

## 你的最小版本

**实验 4-1 ★** 给自己装的东西画一张分层图。25 分钟，产出是一张图加三行字。

1. 列出你每天用的 AI 助手：叫什么、从哪装的、装在哪。
2. 写出它开箱就有的能力：通常三到五项，比如读写文件、跑命令、搜索。
3. 写出你加装的：插件、连接器、快捷指令，一条一行，后面跟半句话，它替你省掉了哪一步。
4. 把三层从上到下摆好：底座、加装的能力、每次会话里选中的那一套默认。
5. 写一行排查顺序：你出问题时先看哪一层。

用 DSH 的话，第 2 步可以跑 `dsh --profile web --dump-config` 看真实的配置树，第 3 步去看组合包目录。不用 DSH 的话，第 2 步对应设置页的插件列表，第 3 步对应你的配置目录。

**只读部分（10 分钟）**。下面六句话，一半是真的，一半是假的。逐句判断，答案在后面。

(a) 包（bundle）一次装进一整套配置，所以你装的时候不用一个个挑。

(b) 预设（preset）决定模型是谁，所以它属于模型层，不属于配置层。

(c) 同一个插件，在不同会话里带的工具可以不一样，因为选的是不同的预设。

(d) 改配置的时候，后写的条目会跟先写的合并，所以只改一行就行。

(e) 工具列表里出现 `mcp__github__create_issue`，说明这个仓库有人改过代码。

(f) profile 是叠完之后的那份成品，预设是从成品里挑出来的一套。

答案是 (a)、(c)、(f) 对，(b)、(d)、(e) 错。

（a）对。包替你省掉的就是「一个个装」这一步。

（b）错。预设写在配置里，写死这个 Agent 带哪些子插件。模型选谁由模型适配器决定，不归预设管。

（c）对。会话选预设，预设选子插件，插件带工具。

（d）错。patch 按 id 定位条目，替换它整个配置，不合并。想保留一个字段，得把整条重写一遍。

（e）错。带 `mcp__` 前缀的工具来自仓库外的 MCP 服务器，你的仓库里可以一行代码都没有。

（f）对。这两句是这一篇的骨架，记不住就再读一遍开头那张图。

认路到这里就完了。往后动手的时候，你至少知道自己在动哪一层。

## 自检清单

- [ ] 我能说出 harness、插件、包、预设各自替我省掉了哪一步
- [ ] 我知道自己装的东西，一件一件属于哪一层
- [ ] 我知道 MCP 是接口不是层，它给我省掉了哪一步
- [ ] 我能说出「工具不见了」和「工具行为不对」分别先查哪一层
- [ ] 我能解释配置为什么是整条覆盖，不是合并
- [ ] 我能说出 profile 和预设的区别：一个是叠完的成品，一个是从成品里挑的一套

## 思考题

1. ★★ 你现在装的每一样东西，能说清它替你省掉了哪一步吗？哪一样你说不出？
2. ★★★ 换一个不带这些名词的工具，你还能认出它有哪几层吗？靠什么认？
3. ★★ 挑一个你最近遇到过的「它做不到」，用你今天认出来的层重新解释一遍。


<!-- 引证：正文里的上标对应下面每一条，按 commit 绑定 -->

[^1]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:9-11`

[^2]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/tools.zh.md:9-11`

[^3]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:17-21`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:23-25`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:86-86`

[^6]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/cordis.patch.yml:15-25`

[^7]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:88-90`

[^8]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/README.zh.md:32-32`

[^9]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:35-43`

[^10]: `deepseek-ai/deepseek-harness@da0d984 · packages/preset/agent-preset/README.zh.md:29-37`

[^11]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:86-86`

[^12]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:35-43`

[^13]: `deepseek-ai/deepseek-harness@da0d984 · README.zh.md:11-13`

[^14]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:31-37`
