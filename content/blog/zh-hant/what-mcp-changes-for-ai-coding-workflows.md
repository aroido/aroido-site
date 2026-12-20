---
title: "MCP 為 AI 程式設計工作流程帶來了什麼改變，又有什麼沒變"
date: "2026-03-08T15:00:00+09:00"
excerpt: "MCP 的意義在於把工具整合變成共享的協議。它本身並不能解決標準、命名、核准和依賴可見性的問題。"
slug: "what-mcp-changes-for-ai-coding-workflows"
coverImage: "/assets/vibesmith-community/03-dependencies-en-light.png"
tags:
  - mcp
  - ai-infrastructure
  - workflows
draft: false
---

Model Context Protocol 很容易被誇大。

有些團隊談起 MCP，好像它讓每個工具都能互通，就會自動修好 AI 程式設計工作流程。這太樂觀了。MCP 很重要，但它真正的價值更窄，也更偏結構層面。

截至 2026 年 3 月 11 日，MCP 官方規範頁面仍然把 `2025-06-18` 列為目前的協議版本。2025-06-18 的變更紀錄新增了結構化的工具輸出、更嚴謹的授權做法、elicitation，以及用於 HTTP 流程的 `MCP-Protocol-Version` 請求標頭等內容。Cursor 的文件展示了 MCP 如何成為把外部工具和資料接入程式開發流程的一種實用方式。GitLab 現在在 Duo 工作流程中同時支援 MCP 的用戶端和伺服器端。

這是實實在在的轉變，但它不是整個系統。

## 要點

- MCP 標準化了工具如何連線到能力和上下文。
- 它沒有標準化團隊策略、命名、審查關卡或依賴歸屬。
- 多儲存庫團隊在協議互通之上，仍然需要一個系統層。

![VibeSmith 依賴檢視，突出顯示隱藏的耦合路徑](/assets/vibesmith-community/03-dependencies-en-light.png "VibeSmith 依賴檢視")

*MCP 幫助 agent 連上工具和上下文。當工作在不同儲存庫之間流轉時，它並不會自動說明哪些依賴要放在一起考慮。*

## MCP 究竟標準化了什麼

從實際層面看，MCP 為 AI 工具提供了一種連線外部能力的共享方式。

這包括：

- 模型可以呼叫的工具
- 由伺服器提供的提示詞和可重用的工作流程
- 可以作為結構化上下文讀取的資源
- 定義邊界的 roots
- 用於收集結構化使用者輸入的 elicitation 流程
- 傳輸和授權方面的要求

這很重要，因為它減少了團隊為每一個新的工具組合所需要的客製膠水程式碼。

沒有共享協議，每一次連線都是一個一次性的整合問題。有了共享協議，整合問題就更容易遷移。

## MCP 在實務上給團隊帶來的改變

對於同時使用多種 AI 程式設計工具或 agent 介面的團隊，MCP 改善了三件重要的事。

### 1. 工具連線不那麼依賴具體工具

如果 Cursor、Claude Code 或 GitLab Duo 都能透過標準協議與外部系統對話，整合的情況就比一堆客製轉接器更容易理清。

### 2. 上下文更貼近工作流程

團隊不必再貼上連結、重新解釋結構，可以把問題追蹤器、文件、儲存庫資料和自訂服務直接接入工具介面。

### 3. 安全和核准變得更容易討論

整合一旦標準化，團隊就不用再從頭爭論每一座客製的橋，而可以在一個地方討論核准、認證和邊界策略。

這是有意義的維運改進。

## MCP 沒有解決什麼

這是我們最看重的部分。

MCP **沒有**解決：

- 各儲存庫之間哪些指令是權威的
- 工具名稱、伺服器和權限應該如何標準化
- 哪些可重用元件帶有隱藏的依賴
- 不同產品或環境的上線關卡有何不同
- 審查者應該如何解讀來自不同工具的 AI 生成改動

換句話說，MCP 解決的是互通性，沒有解決運作紀律。

這個區別，正是許多團隊在採用更新的 AI 工具之後仍然覺得混亂的原因。

## 正式使用時真正的問題是治理

MCP 進入技術堆疊之後，治理方面的問題變得更尖銳：

- 允許哪些伺服器？
- 哪些儲存庫繼承哪些伺服器設定？
- 哪些工具每次都需要核准？
- 在遠端或背景執行中，哪些資料來源是可以接受的？
- 如何防止某個儲存庫逐漸偏離其他儲存庫？

這些不是協議問題，而是系統設計問題。

## VibeSmith 的位置

我們把 MCP 看作堅實的基礎層，而不是最終答案。

我們關心的是協議互通之上的那一層，即可重用的標準、依賴的可見性，以及跨儲存庫一致的運作規則。如果你的團隊能連線更多工具，卻仍然說不清哪些可重用的部分應該放在一起，那麼這個系統就還稱不上解決了問題。

所以我們對 MCP 的興趣是務實的。它很重要，因為它降低了整合的摩擦。但真正的產品問題仍然是跨儲存庫的一致性。

## 相關閱讀

- [寫給多儲存庫團隊的 Claude Code Hooks 與斜線命令](/blog/claude-code-hooks-and-slash-commands-for-multi-repo-teams/)
- [寫給多儲存庫團隊的 GitLab Duo Agent Platform：治理從哪裡開始](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)
- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方參考資料

- [MCP 規範版本說明](https://modelcontextprotocol.io/specification/)
- [MCP 2025-06-18 變更紀錄](https://modelcontextprotocol.io/specification/2025-06-18/changelog)
- [Cursor MCP 文件](https://docs.cursor.com/context/model-context-protocol)
- [GitLab MCP 總覽](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab MCP 用戶端](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_clients/)
