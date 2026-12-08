---
kind: chapter
order: 13
part: 第4部 工具
title: 接一个：MCP 不改代码就扩能力
author: Boyee
lead: 第 4 篇认过 MCP 是入口，不是层。这一篇往下挖一层：接一个的实际代价是什么，省掉了什么，又多出来哪一份责任。
takeaway: 读完你会带走：MCP 是什么和不是什么，接之前该问的四个问题，一条最小配置，和一条不用 MCP 的替代做法。
---

zoey要把投研部的三个系统接进来：工单、文档库、行情快照。她在群里问了一句「有没有现成的服务器能接」，同事发来三个链接和一句「装上就行」。

她照着配了一行，工具列表里多出四十多个名字，会话明显慢了。有一次她问今天的市场情绪，模型去调行情那个工具，等了整整一分钟，回了一句「服务不可用」。

她不知道该删哪一个，也不知道这些服务器挂了会怎么样。

她卡住的地方不是不会配。是不知道接一个的代价是什么。

## 卡点

第 4 篇说过，MCP 是入口不是层。这一篇是第 4 部第一篇。第 4 部讲工具，分三篇：接一个、改一个、造一个。这一篇只做第一件。

先说清楚它是什么。

模型上下文协议（Model Context Protocol，MCP）是一个接口，两边各有一个角色。服务器那边把手册变成一份工具清单：叫什么、要哪些参数、返回什么。客户端那边把这份清单接进自己的工具列表，从此那批工具和本地工具一样，模型可以直接调。

它不是什么，这个更该先说。

<!-- grid: two -->

**它不是什么**：不是一个万能插件。它不替你写代码，不替你保证那个服务活着，也不替你管权限——权限归宿主，服务器只是被接进来的那一段。

**它是什么**：一份配置加一次握手。配置里写一个服务器名字和一个启动方式，握手之后那台服务器的工具就出现在模型的工具列表里。

<!-- /grid -->

省掉的和多出来的，是同一件事的两面。

<!-- grid: two -->

**省掉的**：你自己写的那段胶水。为了「读工单」这件事，你不用写一个插件，不用写一遍鉴权，不用写一遍参数解析。服务器把手册报给你的宿主，宿主把它变成工具。

**多出来的**：一个会失败的地方。这个地方不在你的代码里，你改不动它。它什么时候挂不由你决定，你只能等它回来。

<!-- /grid -->

<!-- deck -->

六个她都想要。先别急着挑，先想清楚哪一个值得付「服务会挂」这份代价。

**MCP 省掉的是写胶水的那个下午，交出去的是「这个服务今天还活着吗」这份责任。**

![图13-1 工具来源的接入路径](images/fig13-1.svg)

图13-1 工具来源的接入路径

接进来之后，多出来的那个失败点在哪儿。看图13-1 的上半段：从配置到调用，四步，每一步都可能断。而且断的地方全都别人的代码。

下半段那三行是三种不同的接法，代价分布完全不同。接一个换来的永远是第三行：服务在别人那里。

## 蓝本怎么解

主蓝本是 DeepSeek Harness（DSH）。它把 MCP 做成了四个包，最要紧的两个是客户端和管理器。

**先把边界说清楚，这是这一篇的地基。** DSH 自己的文档写得很直白：它解析你选的配置，启动 stdio（标准输入输出）命令，或连上一个 Streamable HTTP 端点，发现 MCP 工具，以 `mcp__<serverName>__<tool>` 的形式公开这些工具。然后加了一句更重要的：**它不负责**下载服务器、初始化那个服务器的数据库、选模型、建云端账号、迁移数据，也不监管那个独立跑的 HTTP 服务。stdio 那种子进程随插件的生命周期起停；HTTP 那种，上游必须已经在跑。[^1]。

这一句把责任划清了：**你接进来的是别人的服务，别人负责它活着。** 剩下的所有麻烦，都是这句话的展开。

