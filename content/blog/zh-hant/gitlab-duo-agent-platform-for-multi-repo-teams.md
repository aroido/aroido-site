---
title: "寫給多儲存庫團隊的 GitLab Duo Agent Platform：治理從哪裡開始"
date: "2026-03-06T09:30:00+09:00"
excerpt: "GitLab Duo Agent Platform 把 agents、flows、AGENTS.md 自訂、MCP 和生命週期整合拉得更近了。對多儲存庫團隊來說，這是治理的起點，而不是終點。"
slug: "gitlab-duo-agent-platform-for-multi-repo-teams"
coverImage: "/assets/vibesmith-community/02-components-en-light.png"
tags:
  - gitlab-duo
  - governance
  - multi-repo
draft: false
---

GitLab 目前的 Duo Agent Platform 文件之所以有意思，是因為它把話題從單次對話式的輔助，推向了更完整的運作介面，包括 agents、flows、AI catalog、自訂規則、AGENTS.md 檔案、MCP 用戶端、MCP 伺服器端支援，以及知識圖譜能力。

這對有多個儲存庫的團隊很重要，因為 AI 程式設計系統通常就是在治理這一環上垮掉的。

問題很少是「agent 能不能寫程式碼？」，而是 agent 周圍的系統，能不能讓它的行為在各個儲存庫、審查者和發布路徑之間保持清晰可讀。

## 要點

- GitLab Duo Agent Platform 的意義在於，它把 AI 的行為拉近了交付生命週期。
- 平台層面的治理有幫助，但儲存庫層面的標準仍然決定團隊能否保持一致。
- 多儲存庫團隊仍然需要清單、依賴可見性，以及跨儲存庫的上線紀律。

![VibeSmith 的工作流程示意圖，展示可重用的標準與發布影響](/assets/vibesmith/release-impact.svg "VibeSmith 發布影響")

*平台治理有幫助，但儲存庫層面的現實，仍然決定標準在落地時能否真正存活。*

## GitLab 現在發布了什麼

根據 GitLab 目前的文件，Duo Agent Platform 是一個 AI 原生的介面，把多個助手嵌入到整個軟體開發生命週期裡。

文件中列出的功能包括：

- Agentic chat
- 基礎、自訂和外部的 agents
- 用於多 agent 任務執行的 flows
- 一個 AI catalog
- 自訂規則和基於 AGENTS.md 的專案上下文
- 用於連線外部工具的 MCP 用戶端
- 一個讓外部 AI 工具回連 GitLab 的 MCP 伺服器端
- 用於更豐富程式碼理解的知識圖譜

GitLab 的文件還指出，在 GitLab 18.8 及更高版本裡，應當直接開啟 Agent Platform，而不是依賴 beta 和實驗性的開關。

這讓它不只是一個研究展示，而是一個有明確主張的治理介面。

## 為什麼這是真正的進步

對有多個儲存庫的團隊來說，GitLab 的方向很重要，因為它讓生命週期、權限和 agent 的行為靠得更近。

這立刻改善了幾件事：

### 對話更貼近實際的交付

平台不再把 AI 程式設計當作一個單獨的聊天產品，而是放在 issue、合併請求、CI/CD 和專案上下文的旁邊。

### 團隊專屬的行為更容易討論

自訂 agents、AGENTS.md 支援和程式碼審查指令，都為團隊更有意識地寫下自己的期望提供了地方。

### 外部上下文不再那麼隨意

MCP 用戶端和伺服器端讓連線周邊工具鏈變得更容易，不必每次都另起爐灶設計一套整合方案。

這些都是有意義的進步。

## 但治理並不在平台層結束

這是我們不斷回到的一點。

平台可以提供控制面，但它不會自動解決：

- 哪個儲存庫的標準是權威的
- 哪些可重用資產應該放在一起
- 複製一個元件時，哪些依賴需要跟著走
- 哪些規則在各儲存庫間的差異是有正當理由的，哪些只是意外的漂移
- 審查者如何快速理解跨多個儲存庫和 agent 介面發生了什麼變化

這就是平台治理和儲存庫本地標準必須配合工作的原因。

## AGENTS.md 和 MCP 有用，但單靠它們仍不完整

GitLab 在 Agent Platform 裡明確支援 AGENTS.md 和與 MCP 相關的工作流程。我們認為這是正確的方向。

但這些工具周圍需要一份一致的清單：

- 儲存庫指引存放在哪裡？
- 哪些 agent 指令可以跨工具移植？
- 特定的工作流程需要哪些 MCP 連線？
- 哪些是每個儲存庫共享的，哪些只限於一個產品？

沒有這份清單，團隊最終得到的仍然是一個個局部正確的孤島。

## 我們如何看待 GitLab Duo 在技術堆疊中的位置

對多儲存庫團隊，我們這樣看待技術堆疊：

1. GitLab Duo Agent Platform，負責生命週期整合、治理介面和核准上下文
2. AGENTS.md、Cursor Rules、Claude Code 的 hooks 和命令這類儲存庫本地的檔案，負責本地行為
3. 一個跨儲存庫的運作層，能在同一個地方展示可重用的資產、依賴和上線預期

第三層正是 VibeSmith 所針對的產品問題。

我們對 GitLab Duo 感興趣，恰恰是因為它讓治理更具體。但最難的部分仍然在更低的一層，那就是在以不同速度演進的各個儲存庫之間，讓可重用的標準保持一致。

## 相關閱讀

- [MCP 為 AI 程式設計工作流程帶來了什麼改變，又有什麼沒變](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼](/blog/cursor-rules-vs-agents-md/)
- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方參考資料

- [GitLab Duo Agent Platform](https://docs.gitlab.com/user/duo_agent_platform/)
- [GitLab Duo agents](https://docs.gitlab.com/user/duo_agent_platform/agents/)
- [GitLab Duo Agent Platform 入門](https://docs.gitlab.com/user/get_started/get_started_agent_platform/)
- [GitLab MCP 總覽](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab Knowledge Graph](https://docs.gitlab.com/user/project/repository/knowledge_graph/)
