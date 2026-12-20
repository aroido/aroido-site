---
title: "面向多仓库团队的 GitLab Duo Agent Platform：治理从哪里开始"
date: "2026-03-06T09:30:00+09:00"
excerpt: "GitLab Duo Agent Platform 把 agents、flows、AGENTS.md 自定义、MCP 和生命周期集成拉得更近了。对多仓库团队来说，这是治理的起点，而不是终点。"
slug: "gitlab-duo-agent-platform-for-multi-repo-teams"
coverImage: "/assets/vibesmith-community/02-components-en-light.png"
tags:
  - gitlab-duo
  - governance
  - multi-repo
draft: false
---

GitLab 目前的 Duo Agent Platform 文档之所以有意思，是因为它把话题从单次对话式的辅助，推向了更完整的运作界面，包括 agents、flows、AI catalog、自定义规则、AGENTS.md 文件、MCP 客户端、MCP 服务端支持，以及知识图谱能力。

这对有多个仓库的团队很重要，因为 AI 编程系统通常就是在治理这一环上垮掉的。

问题很少是“agent 能不能写代码？”，而是 agent 周围的系统，能不能让它的行为在各个仓库、评审者和发布路径之间保持清晰可读。

## 要点

- GitLab Duo Agent Platform 的意义在于，它把 AI 的行为拉近了交付生命周期。
- 平台层面的治理有帮助，但仓库层面的标准仍然决定团队能否保持一致。
- 多仓库团队仍然需要清单、依赖可见性，以及跨仓库的推行纪律。

![VibeSmith 的工作流示意图，展示可复用的标准与发布影响](/assets/vibesmith/release-impact.svg "VibeSmith 发布影响")

*平台治理有帮助，但仓库层面的现实，仍然决定标准在落地时能否真正存活。*

## GitLab 现在发布了什么

根据 GitLab 目前的文档，Duo Agent Platform 是一个 AI 原生的界面，把多个助手嵌入到整个软件开发生命周期里。

文档中列出的功能包括：

- Agentic chat
- 基础、自定义和外部的 agents
- 用于多 agent 任务执行的 flows
- 一个 AI catalog
- 自定义规则和基于 AGENTS.md 的项目上下文
- 用于连接外部工具的 MCP 客户端
- 一个让外部 AI 工具回连 GitLab 的 MCP 服务端
- 用于更丰富代码理解的知识图谱

GitLab 的文档还指出，在 GitLab 18.8 及更高版本里，应当直接开启 Agent Platform，而不是依赖 beta 和实验性的开关。

这让它不止是一个研究演示，而是一个有明确主张的治理界面。

## 为什么这是真正的进步

对有多个仓库的团队来说，GitLab 的方向很重要，因为它让生命周期、权限和 agent 的行为靠得更近。

这立刻改善了几件事：

### 对话更贴近实际的交付

平台不再把 AI 编程当作一个单独的聊天产品，而是放在 issue、合并请求、CI/CD 和项目上下文的旁边。

### 团队专属的行为更容易讨论

自定义 agents、AGENTS.md 支持和代码评审指令，都为团队更有意识地写下自己的期望提供了地方。

### 外部上下文不再那么随意

MCP 客户端和服务端让连接周边工具链变得更容易，不必每次都另起炉灶设计一套集成方案。

这些都是有意义的进步。

## 但治理并不在平台层结束

这是我们反复提到的一点。

平台可以提供控制面，但它不会自动解决：

- 哪个仓库的标准是权威的
- 哪些可复用资产应该归在一起
- 复制一个组件时，哪些依赖需要跟着走
- 哪些规则在各仓库间的差异是有正当理由的，哪些只是意外的漂移
- 评审者如何快速理解跨多个仓库和 agent 界面发生了什么变化

这就是平台治理和仓库本地标准必须配合工作的原因。

## AGENTS.md 和 MCP 有用，但单靠它们仍不完整

GitLab 在 Agent Platform 里明确支持 AGENTS.md 和与 MCP 相关的工作流。我们认为这是正确的方向。

但这些工具周围需要一份一致的清单：

- 仓库指引存放在哪里？
- 哪些 agent 指令可以跨工具移植？
- 特定的工作流需要哪些 MCP 连接？
- 哪些是每个仓库共享的，哪些只限于一个产品？

没有这份清单，团队最终得到的仍然是一个个局部正确的孤岛。

## 我们如何看待 GitLab Duo 在技术栈中的位置

对多仓库团队，我们这样看待技术栈：

1. GitLab Duo Agent Platform，负责生命周期集成、治理界面和审批上下文
2. AGENTS.md、Cursor Rules、Claude Code 的 hooks 和命令这类仓库本地的文件，负责本地行为
3. 一个跨仓库的运作层，能在同一个地方展示可复用的资产、依赖和推行预期

第三层正是 VibeSmith 所针对的产品问题。

我们对 GitLab Duo 感兴趣，恰恰是因为它让治理更具体。但最难的部分仍然在更低的一层，那就是在以不同速度演进的各个仓库之间，让可复用的标准保持一致。

## 相关阅读

- [MCP 为 AI 编程工作流带来了什么改变，又有什么没变](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [Cursor Rules 与 AGENTS.md：团队该统一什么、放在哪里](/blog/cursor-rules-vs-agents-md/)
- [为什么多仓库 AI 编程在第三个仓库之后会变得混乱](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方参考资料

- [GitLab Duo Agent Platform](https://docs.gitlab.com/user/duo_agent_platform/)
- [GitLab Duo agents](https://docs.gitlab.com/user/duo_agent_platform/agents/)
- [GitLab Duo Agent Platform 入门](https://docs.gitlab.com/user/get_started/get_started_agent_platform/)
- [GitLab MCP 概览](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab Knowledge Graph](https://docs.gitlab.com/user/project/repository/knowledge_graph/)