**接一个要写多少配置。一条。** 本地程序用 stdio，远端服务用 Streamable HTTP，官方 SDK（客户端和服务器说同一种协议的那一层）优先选可用的协议修订版并回退到旧版。[^2]。最小配置长这样。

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

[^3]
没有别的必填项，harness 起来之后，服务器的工具就进模型的工具列表。

**工具叫什么名字。** 模型看到的每个工具都带服务器前缀，形态是 `mcp__<serverName>__<rawName>`。只要服务器保持同样的工具名称，这个名字就不变，所以会话历史和权限规则在重启和重载之后仍然有效。两个服务器可以同时提供一个叫 `search` 的工具，分别是两个不同的前缀。同一个作用域里两台服务器不能用同一个名字，后加载的那条会在加载时以明确错误失败。[^5][^4]。

名字稳定这件事有代价。它的公开名称算法被测试固定成 v1 约定，文档自己写着：发布后更改会破坏会话历史与权限规则。[^6]。

**它什么时候会失败，失败了是什么样子。** 这一段值得逐条记住，因为「多一个会失败的地方」不是修辞，是有形状的。

<!-- timeline -->

连不上｜harness 仍然启动，但该服务器的工具不会出现，并记录一条错误｜不是你的代码坏了

连上了但慢｜每次调用的默认超时是 60 秒，可以取消｜工具还在列表里，调用在等

服务器报错误｜调用明确失败，模型看到的是失败，不是虚假的成功｜失败是可见的

连接断了｜从 500 毫秒起翻倍重连，上限 30 秒｜工具还列着，调用失败

重连十次还不行｜该服务器的工具被移除，重连停止｜直到你重载配置或重启

<!-- /timeline -->[^11][^8][^9][^10]

错误本身也有结构：服务器报错和请求失败会抛出同一种错误对象，错误码（code）告诉调用方这次请求的结果到底知不知道，比如 `MCP_TOOL_ERROR`、`MCP_CONNECTION_CLOSED`、`MCP_TIMEOUT`。[^7]。

**默认是宽容的，这是你要知道的第一件事。** 初始连接或工具同步失败时，默认不拒绝插件激活，harness 照样起来，工具就是不在。想让它当场失败，得自己把 `failOnStartupError` 打开。[^12]。我的经验是：内部系统接进来，先把这个开关打开跑一次，看它到底连不连得上，再决定要不要宽容。

**密钥不进你的仓库。** stdio 的子进程在启动之前，环境里名字像凭据的变量和所有 `DSH_*` 变量会被主动删掉，然后才把你在配置里写的 `env` 合并上去。[^13]。同一份指南里还有一句更实用的：某个可选功能还需要别的密钥，就把那个变量加进配置项的 `config.env`，不要把密钥直接写进 YAML。[^14]。

**工具列表会撑大你的上下文。** 工具注册期间，工具描述和输入结构（schema）会进入每一次请求。[^15]。zoey那次会话变慢，账就在这里。缓解办法是按需加载：把 `toolLoading` 设成 `on-demand`，这个服务器的工具不进任何工具列表，系统提示词只列每个工具的名字和描述的第一行，模型要用的时候再调 `mcp__<serverName>__load_tools` 加载。[^16]。

**一台坏了会不会拖垮别的。** 这里有一个反直觉的地方，值得单独讲。把服务器写成各自独立的配置行时，有问题的那行——少写了 `command`、字段串了传输方式、模板写错、或者名字被占了——只让自己失败，宿主给一条警告，其他服务器照常启动。[^17]。

但如果几台服务器被塞进同一个 `servers` 字典，结论反过来：那个字典是作为一个值整体校验的，一个条目不合法，管理器这一行就起不来，它名下的服务器行都在等它。[^18]。

我的判断是：一台一台分开写，比把八台写进一个字典更值得。分开的坏处是配置长一点，好处是坏的那台只坏自己。

**再说一遍版本这件事。** DSH 自己把状态写在 README 最前面：开发者预览阶段，正在快速迭代，未来将出现破坏兼容性的变更。[^19]。同一份 MCP 客户端文档的末尾还写着，它依赖的 SDK 仍在演化，上游的破坏性变更需要更新桥接。[^20]。

