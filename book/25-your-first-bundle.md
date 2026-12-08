---
kind: chapter
order: 25
part: 第7部 插件
title: 做你自己的第一个包（bundle）
author: Boyee
lead: 每周重打的那六行交代，可以装成一层配置。这一篇讲怎么把它做成你的第一个包：一条声明、一份清单、一份技能，三样就够。
takeaway: 读完你会带走：一个能装上的最小包、一份可复制的目录结构，和一条没有 harness 也能照做的替代做法。
---

周一早上九点，zoey 在群里说，这周的行业跟踪表还没更新。

我开一个新会话，开始打那段打过十几遍的话。表在 data/ 下，列名照 templates/header.csv，本周指上周五收盘，日本和印度那两列先别动，输出写到 out/，跑完检查再交。

六行。每周六行。

有一个周一，我漏了第四行。

周四评审，dk 指着日本那行问，这个数和上月差这么多，对吗。三个国家的财年折算，全按自然年算了。

那天下午我在补数。补的时候想明白一件事：我不是不会写那六行，我是每周都在从零重写它。

<!-- timeline -->
第一周｜六行交代，一次过｜钉死了：这一次的口径
第五周｜六行里顺手改了两行，没改回来｜钉死了：哪一版才算数
第九周｜漏了财年那行，三个国家算错，周四才发现｜钉死了：交代不能靠记性
<!-- /timeline -->

发生第三次之后，我把那六行存进了笔记。没用。下周一开新会话，它还是不知道我的笔记在哪。

第 24 篇拆开看过一个包里有什么。这一篇反过来：先挑一段你每周都在重说的话，把它装成你自己的第一个包。

## 卡点

重打六行，看起来只花两分钟。真正贵的是另外三件事。

<!-- grid: three -->
**新会话不继承**｜你的笔记在另一个窗口。它从零开始，你也从零开始。

**每一版都会漂**｜六行里总有一行被顺手改写。改对改错，都没留下记录。

**只交代了步骤**｜没说这项活带哪些工具、用什么角色。每次都得你再选一遍。
<!-- /grid -->

三条漏在同一处：那六行只活在一次会话里。

<!-- compare: 每周一段话｜一层配置 -->
写在聊天框里。下一个会话看不到，换一个人也看不到。

改没改，只有你记得。想回滚，没有旧版本。
<!-- side -->
写在仓库里。开一次带一次，谁用都一样。

三样东西都能 diff。改坏了，退回去就是。
<!-- /compare -->

**你要的不是一段更长的提示词，是一个装一次就带着走的东西。**

这一层，书里叫包（bundle）。第一个包该多大？我的答案是：只装你上周真打过的那段话，一行不多。

![图25-1 一个最小包的三样东西](images/fig25-1.svg)

图25-1 一个最小包的三样东西

上面三张卡是这个包的全部内容。中间那层是你的包，压在 base 上。下面那个会话，是装完之后的用法：一句话，不用再打六行。

## 蓝本怎么解

主蓝本是 DSH。它把这件事做得很直白：包不是程序，是一层配置。

**你的包得先有个地方装。** profile 就是一个目录，位置在 `$DSH_HOME/profiles/<name>`，里面是包，加一份你自己的 `cordis.patch.yml`。[^1]

第 24 篇数过清单里的三类行。这一篇只问一句：你的第一份清单，最少写几行。

**最小 profile 长什么样。** base 的说明书给了一份，`package.json` 里只有一个 `bundles` 列表。[^2]

```json
{
  "name": "weekly-profile",
  "private": true,
  "dsh": {
    "profile": {
      "bundles": ["@deepseek-ai/dsh-base", "weekly-bundle"]
    }
  }
}
```

第二项是我加的。base 放在第一位，你的包跟在后面。这个文件里没有别的配置。

**这里有一句要划掉半页纸的提醒。** base 已经把模型连接、完整工具集、会话历史、权限默认值都装好了。它的说明书明说，这个包不是给你 import 的库。[^3]

