> From: https://chatgpt.com/c/6b10aa5c-18b0-83ee-8a47-ca9d8450dc93

# you asked

message time: 2026-12-03 07:32:46

根据[`grilling` Skill](https://github.com/Kumoi-S/myStack/blob/main/working/mine/1_source/grilling/SKILL.md)
，我们一节一节审阅演讲稿和对应的ppt（有多份）
[演讲稿 Markdown 续写版](https://github.com/Kumoi-S/agent-guide/blob/main/docs/演讲稿-2026-12-02-续写.md)

---

# chatgpt response

我会先读取 `grilling` 的具体审阅规则，再梳理演讲稿的章节和仓库中对应的 PPT 版本。我们从第一节开始，逐节对照、质询和确认，不一次性改完整篇。

已经读取了你的 [`grilling` Skill](https://github.com/Kumoi-S/myStack/blob/main/working/mine/1_source/grilling/SKILL.md)、[演讲稿续写版](https://github.com/Kumoi-S/agent-guide/blob/main/docs/%E6%BC%94%E8%AE%B2%E7%A8%BF-2026-12-02-%E7%BB%AD%E5%86%99.md)，以及仓库中的演讲大纲、听众画像和各版幻灯片。

接下来严格按照 grilling 的方式进行：

- 以 Markdown 演讲稿的 P1–P17 为审阅顺序，而不是以某份 PPT 的页码为准。
- 每节同时审阅叙述逻辑、听众心理、知识准确性、口语表达和 PPT 配合。
- 我负责查找事实、指出问题，并提供推荐答案；你负责做决定。
- 每轮只提出当前能够确定的问题，尚有前置决策的问题留到下一轮。
- 达成共识后再确定修改内容，不擅自修改仓库。

## 一、目前的 PPT 版本

我在仓库里找到了五份 HTML 幻灯片。

| 版本 | 页数 | 定位 |
|--------|--------|--------|
| [12-01 原版](https://github.com/Kumoi-S/agent-guide/blob/main/docs/%E6%BC%94%E8%AE%B2%E7%A8%BF-2026-12-01.html) | 10 | 早期版本 |
| [12-01 企业汇报风](https://github.com/Kumoi-S/agent-guide/blob/main/docs/%E6%BC%94%E8%AE%B2%E7%A8%BF-2026-12-01-%E4%BC%81%E4%B8%9A%E6%B1%87%E6%8A%A5%E9%A3%8E.html) | 11 | 早期设计变体 |
| [12-02 版](https://github.com/Kumoi-S/agent-guide/blob/main/docs/%E6%BC%94%E8%AE%B2%E7%A8%BF-2026-12-02.html) | 21 | 完整演示稿 |
| [17 页版](https://github.com/Kumoi-S/agent-guide/blob/main/slide/17%E9%A1%B5%E7%89%88/index.html) | 17 | 与当前讲稿逐页对应 |
| [19 页版](https://github.com/Kumoi-S/agent-guide/blob/main/slide/19%E9%A1%B5%E7%89%88/index.html) | 19 | 企业汇报式完整演示稿 |

暂时以 17 页版作为内容对应的基准，同时参考其他版本的表达和设计，不提前决定最终采用哪一份。

---

# P1 · 封面：利用 Agent 提升生产力

审阅进度  1 / 17

## 1. 当前演讲稿

大家好，今天和大家分享一下，利用 Agent 提升生产力的一些知识和技巧。

大家应该都是在 22 年底到 23 年初开始接触 ChatGPT 的吧？那时候大家基本上都是用网页端，或者手机端的 AI，一问一答地使用，哪怕后面接近cherry studio, openWebUI，也就是加个系统提示词。这个使用习惯对绝大多数人来说其应该维持了相当长一段时间。

直到最近这大半年，随着 Claude Code、Codex、WorkBuddy、DeepSeek Harness 这些工具逐渐推广，大家开始更多地关注桌面端的 Agent 工具，也就是现在所谓的 Harness。

那这次分享主要就是面向已经比较熟悉网页端 AI、但刚刚开始接触桌面端 Harness 的同事，带大家了解一下这些工具的基本组成和常用技巧，以及怎么把它们接入到自己的工作流里。

我觉得大家最疑惑的，应该是这两个问题。

第一个，桌面端的AI跟网页端相比，多了什么功能？有什么用？

第二个就是，我们怎么利用这些功能，提高效率、保证质量？

今天我们就围绕这两个问题展开。

## 2. 这一节的叙述逻辑

**唤起共同经历**

网页 AI、手机 AI、一问一答

**引入新的使用环境**

Claude Code、Codex、DSH 等

**建立听众的学习动机**

我已经会用 AI，为什么还要学这些？

**有什么用？**

认识工具与环境

**怎么用好？**

效率与交付质量

这个叙述顺序是成立的。尤其是最后提出的两个问题，能够自然地贯穿整场演讲，不需要推翻重来。

但我认为目前开场存在一个潜在的问题：**你用了相当多的话介绍 AI 工具的演变，却还没有充分建立听众为什么有必要改变原有使用方式的动机。**

## 3. 对应的 PPT

以下是从 HTML 源码读取到的页面内容与结构示意，并非实际渲染截图。

**17 页版 · P1**

内部实践分享

# Agent 使用

## 从入门到进阶

从网页 AI 到桌面 Harness，把一句话变成可执行、可检查的交付。

---

01　Harness 还能多给我什么？

02　哪些做法会影响交付？

WORK ORDER / 017

**把项目周报整理成进度简报**

---

材料　原始周报 · 上周版本

工具　本地目录 · 浏览器

交付　给负责人

验收　待确认项 · 来源

**可检查**

这一版把标题、核心两问和任务交接单放在同一页，与讲稿最容易对应。但封面同时出现较多尚未解释的概念。

**19 页版 · P1–P2**

内部实践分享

### Agent 使用

#### 从入门到进阶

一次关于委托、上下文与交付的实践分享

封面

**今天，沿着一次委托走完**

问题一：多给了什么？

问题二：哪些做法决定交付？

核心两问与路线图

封面更简洁，但第二页提前介绍了整场演讲路线，当前讲稿没有专门讲解这张路线图。

**12-02 版 · P1–P3**

**Agent 使用**

从入门到进阶

利用 Agent 提升生产力

封面

**从网页对话到工作台**

使用方式演变

**今天回答两个问题**

01　多了什么？

02　怎么用好？

核心两问

与讲稿的叙述顺序最贴合，视觉节奏也更丰富。但开头与组件导览原计划总共只有 3 分钟，开场拆成三页是否值得，需要考虑。

两个 12-01 版本也采用了将历史演变和核心问题拆页的方式，其中企业汇报风版本还增加了章节过渡页。

---

## 4. Grilling · 第一轮

先确定开场的内容意图。措辞修改和最终 PPT 编排放到下一轮。

❓ **Q1 — 这场分享究竟是教大家使用工具，还是教大家与 Agent 协作？**

当前讲稿说的是「基本组成和常用技巧，以及怎么把它们接入到自己的工作流里」。

但后面的 Prompt、Skill、Context、返工、验收等内容，其实已经超出了单纯的工具使用教学。

这两种定位会影响听众对整场演讲的预期。

➡️ **推荐答案：以 Agent 使用方法为主，以 DSH、Codex 等工具作为具体载体。** 不把这次分享变成软件功能培训，而是让听众学到能够迁移到不同 Harness 的使用经验。

---

❓ **Q2 — 回顾 ChatGPT 使用历史，有没有必要讲具体年份和产品？**

你的原文中提到 2022 年底、2023 年初，以及 Cherry Studio、OpenWebUI。

我能理解你的意图：先承认大家已经具有相当长时间的 AI 使用经验，再引出新的使用阶段，而不是从零科普 AI。

但「大家应该都是」「也就是加个系统提示词」容易把不同听众的实际经历说得过于绝对，也可能让熟悉这些工具的听众纠结于功能细节。

➡️ **推荐答案：保留这段历史回顾和具体产品，但把它作为共同使用习惯的描述，而不是严格的产品发展史。** 重点落在过去我们习惯通过对话获取结果，现在开始让 Agent 在工作环境中完成任务。

---

❓ **Q3 — 是否要在开场避免把桌面 Agent 工具和 Harness 直接画等号？**

原文：

> 桌面端的 Agent 工具，也就是现在所谓的 Harness。

这句话虽然容易理解，但会给后面的 P2、P3、P14 留下概念上的矛盾。Harness 并不专属于桌面端，网页端 Agent 同样需要相应的运行框架。

你真正想讨论的区别，是工作环境的开放程度、可定制性，以及 Agent 能访问和操作的资源。

➡️ **推荐答案：开场仍然使用「桌面端 Harness」这个称呼，但不把 Harness 定义为桌面端 Agent 工具。** 更完整的概念解释留到 P3 和 P14。

---

❓ **Q4 — 第二个核心问题是否应该继续使用「提高效率、保证质量」？**

几个版本实际上有两种不同的表达。

| 当前讲稿 | 部分 PPT |
|--------|--------|
| 怎么利用这些功能，提高效率、保证质量？ | 哪些做法会影响最后交回来的东西？ |

前者更符合普通听众参加分享的直接动机；后者更符合后续实验和内容安排，但作为开场问题略显抽象。

➡️ **推荐答案：以当前讲稿的「提高效率、保证质量」为主。** 后续再通过具体的委托、上下文组织、工具执行和验收来回答它，而不是在开场就把问题限制在交付物上。

---

❓ **Q5 — 「从入门到进阶」是否仍然适合作为演讲标题？**

当前所有主要 PPT 都使用这个标题，但 P17 又明确说：

> 今天我们基本还在第一阶段，这也是为什么这次叫入门。

两者存在一定的预期冲突。

➡️ **推荐答案：保留「Agent 使用：从入门到进阶」作为标题，「利用 Agent 提升生产力」作为副标题。** 本次重点讲入门阶段真正有用的方法，结尾展示后续的进阶学习路径，而不是承诺在 45 分钟内讲完进阶内容。

---

你可以直接回复 **Q1–Q5 全部同意**，也可以针对其中任何一项提出反对意见，或者补充你原本的考虑。

下一轮我们再确定 P1 的具体口语表达、开场时长、PPT 应该拆成几页，以及封面应该放什么内容。P1 审阅完毕后才进入 P2。

---

# you asked

message time: 2026-12-03 07:43:39

1 基本知识和常用技巧，这么改就差不多了
2 就是口语 这不重要
3 这是好问题 但这个演讲不涉及云端harness，所以宽泛一点也没啥，网页agent模式的确有这些缺陷。表述准确点即可
4 按前者 部分ppt那是属于看错材料了 老材料还没改 后面会改
5 没有副标题  就是agent使用入门，没有进阶了

---

# chatgpt response

明白。之前部分 PPT 的叙述方向属于旧材料，不应该反过来约束新版讲稿。后续以你的讲稿和最新决定为准。

## P1 · 已确定的修改

| 项目 | 决定 |
|--------|--------|
| 演讲标题 | Agent 使用入门 |
| 副标题 | 无 |
| 内容定位 | 基本知识和常用技巧 |
| 历史回顾 | 保留原有口语表达 |
| Harness 概念 | 表述准确即可，不展开云端 Harness |
| 核心问题一 | 多了什么功能？有什么用？ |
| 核心问题二 | 怎么利用这些功能，提高效率、保证质量？ |

## P1 · 修改后的演讲稿

尽量保留你的原有表达，只做必要修改，不额外润色。

> **Document**
> 
> ### P1 · 封面：Agent 使用入门
> 
> 大家好，今天和大家分享一下，利用 Agent 提升生产力的一些基本知识和常用技巧。
> 
> 大家应该都是在 22 年底到 23 年初开始接触 ChatGPT 的吧？那时候大家基本上都是用网页端，或者手机端的 AI，一问一答地使用，哪怕后面接触了 Cherry Studio、OpenWebUI，也就是加个系统提示词。这个使用习惯对绝大多数人来说应该维持了相当长一段时间。
> 
> 直到最近这大半年，随着 Claude Code、Codex、WorkBuddy、DeepSeek Harness 这些工具逐渐推广，大家开始更多地关注桌面端的 Agent 工具，也就是我们今天要讲的桌面端 Harness。
> 
> 那这次分享主要就是面向已经比较熟悉网页端 AI、但刚刚开始接触桌面端 Harness 的同事，带大家了解一下这些工具的基本组成和常用技巧，以及怎么把它们接入到自己的工作流里。
> 
> 我觉得大家最疑惑的，应该是这两个问题。
> 
> 第一个，桌面端的 AI 跟网页端相比，多了什么功能？有什么用？
> 
> 第二个就是，我们怎么利用这些功能，提高效率、保证质量？
> 
> 今天我们就围绕这两个问题展开。

## P1 · 第二轮 Grilling

❓ **Q6 — 封面是否只承担封面的作用？**

内部实践分享

# Agent 使用入门

A · 简洁封面

## Agent 使用入门

---

01　多了什么功能？有什么用？

02　怎么提高效率、保证质量？

B · 封面兼核心问题

➡️ 推荐 A。封面只放标题和必要信息，两个核心问题可以在讲到的时候单独展示。不需要在封面上提前引入任务交接单、工作流、Context 等概念。

---

❓ **Q7 — 是否需要给历史回顾单独做一张 PPT？**

12-02 版有一张从网页对话到工作台的演变图。但实际上你这段话只是为了唤起听众的共同经历，并不是要讲 AI 产品发展史。

➡️ 推荐不单独做。口头讲述即可，等提出两个核心问题时再翻页。

---

❓ **Q8 — 两个核心问题是否值得单独占一页？**

## 今天主要解决两个问题

---

# 01

## 多了什么功能？

有什么用？

---

# 02

## 怎么利用这些功能？

提高效率、保证质量。

内容布局示意，暂不确定视觉风格。

➡️ 推荐单独占一页。这两个问题是整场演讲的主线，后面从 Harness 基本组件转向 Prompt Engineering 时，还可以再次呼应第二个问题。

这样 P1 讲稿实际对应两张幻灯片：封面、核心两问。

目前尚未修改仓库文件。

---

# you asked

message time: 2026-12-03 07:58:55

6 a
7 不单独做，但是会和两个问题挤在一起，先出现在中间，再挤到上面。我计划做一个简单的
8 和上面共享，并且答案也直接塞在这一页。第二问其实没有正面回答，其实缺一句引导，这其实是个挺宏大的命题，我们今天就从prompt context harness逐步了解...

---

# chatgpt response

这样的话，P1 实际上对应两张 PPT：一张纯封面，一张通过渐进动画完成历史回顾、提出问题和给出学习方向的页面。

## P1 · PPT 动画设计

## 从网页 AI 到桌面 Harness

[上一步]

/ 4

[下一步]

可点击模拟动画的各个阶段，仅用于确认内容编排，不代表最终视觉设计。

这个设计的好处是，历史回顾结束以后不需要丢掉之前的信息，而是将它压缩到顶部，作为下面两个问题的背景。

而且两个问题的答案在形式上不需要对称：第一个是具体问题，可以直接回答；第二个是开放性问题，只能先给出探索路径。

## P1 · 第三轮 Grilling

❓ **Q9 — 是否这样补充第二个问题的引导语？**

建议将 P1 最后三段改为：

> 第一个，桌面端的 AI 跟网页端相比，多了什么功能？有什么用？
>
> 第二个就是，我们怎么利用这些功能，提高效率、保证质量？
>
> 第二个问题其实是一个挺宏大的命题。今天我们就从 Prompt Engineering、Context Engineering 和 Harness Engineering 这三个方面，逐步了解一下。
>
> 我们先来看第一个问题。

➡️ 推荐这样处理。不急于解释这三个 Engineering 是什么，后面讲到的时候再逐步展开。

---

❓ **Q10 — 是否将 P1 和 P2 合并到同一张幻灯片上？**

P2 目前的内容本身就是在回答第一问：共享工作环境、更强的可定制性。

既然你计划直接在问题下面展示答案，P2 就没有必要再单独做一张网页端与桌面端的对比页了。

➡️ 推荐讲稿仍然保留 P1、P2 两节，但共用一张幻灯片。讲解 P2 时逐项显示第一问的答案，之后再翻页进入 Harness 基本组件。

---

❓ **Q11 — 是否让这三个 Engineering 成为后续的章节名称？**

你现在补充的这句引导，实际上已经隐含了整场演讲的结构：

第一问：Harness 多了什么？

网页端与桌面端的区别 → Harness 基本组件

---

第二问：怎么提高效率、保证质量？

---

最后总结与后续学习方向

➡️ 推荐以这三个 Engineering 作为第二问下面的三个正式章节，不再额外设置独立的「实用技巧」章节，相关技巧直接融入各自所属的章节中。

这也与当前续写版讲稿的实际内容更一致。

---

# you asked

message time: 2026-12-03 08:05:51

9 这三个方面，初步了解一下
10 好问题...得了，harness基本组件示意图/agent loop这些东西我当时考虑的有问题，应该放到后面harness engineering那的，这个往后推吧，这里不放
11 也可以，本来也不好起名字

---

# chatgpt response

把 Harness 基本组件和 Agent Loop 后移，我认为是一个正确的调整。听众还没有产生理解这些组件的需求，就先介绍一遍架构，容易变成单纯的概念灌输。

到了 Harness Engineering，听众已经实际了解过 Prompt、Skill、Context，再回头看 Harness 如何组织这些东西，理解起来会自然很多。

## 调整后的演讲主线

**开场：Agent 使用入门**

使用习惯的变化，引出两个核心问题

**第一问：多了什么功能？有什么用？**

共享工作环境 · 更强的可定制性

**第二问：怎么提高效率、保证质量？**

**Prompt Engineering**

原 P5–P9

**Context Engineering**

原 P10–P13

**Harness Engineering**

原 P14–P16

移入：Harness 基本组件、Agent Loop

**总结与后续学习方向**

具体的组件讲解顺序，等审阅到 Harness Engineering 再决定。暂时保留原讲稿编号，避免后面审阅时混乱。

---

# P2 · 网页端和桌面端有什么区别？

审阅进度  2 / 17

## 原演讲稿

我们先来看第一个问题，Harness 多了什么？现在的网页端基本都带 Agent 模式。你把一张 Excel 表格传到网页上，让它帮你做一些统计分析。实际上网页端的 Agent 模式也会内置表格类的 skill，模型自己也能写 Python 代码展开分析。

那桌面端的优势在哪儿呢？其实第一是让 Agent 和我们共享一样的工作环境，说白了就是方便，你扔给它一个需求，它自己就会在文件夹里找相关的材料，不用像网页端一样自己一个个往上传；第二就是可定制性，你可以更自由的控制开发者提示词、skills、工具这些东西，甚至让 Agent 直接访问我们的浏览器，帮我们填一些表格啥的

这一段有一个值得保留的优点：没有把网页端 AI 描述成只能聊天的工具，而是先承认网页端 Agent 已经具备相当多的能力，再讲桌面端的实际优势。

这符合听众已有的使用经验。

## Grilling · P2 第一轮

❓ **Q12 — 是否把第二问的引导语放到第一问回答完之后？**

既然不再在这里讲 Harness 基本组件，那么第一问回答结束后，就可以直接进入第二问。

建议整张 PPT 的动画顺序如下：

## AI 使用方式的变化

[上一步]

/ 4

[下一步]

最后接上你刚才确定的引导语：

> 那第二个问题呢？我们怎么利用这些功能，提高效率、保证质量？
>
> 这其实是一个挺宏大的命题。我们今天就从 Prompt Engineering、Context Engineering 和 Harness Engineering 这三个方面，初步了解一下。

➡️ 推荐这样安排。P1、P2 和原 P4 的过渡内容共用这一页，随后直接进入 Prompt Engineering。

---

❓ **Q13 — 第一问的答案是否就保持现在的两个方面？**

我认为你归纳的这两点已经足够，不需要再人为增加更多分类。

| 共享工作环境 | 可定制性 |
|--------|--------|
| 访问已有文件和目录 | 自定义提示词 |
| 使用已经配置好的环境 | 自定义 Skill |
| 在已有材料上持续工作 | 扩展和配置工具 |
| 减少手动上传、下载 | 接入浏览器等资源 |

不过措辞上应当强调桌面端在这些方面通常更加方便、自由，而不是说网页端完全没有这些能力。

➡️ 推荐保留这两点，以及原来的 Excel 和浏览器例子。这里讲使用体验上的差异，不深入底层技术。

---

❓ **Q14 — 原 P3 中的 DSH 实际界面导览，也一起后移吗？**

基本组件示意图和 Agent Loop 已经确定后移。但实际界面导览和架构讲解的目的并不完全一样。

如果这里切一下 DSH，只展示左侧项目目录、中间对话栏、右侧产物预览，就可以让听众直观感受到什么叫「共享工作环境」，不需要介绍其他组件。

➡️ 推荐保留一次非常简短的 DSH 界面展示，作为第一问的直观例证；完整的组件介绍和工作原理全部放到 Harness Engineering。

如果连这次界面展示也取消，直接从第一问进入 Prompt 实验，叙述同样成立。

目前只调整了审阅中的内容规划，尚未修改 GitHub 文件。

---

# you asked

message time: 2026-12-03 08:27:32

12 可以，不过是否要做动画不好说，我更喜欢一次直接把整个页面做好
13 就这样吧 不拓展了
14 我还是希望把实际导览保留下来，应该就在第一问回复之后，简单看一下，像目录、对话应该都熟悉，就半句话带过，主要是带着进插件栏、项目配置里看看。这个说实话我感觉大家都知道甚至介不介绍，有没有必要，不好说啊，感觉有点冗余

---

# chatgpt response

我觉得这里确实有些冗余，但**界面导览和功能介绍可以分开**。

听众刚开始使用 DSH，不代表他们不会使用它的基本界面。目录、会话、对话栏这些东西，凭借之前的 AI 使用经验，基本可以自行理解，不值得专门介绍。

但插件栏和项目配置恰好对应第一问中的「可定制性」，可以让刚才比较抽象的说法有一个实际落点。

## P2 · 已确定的内容

| 项目 | 决定 |
|---|---|
| PPT | 历史回顾、两问及答案共用一页 |
| 动画 | 优先做好完整静态页面，暂不设计动画 |
| 第一问 | 共享工作环境、可定制性，不再拓展 |
| Harness 基本组件 | 后移至 Harness Engineering |
| Agent Loop | 后移至 Harness Engineering |
| 实际界面导览 | 保留，但压缩 |
| 第二问 | 引出三个 Engineering 章节 |

## Grilling · P2 第二轮

❓ **Q15 — 是否把界面导览降级为一个可随时跳过的现场操作，而不是正式的知识点？**

讲完桌面端的两个优势之后，直接切到 DSH：

> 这个界面大家应该都比较熟悉了，左边是项目和会话，中间是对话。
>
> 大家可以重点看一下这里的插件栏，还有项目配置。刚才讲的可定制性，有不少东西就是在这些地方配置的。

「打开插件栏、项目配置，简单扫一眼。」

不逐项介绍配置，不解释组件原理，也不单独制作 PPT。

随后切回幻灯片：

> 那第二个问题，我们怎么利用这些功能，提高效率、保证质量？
>
> 这其实是一个挺宏大的命题。我们今天就从 Prompt Engineering、Context Engineering 和 Harness Engineering 这三个方面，初步了解一下。

➡️ **推荐保留，控制在 30–45 秒。** 它的目的不是教大家怎么配置 DSH，而是给第一问提供一个直观的例证。如果现场时间紧张，也可以整个跳过，不影响后面的叙述逻辑。

原 P3 不再作为独立章节存在，界面导览并入 P2，剩余内容后移。这样开场就已经基本收束了，下一节可以直接进入原 P5 的 Prompt Engineering。

---

# you asked

message time: 2026-12-03 08:38:04

15 可以，这个让我随意控制就好

---

# chatgpt response

好，P2 就按这个决定收束。

实际界面导览作为一个可选的现场环节，不写死在演讲节奏里。你可以根据现场情况自由决定看多少、讲多少，甚至直接跳过，不影响主线。

目前开场的结构已经确定：

1. P1：封面、使用历史、两个核心问题。
2. P2：网页端与桌面端的差异，回答第一问。
3. 可选：切到 DSH，看插件栏和项目配置。
4. 转入第二问：从 Prompt、Context、Harness 三个方面初步了解。

原 P3 的基本组件示意图和 Agent Loop 暂时移出开场，留待 Harness Engineering 章节重新安排。

# 下一节 · Prompt Engineering

先说明一个材料对应关系：原 17 页版中的第 5 页「先像交接工作一样，把这件事说清楚」，实际上已经包含了原讲稿 P5 和 P6 的部分内容。随着开场内容后移或合并，旧 PPT 页码不再作为依据。

这一节我会重点看三件事：

- 从前面的两个问题，怎样自然进入 Prompt Engineering。
- 如何把 Prompt 讲成大家熟悉的工作交接，而不是一套复杂的提示词模板。
- 前面的讲解能否自然引出后面的三种交代方式实验。

## 1. 现有 PPT 对比

我对照了三套相关页面：

**17 页版：先概括，再展开**

- 第 5 页：四项交接信息，配一句话与完整交接的对比。
- 第 6 页：五项详细检查清单。
- 优点：讲解层次清楚；缺点：两页内容有些重叠。

---

**19 页版：章节页，再进入清单**

- 第 6 页：Prompt Engineering 章节过渡。
- 第 7 页：如何交代一项工作。
- 优点：结构清楚；缺点：多一张过渡页。

---

**12-02 版：交接、对比、实验**

- 第 8 页：背景、目标、要求、交付。
- 第 9 页：一句许愿与结构化交接对比。
- 第 10 页：三种交代方式实验。
- 优点：故事性较强；缺点：容易把同一个观点拆得太细。

## 2. Grilling · P5 第一轮

❓ **Q16 — 是否不单独做 Prompt Engineering 章节过渡页？**

直接进入：

> 我们先从最基础的地方开始。

然后用「Prompt 不是一句咒语，而是一次工作交接」作为第一张内容页的核心观点。

➡️ 推荐这样做。前面已经介绍了三个 Engineering，不需要再用一张章节页重复报幕。

---

❓ **Q17 — 是否先启动实验，让它在后台运行？**

顺序是：

1. P5：简单介绍 Prompt，启动 Codex 实验。
2. P6：趁实验运行，讲清楚一件工作需要交代什么。
3. P7：展示实验结果。

➡️ 推荐保留原计划。这样实验运行时间不会浪费，也让 P6 的讲解有实际案例作为背景。

---

❓ **Q18 — 是否保留 P5 的四项概括，P6 再详细展开？**

P5 先概括：

- 做什么
- 达到什么目标
- 有哪些要求
- 最后交付什么

P6 再深入讨论：

- 具体任务是什么
- 哪些材料最新、哪些事情已确认
- 交付物给谁使用
- 哪些边界不能突破
- 如何验收

➡️ 推荐保留两层结构。P5 建立认知框架，P6 给出实际检查方法，不要在两页重复解释相同例子。

---

❓ **Q19 — 是否把 Skill 复用的伏笔移到 Prompt 章节末尾？**

目前 P5 已经提前提出：

> 如果我们已经有一些比较成熟的工作方法，能不能不每次都重新写一大段 Prompt，而是把它整理下来，后面直接复用？

但 Skill 要到原 P10 才正式解释。

➡️ 推荐把这个问题移到原 P9 结束、P10 开始之前。这样从「每次都要重新交代」自然过渡到「能不能把方法留下来」。

另外，P5 中「比较有知名度的 Skill」这句话与实验规划中 B、C 两组规则尽量对齐的要求存在潜在冲突。先记录下来，等审阅 P7 实验设计时再一起解决。

---

你可以按 Q16–Q19 逐项回答。下一轮我们再进入 P6，重点审阅那份「工作交接清单」本身是否准确、完整、适合跨岗位听众。

![AIに仕事を頼むのがうまくなる、CodexとClaude Codeの使い分け方｜すぐる | ChatGPTガチ勢](https://images.openai.com/static-rsc-4/_mQj8AUoQxiflH0t7T3uHhYcwwpjKzjhK31H9OUy6SVb1N5vCmdpZwrWOTmOhpgk-HfAJph3yap-B6AaUmG0Ddpu8Owyii_1TtnVz6snFt3ZwpDtYUfMz2371JkeLt94eOLGPT0oF3vbKxwV4ded3RMAQXYSExNPhI3VG2RHajvNk6SQ74CldFfiCVCnQlkk?purpose=fullsize)

---

# you asked

message time: 2026-12-03 09:53:14

我计划先展示一下prompt类型，比如上来先是几个大家经常用的相对不太好的提示词，用类似chat的形式展示
1 
               “模仿XXXX的风格，根据XXX的内容，给我做一个HTML slide” 用户
model “<大肥鱼疑惑表情包>”
2
               “” 用户
model “<已深度思考30s>”
3
               “” 用户
model “<已深度思考30s>”
我会说：是不是大部分人一般聊天都是用左边这俩的形式？这里我们先不评价，我们直接把他们分别复制进harness里，我们跑个实验，待会我们看结果 在复制时，我会顺带着把每个提示词稍微介绍一两句

然后我会翻页，这一页才是，一般来说，现在模型厂商建议的prompt良好实践是参考这个模板...展开...
介绍完了，我们切出去看实验结果，评价一下（这部分ppt不用管，演讲稿先空着，因为我得先跑几次实验看看到底结果咋样...）
然后我会聊，那假如我们之前处于比较迷茫的状态，用了第一种（最简单的）提示词，现在结果不满意，或者我们想到了一些修改意见，这时候该怎么办？很多人就直接在回复里追加意见了，这种行为其实是比较经典的反模式，或者说不太好的行为。推荐实践是，清理掉这次对话产出的垃圾，把原本不够好的提示词改好，重新跑一遍。为什么呢？这里因为时间限制和模型的随机性不太好演示啊，我直接讲理论了
（切到slide）
这个涉及到大模型的遗忘问题，大模型的遗忘不是全忘，均匀的忘，他是优先忘中间的，所以你在多轮对话之后，可能最初的要求agent还记得，中间的就忘了，那如果我们改提示词呢？这时候我们的要求始终在上下文的头部，就没那么容易忘。那这里要注意在harness的对话里，往往你发一条消息，harness会替你进行多轮模型的提问和回复，只不过中间这些轮次都是工具调用，但是即使是工具调用，该忘的也是会忘的
当然，这个东西也不是绝对的，更多的是一个权衡问题，有时候方便重要，有时候保留人的修改意见重要，那这时候就得权衡了，具体怎么权衡呢？这时候我们就已经进入了context engineering的范畴了。

我原计划从这里导入skill，但是我发现其实并不好衔接，我自己顺了一下发现把skill生成放到context engineering最后，可能反而舒服一点

---

# chatgpt response

我觉得你这次调整之后，整场演讲的逻辑明显顺了。尤其是发现 Skill 不适合在 Prompt Engineering 结束时硬接，而是放到 Context Engineering 后面，这个判断我赞同。

你现在实际上找到了一条更自然的认知路径：

**先让大家看到自己平时怎么用 → 认识更好的交代方式 → 发现多轮对话也有代价 → 开始思考如何管理上下文 → 最后学习如何把工作方法沉淀成 Skill。**

这比一开始就介绍 Prompt 模板、然后直接介绍 Skill 更容易让听众理解为什么需要这些东西。

## 一、重新整理后的 Prompt Engineering

1. **常见的提示词：大家平时怎么跟 AI 聊天？**
   
   用 Chat 风格展示几种典型输入和模型反应，暂时不评价。
2. **一次实验：把这些提示词交给 Harness**
   
   复制原始提示词，运行实验，观察真实产物。
3. **什么是比较好的 Prompt？**
   
   展示模型厂商建议的 Prompt 结构，介绍背景、目标、要求、交付等要素。
4. **实验结果：不同交代方式的差异**
   
   先留空，等实际试跑后再确定讲稿和 PPT。
5. **结果不满意，应该怎么改？**
   
   对比修改原始 Prompt 重跑，与在当前对话追加要求。
6. **为什么多轮对话可能让效果变差？**
   
   引出上下文中的信息位置、遗忘和工具调用。
7. **从 Prompt Engineering 转向 Context Engineering**
   
   承认这是一个权衡问题，不能只用一条规则解决。

这里有一个很好的设计：你先不评价大家熟悉的聊天方式，而是直接拿它做实验。听众先看到结果，再学习为什么有些交代方式更好，接受起来会比直接灌输模板自然。

## 二、这里有两个技术表述需要特别注意

我查了 OpenAI 的提示词指南，以及关于长上下文的经典研究。你的方向有依据，但有两处不能讲得太绝对。

**1\. 多轮对话追加修改，不是天然的反模式。**

OpenAI 自己的提示词最佳实践就包括 Iterative refinement（迭代优化）：先看输出，再补充信息、调整要求。 [OpenAI Help Center](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt?utm_source=chatgpt.com) [OpenAI Help Center](https://help.openai.com/en/articles/4936848-how-do-i-create-a-good-prompt-for-an-ai-model?utm_source=chatgpt.com)

真正需要区分的是：

- 原本就应该存在、以后还会复用的要求：应该回到原始 Prompt，整理后重新运行。
- 看到结果后才发现的新需求，或者临时修改：直接在当前会话追加，往往更方便。
- 如果当前会话已经积累了大量无关信息，或者要求之间互相冲突：重新整理任务、开启新会话可能更可靠。

所以我建议保留你想强调的「不要无休止地在旧对话下面打补丁」，但不要把所有追加意见都定义成反模式。

**2\. Lost in the Middle 不是严格意义上的「模型优先遗忘对话中间的内容」。**

2024 年发表在 TACL 的研究，发现模型利用长上下文信息时存在明显的位置偏差：相关信息位于上下文开头或结尾时，表现通常更好；位于中间时，表现可能下降。 [aclanthology.org](https://aclanthology.org/2024.tacl-1.9/?utm_source=chatgpt.com) [aclweb.org](https://aclweb.org/anthology/2024.tacl-1.9.pdf?utm_source=chatgpt.com#page=2)

这项研究支持的是：

- 信息虽然还在上下文中，但模型不一定能稳定利用。
- 上下文越复杂，重要信息被忽略的风险越值得关注。
- 不能简单把上下文窗口容量等同于有效利用能力。

但它没有证明：模型在每次多轮对话中都会优先忘记时间上处于中间的消息。

另外，Harness 的工具调用确实可能产生多轮模型请求、工具执行、结果返回。OpenAI 官方的工具调用流程就明确展示了这种循环。 [OpenAI API](https://developers.openai.com/api/docs/guides/function-calling?utm_source=chatgpt.com) [OpenAI API](https://developers.openai.com/api/docs/guides/function-calling?site_locale=en&utm_source=chatgpt.com)

因此，这部分可以讲得很有意思，但建议把「遗忘」作为通俗比喻，而不是严格的技术定义。

## 三、我认为需要解决的几个设计问题

这里我还发现了四个值得认真讨论的地方。

### Q20 — 三条聊天记录，是正式实验条件，还是实验的引子？

你之前的实验规划是：

- 两个模型 × 三种交代方式。
- 同一份材料、同一个任务。
- 六次独立运行。

现在的新方案则是展示三条大家日常使用的 Prompt，再分别复制到 Harness 运行。

这两种实验设计不完全一样。

如果三条 Prompt 是不同任务，那么结果不能直接用于比较提示词质量；如果它们是同一任务的不同表达，就可以构成对照。

➡️ **推荐答案：把三条聊天记录作为开场引子和现场体验，不急着把它们当成严格的实验条件。** 正式比较仍然尽量控制同一任务、同一材料和同一环境，只改变交代方式。

❓ 你现在是打算用这三条记录替代原来规划的六组实验，还是把它们作为实验前的热身？

---

### Q21 — Prompt 模板应该归属于谁？

你说：

> 一般来说，现在模型厂商建议的 Prompt 良好实践是参考这个模板。

这里有个细节：厂商并没有一个完全统一的 Prompt 模板。

例如 OpenAI 的资料强调清晰具体的指令、必要上下文、输出格式和示例；API 指南还会区分身份、指令、示例、上下文等部分。不同模型和任务也会有所区别。 [OpenAI Help Center](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt?utm_source=chatgpt.com) [OpenAI API](https://developers.openai.com/api/docs/guides/prompt-engineering?utm_source=chatgpt.com) [OpenAI API](https://developers.openai.com/api/docs/guides/prompting?utm_source=chatgpt.com)

➡️ **推荐答案：把它称为「模型厂商普遍推荐的结构化 Prompt 写法」，然后展示你归纳出的模板。** 不必宣称这是某个统一的官方标准。

❓ 你准备直接展示某一家厂商的模板，还是把多家厂商的建议归纳成自己的模板？

---

### Q22 — 是否坚持把「在当前对话里不断追加要求」定义为反模式？

这是我认为本节最值得讨论的问题。

你想传达的其实是一个很重要的经验：

**不要把本来应该在任务开始前说清楚的要求，散落在后续几十轮对话里。**

但我不建议把它扩大成「追加修改是一种反模式」。

因为两种情况不一样：

(适合修改原 Prompt)

**原本就应该说清楚的要求**

例如：所有缺少责任人的待办，都应该标记为待确认。

这是长期规则，下次做同类任务仍然适用。

---

(适合当前会话追加)

**任务开始后才出现的新情况**

例如：负责人临时要求增加一列风险等级。

这是新的需求，没必要为此重跑整份任务。

而且，OpenAI 的官方提示词指南明确将迭代优化列为良好实践。 [OpenAI Help Center](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt?utm_source=chatgpt.com) [OpenAI Help Center](https://help.openai.com/en/articles/4936848-how-do-i-create-a-good-prompt-for-an-ai-model?utm_source=chatgpt.com)

➡️ **推荐答案：保留「反复打补丁是不好的习惯」这个观点，但把判断标准设为要求的性质，而不是是否发生了追加操作。**

❓ 你是否接受这个区分？

---

### Q23 — Skill 的介绍和生成，是否拆成两个阶段？

我赞同把 Skill 生成放到 Context Engineering 的最后，但这里还需要区分两个动作：

1. 介绍 Skill：它是什么，如何被加载，为什么能复用工作方法。
2. 生成 Skill：把之前的 Prompt 和实际返工经验沉淀为 Skill。

我建议重新安排 Context Engineering：

## Context Engineering

如何组织 Agent 完成任务时能够利用的信息

1. **Context 是什么**
   
   对话历史、文件、指令、工具结果等。
2. **为什么信息越多不一定越好**
   
   Context Rot、无关信息、信息冲突。
3. **Skill 如何参与上下文组织**
   
   按需加载、手动调用、Skill 数量与质量。
4. **把经验沉淀为 Skill**
   
   从真实返工中提取可复用规则，生成草稿，再用新任务验证。

这样 Skill 不是突然出现的一个新功能，而是 Context Engineering 最后给出的一个实践答案。

➡️ 推荐采用这个顺序。尤其是把原 P11 的 Skill Creator 实验放到最后，作为 Context Engineering 的收束。

❓ 你原本想表达的也是这种「先理解 Skill，再学习如何创建 Skill」的关系吗？

---

## 四、当前我认为的整场主线

**开场**

网页 AI 到桌面 Harness，认识使用环境。

---

(第一部分)

**Prompt Engineering**

从日常聊天式提示词，到有效的任务交代，再到如何正确返工。

(第二部分)

**Context Engineering**

从上下文的信息组织，到 Skill 的选择、管理和创建。

(第三部分)

**Harness Engineering**

回到工作环境，认识 Agent Loop、工具、权限和实际执行。

---

**总结：从会聊天，到能把一件工作交给 Agent 并检查交付。**

这一版我暂时不改写具体讲稿，也不填实验结果。

先回答 Q20–Q23。尤其是 Q20 和 Q22，它们会决定 Prompt Engineering 这一节究竟是在讲实验观察，还是在讲一套可复用的工作方法。

---

# you asked

message time: 2026-12-03 11:02:51

20 相同任务的不同表达，1是简单许愿，2是人直接把需求堆成一个自然段，3是按模板清洗的划分结构，这个估计就是one-shot了，不测试其他模型了，不过跑几个模型我自己跑的时候随便改，后面随便圆，主要是这三个模板
21 我自己会总结一份厂商共通的模板，现在先占位
22 “不要把本来应该在任务开始前说清楚的要求，散落在后续几十轮对话里”你这个概括很好，比我的表达准确，可以。其实这里到后面context的时候我还会说，比如现在的deepseek v4.1 1017基本在100k上下文都还能保持比较好的指令遵循，像gpt-6.2-astra基本可以到150k，那在追加修改时，如果你觉得可以在这个范围内完成任务，那就随便了，追加修改一般不会导致严重的后果；包括如果发现一个模型经常需要提出相似的修改需求，也可以可以保持这种“追加修改”的对话，然后我们用$skill-creator复用（这个就属于后半部分了，创建skill，然后接着讲frontmatter关闭自动调用的字段，就顺着进harness了）
23 介绍skill应该是独立的，在生成之前，skill的本质就是支持按需注入的提示词，我觉得这个不会讲得特别细。你这个安排的我觉得不错，就是上面我的规划怎么接进来需要想一下

---

# chatgpt response

## 三、把你的新想法接进 Context Engineering

我建议这样调整，不必沿用旧 P10–P13 的顺序。

## Prompt Engineering

1. 三种常见提示词：简单许愿、自然段、结构化模板。
2. 复制到 Harness，启动任务。
3. 介绍厂商共通的 Prompt 模板（待补）。
4. 实验结果（待试跑）。
5. 结果不满意：什么时候改原 Prompt，什么时候追加修改？
6. 上下文中的信息位置、遗忘和工具调用。
7. 引出 Context Engineering。

---

## Context Engineering

1. **Context 是什么？**
   
   不只是 Prompt，还包括历史对话、文件、工具定义、工具返回结果等。
2. **上下文为什么会变得不好用？**
   
   长上下文、无关信息、冲突要求、信息位置偏差。
3. **Skill 是什么？**
   
   一份按需加载的可复用工作说明，简单介绍，不深入展开。
4. **Skill 越多越好吗？**
   
   聚焦、按需加载，以及显式调用。
5. **把反复修改的经验沉淀为 Skill。**
   
   使用 `$skill-creator`，从真实对话中提取可复用规则，并用新任务验证。
6. **查看 Skill 的 Frontmatter。**
   
   通过 `disable-model-invocation` 引出谁在决定 Skill 的发现、调用和加载。

---

## Harness Engineering

从这里开始解释 Harness 如何组织模型、上下文、Skill、工具和执行环境。

这个顺序还有一个好处：你不需要为了介绍 Skill 而提前打断 Prompt Engineering 的故事。

另外，我查阅了 [Pi 的 Skills 文档](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md)，有一个很适合演示的机制：

- 启动时先向模型提供 Skill 的名称、描述和路径。
- 真正需要时再读取完整的 `SKILL.md`。
- 设置 `disable-model-invocation: true` 后，模型不再自动选择它，但仍然可以通过 `/skill:name` 显式调用。

Skill 还可以附带脚本、参考资料和资源文件。所以演讲里可以简单称它为「按需加载的可复用提示词」，但最好补一句它也可以携带辅助资源。

---

## 四、下一轮需要确定的三个问题

❓ **Q24 — 第二种自然段和第三种结构化 Prompt，是否保持相同的信息量？**

我的建议是：

| 条件 | 内容 |
|--------|--------|
| A | 简单许愿，只有最基本的任务要求 |
| B | 把完整需求自然地堆成一个段落 |
| C | 与 B 内容相同，但按照模板分成不同字段 |

这样 A 对比 B，观察补充任务信息的影响；B 对比 C，观察结构化组织的影响。

➡️ 推荐 B 和 C 的实际要求完全一致，只改变组织形式。这样实验的解释最清楚。

---

❓ **Q25 — 是否在 Context Engineering 中加入模型上下文能力的实际经验？**

你提到的 DeepSeek V4.1-1017 约 100k、GPT-6.2-Astra 约 150k，我建议保留，但明确是你自己的使用观察，而不是官方保证。

同时区分两个概念：

- 上下文窗口：模型能够接收多少信息。
- 有效利用能力：模型能否在这么多信息中稳定找到并遵循关键要求。

➡️ 推荐把这两个数字作为经验案例，引出一个实用判断：只要任务和上下文规模仍在自己验证过的可靠范围内，追加修改通常没有必要被过度担心。超出这个范围，就需要更加关注上下文质量。

---

❓ **Q26 — Skill 的介绍是否采用「先理解、后生成」的方式？**

我建议这样衔接：

1. 先告诉大家 Skill 是什么：一份可以按需加载的工作说明。
2. 解释为什么不需要每次把所有要求写进 Prompt。
3. 讲为什么 Skill 不是越多越好。
4. 展示一个实际反复修改的对话。
5. 用 `$skill-creator` 把这次经验整理成 Skill。
6. 打开 Frontmatter，看到自动调用控制字段。
7. 顺势提出：这些 Skill 究竟是谁发现、谁加载、谁执行的？这就是 Harness 要解决的问题之一。

➡️ 推荐这样安排。Skill 的概念先独立成立，生成 Skill 是 Context Engineering 的实践收束，Frontmatter 则成为进入 Harness Engineering 的桥梁。

---

我觉得现在已经出现了一条相当完整的教学逻辑：

**Prompt 解决怎么交代，Context 解决给什么信息以及如何组织，Skill 解决如何复用工作方法，Harness 解决如何把这些东西组织起来并真正执行。**

这条主线先不急着定稿，等 Q24–Q26 确认后，我们继续逐节往下审阅。

---

# you asked

message time: 2026-12-03 11:17:28

24 C我会稍微更细一点，但不会太多，因为毕竟人在整理成模板的时候自然就会想到更多要求
25 我的经验大大方方写，没啥，这就是分享经验，咋的还每个都得做个pass@5实验吗
26 我要改变之前的一个观点，我会先创建skill，再介绍它是什么，因为普遍大家都多多少少听过，而且你给的这个2、3之间完全没有衔接，直接接着把之前的prompt的讲完，我可以提前准备好一个“追加了很多次修改”的thread，然后调用skill-creator，然后再跑一次相同任务。说明了skill还挺好用的，我们再聊，ok，skill到底是什么我们再介绍一下，以及skill的本质，一些误解“skill是模型的拐棍”，实际上它也是“人写prompt的拐棍”，还可以是“subagents编排规则”等等。最后再提一嘴，skill越多越好吗？其实也不是，skill bench v4介绍一下，结果摆一下，那为了避免太多skill污染上下文，我们应该控制Frontmatter，这不就顺理成章了吗

---

# chatgpt response

这次我理解你的意思了。之前我的建议还是太偏向先讲概念、再做实践。你想要的是反过来：**先让听众看到一个东西确实有用，再解释它是什么、为什么有用，以及如何控制它。**

这其实更符合这场实践分享的风格。

## 一、重新确定 Context Engineering 的叙述顺序

我建议按照你现在的想法，把它组织成这样：

(入口)

**从 Prompt 的多轮修改进入 Context**

刚才我们讨论了追加修改。如果类似的修改反复发生，能不能把这些经验留下来？

**实验：从一条真实对话创建 Skill**

1. 提前准备一条追加过很多次修改的 Thread。
2. 调用 `$skill-creator`，让它提取可复用的规则。
3. 生成 Skill 草稿，检查它留下了什么。
4. 重新运行同类任务，观察 Skill 是否真的有帮助。

(事后解释)

**OK，Skill 到底是什么？**

- 按需注入的提示词。
- 模型的工作说明书。
- 人整理和复用 Prompt 的工具。
- 可以包含 Subagents 的协作与编排规则。
- 也可以携带参考文件、脚本和其他资源。

**Skill 越多越好吗？**

展示 SkillsBench v4 的结果，讨论 Skill 的相关性、复杂度和实际收益。

**Frontmatter：控制 Skill 的发现和调用**

展示 `description`、`disable-model-invocation`，以及自动调用和手动调用的区别。

(转场)

**进入 Harness Engineering**

谁负责发现 Skill？谁决定加载？工具、子代理和执行过程又由谁组织？

这条线我认为很漂亮。

尤其是「先创建，再解释」，它会产生一个很好的教学效果：听众先看到 Skill 帮自己解决了一个实际问题，再去理解这个东西的本质，而不是先听一堆定义。

## 二、这里有三个技术细节值得处理

**1\. 三种 Prompt 的实验定位**

你现在的设计实际上是：

| 类型 | 形式 | 主要特点 |
|--------|--------|--------|
| A | 一句话许愿 | 需求最少 |
| B | 自然语言段落 | 人把想到的要求直接堆进去 |
| C | 结构化模板 | 按字段整理，通常也会想到更多要求 |

这里 B 和 C 不只是排版不同，C 还可能因为模板的引导而包含更多信息。

所以我们不必声称实验单独验证了「结构化格式的效果」，而是比较三种真实使用习惯的综合效果。这更符合你的分享定位。

另外，如果每种只运行一次，建议称为单次试跑，不要与 Prompt 术语里的 one-shot prompting 混淆。

**2\. Skill 不等于只有一段 Prompt**

你说的几个用途都值得保留，但我建议不要把 Skill 严格定义为 Prompt 的别名。

可以用一句话概括：

> Skill 是一份可以被发现、按需加载和复用的工作方法说明。

它可以指导模型完成工作，也可以指导模型调用 Subagents，还可以携带脚本和参考资料。这样既不会把概念讲窄，也能为后面 Harness 的内容留出空间。

**3\. Frontmatter 和上下文污染的关系**

这里要稍微区分一下。

以你准备演示的 Pi 为例，启动时会向模型提供 Skill 的名称、描述和路径，但不会默认把所有 Skill 正文都放进去。真正匹配任务时，才读取完整的 `SKILL.md`。

`disable-model-invocation: true` 可以让某份 Skill 不参与模型自动选择，但仍允许用户显式调用 `/skill:name`。

参考：[Pi Skills 文档](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md)。

所以这一页真正要讲的是：

**不要让所有工作方法都无差别地参与自动选择，要根据适用范围和调用方式进行管理。**

这比简单地说「Skill 太多会污染上下文」更准确。

---

## 三、Grilling · 下一轮

现在还有两个需要你决定的点。

❓ **Q27 — 创建 Skill 后，重新运行任务时，是否使用一份新的同类材料？**

两种做法的意义不同：

- 同一份材料、同一项任务：验证 Skill 能不能复现之前反复纠正出来的要求。
- 新的同类材料：验证 Skill 能不能把经验迁移到下一项工作。

➡️ 推荐第二种。因为你想证明的是 Skill 能够复用工作方法，而不是记住某一次任务的答案。也可以保留原始材料作为现场对照。

---

❓ **Q28 — Frontmatter 是否以 Pi 的 `disable-model-invocation` 为主要演示内容？**

建议从 SkillsBench 的结果引出：

> 那我们怎么让 Agent 只在合适的时候使用 Skill？这里就涉及 Skill 的 Frontmatter。

然后展示：

- `description`：告诉模型这份 Skill 适合什么任务。
- `disable-model-invocation`：决定是否允许模型自动选择这份 Skill。
- 手动调用：需要的时候由人主动指定。

➡️ 推荐这样讲。它可以自然引出 Harness 对 Skill 发现、调用和加载的管理。

---

另外，你刚才关于上下文长度的观点我也记下了：DeepSeek V4.1-1017 约 100k、GPT-6.2-Astra 约 150k 是你的实际使用经验，不需要为分享强行补一套 Pass\@5 实验。明确这是个人实践观察即可。

**我现在认为整场演讲最有价值的一条主线是：先把工作交代好，再管理工作过程中产生的信息，最后把成熟的方法留下来，并让 Harness 负责组织和执行。**

---

# you asked

message time: 2026-12-03 12:03:28

27 可以，不过这意味着我需要准备另一份类似的任务
28 主要是，基本只有codex比较特殊，就不讲了

---

# chatgpt response

27 确定。实验素材需要额外准备一份同类任务，具体材料不同，但工作方法和要求相近，用来展示生成的 Skill 能否复用。

28 就不展开 Codex 的特殊实现了，保留 Frontmatter 控制自动调用的讲解，不做各个 Harness 的兼容性比较。

## Context Engineering · 最后的衔接问题

❓ **Q29 — Context Engineering 的开头是否直接承接追加修改的权衡问题，不再单独做概念介绍页？**

我试着顺了一下这里的口语逻辑：

> 那具体怎么权衡呢？这时候我们就已经进入了 Context Engineering 的范畴了。
>
> 其实现在不同模型对长上下文的处理能力差距还是挺大的。比如我自己用下来，DeepSeek V4.1-1017 基本在 100k 上下文还能保持比较好的指令遵循，GPT-6.2-Astra 基本可以到 150k。
>
> 那如果你觉得这项工作在这个范围内就能完成，其实也不用太纠结，直接追加修改就行了。
>
> 另外，如果大家发现自己在做某一类工作的时候，经常需要提出一些类似的修改意见，那我们反而可以把这种对话保留下来。
>
> 我这里就提前准备了一个这样的对话，我们来试一下 `$skill-creator`。

「切到 Codex，创建 Skill，使用新材料运行同类任务。实验结果和评价待补。」

➡️ 推荐这样衔接。Context 的基本概念可以在前面讲遗忘问题的时候顺带交代，不需要在这里重新从定义讲起。

---

❓ **Q30 — Context Engineering 的 PPT 是否只保留两张主要内容页？**

第一张 · 实际演示完成后

# Skill 到底是什么？

本质：支持按需注入的可复用提示词

SKILL.md

---

name: example-skill
description: ...
\---\#\# Instructions\...

---

references/

scripts/

**模型的拐棍**

补充知识、工作方法

**人写 Prompt 的拐棍**

沉淀要求、减少重复劳动

**Subagents 编排规则**

定义分工、协作与执行流程

第二张 · 研究结果与实际建议

# Skill 越多越好吗？

**SkillsBench v4**

沿用原稿引用的数据

---

不同复杂度 Skill 的收益

面面俱到组仅 5 个任务

**控制 Skill 的调用**

---

name: grilling
description: ...
disable-model-invocation: true
\---

需要时主动调用

减少不必要的上下文注入

仅为内容布局示意。SkillsBench 分组名称及数据在正式制作时再核对原文；复杂度实验不能直接等同于安装数量实验。

➡️ 推荐两张。创建 Skill 的过程、实验结果直接在 Harness 中展示，不另外制作实验流程页。

这样 Context Engineering 的讲述顺序就很紧凑：承接追加修改 → 创建 Skill → 解释 Skill → 讨论 Skill 的管理 → 进入 Harness Engineering。

接下来就可以处理之前特意后移的 **Harness 基本组件示意图和 Agent Loop** 了。

---

# you asked

message time: 2026-12-03 12:44:17

29 可以

30 “上下文中的信息位置、遗忘和工具调用”那里我会有一页模型的遗忘曲线、多轮对话示意图
context是什么我也需要一页来讲，因为需要告诉大家开发者提示词和agent.md的概念。基本算上skill，不考虑工具的话context这就全了，所以有必要提一嘴。

---

# chatgpt response

那 Context Engineering 确实需要一张概念页。之前我把这部分压缩得太狠了，直接进入 Skill 创建，会漏掉开发者提示词、项目指令这些相当重要的内容。

现在可以把两张理论页分别放在 Prompt Engineering 的结尾和 Context Engineering 的开头。前一张讲**上下文为什么会出现问题**，后一张讲**上下文由哪些东西组成、我们能控制哪些东西**。

## 1. Prompt Engineering 结尾：模型的「遗忘」

# 为什么不推荐一直追加修改？

```svg
<svg viewBox="0 0 340 156" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M38 15 V126 H325" stroke="currentColor" stroke-opacity=".4" fill="none" /><path d="M42 28 C100 28 96 110 176 110 S265 39 320 35" fill="none" stroke="#4F86C6" stroke-width="3" /><path d="M176 110 V126" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".4" /><text x="39" y="11" font-size="10" fill="currentColor">信息利用能力</text><text x="42" y="143" font-size="11" fill="currentColor">头部</text><text x="176" y="143" font-size="11" text-anchor="middle" fill="currentColor">中部</text><text x="320" y="143" font-size="11" text-anchor="end" fill="currentColor">尾部</text><text x="176" y="96" font-size="12" text-anchor="middle" fill="#4F86C6">Lost in the Middle</text></svg>
```

信息位置与利用能力的概念示意，非实测数据。

---

**用户看到的对话**

**模型实际收到的上下文**

不要把本来应该在任务开始前说清楚的要求，散落在后续几十轮对话里。

正式制作时，遗忘曲线可以直接引用 [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/) 的原始实验图，而不是使用示意曲线。 [aclanthology.org](https://aclanthology.org/2024.tacl-1.9/?utm_source=chatgpt.com)

这张 PPT 主要解决听众的一个认知误区：**我明明只发了几条消息，为什么上下文已经这么长了？**

## 2. Context Engineering 开头：Context 到底是什么？

这一页我建议画成一个完整的 Context 组成示意图，并且重点标记用户可以干预的部分。

# 模型每次实际看到了什么？

Context

**Model**

组成示意，不代表各 Harness 实际拼接顺序或消息角色。

这张图还可以在后面 Harness Engineering 再次使用，届时补上工具调用和 Agent Loop。

## Grilling · 下一轮

❓ **Q31 — 是否用「作用范围」来区分开发者提示词、AGENTS.md、Prompt 和 Skill？**

听众不一定关心底层消息角色，但会关心自己应该把要求写在哪里。

| 写在哪里 | 适合放什么 |
|--------|--------|
| Developer Prompt | 希望 Agent 普遍遵循的行为要求 |
| AGENTS.md | 项目的背景、规则和工作约定 |
| User Prompt | 当前任务的具体要求 |
| Skill | 某类任务反复用到的工作方法 |

➡️ 推荐从这个角度讲，不深入讨论指令优先级和各 Harness 的具体注入机制。

---

❓ **Q32 — 是否直接用你这个演讲项目的 AGENTS.md 作为例子？**

你的 [agent-guide/AGENTS.md](https://github.com/Kumoi-S/agent-guide/blob/main/AGENTS.md) 本身就是一个很好的非编程案例，里面写了：

- 演讲主题、目标听众、时长。
- 演讲的叙述逻辑。
- 写作风格。
- 其他参考文档的位置。

它可以很好地说明，为什么项目背景和长期要求不需要每次都在 Prompt 里重新交代。

➡️ 推荐直接打开这份文件，简单扫两眼即可。比另外编造一个案例更贴近实际工作。

---

❓ **Q33 — Context 组成页是否只对 Skill 做一句话预告？**

讲到 Skill 时：

> 还有一个就是大家或多或少应该都听说过的 Skill，这个我们待会儿具体看一下。

接着讲上下文有效利用能力、你的模型使用经验，以及为什么有时候可以放心追加修改。然后自然引出提前准备好的 Thread，开始创建 Skill。

➡️ 推荐这样处理。既让听众获得完整的 Context 概念，又不破坏后面先创建 Skill、再解释 Skill 的叙述顺序。

---

# you asked

message time: 2026-12-03 13:09:02

31 我会切到专门展示各个harness系统提示词的网站看细节，这个不用特别在意，我就对着讲一讲就行了
32 可以
33 可以

---

# chatgpt response

好，Context Engineering 的内容和顺序就基本确定了。

System Prompt、Developer Prompt 直接切到现成的网站看实际内容；AGENTS.md 用这次演讲项目自身的文件举例。不需要把具体指令优先级、注入机制讲得太细。

这部分的最终安排如下：

| 环节 | 展示方式 |
|--------|--------|
| Context 的组成 | PPT 示意图 |
| 系统、开发者提示词 | 切到网站 |
| AGENTS.md | 打开本项目文件 |
| 长上下文的使用经验 | 口头分享 |
| 从反复修改中创建 Skill | Codex 实际演示 |
| 使用 Skill 完成新的同类任务 | 实验结果，待补 |
| Skill 的本质与用途 | PPT |
| Skill 越多越好吗 | SkillsBench v4 数据 |
| Frontmatter 与自动调用 | 实际文件或 PPT |

接下来进入 Harness Engineering，处理之前特意后移的组件介绍和 Agent Loop。

# Harness Engineering · 第一轮

我重新看了[原讲稿 P3、P14–P16](https://github.com/Kumoi-S/agent-guide/blob/main/docs/%E6%BC%94%E8%AE%B2%E7%A8%BF-2026-12-02-%E7%BB%AD%E5%86%99.md)和对应的几版 PPT。这部分原本比较零散，包含了基本组件、Harness 的定义、子代理、绘图、批注、模型网关等内容。

现在前面已经介绍过 Prompt、Context、Skill，就没有必要再从头解释每个组件了。可以直接从它们之间的运行关系讲起。

## Q34 — Harness 的定义和三个 Engineering 的关系

我建议沿用你原来大纲里的包含关系，作为这一节的开场图。

## Harness Engineering

模型之外，组织 Agent 工作的机制

### Context Engineering

组织模型能够获取的信息

### Prompt Engineering

如何表达任务和要求

AGENTS.md

Skill

历史对话

参考资料

Agent Loop

工具与权限

Subagents

三个 Engineering 的概念范围示意，不是严格的软件架构图。

从刚才的 Frontmatter 自然过渡：

> 那这些东西是谁来控制的呢？其实我们刚才已经开始涉及 Harness Engineering 了。
>
> 从 Prompt Engineering 到 Context Engineering，再到 Harness Engineering，其实我们讨论的范围是在不断扩大的。

➡️ **推荐保留包含关系图。** Harness 的定义宽泛一点即可，不必花时间讨论学术上的概念边界。你是否认同？

---

## Q35 — 基本组件示意图和 Agent Loop 是否合并？

之前的基本组件图属于静态的组件罗列。现在有了前面的知识铺垫，我觉得可以直接通过 Agent Loop 来介绍 Harness 的基本组成。

```svg
<svg viewBox="0 0 340 310" width="100%" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr35" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#7B8797" /></marker></defs><rect x="6" y="40" width="328" height="263" rx="12" fill="#8199B5" fill-opacity=".08" stroke="#8199B5" stroke-dasharray="5 4" /><text x="18" y="57" font-size="10" fill="currentColor" opacity=".65">HARNESS</text><rect x="115" y="3" width="110" height="29" rx="6" fill="#DCE5EF" stroke="#9AAFC6" /><text x="170" y="22" text-anchor="middle" font-size="12" fill="#314E6E">用户任务</text><path d="M170 32 V72" fill="none" stroke="#7B8797" marker-end="url(#arr35)" /><rect x="75" y="74" width="190" height="53" rx="8" fill="#DCEADB" stroke="#9AB091" /><text x="170" y="93" text-anchor="middle" font-size="13" font-weight="600" fill="#3A5C35">组织 Context</text><text x="170" y="111" text-anchor="middle" font-size="10" fill="#536F4D">指令 · 历史 · Skill · 工具结果</text><path d="M170 127 V151" stroke="#7B8797" fill="none" marker-end="url(#arr35)" /><rect x="117" y="153" width="106" height="39" rx="8" fill="#DCE5EF" stroke="#91A7BF" /><text x="170" y="177" font-weight="600" font-size="13" text-anchor="middle" fill="#314E6E">Model</text><path d="M170 192 V222" stroke="#7B8797" fill="none" marker-end="url(#arr35)" /><text x="178" y="211" font-size="9" fill="currentColor">工具调用</text><rect x="75" y="224" width="190" height="53" rx="8" fill="#F3E4CF" stroke="#C8AC87" /><text x="170" y="242" text-anchor="middle" font-size="13" font-weight="600" fill="#8A602A">执行工具</text><text x="170" y="258" text-anchor="middle" font-size="10" fill="#8A602A">文件 · 终端 · 浏览器 · 子代理</text><text x="170" y="270" text-anchor="middle" font-size="8" fill="#8A602A">执行环境与权限约束</text><path d="M265 250 H310 V100 H268" stroke="#7B8797" stroke-width="1.5" fill="none" marker-end="url(#arr35)" /><text x="301" y="179" font-size="10" text-anchor="middle" transform="rotate(-90 301 179)" fill="currentColor">工具结果进入下一轮</text><path d="M117 172 H36 V212" stroke="#7B8797" fill="none" marker-end="url(#arr35)" /><rect x="10" y="214" width="54" height="36" rx="5" fill="#8199B5" fill-opacity=".2" stroke="#8199B5" /><text x="37" y="228" font-size="9" text-anchor="middle" fill="currentColor">结束</text><text x="37" y="241" font-size="9" text-anchor="middle" fill="currentColor">回复用户</text></svg>
```

简化的 Agent Loop，具体实现因 Harness 而异。

前面讲多轮对话时，听众已经知道一次用户消息可能产生多轮模型调用。这时候正好解释这些调用是怎么发生的。

➡️ **推荐用 Agent Loop 代替原来的五个组件卡片。** 重点讲还没介绍过的工具、执行环境、权限和循环机制，Context 和 Skill 一句话带过。

---

## Q36 — Harness Engineering 的实操部分，是不是主要展示一些大家不知道的功能？

原来的规划有四项：

| 功能 | 展示价值 |
|--------|--------|
| Subagents | 分派任务、并行处理 |
| 结构化绘图 | 生成和修改可编辑的图 |
| 文档批注 | 直接针对文档中的位置提出修改 |
| 网页批注 | 指着实际界面提出修改需求 |

其中绘图原本安排了一次比较完整的局部修改实验。

但现在 Prompt 和 Context 两节已经有不少实验了，Harness 这一节未必还需要设计一个严格的实验。展示实际好用的功能，本身就符合「基本知识和常用技巧」的定位。

➡️ **推荐把这里定位为实际功能展示和个人使用经验分享。** 不强行围绕交付验收展开，也不再做复杂的 Draw.io 与 Excalidraw 对照实验。

---

## Q37 — Magpie 和模型网关是否仍然保留？

原大纲想通过 Magpie 介绍 Harness 的外部边界，并且分享多模型管理技巧。

➡️ **推荐保留在 Harness Engineering 的末尾。** 作为一个相对独立的实用技巧，简单讲讲模型接入、切换和管理。不必为了引出 Magpie 而刻意讨论 Harness 的定义边界。

目前以上都是审阅中的结构建议，仓库文件还没有修改。

---

# you asked

message time: 2026-12-03 13:21:20

34 可以这么表示
35 前面肯定不能上loop，那还不涉及呢，到了harness这里用loop图表示是最好的，这才串成了harness。不过你这个图肯定还不行，后面针对这个图我会再精调，我记得有不少人画过pi的loop，完全可以借鉴
36 差不多就这四个吧，足够了，文档和网页批注合一起讲，这三个演示也不会太深入
37 保留，而且这里我估计就一页“outside the harness”，然后就切到magpie界面演示了。这一页我会提一嘴harness的定义（前面说的是那harness是什么呢，然后给了具体的组件，但没有给自然语言描述）和边界，顺带着“那边界外还有啥呢”引出magpie，这里我主要就是展示llm api网关的功能，以及隐私保护的功能

---

# chatgpt response

明白，Harness Engineering 就分成三个层次：**认识内部运行机制、展示实际功能、探索 Harness 的外部边界。**

## Harness Engineering · 已确定的安排

| 环节 | 展示形式 |
|--------|--------|
| Prompt、Context、Harness 的包含关系 | PPT |
| Harness 基本组件与 Agent Loop | 一张完整的 Loop 图，后续精调，可参考 Pi 的架构图 |
| Subagents | 现场演示 |
| 结构化绘图 | 现场演示 |
| 文档与网页批注 | 合并演示 |
| Outside the Harness | 一张 PPT，给出 Harness 的自然语言定义及边界 |
| Magpie | 切到实际界面，展示 LLM API 网关与隐私保护功能 |

不再制作独立的五组件介绍页，也不做绘图工具的完整对照实验。三个功能演示点到为止。

你把 Harness 的自然语言定义留到最后，我觉得是合适的：先通过 Loop 让大家知道它是怎么工作的，再讨论它究竟包含什么、边界在哪里。

「Outside the Harness」这一页可以承担理论收束和实际功能转场的双重作用。Magpie 的具体功能不必写满 PPT，对着真实界面讲就好。

---

# 最后一节 · 总结与后续学习方向

原 P17 的思路是用 Poteto 的 Agent Trust 曲线，告诉大家为什么现在所学的还只是入门。

我找到了相关的[演讲中文整理稿](https://blog.hyperindex.org/poteto-2000-prs-a-month-trust-agents/)。原图讨论的是从需要持续纠正少量 Agent，到能够信任更大规模的 Agent 并行工作的过程。其重点在于如何建立对 Agent 产出的信任，而不仅仅是并行数量。 [blog.hyperindex.org](https://blog.hyperindex.org/poteto-2000-prs-a-month-trust-agents/?utm_source=chatgpt.com) [article.clipfx.app](https://article.clipfx.app/agent-trust-ladder?utm_source=chatgpt.com)

原始幻灯片还没有核对，但内容方向和你的讲稿是吻合的。

## Grilling · 最后一节第一轮

❓ **Q38 — 是否保留 Poteto 的图，作为引出进阶方向的素材？**

前面讲的 Prompt、Context、Harness，实际上还是以人主动发起任务、与 Agent 协作为主。

如果以后要让多个 Agent 同时工作，甚至长时间自主工作，就还需要考虑结果验证、任务编排、知识管理等问题。

➡️ 推荐保留原图。用它说明为什么 Agent 使用还有很大的进阶空间，但不详细展开 Poteto 的整套方法论。

---

❓ **Q39 — 是否还需要单独制作一张进阶学习地图？**

原稿计划在 Poteto 的图之后，再展示一张自制的学习地图。

但我觉得既然演讲已经改名为「Agent 使用入门」，就不必在结尾再花太多时间介绍一套庞大的学习体系。

➡️ 推荐把 Poteto 的原图和几个你认为值得继续探索的方向放在同一页。例如：

# 我们今天讲到了哪里？

今天

**Agent 使用入门**

---

Prompt Engineering

Context Engineering

Harness Engineering

进一步探索

**更高程度的自动化**

---

Verification

Knowledge Management

Agent Orchestration

Long-running Agents

布局示意，具体进阶方向尚未确定。

---

❓ **Q40 — 最后是否回到开场的两个问题？**

原稿最后鼓励大家挑一件容易检查的工作试一下。这个建议没有问题，但整场已经有了比较完整的三层结构，最后也可以简单呼应开场。

➡️ 推荐用两三句话收束，不再重复知识点，也不讲太多鼓励性的话。让听众知道今天讲了什么，以及为什么这只是入门，就可以结束了。

这三项确定以后，我们就可以进行一次完整的结构复核，再着手整理新版讲稿和 PPT 内容规划。目前仍未修改仓库文件。

---

# you asked

message time: 2026-12-03 13:28:14

38 保留，这一块我觉得还挺值得讲一下的
39 不要，原计划“再展示一张自制的学习地图”应该指的是我会对着poteto的图画一个学习阶梯，因为5-10agents这个坎看着是数量的差别，实际上要学的东西非常非常多，所以会有一个曲线，会有一个台阶，放在一页里
40 不回头了，poteto信任曲线+学习阶梯就是结束页了，没有下一页了

---

# chatgpt response

明白，最后一页不是传统的总结页，而是通过 Poteto 的信任曲线，把听众的视野从入门拉到更深入的 Agent 使用方式。

## 最后一页 · Agent Trust 与学习阶梯

## 从使用 Agent 到信任 Agent

```svg
<svg viewBox="0 0 360 250" width="100%" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="trustarea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5788BC" stop-opacity=".17" /><stop offset="100%" stop-color="#5788BC" stop-opacity="0" /></linearGradient></defs><path d="M38 22 V206 H345" stroke="currentColor" stroke-opacity=".4" fill="none" /><path d="M43 186 C77 169 106 132 140 127 C178 124 180 109 207 82 S274 37 340 26 L340 206 H43Z" fill="url(#trustarea)" /><path d="M43 186 C77 169 106 132 140 127 C178 124 180 109 207 82 S274 37 340 26" stroke="#5788BC" stroke-width="2.5" fill="none" /><rect x="138" y="20" width="65" height="186" fill="#D9A04C" opacity=".09" /><path d="M44 196 H100 V171 H145 V140 H173 V107 H200 V79 H254 V48 H340" fill="none" stroke="#D29A46" stroke-width="2.5" stroke-linejoin="round" /><path d="M138 206 V20 M203 206 V20" stroke="#D29A46" stroke-dasharray="4 4" opacity=".65" /><text x="43" y="221" font-size="11" fill="currentColor">1 Agent</text><text x="170" y="221" text-anchor="middle" font-size="11" fill="currentColor">5–10 Agents</text><text x="340" y="221" text-anchor="end" font-size="11" fill="currentColor">更多 Agents</text><text x="46" y="163" font-size="10" fill="#5788BC">今天讲的内容</text><circle cx="44" cy="186" r="4" fill="#5788BC" /><text x="210" y="151" font-size="11" fill="currentColor">看似只是数量增加</text><text x="210" y="166" font-size="11" fill="currentColor">背后却有大量知识</text><text x="210" y="181" font-size="11" fill="currentColor">和工作方式的变化</text></svg>
```

信任曲线

学习阶梯

仅为双图叠加的构思示意，并非 Poteto 原图或实际测量曲线。具体形态与阶梯内容待定。

这一页真正值得讲的是：从一个 Agent 到多个 Agent，表面上看只是数量的变化，背后却涉及一系列知识和工作方式的变化。

这也是为什么整场分享叫「Agent 使用入门」。

---

## 全场 PPT 内容规划

至此，所有章节的审阅已经走完一轮。按照目前的决定重新整理，不再沿用旧 PPT 页码。

| 章节 | PPT 内容 |
|--------|--------|
| 开场 | ① 封面：Agent 使用入门 |
|  | ② 使用方式演变、两个问题及答案 |
| Prompt Engineering | ③ 三种常见 Prompt，Chat 风格展示 |
|  | ④ 模型厂商共通的 Prompt 模板 |
|  | ⑤ 遗忘曲线与 Harness 多轮调用示意 |
| Context Engineering | ⑥ Context 的组成 |
|  | ⑦ Skill 的本质与用途 |
|  | ⑧ SkillsBench v4 与 Frontmatter |
| Harness Engineering | ⑨ 三个 Engineering 的包含关系 |
|  | ⑩ Harness 组件与 Agent Loop |
|  | ⑪ Outside the Harness |
| 结束 | ⑫ Poteto 信任曲线与学习阶梯 |

**目前预计 12 张主要幻灯片**，其余内容通过实际软件界面、实验结果、网站和文件展示。页数不是硬性要求，制作时可以根据内容密度调整。

## 尚待准备的素材

- HTML Slide 实验的三种 Prompt、原始材料和实际结果。
- 厂商共通的 Prompt 模板。
- 模型遗忘曲线的原始研究图。
- 展示各 Harness 系统提示词的网站。
- 多次追加修改的 Thread，以及用于验证 Skill 的第二份同类任务。
- SkillsBench v4 数据图。
- 参考 Pi 绘制的 Agent Loop。
- 三项 Harness 功能演示素材。
- Magpie 网关与隐私保护演示。
- Poteto 原图及对应的学习阶梯。
