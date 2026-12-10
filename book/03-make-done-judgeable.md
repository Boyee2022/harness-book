---
kind: chapter
order: 3
part: 第1部 许愿
title: 把「做好」说成一句能判断的话
author: Boyee
lead: 「做好」不是验收标准，它是一句让双方都舒服的话。这一篇讲怎么在动手之前，把「什么算做完」写成一句能判真假的话。
takeaway: 读完你会带走：一条分辨线、四个假标准的现场检测，以及两个能让它产出验收标准的技能。
---

如果你正遇到「活交了，对方说这不是我要的」，读这一篇。

## 问题是什么

周一晚上十点，我把一份核对表发给 dk。

<!-- terminal: 同一个词，两种「做完」 -->

❯ 核对表发你了，12 行差异都标红了

数字是从两个源导出来的，表本身没问题。

<!-- next -->

❯ 我以为这就完了

dk 回了一句：这 12 行里，哪些是口径不同，哪些是对方错了。

<!-- next -->

❯ 我理解的是「核对」这个动作

他要的是一串判断。两种「做完」没对上，交付跑偏，第二天早会那一页纸也欠着。

<!-- /terminal -->

「核对」是同一个词，我们俩说的不是同一件事。我以为做完的是动作：表发出去，差异标出来。dk 要的是结论：哪几行是口径不同，哪几行是对方错了。

前者交完就结束了，后者交完才开始用。

**验收标准，就是那句能让两个人对「做完」达成一致的话。**

第 1 篇讲的是把想法说清楚。这一篇讲另一半：说清楚了还不够，你得先说清什么算做完。

### 判据是一条分辨线

一句能判断的话，至少要能答出「成，还是没成」。

<!-- grid: two -->

**没有线**：「这个接口快一点」。从 800 毫秒降到 200 毫秒以内都算快，199 算，201 说不清算不算。区间里没有一条线，谁也说不清停在哪。

**有线**：「500 条数据下，这个接口单次响应不超过 200 毫秒」。200 毫秒是线，201 毫秒就是没成。不用问人，看数字就知道落在哪一边。

<!-- /grid -->

![图3-1 没有线的区间和有一条线的判据](images/fig3-1.svg)

图3-1 没有线的区间和有一条线的判据

还有两个常见的错位。

<!-- steps -->

「跑通了」说的是过程｜跑通的是脚本，群里要的是产出：表交出来没有，判断交出来没有

标准到验收那天才出现｜那天出现的不是标准，是谈判材料。标准要在动手之前立好

<!-- /steps -->

**「跑通了」说的是过程，群里要的是产出；标准要事先立好，事后出现的那叫谈判材料。**

## 怎么解

### 先攻击它，再写下来

验收标准一定要能验收、能判定真伪。

写下一句标准之后，先别往下走，先攻击它：什么情况下，这句话算不成立。

<!-- steps -->

什么情况下算没成｜答不上来，说明这句话里没有线

谁来看，看什么｜没有人能看的东西，等于没有标准

现在能不能当场验｜要等到下个月才知道的，换成今天就能验的

<!-- /steps -->

三问都答不上来，这句话就不是验收标准，是一句愿望。

这条思路在两个蓝本里都有。superpowers 的验证技能（skill）把它写成一条铁律：没有当场跑出来的证据，不许声称完成[^1]。humanlayer 的 grill me 走的是另一头，它不替你写标准，而是把设计树上的决定一个一个问出来，能查的自己去查，问的全是答案会改变做法的那些[^2]。

### 假标准现场检测

下面六句里，有四个词看上去很像标准。点一个，看它能不能判真伪。

(a) 优化一点

(b) 快一点

(c) 专业一点

(d) 完整一点

(e) 12 行里，哪些是口径不同，哪些是对方错误

(f) 500 条数据下，这个接口单次响应不超过 200 毫秒

前四个判不了，后两个能判。

（a）判不了。「优化」没有终点，比上次快 1% 也算优化了，交付的人永远拿不到一句「我完成了」。