所以第一个包最该省掉的，是把 base 已有的东西再装一遍。

<!-- banner -->
A bundle is a layer, not an app.
包是一层配置，不是一个应用。
<!-- /banner -->

**有一类重复会直接让 profile 起不来。** base 用沙箱化的文件系统提供方做唯一的写入路径。你在它上面再挂一个普通文件系统提供方，两边注册同一个服务，加载就失败。[^4]

这不是配置写错，是两套东西抢同一个位置。

**改默认值的位置在 patch，不在包里重装。** 你自己的 `cordis.patch.yml` 应用在所有包层之后，优先级更高。它替换目标条目的整个配置，不是合并进去。[^5]

同一个地方还有一个坑：空文件或只有注释的 patch 会让启动失败。想禁用这一层，写 `[]`。[^5]

**技能（skill）是什么形状。** 一个目录加一份 `SKILL.md`，或者一个平的 `<name>.md`。头部必填两行：`name` 与 `description`。[^6]

它放在哪，决定它跟谁走。项目根下的 `.dsh/skills` 排在最前，用户目录下的 `~/.dsh/skills` 排在后面。[^7]

所以技能可以跟仓库走。你改数据的那天顺手改技能，不用重新装包。

<!-- bigquote -->
Loading it grants no permission to change files or the profile.
dsh-doc · SKILL.md
<!-- /bigquote -->

这句来自 DSH 自带的一个真实技能。它的头部只有 `name` 和 `description` 两行，正文按需加载。[^8]

**装一个技能，不等于给它权限。** 这句话我建议你抄进自己包的说明里。

**预设（preset）不是另一个包，是包里的一组行。** 第 24 篇数过它的结构。这里补一句你能用上的：预设里可以挂 `skill-filesystem`，让这项活看见你的技能。[^9]

**装法只有一条命令。** 树外的包，用 `dsh plugin --profile <name> add <package>` 装进 profile。[^10]

装完，再开一个会话：`dsh --profile weekly "按 weekly 做这周的跟踪表"`。

## 落到你的仓库

**一、先挑那句话。** 判据很硬：过去四周你说过三次以上，每次只改文件名和日期。

只留最常做的那一段。一次交代里有三件事，就先装最常做的那件。

**二、三样东西，分别放在该放的位置。**

<!-- chain -->
那段话｜技能：怎么做｜清单：带什么工具｜声明：清单在哪｜profile
<!-- /chain -->

技能放项目里，声明和清单放包里。第一版故意不把技能塞进包，原因在下面。

<!-- reveal: 技能要不要跟包一起发 -->
要发给别人时，把 `skills/` 放进包，在预设的 `skill-filesystem` 行用 `customSkillDirs` 指向它。

这个字段按 `path.resolve` 解析，写相对路径会跟着你从哪个目录启动走。所以多人共用时写绝对路径，或者干脆让技能留在项目里。[^11]

第一版先不折腾。技能跟数据在同一个仓库里，改起来更快。
<!-- /reveal -->

**三、写技能。** 一份 `SKILL.md`，两行头部，正文三段。放在项目的 `.dsh/skills/weekly/SKILL.md`。

```markdown
---
name: weekly
description: Use when refreshing the weekly industry tracking table from data/ into out/.
---

# 周跟踪表

## 什么时候用
zoey 说这周的跟踪表要更新时。

## 步骤
1. 读 data/ 下本周的文件，列名照 templates/header.csv
2. 本周指上周五收盘
3. 日本、印度两列的财年折算先留空，等人确认
4. 输出到 out/，文件名 weekly-YYYY-MM-DD.csv
5. 跑 node scripts/check-tables.mjs，零错误才算完

## 不要做
不要改 data/ 里的原文件。不要自己猜财年。
```

`description` 写「什么时候用」，不写「这是什么」。它决定这个技能会不会在对的时候被想起来。

正文里的「不要做」比「步骤」更值钱。步骤漏了，它会问你；边界漏了，它会替你做主。

