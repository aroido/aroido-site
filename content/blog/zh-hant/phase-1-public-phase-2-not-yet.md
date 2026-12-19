---
title: "面向多儲存庫團隊的 Claude Code Hooks 與斜槓命令"
date: "2026-03-09T09:15:00+09:00"
excerpt: "Claude Code 越來越強大，但多儲存庫團隊從共享的 hooks、專案命令和持久的評審關卡中得到的助力，比一次性的提示詞更大。"
slug: "claude-code-hooks-and-slash-commands-for-multi-repo-teams"
coverImage: "/assets/vibesmith-community/02-components-en-light.png"
tags:
  - claude-code
  - hooks
  - commands
draft: false
---

Claude Code 早已不只是「在終端裡向模型要程式碼」。Anthropic 目前的文件把它定位為一款 agentic 程式設計工具，能編輯檔案、執行命令、存取網路，並通過 MCP 引入外部上下文。

這很有用，但也給團隊帶來了新問題。一旦 Claude Code 能夠動手，你們共享的運作規則的品質，就比臨時提示詞的品質更重要。

對多儲存庫團隊而言，Claude Code 中槓桿最高的部分不是那些炫目的一次性會話，而是可以納入版本管理、複用並強制執行的部分，即 hooks、斜槓命令和專案記憶。

## 要點

- 團隊統一 hooks、命令和專案記憶之後，Claude Code 的價值會更大。
- 沒有跨儲存庫約束的儲存庫本地自動化，很快會變成命令漂移。
- 最好的 Claude Code 工作流可複用、可檢查，也可強制執行。

![VibeSmith 搜尋工作流的動畫，展示可複用的導航和上下文](/assets/vibesmith-community/01-search-demo.gif "VibeSmith 搜尋流程")

*工作流越是 agentic，沒有記錄在案的例外就越昂貴。*

## Claude Code 目前能為團隊提供什麼

Anthropic 的文件把 Claude Code 描述為一款原生執行在終端裡的工具，它可以：

- 根據白話描述建立功能
- 結合上下文除錯問題
- 瀏覽程式碼庫
- 自動完成 lint、解決合併衝突、生成發布說明之類的任務
- 通過 MCP 接入外部工具和資料來源

僅這個基礎就已經很重要。但真正的運維收益，是從不再把這個工具當作個人助手、而是當作共享基礎設施的時候開始的。

## hooks 是強制約束的起點

Claude Code 的 hooks 是這方面最清楚的例子之一。官方的 hooks 文件展示了放在 `.claude/settings.json` 裡的專案級配置、基於匹配器的執行，以及通過 hook 的退出碼阻止操作的能力。

這意味著 hooks 可以成為你的第一道真正的強制層，用於：

- 在寫入或編輯操作之後做風格檢查
- 在高風險操作之前做金鑰掃描
- 在大規模執行開始之前校驗提示詞
- 不應該依賴記憶的、特定於儲存庫的約束

重點不在於 hooks 存在，而在於 hooks 讓儲存庫能把策略變成可執行的行為。

這和「記得客客氣氣地請求模型」完全是兩個類別。

## 斜槓命令不只是快捷方式

Anthropic 的斜槓命令文件也比看上去更重要。自訂斜槓命令是存放在專案或使用者範圍內的 Markdown 檔案，可以包含 frontmatter、參數、檔案引用和模型偏好。

對團隊來說，這意味著你可以把這些可重複的任務打包起來：

- 安全評審提示詞
- 發布說明生成流程
- 遷移檢查清單
- 儲存庫初始化流程
- 針對特定子系統的評審模板

這一點很重要，因為真正的交付成本就藏在重複裡。如果每個儲存庫都用略有不同的方式提出同樣的調查，你擁有的不是 AI 優勢，而是提示詞漂移。

## 專案記憶只有保持一致才有用

Claude Code 還依賴通過 `CLAUDE.md` 實現的專案記憶。這很有用，但會帶來一個多儲存庫團隊熟悉的問題，一個儲存庫裡的專案記憶是更新過的，另一個儲存庫還是舊的，沒人確定哪個工作流才是當前的。

如果團隊不有意識地管理，hooks 和斜槓命令也會出現同樣的情況。

典型的失敗模式：

- 一個有用的 hook 只存在於一個儲存庫裡
- 自訂命令被複製了，卻沒帶上讓它們安全的底層前提
- `CLAUDE.md` 講了順利的路徑，卻沒講會攔住人的約束
- 一個儲存庫採用了接入 MCP 的工作流，其他儲存庫無法復現

到這個地步，團隊缺的不是 agent 的能力，而是系統層面的紀律。

## 我們在實踐中如何看待 Claude Code

對多儲存庫團隊，我們偏好的結構是：

1. 儲存庫級的共享上下文，說明建置、評審和發布的預期
2. 用專案 hooks 設定可強制執行的邊界
3. 用自訂斜槓命令承載可重複的工作流
4. 明確列出哪些命令、依賴和指令需要一起在各儲存庫間流轉

Claude Code 給團隊帶來更多槓桿，也會放大不一致。agent 越強，沒有記錄在案的例外代價越高。

這就是我們不斷回到同一個問題的原因：什麼被標準化了，存放在哪裡，團隊又如何跨儲存庫檢查它？

[VibeSmith](/projects/vibesmith/) 就是在這一層變得有意義的。比起零散的提示詞小勝利，我們更關心讓可複用的標準在眾多儲存庫間保持一致。

## 相關閱讀

- [Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼](/blog/cursor-rules-vs-agents-md/)
- [MCP 為 AI 程式設計工作流帶來了什麼改變，又有什麼沒變](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方參考資料

- [Claude Code 概覽](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Claude Code hooks](https://docs.anthropic.com/en/docs/claude-code/hooks)
- [Claude Code 斜槓命令](https://docs.anthropic.com/en/docs/claude-code/slash-commands)
- [Claude Code 發布說明](https://docs.anthropic.com/en/release-notes/claude-code)