（b）判不了。从多少快到多少没写。800 毫秒是快一点，200 毫秒也是快一点。

（c）判不了。「专业」没有可观测的量，判定权回到说话的人手里。

（d）判不了。「完整」没有清单，漏了哪一条算不完整，说不出来。

（e）能判。12 行可数，每一行要么标了口径不同，要么标了对方错误，漏一行当场看得出来。

（f）能判。条件是 500 条数据，线是 200 毫秒，201 毫秒就是没成。

<!-- note -->

这四个词有一个共同点：判定权回到了给标准的人手上。交付的人手里没有能判的东西，只能回头问一句「这样行吗」；给标准的人回一句「再优化一下」，于是再来一版。

<!-- /note -->

<!-- reveal: 为什么它总给你一个体面的中间版本 -->

第 1 篇说过，你没写进去的条件，它会按训练里最常见的样子填。模糊动词是最空的写法，于是它给你一个中间偏上、不冒进的版本：体面、完整，看不出毛病，也没有一处能被验。

<!-- /reveal -->

### 写不出来的时候，先去问这三个人

<!-- steps -->

问「这东西交出去之后，谁会拿它做什么」｜答案往往就是验收标准的原型。第 1 篇里 lina 那张跟踪表，组长要的是能直接念的结论，那条结论就是标准

问那个会因这份东西被耽误的人｜你自己没答案，不等于这件事没答案

问自己「哪一条能当场验」｜能数的行数、能跑的命令、能对的数字，先写这一条，剩下的再补

<!-- /steps -->

连「谁会拿它做什么」都答不上来，那你接的不是活，是一句转述。先把活要回来，再写标准。

## 为什么这么解

### 先说清两个词

规格（spec）是把「要做什么、为什么」写成一份能被人读、也能被判的文档。规格驱动（spec-driven）是把这份文档当成源头，代码是它的产物。

spec-kit 的方法论文档开头就把这件事说成一次权力反转：过去代码是真相，规格是脚手架，写完就丢；规格驱动把它倒过来，规格是主要产物，代码是它在某一种语言和框架里的表达[^3]。

<!-- bigquote -->

Specifications don't serve code—code serves specifications.
spec-kit 的方法论文档
<!-- /bigquote -->

### spec-kit 是什么

spec-kit 是 GitHub 出的一个开源工具包，给 AI 编程助手一套成型的流程、可复用的模板和有记录的产出[^4]。

装法三行[^5]：

```bash
uv tool install specify-cli
specify init my-project --integration copilot
cd my-project
```

装完之后，这些命令不是敲在终端里，而是在你的 AI 助手的对话里一次发一条，发完先看结果再发下一条[^6]：

```text
/speckit-constitution Create principles focused on code quality, testing, and maintainability.
/speckit-specify Build a photo organizer with albums grouped by date and a tile preview of each album.
/speckit-plan Use Vite with vanilla JavaScript. Keep images local and store metadata in SQLite.
/speckit-tasks
/speckit-implement
/speckit-converge
```

第一条每个项目只跑一次，把项目原则定下来；后面五条，每个功能重复一遍。

### 完整路径多出来的三道关卡

小功能走上面五条就够了。生产级的功能，quickstart 给了完整路径，多出来的三条全是质量关卡[^7]。

<!-- timeline -->

constitution｜一次把项目原则定下来，后面每一步都对着它检查｜钉死了：项目听谁的

specify｜把要做什么、为什么写成功标准，每条要可度量｜钉死了：交付长什么样

clarify｜把没定的挑出来问，答案写回规格｜钉死了：还有哪些没定

plan｜写技术选型、性能目标与约束，填不出就标待澄清｜钉死了：数是多少

checklist｜按清单逐条核规格写得够不够好｜钉死了：怎么算写完了

tasks｜按用户故事拆任务，每个故事能单独验｜钉死了：这一块怎么验

analyze｜把规格、计划、任务对一遍，找矛盾｜钉死了：三份文件有没有打架