**四、写清单。** 一个 patch 文件，一条 insert，里面装一条预设。工具只列这项活要用的。

```yaml
- insert:
    - id: preset-weekly
      name: '@deepseek-ai/dsh-agent-preset'
      config:
        id: weekly
        name: 周跟踪表
        plugins:
          - id: persona
            name: '@deepseek-ai/dsh-persona'
            config:
              prefix: 你在维护投研部的周度行业跟踪表。
          - id: skill-filesystem
            name: '@deepseek-ai/dsh-skill-filesystem'
          - id: tool-skill
            name: '@deepseek-ai/dsh-tool-skill'
          - id: tool-fs
            name: '@deepseek-ai/dsh-tool-fs'
          - id: tool-bash
            name: '@deepseek-ai/dsh-tool-bash'
```

五项：一句角色、一个技能来源、三个工具。这就是一项活的全部装备。

不要从 base 的清单里往下抄。抄得越多，你越说不清哪一行在起作用。

**五、写声明。** 一个 `package.json`，一句话：清单在哪。

```json
{
  "name": "weekly-bundle",
  "version": "0.1.0",
  "private": true,
  "dsh": {
    "bundle": {
      "patch": "./cordis.patch.yml"
    }
  }
}
```

目录长这样。

<!-- grid: three -->
**声明**｜`package.json`，一句 `dsh.bundle.patch`，指向清单。

**清单**｜`cordis.patch.yml`，一条 insert，里面一条预设。

**技能**｜`skills/weekly/SKILL.md`，要跟包一起发出去时才放进来。
<!-- /grid -->

<!-- note -->
先验证，再打包。只想看这段预设值不值得留下，先把它贴进 profile 自己的 `cordis.patch.yml`，跑一周。值得，再抽成包。省掉的是半小时打包，不是判断。
<!-- /note -->

**六、装和验。** 先把包放在一个固定的绝对路径上。

```bash
dsh plugin --profile weekly add /Users/you/work/weekly-bundle
dsh --profile weekly "按 weekly 做这周的跟踪表"
```

验证只看三件事：它有没有主动读技能；它有没有问你没写进技能的事；它有没有碰财年那两列。

三件事都对，这个包就成立了。

> **反例**：我第一次做的包，把整个 `.agents/skills` 拷了进去，又照 base 的样子挂了一个普通文件系统提供方，想着多一层更稳。启动直接失败。删到只剩一条预设和一份技能，才起来。包该装的是差异，不是全部。你把整个仓库塞进去，等于把「哪一行在起作用」这个问题也塞进去了。

<!-- numbers -->
3｜三样东西｜声明、清单、技能各一份
5｜预设里的行｜一句角色、一个技能来源、三个工具
0｜运行时代码｜第一版一行都不用写
<!-- /numbers -->

**没有 harness 时的替代做法。** 你手上只有普通仓库，没有 DSH，也能做出等价的一层。

<!-- steps -->
建一个目录｜叫 weekly，放在你常做这项活的项目里
写 instructions.md｜就是上面那份 SKILL.md 的正文，去掉头部两行
写 preset.md｜三行：它是谁、它带哪些工具、它不许做什么
写 install.md｜拷到哪、在哪个项目里用、第一句说什么
用一个新会话试｜第一句只说「读 weekly/instructions.md，然后按它做」
改一轮｜把它问你的问题补进 instructions，把多做的事补进 preset 的禁令
<!-- /steps -->

这套东西不会自动加载，靠你第一句话把它叫起来。它挡不住模型不读文件，但它把那六行变成了一个有版本、能改、能交给别人的东西。

判断它成不成立，有个笨办法：把 install.md 给一个没做过这活的人，看他能不能照做装上。

## 你的最小版本

**实验 25-1 ★★★** 40 分钟。产出是一个能装上的包，和三个数。

