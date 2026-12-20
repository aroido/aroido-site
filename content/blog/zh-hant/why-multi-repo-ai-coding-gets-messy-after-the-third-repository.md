---
title: "為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂"
date: "2026-03-11T11:30:00+09:00"
excerpt: "Cursor、Claude Code、MCP 和 GitLab Duo 能很快加速一個儲存庫。真正的系統問題，從標準、依賴和上下文必須在許多儲存庫之間存續時才開始。"
slug: "why-multi-repo-ai-coding-gets-messy-after-the-third-repository"
coverImage: "/assets/vibesmith-community/01-dashboard-en-light.png"
tags:
  - multi-repo
  - ai-coding
  - vibesmith
draft: false
---

如果你的團隊已經在一個儲存庫裡使用 Cursor、Claude Code、MCP 或 GitLab Duo，早期的體驗可能顯得出奇地乾淨。單一儲存庫掩蓋了大量的協調成本。

然後第二個、第三個儲存庫出現了。有人手動複製規則。有人漏掉了一個 MCP 伺服器。有人移植了提示詞檔案，卻沒帶上相關的 hook。一個 background agent 在某個儲存庫裡用一套工作流程修了程式碼，而這套工作流程在下一個儲存庫裡並不存在。問題不再是「我們該用哪個 AI 工具？」，而變成了「怎樣讓我們的運作標準在所有這些儲存庫裡保持一致？」

這就是 VibeSmith 想要解決的核心問題。

## 要點

- 多儲存庫的 AI 程式設計，通常先在標準層出問題，然後才在模型層出問題。
- Cursor、Claude Code、MCP 和 GitLab Duo 在局部都有幫助，但團隊仍然需要跨儲存庫的運作紀律。
- 代價最高的失敗是設定漂移、隱藏的依賴，以及儲存庫之間薄弱的交接。

![VibeSmith 儀表板，顯示全儲存庫的狀態、衝突和覆蓋情況](/assets/vibesmith-community/01-dashboard-en-light.png "VibeSmith 儀表板總覽")

*多儲存庫 AI 團隊的一種失敗模式，是沒有人能在同一個畫面裡看到，哪些標準和可重用資產實際處於生效狀態。*

## 第一個儲存庫會騙你

第一個儲存庫往往讓團隊過於自信，因為局部的成功掩蓋了跨儲存庫的漂移。

在第一個儲存庫裡通常看起來沒問題的事：

- 一套 `AGENTS.md`、`CLAUDE.md` 或 `.cursor/rules` 的設定，似乎還能管得過來。
- 一組 MCP 連線，感覺很容易記住。
- 一兩個可重用的元件，仍然可以手動複製。
- 審查者可以把工作流程裝在腦子裡。

到了第三、第四個儲存庫開始出問題的事：

- 設定方面的知識存在於聊天記錄裡，而不是納入版本控制的指令裡。
- 規則按工具各自分叉，而不是反映同一套團隊標準。
- 隱藏的依賴要等重用失敗之後才暴露出來。
- 發布時的審查發現假設不一致，已經太晚了。

問題不只是「AI 上下文」，而是運作上的漂移。

## 最新的工具仍然留下系統層面的缺口

Cursor、Anthropic、GitLab 和 MCP 目前的文件，都指向能力更強的 agent 工作流程。

- Cursor 的文件介紹了持久的專案規則、MCP 整合和 background agents。
- Anthropic 的文件介紹了 Claude Code 的 hooks、斜線命令、專案記憶，以及在終端機中使用 MCP。
- GitLab 的文件介紹了 Duo Agent Platform，包括 agents、flows、AGENTS.md 自訂、MCP 用戶端和知識圖譜功能。
- MCP 本身也在不斷發展，成為真正的互通層，而不再是臨時拼湊的工具膠水。

這些都很重要。但這些功能沒有一項能自動解決你們團隊的跨儲存庫一致性。

這就是為什麼多儲存庫 AI 程式設計會成為一個系統問題。你們的團隊現在有三個獨立的問題要回答：

1. 每個 agent 應該看到哪些指令？
2. 每個儲存庫應該連線哪些工具？
3. 哪些依賴、元件和發布檢查必須一起變動？

當這些答案分散在各儲存庫的專屬檔案、本地工具設定和口耳相傳的記憶裡時，團隊會在短時間內變快，總體上卻變慢。

## 問題已經存在的四個訊號

要知道這個問題存在，並不需要一次大規模的平台遷移。這些訊號通常就夠了：

### 1. 專案啟動的品質參差不齊

新儲存庫一開始就在規則、提示詞、hooks 和 MCP 設定上重複同樣的爭論，因為沒有人能指出一個可信的基準。

### 2. 重用只成功了一部分

一個元件被搬走了，但它關聯的命令或依賴沒有跟著走。複製過來的資產剛好夠通過早期檢查，然後在後面失敗。

### 3. 審查者失去信心

當 AI 生成的改動從不同的工具和儲存庫湧來，審查者花在還原意圖上的時間，比驗證實際改動的時間更多。

### 4. 你最好的操作者變成了隱藏的整合層

最後總有一個人記得哪個儲存庫有正確的命令，更好的規則檔案在哪裡，以及哪個工作流程真正安全。這種做法無法規模化。

## 更好的多儲存庫標準是什麼樣的

目標不是強迫每個儲存庫看起來一模一樣，而是讓運作模式清晰可讀。

對我們來說，這意味著標準應該讓四件事一目瞭然：

- 共享的指令：哪些規則、記憶和 agent 指引是權威的
- 共享的工具面：預期有哪些 MCP 伺服器、hooks、斜線命令和 agent 能力
- 共享的依賴檢視：哪些可重用的部分帶有隱藏的耦合
- 共享的發布把關：改動上線之前必須檢查什麼

這就是「我們使用 AI 程式設計工具」和「我們執行一個 AI 程式設計系統」之間的差距。

## VibeSmith 的位置

VibeSmith 並不打算取代 Cursor、Claude Code、GitLab Duo 或 MCP。它們都是技術堆疊裡的重要部分。

這款產品瞄準的是它們之上的一層，也就是團隊運作層，可重用的標準、元件和依賴必須在這一層裡跨儲存庫保持一致。如果同樣的設定爭論不斷重現，這一層就值得產品化。

如果你覺得這聽起來很熟悉，可以從 [VibeSmith 產品頁面](/projects/vibesmith/)開始。

## 相關閱讀

- [Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼](/blog/cursor-rules-vs-agents-md/)
- [MCP 為 AI 程式設計工作流程帶來了什麼改變，又有什麼沒變](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [寫給多儲存庫團隊的 GitLab Duo Agent Platform：治理從哪裡開始](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)

## 官方參考資料

- [Cursor Rules](https://docs.cursor.com/en/context/rules)
- [Cursor MCP](https://docs.cursor.com/context/model-context-protocol)
- [Claude Code 總覽](https://docs.anthropic.com/en/docs/claude-code/overview)
- [GitLab Duo Agent Platform](https://docs.gitlab.com/user/duo_agent_platform/)
- [MCP 規範版本說明](https://modelcontextprotocol.io/specification/)
