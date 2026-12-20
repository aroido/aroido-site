---
title: "为什么团队应该在未使用的 AI 组件污染上下文之前清理它们"
date: "2026-03-11T18:40:00+09:00"
excerpt: "没用的 skills、agents、commands、hooks 和 rules 不是被动的杂物。它们会增加搜索噪声、扭曲 AI 上下文，并让跨仓库复用更危险，除非团队有意识地清理。"
slug: "why-teams-should-prune-unused-ai-components"
coverImage: "/assets/vibesmith-community/01-dashboard-en-light.png"
tags:
  - vibesmith
  - ai-coding
  - component-operations
draft: false
---

如果你的团队在 Cursor 和 Claude Code 的项目里一直在积累 `skills`、`agents`、`commands`、`hooks` 和 `rules`，麻烦通常不是从你创建第十个组件时开始的，而是从没有人说得清哪五个还在用时开始的。

那一刻，“组件复用”就悄悄变成了上下文污染。

未使用的 AI 组件并不因为还留在 Git 里就是无害的。它们会出现在搜索结果里，会继续可以被复制粘贴到下一个仓库，会在团队早已转向别处之后，依然留在预设里。最糟的情况下，它们会变成过时的指令，被 agent 或使用者误认为是当前的基线。

这就是基于使用情况的清理之所以重要的原因。

## 要点

- 未使用的 AI 组件，在产生明显的 bug 之前，就已经产生了运营成本。
- 真正的问题不是存储空间，而是搜索噪声、上下文含糊和不安全的复用。
- 近期的研究表明，仓库的上下文文件可能提升也可能损害 AI 编程的表现，取决于它们是否相关、是否精简。
- VibeSmith 在这里有用，因为使用信号、清单和依赖视图，让团队可以比随手删文件更有章法地清理组件。

![VibeSmith 仪表盘，显示全仓库的状态、冲突和覆盖情况](/assets/vibesmith-community/01-dashboard-en-light.png "VibeSmith 仪表盘概览")

*当团队能在一个地方看到状态、冲突和组件覆盖情况，而不是凭记忆还原当前基线时，清理就容易多了。*

## 未使用的组件不是被动的杂物

在 AI 编程的工作流里，指令并不是只躺在磁盘上。它们常常参与上下文的组装。

Cursor 的文档把 Rules 描述为可以被包含进模型上下文的可复用指令。Anthropic 的文档把 Claude Code 的记忆描述为分层的系统，全局和项目的记忆文件会被自动读取。Anthropic 还把子 agent 描述为拥有各自提示词和上下文窗口的独立专家。

这意味着，一个旧组件不只是“多余的文档”，它可能成为候选的指令。

严格地说，未使用的组件并**不会**仅仅因为存在于仓库里就增加 token 成本。成本出现在你的工作流把它们取回模型上下文、搜索结果、入职检查清单或复用决策的时候。这个区别很重要，但它并没有让清理的问题变小，而是让清理的目标更清楚：清掉那些不断进入真实决策流程的东西。

## 清理无关上下文的研究依据

Anthropic 的长上下文指南建议引用长篇材料中最相关的部分，让模型要筛掉的噪声更少。Google Research 关于代码语义查询的工作同样发现，随着代码上下文变长、混进无关代码，模型的表现会下降。

最新的证据更直接。2026 年 2 月的两篇 `AGENTS.md` 预印本，得出的主要结论不同，但指向同一个运作层面的教训：

- 一项研究报告称，范围明确的 `AGENTS.md` 文件在若干场景里提升了效率，并降低了运行时间或输出 token 的成本
- 另一项研究发现，不必要或对齐不佳的 `AGENTS.md` 文件会降低任务成功率，并让推理成本上升超过百分之二十

这两者并不是互相矛盾的信息，而是对上下文质量的一个警告。

重点不是“多加一些标准文件”，而是“让生效的上下文集合保持相关、精简和清晰”。

这正是为什么基于使用情况的清理应该放进运作模式里，而不是成为一项没人负责的季度大扫除。

## 搜索噪声也是一种人力成本

这不只是 LLM 的问题。

Google 关于开发者如何搜索代码的案例研究报告称，开发者平均每天进行多次代码搜索会话，大约十几次查询。在多仓库环境里，每一个已经没用的组件，都增加了搜索结果看起来可信、指向的却是过时内容的可能性。

这造成两种伤害：

- 人们浪费时间去判断哪个组件是当前的
- AI agent 和使用者更可能复用错误的文件，因为它看起来仍然是正式的

组件清单越大，含糊不清的代价就越高。

![VibeSmith 组件清单，显示跨项目的搜索和归属元数据](/assets/vibesmith-community/02-components-en-light.png "VibeSmith 组件清单")

*清理项目通常从清单视图开始，因为第一个问题不是“我们该删什么？”，而是“到底什么在用？”*

## 为什么应该由使用情况来主导清理

盲目删除有风险，盲目保留也有风险。

务实的答案是先看使用情况，再核实依赖。

使用情况给你一份候选名单：

- 很久没有被动过的组件
- 从未出现在当前工作流里的组件
- 用途相同、名字不同的重复组件
- 只是因为没人愿意动手删才留下来的组件