所以这一篇讲的接法，是 DSH 在这个 commit 上的一种接法，不是 MCP 的唯一标准做法。MCP 本身是协议，协议只管握手和消息长什么样；配置写在哪儿、叫什么名字、工具怎么命名，各家宿主自己定。

<!-- compare: spec-kit 的做法 | Claude Code 的做法 -->
<!-- side -->
spec-kit 仓库里有一个真的 MCP 服务器，命令叫 `specify mcp`。它只走 stdio，不提供 HTTP，也不提供 SSE 这种服务器主动推送的方式，更不做守护进程管理。
<!-- side -->
Claude Code 那边看的是组织视角：受管配置文件整个内容就是一件事，把 MCP 关掉。你审过的服务器加进 allowedMcpServers，出厂状态下这三个列表都是空的，空的 allowedMcpServers 挡掉一切。
<!-- /compare -->

**别家怎么做。** spec-kit 仓库里有一个真的 MCP 服务器，命令叫 `specify mcp`。它只走 stdio，不提供 HTTP，也不提供 SSE 这种服务器主动推送的方式，更不做守护进程管理；因为标准输出（stdout）被协议帧占着，这个服务器不打印横幅、富输出、启动消息、警告和日志。[^21]。它暴露的工具全部只读、只在本地、不联网，多余的参数会被拒绝。[^22]。它也不暴露修改类操作，不装东西、不更新、不跑工作流。[^23]。它自己还标着实验性：命令清单和工具契约在接口稳定之前都会变。[^24]。

Claude Code 那边看的是组织视角。有个受管配置文件整个内容就是一件事：把 MCP 关掉。

```json
{
  "mcpServers": {}
}
```

[^27]
配套的说明写着：把你审过的 MCP 服务器加进 `allowedMcpServers`，出厂状态下这三个列表都是空的，空的 `allowedMcpServers` 挡掉一切。[^25]。白名单这件事在代码里就是一行判断：有没有设 `allowedMcpServers`（设了空数组也算），有的话就是组织在决定哪些服务器能加工具。[^26]。

最后一行最该记住：被批准的 MCP 服务器跑在沙箱外面。[^28]。

这句话对金融数据尤其要紧。你接的是行情和工单，里面有内部的东西。服务器跑在围栏外面，宿主给你的权限规则管的是它自己那几段代码，管不到那一段。

## 落到你的仓库

接之前先过四道问。

<!-- steps -->
第一问，这件事你一个月做几次｜少于三次，用命令行或者直接粘给它。别为了一次性的事接一个服务

第二问，主要是读还是写｜读要授权，写真要审批、要有回滚、要有人担责。这两件事的代价不是一个量级

第三问，有没有等价的命令行｜有，就别接。这是最省事的一条判断

第四问，它挂了会怎样｜如果答案是「整个助手都用不了」，先别接，等你能只关掉它
<!-- /steps -->

第三问为什么最省事：命令行是自己写的，出错你自己改，挂了不影响别的。接一个服务是把自己的一部分可用性外包出去，而这笔账在接之前很难估。

**接的写法本身很短。** DSH 这边就是上面那一段 YAML，一台服务器一行。要接远端的服务，把 `transport` 换成 `streamable-http`，把 `url` 和 `headers` 写上。要严格一点，加两个字段：`failOnStartupError: true`，让它连不上就当场失败而不是悄悄消失；`toolLoading: on-demand`，让工具清单别一上来就占满每一次请求。

**接完要留一份清单。** 这是这一篇真正想留下的东西。放在仓库里，跟着仓库走。

```md
# 接进来的服务器

| 名字 | 干什么 | 谁维护 | 挂了怎么办 | 谁可以调 |
|---|---|---|---|---|
| github | 读写 issue | 平台组 | 报 IT，等自动重连 | 全组 |
| market-snapshot | 看某个标的最近价格 | 数据组 | 数据组群里问 | 只读 |
```