<!-- steps -->
翻聊天记录｜找你重复最多的一段交代，复制原文
数它有几件事｜超过三件就切一刀，只留最常做的那段
写技能｜一份 SKILL.md，两行头部，三段正文，边界单独一段
写清单｜一条 insert，里面一条预设，工具只列这项活要用的
写声明｜一个 package.json，一句指向清单的话
装上｜用绝对路径装进一个新 profile
开新会话｜只给一句「按 weekly 做」，看它怎么办
<!-- /steps -->

收尾那一步要数三个数。它们比「感觉好用」可靠。

<!-- numbers -->
补了几句话｜你事后还得口头补的句子数｜目标是零
多做了几件事｜你没要求它做的动作｜每一件都要写进「不要做」
碰错了几列｜它动过但不该动的列｜有一列就算没装上
<!-- /numbers -->

第一个数不为零，说明技能里少写了一段。第二个数不为零，说明边界太软。第三个数不为零，先把工具收窄，再谈别的。

**只读部分（10 分钟）**。下面六句话，判断对错。答案在后面。

(a) 要让一个包生效，得改 DSH 的源码。

(b) 一个包声明 patch 时，只能写一个文件。

(c) profile 自己的 `cordis.patch.yml` 应用在所有包层之后，优先级更高。

(d) 技能的头部必填 `name` 与 `description`，正文按需加载。

(e) base 已经装了文件系统，你的包再挂一个同样的提供方，只是重复一点，不影响启动。

(f) 预设不能放进包里，必须单独成一个包。

答案是（a）、（b）、（e）、（f）错，（c）、（d）对。

（a）错。包装进 profile 就行，DSH 的源码一行不动。

（b）错。`dsh.bundle.patch` 可以是一个文件，也可以是有序的一串。web 应用包就是五个。

（c）对。你自己的 patch 层排在所有包层之后，这也是改默认值该去的地方。

（d）对。两个字段必填，正文在加载时才进上下文。

（e）错。两个提供方注册同一个服务，profile 直接加载失败。

（f）错。一个包里可以有几条预设声明，各占一个 patch 文件。

## 自检清单

- [ ] 我能指出那段我重复过三次以上的交代，原文还在
- [ ] 我的技能有 name 和 description，description 写的是什么时候用
- [ ] 我的技能里有一段「不要做」，不是只写了步骤
- [ ] 我的预设只列了这项活要用的工具，没有从 base 往下抄
- [ ] 三样东西都在：声明、清单、技能，各自放在哪我能说清
- [ ] 我没有在包里重装 base 已经提供的服务
- [ ] 我开过新会话，只给一句话，数过那三个数
- [ ] 我知道这个包该放在哪，别人拿走时怎么装

## 思考题

1. ★★ 你每周重打的那段话，有几件事？如果只能先装一件，你装哪件。
2. ★★ 你的技能里，「不要做」那一段现在能写几条？写不出来，说明哪件事你还没想清楚。
3. ★★★ 一个月后你换了一批数据源，这个包要怎么改？改技能、改预设、还是改声明，各自的代价是什么。

[^1]: `deepseek-ai/deepseek-harness@da0d984 · packages/boot/app-boot/README.zh.md:52-52`

[^2]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:30-46`

[^3]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:12-12`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/base/README.zh.md:76-76`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · packages/boot/app-boot/README.zh.md:65-65`

[^6]: `deepseek-ai/deepseek-harness@da0d984 · packages/skill/skill-filesystem/README.zh.md:36-36`

[^7]: `deepseek-ai/deepseek-harness@da0d984 · packages/skill/skill-filesystem/README.zh.md:50-53`

[^8]: `deepseek-ai/deepseek-harness@da0d984 · packages/preset/agent-preset/skills/dsh-doc/SKILL.md:1-4`

[^9]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/web-app/presets/standard.patch.yml:37-41`

[^10]: `deepseek-ai/deepseek-harness@da0d984 · packages/bundle/README.zh.md:32-32`

[^11]: `deepseek-ai/deepseek-harness@da0d984 · packages/skill/skill-filesystem/src/index.ts:182-182`
