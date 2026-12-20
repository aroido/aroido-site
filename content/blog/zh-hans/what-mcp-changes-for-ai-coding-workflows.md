---
title: "MCP 为 AI 编程工作流带来了什么改变，又有什么没变"
date: "2026-03-08T15:00:00+09:00"
excerpt: "MCP 的意义在于把工具集成变成共享的协议。它本身并不能解决标准、命名、审批和依赖可见性的问题。"
slug: "what-mcp-changes-for-ai-coding-workflows"
coverImage: "/assets/vibesmith-community/03-dependencies-en-light.png"
tags:
  - mcp
  - ai-infrastructure
  - workflows
draft: false
---

Model Context Protocol 很容易被夸大。

有些团队谈起 MCP，好像它让每个工具都能互通，就会自动修好 AI 编程工作流。这太乐观了。MCP 很重要，但它真正的价值更窄，也更偏结构层面。

截至 2026 年 3 月 11 日，MCP 官方规范页面仍然把 `2025-06-18` 列为当前的协议版本。2025-06-18 的更新日志新增了结构化的工具输出、更强的授权机制、elicitation，以及用于 HTTP 流程的 `MCP-Protocol-Version` 请求头等内容。Cursor 的文档展示了 MCP 如何成为把外部工具和数据接入编程循环的一种实用方式。GitLab 现在在 Duo 工作流中同时支持 MCP 的客户端和服务端。

这是实实在在的转变，但它不是整个系统。

## 要点

- MCP 标准化了工具如何连接到能力和上下文。
- 它没有标准化团队策略、命名、评审关卡或依赖归属。
- 多仓库团队在协议互通之上，仍然需要一个系统层。

![VibeSmith 依赖视图，突出显示隐藏的耦合路径](/assets/vibesmith-community/03-dependencies-en-light.png "VibeSmith 依赖视图")

*MCP 帮助 agent 触达工具和上下文。当工作在不同仓库之间流转时，它并不会自动说明哪些依赖要放在一起考虑。*

## MCP 究竟标准化了什么

从实际层面看，MCP 为 AI 工具提供了一种连接外部能力的共享方式。

这包括：

- 模型可以调用的工具
- 由服务器提供的提示词和可复用的工作流
- 可以作为结构化上下文读取的资源
- 定义边界的 roots
- 用于收集结构化用户输入的 elicitation 流程
- 传输和授权方面的要求

这很重要，因为它减少了团队原本要为每一种新的工具组合编写的定制胶水代码。

没有共享协议，每一次连接都是一个一次性的集成问题。有了共享协议，集成问题就变得更可移植。

## MCP 在实践中给团队带来的改变

对于同时使用多种 AI 编程工具或 agent 界面的团队，MCP 改善了三件重要的事。

### 1. 工具连接不那么依赖具体工具

如果 Cursor、Claude Code 或 GitLab Duo 都能通过标准协议与外部系统对话，集成的情况就比一堆定制适配器更容易理清。

### 2. 上下文更贴近工作流

团队不必再粘贴链接、重新解释结构，可以把问题跟踪器、文档、仓库数据和自定义服务直接接入工具界面。

### 3. 安全和审批变得更容易讨论

集成一旦标准化，团队就不用再从头争论每一座定制的桥，而可以在一个地方讨论审批、认证和边界策略。

这是有实际意义的运作改进。

## MCP 没有解决什么

这是我们最看重的部分。

MCP **没有**解决：

- 各仓库之间哪些指令是权威的
- 工具名称、服务器和权限应该如何标准化
- 哪些可复用组件带有隐藏的依赖
- 不同产品或环境的上线关卡有何不同
- 评审者应该如何解读来自不同工具的 AI 生成改动

换句话说，MCP 解决的是互操作性，没有解决运作纪律。

这个区别，正是许多团队在采用更新的 AI 工具之后仍然觉得混乱的原因。

## 真正的生产问题是治理

MCP 进入技术栈之后，治理方面的问题变得更尖锐：

- 允许哪些服务器？
- 哪些仓库继承哪些服务器配置？
- 哪些工具每次都需要审批？
- 在远程或后台执行中，哪些数据源是可以接受的？
- 如何防止某个仓库逐渐偏离其他仓库？

这些不是协议问题，而是系统设计问题。

## VibeSmith 的位置

我们把 MCP 看作坚实的基础层，而不是最终答案。

我们关心的是协议互通之上的那一层：可复用的标准、依赖的可见性，以及跨仓库一致的运作规则。如果你的团队能连接更多工具，却仍然说不清哪些可复用的部分应该归在一起，那么这套系统就还算不上解决了问题。

所以我们对 MCP 的兴趣是务实的。它很重要，因为它降低了集成的摩擦。但真正的产品问题仍然是跨仓库的一致性。

## 相关阅读

- [面向多仓库团队的 Claude Code Hooks 与斜杠命令](/blog/claude-code-hooks-and-slash-commands-for-multi-repo-teams/)
- [面向多仓库团队的 GitLab Duo Agent Platform：治理从哪里开始](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)
- [为什么多仓库 AI 编程在第三个仓库之后会变得混乱](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方参考资料

- [MCP 规范版本说明](https://modelcontextprotocol.io/specification/)
- [MCP 2025-06-18 更新日志](https://modelcontextprotocol.io/specification/2025-06-18/changelog)
- [Cursor MCP 文档](https://docs.cursor.com/context/model-context-protocol)
- [GitLab MCP 概览](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab MCP 客户端](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_clients/)