四列里最该填的是「挂了怎么办」。填不出来，说明你还不知道那台服务器归谁管，那它就不该接。

**没有 MCP 宿主的替代做法。** DSH 不是必需品，没有它也能做同一件事。

想要的能力如果其实是一个内部系统，就把它包成一条命令，让助手跑这条命令。接工单系统这件事，完全可以这么写。

```sh
#!/usr/bin/env sh
# tools/tickets.sh —— 不用 MCP 也能接工单系统
set -eu
case "${1:-}" in
  list)
    curl -sS -H "Authorization: Bearer $TICKETS_TOKEN" \
      "https://tickets.example.com/api/tickets?assignee=$2" |
      jq -r '.items[] | "\(.id) \(.title)"'
    ;;
  get)
    curl -sS -H "Authorization: Bearer $TICKETS_TOKEN" \
      "https://tickets.example.com/api/tickets/$2" | jq .
    ;;
  *)
    echo "用法: tickets.sh list <用户名> | tickets.sh get <单号>" >&2
    exit 2
    ;;
esac
```

然后在 AGENTS.md 里加两行，让它别自己拼 curl。

```md
## 查工单
- 要查工单就跑 `tools/tickets.sh list <用户名>` 或 `tools/tickets.sh get <单号>`，不要手工拼请求。
- $TICKETS_TOKEN 从环境变量读，不写进文件。
```

这条替代做法省掉了「服务会挂」这件事，代价有两个：每次都得让模型自己拼参数，参数拼错就是一次返工；脚本只在你这台机器上跑，别人的助手用不了。

想接的其实是一个现成的第三方服务、而不是你自己的内部系统，那就不需要 DSH，换一家支持 MCP 的宿主就行，协议是同一套，配置写法各家不同。

> **反例**：为了一个脚本去接一个服务。听起来像是要给助手开权限，其实是把一个三十行、你自己完全懂、你自己能改的东西，换成一个你不懂、不能改、挂了只能等的外部依赖。判断很简单：如果这个能力你今天就能用一条命令做出来，那就先用命令。等它一天被调十次、而且那条命令的输出格式开始碍事了，再谈接服务。

## 你的最小版本

**实验 13-1 ★★** 40 分钟。产出是一份服务器清单，加上四个数。

<!-- steps -->
挑一个你真的天天碰的内部系统｜写下三行：干什么、谁维护、挂了怎么办

先写一条等价的命令行脚本｜跑通，把输出贴下来

再接一个服务器｜DSH 用上面那一段 YAML；没有 DSH 的话，找一个支持 MCP 的宿主，或者用 spec-kit 仓库里那个 `specify mcp` 试试手，它只读、只在本地，适合当玩具

开一个新会话做同一件事｜两种方式各做一次

记四个数｜工具列表里多了几个名字；一次请求多了多少字；失败的时候你能不能一眼看出是哪个服务器挂了；命令行那条路是不是其实更省事

把结论写进 notes/mcp-servers.md｜那份清单以后还要用
<!-- /steps -->

**替代做法（没有 MCP 宿主，25 分钟）**。只做第 1、2、4、5 步，不接服务器，只跑脚本。四个数照样记，最后多记一个：少了「服务会挂」这一项之后，你的工作量少了几成。

**只读部分（10 分钟）**。下面六句话，判断对错。答案在后面。

(a) 想让助手读你的内部工单系统，用 MCP 接一个服务器，你得先在仓库里写一段胶水代码。

(b) 服务器报错误的时候，模型看到的是一段说清失败的文字，不是一条看起来正常的结果。

(c) 服务器不改工具名的话，工具的名字接进来之后一直不变，重启之后你以前允许过的规则还认。

(d) 服务器挂掉的那段时间，模型照样会调它的工具，只是调不通。

(e) MCP 服务器和你自己写的脚本，看到的东西一样多，权限也一样。

(f) 一台服务器连不上，你已经配好的其它服务器也会跟着不工作。

答案是 (b)、(c)、(d) 对，(a)、(e)、(f) 错。

