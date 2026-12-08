---
kind: chapter
order: 15
part: 第4部 工具
title: 造一个：给 harness 加自己的工具
author: Boyee
lead: 前两篇讲接一个和改一个。这一篇讲造一个，五样东西里最难写的是失败那一样。
takeaway: 读完你会带走：一个工具的五样东西，一张能直接填的工具身份证，三次故意失败的实验，和一条不用 harness 也能做完的路。
---

lina 每天收盘后要做一件事：把行情导出的表里那列北向资金从万元换成亿元，留两位小数，再贴回跟踪表。

三行操作。选列，除一万，改格式。她手快，两分钟。

后来她把这三行写成了脚本，三十行，跑了三个月。

第四个月的第一周，导出那边把单位从万元悄悄换成了元，表头一个字没改。脚本照旧除以一万。

整列数字大了四个数量级，看着还是数字。

她带着那张表进了晨会，照着第一行念了一遍。

没有人报错。脚本正常退出，退出码是 0。

<!-- timeline -->

第一版｜三行手敲，两分钟，偶尔漏一行｜钉死了：这件事天天要做

第二版｜三十行脚本，跑通了，两分钟省下来｜钉死了：手可以离开键盘

第三版｜单位换了，脚本不知道，照旧除｜钉死了：它错的时候和对的时候一模一样

<!-- /timeline -->

## 卡点

她卡住的不是不会写脚本。

是不知道为什么错了没人发现。

手敲的时候，人会瞟一眼。这个数比上周大还是小，心里有个数。脚本不看，它只是忠实执行。

<!-- grid: two -->

**能算对**：这是底线。三十行代码就够，找个会写 Python 的实习生，一个下午的事。

**算不对的时候看得出来**：这一条要你自己定义。什么算不对，在哪一步停下来，停下来的时候说什么。

<!-- /grid -->

第二条比第一条贵，而且没人教你。

这一篇想说的事情只有一句。

**工具的价值不在它能做什么，在它做不了的时候说不说得清。**

一个工具是五样东西。第 14 篇整篇讲第二样，这一篇讲其余四样，最重的是第五样。

<!-- steps -->

名字｜模型看到的第一行。用领域里的词，别用缩写

什么时候用｜一句话。第 14 篇整篇在讲这句

参数｜进来的东西已经被检查过一遍，你不该在函数里再怀疑它的类型

返回｜一个值，不是一个句子。模型看见的文字由渲染那一步单独生成

失败｜不是「报错」两个字，是几种能被认出来的情况，各带一个名字

<!-- /steps -->

![图15-1 一个工具从注册到被调用的链路](images/fig15-1.svg)

图15-1 一个工具从注册到被调用的链路

左边是你在写工具时定下的五样东西。中间是注册表把它投影成模型看得见的三样：名字、描述、参数结构。右边是调用发生时的流水：参数进来先校验，执行，得到一个值，渲染成模型读的文字。

下面那条虚线是另一条路。执行里抛出来的东西被收成一次失败，模型看见的也是一段文字，只是前面标着失败。

两条路在「模型看见」这里合流。这是失败也要设计的原因：它不是异常情况，它是你交付物的一半。

<!-- note -->

模型看不见你返回的那个值本身，它看见的是渲染出来的文字。值是给程序用的，文字是给模型用的。分开这两样，同一个结果才能既被下一步的代码读，也被模型读懂。

<!-- /note -->

## 蓝本怎么解

主蓝本还是 DeepSeek Harness（DSH）。

先看最小的一个工具长什么样。DSH 的教程里有一个 greet，二十来行，注册完模型就能调。[^1]

```ts
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'greet-tool'
export const inject = ['tools']

export function apply(ctx: Context) {
  ctx.tools.register(defineTool({
    name: 'greet',
    description: 'Greet someone by name.',
    parameters: {
      name: { type: 'string', required: true, description: 'The name to greet' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      return `Hello, ${args.name}`
    },
  }))
}
```

教程末尾把分工写死了一句话：defineTool 从 parameters 推导并校验 args，execute 返回 output.schema 声明的值，output.render 把这个值变成模型看见的内容。[^2]

一个工具正文只做三件事：拿到校验过的参数，算出一个值，交出去。剩下的事注册表管。

**注册本身就是有副作用的。** 注册一个工具就足以让它对模型可见，宿主会把它直接声明给模型。[^3] 注册完，它的 schema 会流进系统提示词的组装过程；把承载它的插件（plugin）释放掉，工具跟着注销。[^4]

