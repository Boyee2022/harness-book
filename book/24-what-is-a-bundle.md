---
kind: chapter
order: 24
part: 第7部 插件
title: 什么是包（bundle）：装的那一层，拆开长什么样
author: Boyee
lead: 同事丢来一个包，装完工具、预设、流程全有了。这一篇把它拆开，看清单上写了什么，以及装的那一刻到底发生了什么。
takeaway: 读完你会带走：一份包的三类行、三步看懂陌生包的办法，和一条没有 harness 也能照做的替代做法。
---

上周三 burce 从另一个组拷来一个包，说装一次就全有了。

lina 在自己的机器上跑了一条命令。工具列表多了十一个，预设多了几个，还多了一条每天九点自动跑的对账流程。

她盯着屏幕问我，这一下子装进来的，到底是什么。

我打开那个包，翻了四分钟。里面没有一行在跑，全是清单。

**包（bundle）不是一段程序，是一份写给别人执行的清单。**

## 卡点

装完能用，不等于知道装了什么。

lina 的第一反应和我一样：把它当成一个程序。找入口，找版本号，找开关。三样都找不到。

<!-- timeline -->
第一次装｜一条命令，工具、预设、流程全来了｜钉死了：装一次带一整套
第一次出问题｜两个包抢同一个默认预设，谁生效说不清｜钉死了：不知道哪个在起作用
第一次拆开｜包里只有几份 YAML，一行代码都没有｜钉死了：它是清单
<!-- /timeline -->

第三行是这一篇的起点。

dk 听完问了一句：那它到底装了几个东西。

我说不上来。装完多了什么我知道；哪一份文件带来的，我不知道。

第 4 篇只认了三样东西的大分工，包是加装那一层里的一个。认得名字不够，这一篇只拆它一个。

包里装的是指向插件（plugin）的行，和把一组行打成预设（preset）的声明。

<!-- grid: three -->
**插入**｜一条 id，一个包名。它说：在这个位置，挂这个插件。

**覆盖**｜只写 id 和要改的字段。它替掉那一行的整份配置。

**禁用**｜`disabled: true`。它不删行，只把这条关掉。
<!-- /grid -->

三种行，一份文件。这就是「一整套」落在纸上的样子。

装的时候不发生别的事：包的文件落到磁盘，profile 的清单多一个名字。没有插件被加载。

启动的时候才逐份读清单，按顺序叠，一行一行挂上去。

<!-- compare: 装的时候｜启动的时候 -->
两件事：文件落盘，名字进列表。

没有服务启动，没有工具注册，没有预设生效。

<!-- side -->
按列表顺序取每份清单，先插入，再按 id 覆盖，再逐行挂载。

挂不上的一行报错；整份清单读不出来，才跳过这个包。
<!-- /compare -->

**装的是纸，跑的是纸上的每一行。**

![图24-1 一个包拆开之后](images/fig24-1.svg)

图24-1 一个包拆开之后

左边是包的文件，一份 manifest 加几份清单。右边是清单指向的插件包。中间那条虚线在启动时发生，不在安装时发生。

## 蓝本怎么解

主蓝本是 DSH。它的包定义得很窄：一个 npm 包，在自己的 manifest 里声明 `dsh.bundle.patch`，指向一份或几份 patch 文件。[^1]

键分两个。`dsh.profile` 是「我要叠哪些包」，`dsh.bundle` 是「我是一份包，清单在这里」。两个键分开，一份 package.json 能说清自己扮演哪种角色。[^1]

宽的那一半在 profile：它按顺序列出自己叠了哪些包。[^1]

**这条规矩先挡掉一个误会。** 在 profile 里直接 `pnpm add` 一个包，只会装进一个库，不会激活它的清单。[^2] 装和启用是两件事。

**清单可以不止一个文件。** 启动器允许 `dsh.bundle.patch` 写一个文件，或者一组有序的文件。[^3]

web-app 写的是五个：一个主 patch，加四个预设。[^4]

```json
"dsh": {
  "bundle": {
    "patch": [
      "./cordis.patch.yml",
      "./presets/standard.patch.yml",
      "./presets/ptc.patch.yml",
      "./presets/minimal.patch.yml",
      "./presets/cordis.patch.yml"
    ]
  }
}
```

五个文件按这个顺序拼成一层。预设不是另装的东西，它就在包里。

<!-- numbers -->
5｜web-app 带的文件｜一份主清单，四份预设
3｜一份清单里的行的种类｜插入、覆盖、禁用
6｜这一组里的包｜base 加五个应用层
0｜清单自己挂的服务｜它不挂服务、不发事件、不持有状态
<!-- /numbers -->