（a）错。接进来的是配置，不是代码。你在仓库里一行代码都不用写。

（b）对。服务器报错误，调用会明确失败，模型不会看到虚假的成功。

（c）对。只要服务器保持同样的工具名，公开的名字就不变，所以会话历史和权限规则在重启和重载之后仍然有效。

（d）对。连接断了以后，最后已知的工具仍然列着，对它们的调用会失败，直到服务器恢复。

（e）错。MCP 服务器是宿主之外的另一段代码，在受管配置里，被批准的 MCP 服务器跑在沙箱外面。你自己写的脚本跑在你自己的机器上，权限由你给的那条命令决定。

（f）错。写成各自独立的服务器行时，有问题的那行只让自己不激活，其他服务器照常启动。只有把几台塞进同一个 `servers` 字典时例外：那个字典是整体校验的，一个条目不合法，整台管理器起不来。

## 自检清单

- [ ] 我能说出 MCP 是什么、不是什么
- [ ] 我知道自己接进来的那台服务器归谁维护
- [ ] 我为它写了「挂了怎么办」那一行
- [ ] 我知道它连不上的时候会发生什么，而不是只看到「工具不见了」
- [ ] 我知道默认的启动失败策略是宽容的，以及严格的那个开关叫什么
- [ ] 我知道密钥应该放在哪里，不放在哪里
- [ ] 我能说出工具列表为什么会占掉上下文，以及按需加载是哪个开关
- [ ] 我至少有一条能力是没有用 MCP 也能做的

## 思考题

1. ★★ 你手上正在用的那套东西，接进来的服务器里，哪一个最可能先挂？挂了之后你怎么知道是它挂了而不是别的地方坏了？
2. ★★★ 一个 MCP 服务器和一条你写的脚本，除了「谁维护」以外，还有哪三件事不一样？哪一件最容易被忽略？
3. ★★ 挑一个你现在接着的服务，把它换成一个命令行脚本，估一估你少担了哪一份责任，多担了哪一份。


<!-- 引证：正文里的上标对应下面每一条，按 commit 绑定 -->

[^1]: `deepseek-ai/deepseek-harness@da0d984 · docs/user/guide/mcp-memory.zh.md:11-11`

[^2]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:28-28`

[^3]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:35-43`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:88-92`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:86-86`

[^6]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:290-290`

[^7]: `deepseek-ai/deepseek-harness@da0d984 · docs/subsystems/mcp.zh.md:58-58`

[^8]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:61-61`

[^9]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:96-98`

[^10]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:104-104`

[^11]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:76-76`

[^12]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:66-66`

[^13]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:187-187`

[^14]: `deepseek-ai/deepseek-harness@da0d984 · docs/user/guide/mcp-memory.zh.md:13-13`

[^15]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:217-217`

[^16]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:109-109`

[^17]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-manager/README.zh.md:116-116`

[^18]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-manager/README.zh.md:243-243`

[^19]: `deepseek-ai/deepseek-harness@da0d984 · README.zh.md:11-13`

[^20]: `deepseek-ai/deepseek-harness@da0d984 · packages/mcp/mcp-client/README.zh.md:293-293`

[^21]: `github/spec-kit@be0c8d6 · docs/overview/mcp.md:11-16`

[^22]: `github/spec-kit@be0c8d6 · docs/overview/mcp.md:18-21`

[^23]: `github/spec-kit@be0c8d6 · docs/overview/mcp.md:53-54`

[^24]: `github/spec-kit@be0c8d6 · docs/overview/mcp.md:3-5`

[^25]: `anthropics/claude-code@2bc9f90 · examples/settings/README-hipaa.md:43-45`

[^26]: `anthropics/claude-code@2bc9f90 · mods/sec-default/hooks/policy/has-mcp-allowlist.ts:3-11`

[^27]: `anthropics/claude-code@2bc9f90 · examples/settings/managed-mcp-hipaa.json:1-3`

[^28]: `anthropics/claude-code@2bc9f90 · examples/settings/README-hipaa.md:142-143`