**参数那一关只挡住了形式。** schema 会校验类型、必填键、字面量约束和嵌套值。[^5] 校验不过的输入不会进到你的函数里，它变成一次普通的错误结果。[^6] 有几样 schema 表达不了：这个字符串不能是空的，这个数必须大于零，这两个字段不能同时给。这几样要你自己查，查出来抛一个专门的参数错误。[^5]

到这里都还顺。卡人的是第五样。

**抛出去的东西，决定了这次失败有多有用。**

<!-- compare: 抛一个普通错误 | 抛一个带名字的错误 -->

`throw new Error('出错了')`

结果里只剩这段文字。重试策略不知道该不该重试，界面不知道该不该弹窗，统计分不出是哪一类问题。

<!-- side -->
`throw new FsError('...', 'FS_STALE_VERSION')`

结果里保住 error.name 和 error.code。同一个 code，在三个地方用同一套判断。

<!-- /compare -->

DSH 的规矩是：每一种预期中的失败，从工具体里抛出去的时候，都抛一个 HarnessError 的子类，带一个稳定的 code。[^7] 注册表会用这个 name 和 code 给结果分类。其它任何抛出来的值，都只留下一段文字，重试策略、界面和分析都没法按它分流。[^8]

<!-- chain -->

抛出带 code 的错误｜注册表捕获｜收敛成一次失败｜保住 name 和 code｜模型与策略都能按它分支

<!-- /chain -->

**反过来，不是所有不顺利都该算失败。** 这是这一篇里我最想让你记住的技术细节。

DSH 的 bash 工具在那段渲染代码的注释里写得毫不含糊：非零退出是报告出来，不是错误，模型自己决定怎么反应；只有起进程失败、被取消这种基础设施问题，才作为失败返回。[^9]

<!-- banner -->

Non-zero exits are reported, not errored.
退出码不是零，是报告给你看，不当成失败。

<!-- /banner -->

这句话背后的判断是：什么算失败，由工具作者定。同一个非零退出，你可以写成一次失败，也可以写成一条信息。你定了哪一种，模型就按哪一种反应。

lina 那个脚本的毛病正好在这条线的另一边。它把「单位不对」写成了成功：数字除完了，退出码 0。失败在她的代码里根本不成立。

**失败还要给一条路。** DSH 写文件的工具有一条硬规矩：没读过的文件不许直接改。这条检查失败的时候，工具没有把操作系统的原始错误原样抛出去，而是换了一句话，同时把原错误挂在 cause 上，错误码一个字不改。[^10]

<!-- bigquote -->

file has not been read — read the file, then retry
DSH 写文件工具在文件没被读过时给模型的原文[^10]

<!-- /bigquote -->

第 14 篇说过「失败时给模型一条路」要写进描述。那是事前。这一条写在工具里，是事中。事前的说明告诉模型什么时候该用它，事中的失败告诉模型用坏了怎么办。

**声明出来的边界，不等于生效的边界。** DSH 的工具定义里能写 timeoutMs，README 明说它只作声明，注册表绝不会因此掐断调用；要真生效，得在外面挂一层超时策略。[^11]

<!-- note -->

写进定义的东西分两半：一半给模型看，一半给注册表用。分不清这两半，就会以为写上了等于管住了。

<!-- /note -->

**加工具不是免费的。** 每次请求的固定成本，跟可见定义的数量成正比。[^12] 注册、注销或者收紧作用域，都可能让前缀缓存从第一个变化的 schema token 起失效，下一次请求全部重算。[^13]

<!-- reveal: 多一个工具，到底多付了什么 -->

每多一个可见定义，每一次请求就多带一份名字、描述和参数结构。三样都不长，加起来是固定成本，跟你这一轮问什么无关。

注册或注销还会改前缀。缓存从第一个变化的 token 起失效，后面全重算。

所以工具的数量是一件要算账的事。它换来的必须是「模型每次都能用对」，不是「我觉得这样更整齐」。

<!-- /reveal -->

**别家怎么做。** spec-kit 那个 MCP 服务器里的列产物工具，做了一件值得抄的小事：给自己的返回画了一条线，一兆字节。超了就返回一个错误，错误里带着上限、你这次要了多少，以及一个 retryable 标记。[^14][^15]

它的描述里还写清了下一次怎么接着要：truncated 为真的时候，把 next_cursor 原样传回 cursor。[^16]

输入那一头更硬：参数模型上写着 extra="forbid"，多传一个字段直接拒。[^17]

两边看着像两件事，其实是一件事：契约要写在工具里，不能写在文档里。文档里的人不看，工具里的模型一定看。

## 落到你的仓库

不用先写代码。先填一张表。填不满的那一栏，就是你还没想清楚的那件事。

<!-- numbers -->