那个 0，是这一篇最该带走的一句。

<!-- bigquote -->
The bundle is a static patch document: one insert list applied over the empty profile root. It mounts no service, emits no events, and holds no mutable state.
dsh-base · README
<!-- /bigquote -->

第 4 篇引过这句的中译。放在这里，它是定义：包是被执行的那份纸，不是执行的那段代码。[^5]

**主清单干三件事。** 打开 web-app 那份，开头几行是覆盖：给 `system-prompt` 加一句 persona 前缀，把会话索引换成内存。[^6]

再往下是一大段插入：一条 id，一个包名，一行指向一个插件。[^7]

翻到中段，是禁用。它把 base 里属于 agent 平面的行逐条关掉：工具、待办、文件读写，交给预设去挂。[^8]

原文给了一句理由：删掉不行，只能禁用。base 是几个 profile 共用的；覆盖层里消失的行，会在某天有人重排组合时悄悄回来。[^8]

```yaml
- id: tool-plugin-manager
  disabled: true

- id: tool-bash
  disabled: true

- id: tool-fs
  disabled: true
```

[^9]

<!-- banner -->
Disabling rather than deleting is deliberate.
不删，只禁用，是故意的。
<!-- /banner -->

<!-- reveal: 为什么不能直接删 -->
删掉只对当前这份清单成立。base 是共用的，下次有人调整顺序，那条被删的行就回来了，而且没人知道它回来过。

禁用是一条留在纸上的决定。你翻清单能看见它，也能把它改回去。
<!-- /reveal -->

再往下是预设的登记表，默认选 standard。[^10]

预设自己也是一份清单。一条 `agent-preset` 行，`config.plugins` 下面再列一串：persona、项目指令、时间、bash、文件读写、搜索、待办、联网、派活。[^11]

<!-- steps -->
一份包｜manifest 里声明清单在哪
一份主清单｜插入、覆盖、禁用三类行
几份预设清单｜一组行打成一套，会话时选
一串插件包｜每一行指向的那个 npm 包
<!-- /steps -->

这就是「装一次得到一整套」的全部内容。没有第四层。

**包也可以小到只装一个应用。** 这一组有六个包，职责一包一行，最上面是共享核心，最下面是完整的独立树。[^12]

sdk-minimal 不叠 base，一个包给出完整配置树，同时把 Web、设置、遥测整块排除。[^13] 包这个单位可大可小，判据不是行数，是「这几行要不要一起出现」。

<!-- chain -->
manifest｜清单｜一行｜一个插件包｜一次会话里能用的能力
<!-- /chain -->

**还有一条容易忽略的边界。** 包本身不是配置树里的一行。树里只有它插进来的行、它改过的行、它关掉的行。[^14]

所以你在配置树里搜不到「包」这个节点，只能搜到它留下的痕迹。

**坏一个包，不会拖死整台机器。** 清单读不出来、manifest 坏了，启动器跳过这个包，把名字列进跳过清单，其余照常启动。[^3]

它不保证剩下的组合还够用，但它不让一个坏包把其他包一起按死。

跳过只留一行提示，不拦启动。除了那行提示，没人会追着你问少了什么。所以装完要看一眼实际生效的组合。

## 落到你的仓库

看懂一个陌生包，三步。

<!-- steps -->
找清单｜包里有没有一个字段指向配置文件。DSH 是 `dsh.bundle.patch`，别的工具可能叫 manifest、config 或 template。找不到，它就是一个普通插件
数三类行｜插入多少、覆盖多少、禁用多少。禁用那类最该看，它替掉了什么
找预设｜清单里有没有一组行的打包，默认选的是哪一个。没有预设的包，装完就是一套固定行为
<!-- /steps -->

三步做完，你应该能回答一个问题：这个包替我做了哪三个决定。

答不出来，就是还没看懂。

**装之前看清单，装之后看生效的组合。** 前者告诉你它想干什么，后者告诉你它实际干了什么。

```sh
dsh --profile web --dump-config
```

[^15]

这条命令打印叠完之后的那棵树。清单里写了但没生效的行，在这里看得见。

> **反例**：我有过一阵子见包就装。工具重复了三套，两个包抢同一个默认预设，出了问题时我只能全部删掉重装。后来翻开其中一份清单才发现，它开头就写着禁用了哪些行。我从来没读过。装的东西不一定要少，但每一件都得能说出来：它插了什么，它关了谁。

