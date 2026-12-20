---
title: "寫給多儲存庫團隊的 Claude Code Hooks 與斜線命令"
date: "2026-03-09T09:15:00+09:00"
excerpt: "Claude Code 越來越強大，但對多儲存庫團隊來說，共享的 hooks、專案命令和長期有效的審查關卡，比一次性的提示詞更有幫助。"
slug: "claude-code-hooks-and-slash-commands-for-multi-repo-teams"
coverImage: "/assets/vibesmith-community/02-components-en-light.png"
tags:
  - claude-code
  - hooks
  - commands
draft: false
---

Claude Code 早已不只是「在終端機裡向模型要程式碼」。Anthropic 目前的文件把它定位為一款 agentic 程式設計工具，能編輯檔案、執行命令、存取網路，並透過 MCP 引入外部上下文。

這很有用，但也給團隊帶來了新問題。一旦 Claude Code 能夠動手，你們共享的運作規則的品質，就比臨時提示詞的品質更重要。

對多儲存庫團隊而言，Claude Code 中效益最高的部分不是那些炫目的一次性對話，而是可以納入版本控制、重用並強制執行的部分，即 hooks、斜線命令和專案記憶。

## 要點

- 團隊統一 hooks、命令和專案記憶之後，Claude Code 的價值會更大。
- 沒有跨儲存庫約束的儲存庫本地自動化，很快會變成命令漂移。
- 最好的 Claude Code 工作流程可重用、可檢查，也可強制執行。

![VibeSmith 搜尋工作流程的動畫，展示可重用的導覽和上下文](/assets/vibesmith-community/01-search-demo.gif "VibeSmith 搜尋流程")

*工作流程越是 agentic，沒有記錄在案的例外就越昂貴。*

## Claude Code 目前能為團隊提供什麼

Anthropic 的文件把 Claude Code 描述為一款直接在終端機裡執行的工具，它可以：

- 根據白話描述建立功能
- 結合上下文除錯問題
- 瀏覽程式碼庫
- 自動完成 lint、解決合併衝突、生成版本說明之類的任務
- 透過 MCP 接入外部工具和資料來源

僅這個基礎就已經很重要。但真正的維運收益，是從不再把這個工具當作個人助手、而是當作共享基礎設施的時候開始的。

## hooks 是強制約束的起點

Claude Code 的 hooks 是這方面最清楚的例子之一。官方的 hooks 文件展示了放在 `.claude/settings.json` 裡的專案層級設定、依比對器（matcher）執行，以及透過 hook 的結束代碼阻止操作的能力。

這意味著 hooks 可以成為你的第一道真正的強制層，用於：

- 在寫入或編輯操作之後做風格檢查
- 在高風險操作之前做機密掃描
- 在大規模執行開始之前驗證提示詞
- 不該只靠記憶的儲存庫專屬約束

重點不在於 hooks 存在，而在於 hooks 讓儲存庫能把策略變成可執行的行為。

這和「記得客客氣氣地請求模型」完全是兩回事。

## 斜線命令不只是捷徑

Anthropic 的斜線命令文件也比看上去更重要。自訂斜線命令是存放在專案或使用者範圍內的 Markdown 檔案，可以包含 frontmatter、參數、檔案參照和模型偏好。

對團隊來說，這意味著你可以把這些可重複的任務打包起來：

- 安全審查提示詞
- 版本說明生成流程
- 遷移檢查清單
- 儲存庫初始化流程
- 針對特定子系統的審查範本

這一點很重要，因為真正的交付成本就藏在重複裡。如果每個儲存庫都用略有不同的方式提出同樣的調查，你擁有的不是 AI 優勢，而是提示詞漂移。

## 專案記憶只有保持一致才有用

Claude Code 還依賴透過 `CLAUDE.md` 實作的專案記憶。這很有用，但會帶來一個多儲存庫團隊熟悉的問題，一個儲存庫裡的專案記憶是更新過的，另一個儲存庫還是舊的，沒人確定哪個工作流程才是目前的。

如果團隊不有意識地管理，hooks 和斜線命令也會出現同樣的情況。

典型的失敗模式：

- 一個有用的 hook 只存在於一個儲存庫裡
- 自訂命令被複製了，卻沒帶上讓它們安全的底層前提
- `CLAUDE.md` 只講了順利時的流程，卻沒講會把人擋下來的約束
- 一個儲存庫採用了接入 MCP 的工作流程，其他儲存庫無法重現

到這個地步，團隊缺的不是 agent 的能力，而是系統層面的紀律。

## 實務上我們如何看待 Claude Code

對多儲存庫團隊，我們偏好的結構是：

1. 儲存庫級的共享上下文，說明建置、審查和發布的預期
2. 用專案 hooks 設定可強制執行的邊界
3. 用自訂斜線命令承載可重複的工作流程
4. 明確列出哪些命令、依賴和指令需要一起在各儲存庫間流轉

Claude Code 給團隊帶來更多槓桿，也會放大不一致。agent 越強，沒有記錄在案的例外代價越高。

這就是我們不斷回到同一個問題的原因：什麼被標準化了，存放在哪裡，團隊又如何跨儲存庫檢查它？

[VibeSmith](/projects/vibesmith/) 就是在這一層變得有意義的。比起零散的提示詞小勝利，我們更關心讓可重用的標準在眾多儲存庫間保持一致。

## 相關閱讀

- [Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼](/blog/cursor-rules-vs-agents-md/)
- [MCP 為 AI 程式設計工作流程帶來了什麼改變，又有什麼沒變](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 官方參考資料

- [Claude Code 總覽](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Claude Code hooks](https://docs.anthropic.com/en/docs/claude-code/hooks)
- [Claude Code 斜線命令](https://docs.anthropic.com/en/docs/claude-code/slash-commands)
- [Claude Code 版本說明](https://docs.anthropic.com/en/release-notes/claude-code)