名字｜1 个｜模型看到的第一行，用领域词

参数｜3 个以内｜超过三个，先问自己是不是塞了两件事

失败｜至少 3 条｜每条都要能说出哪一行、什么值、下一步看什么

<!-- /numbers -->

```md
# 工具：units_to_yi

名字：units_to_yi
什么时候用：当一张行情表的一列是万元、而你要按亿元汇报时
参数：
  src     输入 CSV 的路径
  dst     输出 CSV 的路径
  column  要换的那一列，只接受一个列名
返回：
  换了几行、缺值几行、输出文件的路径
失败：
  NO_SUCH_COLUMN    表里没有这一列 —— 报出现有的列名
  NOT_A_NUMBER      某一行不是数字 —— 报第几行、原值是什么
  SUSPICIOUS_SCALE  换成亿元之后超出合理范围 —— 停下来，先确认单位
```

第三条失败，就是 lina 缺的那一条。

她那张表正常的时候，最大的一行是一万二，换成亿元是 1.2。单位一换，同一行变成一亿二，除以一万是 12000，一个看着完全正常的四位数。脚本没法只凭一个数判断对错，但它有办法判断「同一列换成亿元之后不该出现 12000」。

**这条规则的形状比它的内容更值得抄**：给一个输入划一个合理范围，出了范围就停下来，别猜。

**没有 harness 时的替代做法。** 工具不一定非得注册进某个宿主。一段脚本加一份说明书，就是同一个工具。

```python
# tools/units_to_yi.py —— 读表、查范围、换单位、写回
import csv, sys

MAX_YI = 2000  # 这一列换成亿元之后的合理上限，和工具身份证里一致
src, dst, col = sys.argv[1], sys.argv[2], sys.argv[3]
rows = list(csv.DictReader(open(src, encoding="utf-8")))
if not rows or col not in rows[0]:
    have = ", ".join(rows[0]) if rows else "空表"
    sys.exit("NO_SUCH_COLUMN: 没有 %s，现有列：%s" % (col, have))

out, skipped = [], 0
for i, row in enumerate(rows, start=2):
    raw = row[col].strip()
    if raw in ("", "-"):
        skipped += 1
        continue
    try:
        yi = float(raw) / 10000
    except ValueError:
        sys.exit("NOT_A_NUMBER: 第 %d 行是 %s" % (i, raw))
    if abs(yi) > MAX_YI:
        sys.exit("SUSPICIOUS_SCALE: 第 %d 行换成亿元是 %.2f" % (i, yi))
    row[col] = "%.2f" % yi
    out.append(row)

with open(dst, "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(out)
print("%d 行换好了，%d 行缺值跳过" % (len(out), skipped))
```

然后在 AGENTS.md 里写三行，让助手照这条路走。

```md
## 换单位（万元换亿元）
- 要把一列万元换成亿元，跑 `python tools/units_to_yi.py 输入.csv 输出.csv 列名`，不要自己算。
- 它退出码不是 0 时，把它打出来的那一行原样贴给我，不要重试，也不要猜。
```

这条替代做法省掉的是注册那一段，和宿主顺手替你做的参数校验。换来的是同一套失败契约：脚本自己检查，不过就非零退出，把原因写到标准错误。助手看到的不是「没有这个工具」，是一次带原因的失败。

> **反例**：把一个功能拆成五个工具。lina 一开始想把换单位拆成五个：读表、找列、判断单位、换算、写回。五个工具，模型要连调五次。中间任何一次参数传错，后面四次都白跑；而且每多一个定义，每次请求就多带一份 schema，注册一次还会让前缀缓存从第一个变化的地方失效。拆的粒度是「一件事」，不是「一步操作」。一件事的全程在一个工具里收口，失败也在里面收口。模型只需要知道一件事从哪儿开始，坏了长什么样。

第 4 部到这里收尾：接一个、改一个、造一个。下一篇进第 5 部，从「动手之前先问什么」讲起。

## 你的最小版本

**实验 15-1 ★★** 40 分钟。产出是一张填满的工具身份证，加三次故意失败。

<!-- steps -->

挑一个你每周至少做三遍的三行动作｜把现在的手工步骤逐条写下来，包括你每次会瞟一眼的那个地方

填五栏｜失败那栏先写三条，其中一条必须是「输入看着正常其实不对」

写最小实现｜先只写通成功那条路，二十到四十行够了

故意喂三个坏输入｜少一列、某行是文字、数量级不对。看它报什么，报的话里有没有行号

把失败原文贴给模型｜问它下一步该干什么。它要是开始猜，说明你的失败信息还缺一条路