**没有 harness 时的替代做法。** 你的工具可能没有包这个词，做法一样。

<!-- steps -->
先备份配置目录｜整份拷走，出问题能退回去
装之前读清单｜把要插入的条目名抄下来，一条一行
只装一个包｜装完重启，看默认预设是谁，多了哪些工具
和备份比一次｜diff 配置目录，看多了哪些文件、改了哪些行
撤的时候按清单反着删｜不要凭记忆删，记忆里没有禁用行
<!-- /steps -->

这套做法挡不住包自带的覆盖，也挡不住两个包抢同一个 id。它挡的是最常见的那一种：装完说不清装了什么。

## 你的最小版本

**实验 24-1 ★★** 30 分钟。产出是一张表，三列：插入、覆盖与禁用、预设。

<!-- steps -->
挑一个你装过的包｜最好带预设
打开 manifest｜找到指向清单的字段，数它带了几个文件
打开主清单｜数插入行、按 id 覆盖的行、`disabled: true` 的行
打开预设清单｜数一个预设里挂了多少条子行
写一句｜这个包替你决定了哪三件事
再写一句｜只留主清单、不要预设，会少什么
<!-- /steps -->

第五步那句话最值钱。说不出来，说明你装的是一个名字，不是一套行为。

**只读部分（10 分钟）**。下面六句话，判断对错。答案在后面。

(a) 包装进来的时候，里面的插件会立刻启动。

(b) 一份包的清单只能是一个文件。

(c) 清单里把一行设成 `disabled: true`，是为了让它在组合时不被挂上。

(d) 包本身不是配置树里的一行，它是提供行的来源。

(e) 一个包里带的预设，要等会话选中它，才决定这个 agent 挂哪些工具。

(f) 两个包插入了同一个 id，后叠的那个会被跳过，启动报错。

答案是（a）、（b）、（f）错，（c）、（d）、（e）对。

（a）错。装只做两件事：文件落盘，名字进 profile 的列表。挂载发生在启动时。

（b）错。`dsh.bundle.patch` 可以写一个文件，也可以写一组有序的文件。web-app 就是五个。

（c）对。禁用行不删行，只让这条在组合时不被挂上。

（d）对。配置树里没有「包」这个节点，只有它插入、覆盖、禁用的行。

（e）对。预设是一组行的打包，选中它，这组行才挂到那个 agent 上。

（f）错。同 id 按顺序覆盖，最后一次写入生效。会被跳过的是读不出来的包，跳过后列进跳过清单。

## 自检清单

- [ ] 我能指出手上哪个是包，哪个是插件
- [ ] 我读过它的 manifest，知道清单指向几个文件
- [ ] 我数过它的插入行、覆盖行、禁用行
- [ ] 我知道它带了几个预设，默认是哪一个
- [ ] 我装完看过一次实际生效的组合，不只看安装成功的提示
- [ ] 我能说出它替我做的三个决定
- [ ] 我知道卸载时按清单反着删，不靠记忆

## 思考题

1. ★★ 你装过的最后一个包，它禁用了什么？没读过的话，现在去读。
2. ★★ 如果一个包里没有预设，它还能叫「一整套」吗？你的判据是什么？
3. ★★★ 包把「一整套默认」变成了一次安装。这对你是省事，还是让你更难知道自己改了什么？

<!-- 引证：正文里的上标对应下面每一条，按 commit 绑定 -->

[^1]: `deepseek-ai/deepseek-harness@da0d984 · .agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md:13-13`

[^2]: `deepseek-ai/deepseek-harness@da0d984 · .agents/notes/implemented/architecture/2026-08-05-profile-plugin-bundles.zh.md:23-23`

[^3]: `deepseek-ai/deepseek-harness@da0d984 · packages/boot/app-boot/README.zh.md:52-52`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/package.json:49-59`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.md:86-86`

[^6]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/cordis.patch.yml:15-30`

[^7]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/cordis.patch.yml:40-56`

[^8]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/cordis.patch.yml:577-586`

[^9]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/cordis.patch.yml:595-616`

[^10]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/cordis.patch.yml:693-699`

[^11]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/presets/standard.patch.yml:4-19`

[^12]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/README.zh.md:23-32`

[^13]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/sdk-minimal/README.zh.md:12-12`

[^14]: `deepseek-ai/deepseek-harness@da0d984 · packages/boot/app-boot/README.zh.md:56-56`

[^15]: `deepseek-ai/deepseek-harness@da0d984 · docs/architecture.zh.md:31-37`