依赖给你一道安全检查：

- 哪些组件仍然与在用的组件关联
- 哪些看起来过时的文件，其实在支撑一个现行的预设或命令流程
- 哪里的“小清理”会破坏另一个项目里的复用

Google 关于单体代码库的研究强调了可见性和集中式依赖管理的价值。Google Research 的 Smart Paste 研究也说明了复制粘贴并不是中性的操作，粘贴的代码经常需要结合上下文调整。同样的逻辑适用于 AI 组件。当一条过时的规则或命令仍然可以跨项目复用时，团队只差一次复制，就会在新仓库里重现旧的错误。

所以一个有用的清理循环是：

1. 用使用情况找出可疑对象
2. 用依赖审查避免意外的破坏
3. 归档或删除，以减少未来的含糊

## 团队在清理之后得到什么

如果清理做得仔细，收获不只是表面上的。

### 1. 更干净的搜索和更快的决策

第一个收获是使用者和评审者不再翻检那些已经没用的选项。搜索结果更精准，“哪个才是当前的？”这个问题也更快有答案。

### 2. 更低的上下文污染

更少的无关组件，意味着过时指令进入提示词、入职文档或预设包的机会更少。这并不是说每次清理都会自动降低 token 开销，而是说你减少了无关上下文被加载的可能范围。

### 3. 更安全的跨仓库复用

你背着的无用存量越少，团队把过时的规则集、hook 或 agent 复制进新仓库的可能性就越低。

### 4. 更可信的标准

只有当人们能分辨哪些在生效时，标准才有效。清理让基线重新变得可见。

### 5. 更好的发布评审

当没用的组件被移除或明确归档后，评审者就不必花那么多时间去分辨，某次改动用的是预期的运作模式，还是历史遗留之物。

![VibeSmith 依赖图，显示相互关联的组件和耦合路径](/assets/vibesmith-community/03-dependencies-en-light.png "VibeSmith 依赖图")

*使用情况告诉你该先检查什么。依赖的可见性告诉你，什么可以安全地归档、合并或移除。*

## 一个实用的 VibeSmith 清理循环

如果你已经在用 VibeSmith，一个有力的清理工作流是这样的：

1. 从仪表盘和组件清单开始，找出信号低或明显重复的组件。
2. 检查哪些组件在当前项目里仍然处于使用状态，而不是凭直觉。
3. 在删除任何可能仍在支撑现行预设、hook 链或可复用命令路径的东西之前，先打开依赖图。
4. 归档或移除未使用的、已被取代的或没有负责人的组件。
5. 更新基线预设或共享组件包，让下一个仓库不会继承旧的杂物。
6. 衡量清理之后，搜索、入职和复用决策是否变得更简单。

运作上的思路很简单：

> 使用情况是候选名单，依赖审查是护栏

这比“删掉看起来旧的东西”要持久得多。

## 重点不是为极简而极简

团队取胜，不是因为文件更少，而是因为现行的系统变得更容易信任。

你在各个仓库里运营的 AI 编程组件越多，区分下面这些就越重要：

- 在用的与历史的
- 可复用的与过时的
- 权威的与本地实验

如果这条界线仍然模糊，清理就不是打扫卫生，而是系统维护。

这也是使用 VibeSmith 的理由所在。这款产品的价值不在于存储了更多组件，而在于帮助团队看清哪些组件是活的、有关联的、值得继续带着走的。

如果你想先了解更宽泛的背景，可以从 [VibeSmith 产品页面](/projects/vibesmith/)和我们之前的文章[为什么多仓库 AI 编程在第三个仓库之后会变得混乱](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)开始。

## 相关阅读

- [为什么多仓库 AI 编程在第三个仓库之后会变得混乱](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)
- [Cursor Rules 与 AGENTS.md：团队该统一什么、放在哪里](/blog/cursor-rules-vs-agents-md/)
- [MCP 为 AI 编程工作流带来了什么改变，又有什么没变](/blog/what-mcp-changes-for-ai-coding-workflows/)

## 官方参考资料

- [Cursor Rules for AI](https://docs.cursor.com/context/rules-for-ai)
- [Claude Code Memory](https://docs.anthropic.com/en/docs/claude-code/memory)
- [Claude Code Subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
- [Anthropic 长上下文技巧](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips)
- [How Developers Search for Code: A Case Study](https://research.google/pubs/how-developers-search-for-code-a-case-study/)
- [Advantages and Disadvantages of a Monolithic Codebase](https://research.google/pubs/advantages-and-disadvantages-of-a-monolithic-codebase/)
- [Smart Paste for Context-Aware Adjustments to Pasted Code](https://research.google/blog/smart-paste-for-context-aware-adjustments-to-pasted-code/)
- [Learning to Answer Semantic Queries Over Code](https://research.google/pubs/learning-to-answer-semantic-queries-over-code/)
- [Evaluating AGENTS.md's Effectiveness in Enhancing AI-Assisted Software Engineering](https://arxiv.org/abs/2602.16903)
- [On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents](https://arxiv.org/abs/2602.11252)