记三个数｜成功一次几秒；三个坏输入里它一眼认出几个；模型第一次调用时参数传对了几次

<!-- /steps -->

**替代做法（没有 harness，25 分钟）**。只做第 1、2、3、4、6 步，工具就是上面那段脚本加三行说明。第五步照样做：把脚本打出来的那行贴给助手，看它认不认得出这是哪一种失败。

**只读部分（10 分钟）**。下面六句话，判断对错。答案在后面。

(a) 参数在进入工具的函数体之前已经按 schema 校验过，所以函数里一行检查都不用写。

(b) 工具抛一个普通错误，和抛一个带 code 的错误，进到结果里是一样的。

(c) 命令的退出码不是零，这次工具调用就算失败。

(d) 工具定义里写了 timeoutMs，注册表到点就会掐断这次调用。

(e) 工具一注册，它的参数结构就进了提示词，每次请求都要带上这一段。

(f) 一个功能拆成五个工具，模型更容易挑对，而且不会增加每次请求的成本。

答案是（d）、（e）对，（a）、（b）、（c）、（f）错。

（a）错。类型、必填、字面量约束和嵌套值会被校验；非空字符串、正数、两个字段之间的关系，schema 表达不了，得你在函数里查，查出来抛专门的参数错误。

（b）错。只有带稳定 code 的错误会把 name 和 code 留在结果里，普通错误只剩一段文字，重试策略、界面和分析都没法按它分流。

（c）错。bash 工具把非零退出报告出来，不当成失败，模型自己决定怎么反应；只有起进程失败和取消这类基础设施问题才算失败。

（d）对。timeoutMs 只作声明，注册表不会强制执行，要生效得在外面挂一层超时策略。

（e）对。注册即可见，每次请求的固定成本跟可见定义的数量成正比。

（f）错。每多一个定义就多带一份 schema，注册还会让前缀缓存从第一个变化的地方失效。拆细的账记在你这边，不在模型那边。

## 自检清单

- [ ] 我能说出手上这个工具的五样东西，一样不缺
- [ ] 我的工具在「输入看着正常其实不对」的时候会停下来
- [ ] 我的失败信息里带着行号或者原值，不只是「出错了」
- [ ] 我知道我抛的错误有没有名字，宿主能不能按它分流
- [ ] 我分得清哪些不顺利该报成值，哪些该报成失败
- [ ] 我知道多加一个工具要付的固定成本是什么
- [ ] 我有一条不用 harness 也能做完的路

## 思考题

1. ★★ 你每天手做三遍的那个动作，如果它错了一次而你以为对了，代价是什么？
2. ★★ 你的工具里哪一条失败现在还只是「出错了」四个字？把它改成一个能说出「哪一行」的句子。
3. ★★★ 一个工具拆成五个，省下的是谁的时间，多付的是谁的账？

[^1]: `deepseek-ai/deepseek-harness@da0d984 · docs/user/develop/basic/tool.zh.md:11-34`

[^2]: `deepseek-ai/deepseek-harness@da0d984 · docs/user/develop/basic/tool.zh.md:36-36`

[^3]: `deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:30-30`

[^4]: `deepseek-ai/deepseek-harness@da0d984 · docs/cookbook/adding-a-tool.zh.md:39-39`

[^5]: `deepseek-ai/deepseek-harness@da0d984 · docs/cookbook/adding-a-tool.zh.md:43-43`

[^6]: `deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:35-35`

[^7]: `deepseek-ai/deepseek-harness@da0d984 · docs/cookbook/adding-a-tool.zh.md:47-47`

[^8]: `deepseek-ai/deepseek-harness@da0d984 · .agents/skills/dsh-error-handling/SKILL.md:20-20`

[^9]: `deepseek-ai/deepseek-harness@da0d984 · packages/shell/tool-bash/src/render.ts:18-22`

[^10]: `deepseek-ai/deepseek-harness@da0d984 · packages/fs/tool-fs/src/error.ts:29-42`

[^11]: `deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:211-211`

[^12]: `deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:181-181`

[^13]: `deepseek-ai/deepseek-harness@da0d984 · packages/core/tools/README.zh.md:185-185`

[^14]: `github/spec-kit@be0c8d6 · src/specify_cli/artifacts/mcp_list.py:243-252`

[^15]: `github/spec-kit@be0c8d6 · src/specify_cli/artifacts/mcp_list.py:227-241`

[^16]: `github/spec-kit@be0c8d6 · src/specify_cli/artifacts/mcp_list.py:35-38`

[^17]: `github/spec-kit@be0c8d6 · src/specify_cli/artifacts/mcp_list.py:55-62`