implement｜读清单状态当闸门，有未勾项就停下来问｜钉死了：现在能不能开工

converge｜拿代码库对规格、计划、任务，补漏｜钉死了：是不是真做完了

<!-- /timeline -->

### 拆开看：验收标准在源码里长什么样

第一处，成功标准是必填段。规格模板里有一节 Success Criteria，标题后面标着必填，注释只有两句：必须可度量，必须与技术无关[^8]。

```md
- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
```

第二处，每条要求带编号，没定的直接写进句子里。模板给的示范是 FR-006：它没有替「用户认证」猜一个方案，而是把缺口写成标记[^9]。

```md
- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
```

标记不许乱留。写规格的命令里写着上限：最多三个，而且只留给那些范围影响大、有多种合理解释、又没有合理默认值的决定[^10]。

第三处，计划模板里每个数都挂着同一个出口[^11]。

```md
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]
```

填不出数就写待澄清。写不出标准，至少写得出来「这里还没定」。

第四处，澄清这一步，命令里明写着要在出计划之前跑完[^12]。它扫描的类目里有一条就叫完成信号：验收标准可不可测、有没有可度量的完成定义；另一条是模糊形容词，括号里点名了 robust 和 intuitive，理由是没有量化[^13]。

<!-- grid: two -->

**它会问的**：答案会改变架构、数据模型、任务拆法、测试设计、合规判断的那些问题。一次最多五个，每个都要求能用短选项或五个词以内答完[^14]。

**它不会问的**：已经有合理默认值的、纯风格偏好的、能靠翻代码查出来的。

<!-- /grid -->

第五处，清单。spec-kit 把这份清单叫做需求的单元测试，而且把边界写得很硬：它测的是要求写得好不好，不是实现对不对[^15]。

<!-- grid: two -->

**不算数的**：验证按钮点击正确、测试错误处理有效、确认接口返回 200。

**算数的**：每种卡片的视觉层级要求都定义了吗；「突出显示」有没有量化成具体的尺寸和位置；所有可交互元素的悬停状态要求一致吗。

<!-- /grid -->

打勾的语义也写死了：打了勾只表示这条要求的质量被复核通过，不表示实现做完了[^16]。

第六处，实现那一步把清单状态当闸门读。只要还有没勾的项，它就停下来问一句要不要继续[^17]。

### 同一个仓库里的一处矛盾

写成功标准的指南把「API 响应时间低于 200 毫秒」列为反面例子，理由是太技术化，应该改成「用户立刻看到结果」[^18]。可是计划模板的 Constraints 字段，模板给的范例恰恰是 200 毫秒 p95[^11]。

同一个仓库，一个文件把它当反面教材，另一个文件把它当范例。

我的读法是分层：规格层写给业务看，说人话；计划层写给工程看，写数字。两层各自能判真假，缺了哪一层，另一层都补不回来。

### 对照：superpowers 的那一条

spec-kit 用一整套流程把标准钉住，superpowers 用一条铁律。

<!-- bigquote -->

NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE
superpowers 的验证技能
<!-- /bigquote -->

它把声称完成之前的动作写成五步：先问哪条命令能证明这件事，跑完整条命令，读全量输出和退出码，确认输出支持这个结论，最后才开口[^1]。

常见失败表的最后一行最该抄：要求被满足，要逐行对清单，光测试通过不够[^19]。

**测试全绿不等于要求被满足。**

### 三个蓝本守的是同一条线的三段

<!-- steps -->

写的时候｜标准要能被攻击：什么情况算没成、谁来看、现在能不能验

写在哪｜写进规格文件，带编号，可度量，缺口标出来而不是猜

用的时候｜实现之前要有一道闸：清单没勾完就停下来问人[^17]

<!-- /steps -->

## 你的最小版本

**实验 3-1 ★★** 让它产出一份验收标准。40 分钟，产出是一份能判真假的验收标准。

<!-- steps -->

挑一件这周真要交的东西｜日常的，别挑项目

让它装一个｜在 harness 里直接说：装 superpowers 的 brainstorm，或者装 spec-kit

让它先问你｜答不上来就写「不知道」

把验收标准写成一句能判真假的话｜条件、线、证据，三样都在

拿给不知道背景的人看｜只给它标准和你的产出，不给解释，问它成没成

<!-- /steps -->

装技能不用自己敲命令。在 harness 的对话里说一句就行：

> 帮我装 superpowers 的 brainstorming 技能。

它自己会找到那个公开仓库、装进你的技能目录、告诉你装好了没有。你要做的只是确认它装的是你要的那个。

第一条路，superpowers 的 brainstorm。它开头的自述就把话说死了：你建的东西是你以为对方想要的，而这个以为通常比感觉上要薄；动手之前要先摆方案、写设计、等批准[^20]。

第二条路，spec-kit。同样在对话里说一句「帮我装 spec-kit」，装完只走前两步：在对话里发 `/speckit-specify`，把你要做的事用大白话说一遍；接着发 `/speckit-clarify`，它会把没定的挑出来问你，答案写回规格文件。

这两条路都不需要你知道它的包名、装在哪、怎么初始化。你只要能说清「我要装什么」。

不装任何东西也能做。自己问那三句：什么情况下算没成、谁来看、看什么、现在能不能当场验。答得上来的部分，写成一句带条件和线的话。

第五步是关键。它要你解释，就是标准还缺东西。

## 自检清单

- [ ] 我能说出「做好」和验收标准差在哪
- [ ] 我手上这个要求里，我能指出哪一条是分辨线
- [ ] 我写的标准里没有「优化一点」「快一点」「专业一点」「完整一点」这类词
- [ ] 我知道标准要写在动手之前，事后出现的那叫谈判材料
- [ ] 我能对一句标准做攻击：什么情况算没成、谁来看、现在能不能验
- [ ] 我知道写不出标准的时候该去问谁

## 思考题

1. ★★ 你上周交的那份东西，拿「什么情况下算没成」去问，哪一句最先答不上来
2. ★★ 你手上有一句写不出验收标准的要求，写出三句你能直接拿去问人的问题
3. ★★★ 标准写死了，会不会有人只挑省力的那部分做

[^1]: `obra/superpowers@22f0b46 · skills/verification-before-completion/SKILL.md:10-38`

[^2]: `humanlayer/humanlayer@08f6748 · .claude/skills/grill-me/SKILL.md:5-9`

[^3]: `github/spec-kit@be0c8d6 · spec-driven.md:3-11`

[^4]: `github/spec-kit@be0c8d6 · README.md:21-23`

[^5]: `github/spec-kit@be0c8d6 · README.md:76-83`

[^6]: `github/spec-kit@be0c8d6 · README.md:105-119`

[^7]: `github/spec-kit@be0c8d6 · docs/quickstart.md:42-52`

[^8]: `github/spec-kit@be0c8d6 · templates/spec-template.md:106-118`

[^9]: `github/spec-kit@be0c8d6 · templates/spec-template.md:88-99`

[^10]: `github/spec-kit@be0c8d6 · templates/commands/specify.md:303-306`

[^11]: `github/spec-kit@be0c8d6 · templates/plan-template.md:33-37`

[^12]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:56-60`

[^13]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:117-127`

[^14]: `github/spec-kit@be0c8d6 · templates/commands/clarify.md:129-135`

[^15]: `github/spec-kit@be0c8d6 · templates/commands/checklist.md:9-37`

[^16]: `github/spec-kit@be0c8d6 · templates/checklist-template.md:8-9`

[^17]: `github/spec-kit@be0c8d6 · templates/commands/implement.md:79-84`

[^18]: `github/spec-kit@be0c8d6 · templates/commands/specify.md:322-343`

[^19]: `obra/superpowers@22f0b46 · skills/verification-before-completion/SKILL.md:38-48`

[^20]: `obra/superpowers@22f0b46 · skills/brainstorming/SKILL.md:1-33`
