---
title: "Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼"
date: "2026-03-10T10:00:00+09:00"
excerpt: "Cursor Rules 和 AGENTS.md 解決的是同一個問題的不同部分。有意識地同時使用兩者的團隊，能在各個儲存庫裡得到更持久的 AI 程式設計上下文。"
slug: "cursor-rules-vs-agents-md"
coverImage: "/assets/vibesmith-community/05-component-detail-en-light.png"
tags:
  - cursor
  - agents-md
  - standards
draft: false
---

如果你的團隊想統一 AI 程式設計的工作流程，問題不在於用 `Cursor Rules` 還是 `AGENTS.md`，真正的問題是，哪些內容應該放在工具專屬的上下文層，哪些應該保持可跨 agent 移植。

一旦你要跨多個儲存庫運作，這個區別就更重要了。

Cursor 的官方文件把 Rules 定位為持久、可重用、會被包含進模型上下文的指令。官方的 AGENTS.md 專案則把 AGENTS.md 定位為一種開放、寫給 agent 看的 Markdown 標準，適用於更廣泛的工具生態。GitLab Duo 的文件現在也明確支援 AGENTS.md，作為 Agent Platform 自訂功能中專案專屬上下文的一部分。

這兩者並不是互相競爭的想法，而是不同的層。

## 要點

- `AGENTS.md` 最適合作為跨工具可移植的儲存庫指引。
- Cursor Rules 最適合作為能感知路徑、專屬於 Cursor 的實作控制。
- 多儲存庫團隊需要在可移植的標準和工具本地的行為之間劃清邊界。

![VibeSmith 元件詳情檢視，顯示關聯的上下文和中繼資料](/assets/vibesmith-community/05-component-detail-en-light.png "VibeSmith 元件詳情")

*一旦上下文必須跨工具、跨儲存庫存續，檔案放在哪裡就成了一項系統層面的決定，而不再只是文件上的偏好。*

## Cursor Rules 擅長什麼

當你希望 Cursor 自己在某個儲存庫或子目錄裡表現一致時，Cursor Rules 最合適。

根據 Cursor 文件，Rules 可以是：

- 專案範圍的，放在 `.cursor/rules` 裡並納入版本控制
- 使用者範圍的，適用於你更廣泛的環境
- 按 glob 附加、一律套用、手動呼叫，或由 agent 請求

這很強大，因為它能把非常具體的行為附加到真實的程式碼路徑上。前端的規則可以不同於後端的規則。monorepo 裡的各個套件可以有不同的指令。你可以建立始終生效的規則檔案，或只在引用了相關檔案時才生效的規則檔案。

這讓 Cursor Rules 成為一個強大的、專屬於工具的控制層。

## AGENTS.md 擅長什麼

AGENTS.md 解決的是另一個問題。它給儲存庫提供一個可預期的位置，用來說明 AI 程式設計 agent 應該如何在這個專案裡工作。

AGENTS.md 官網把它描述為一種在許多 agent 生態中使用的簡單開放格式。GitLab Duo 的文件也把 AGENTS.md 視為提供專案專屬上下文的正式支援的方式。可移植性正是它的意義所在。

AGENTS.md 通常更適合放：

- 專案總覽和架構說明
- 環境設定和測試命令
- 審查預期
- 安全約束
- 部署或發布的注意事項
- 不應該被困在某一個 IDE 裡的團隊人為規範

這是即使團隊換了工具，你也希望一直可用的上下文。

## 我們的建議：兩者都用，但邊界要清晰

我們找到最清楚的分法是：

### 放進 AGENTS.md 的內容

- 建置和測試命令
- 核心的架構約束
- 安全和核准預期
- 發布和 PR 的說明
- 換工具之後仍應保留的全儲存庫約定

### 放進 Cursor Rules 的內容

- 針對特定路徑的指令
- 僅限 Cursor 的工作流程
- 限定範圍的實作模式
- 依賴 Cursor 規則匹配行為的可重用提示詞
- 只應在特定資料夾或任務中生效的指令

失敗的模式，是把這兩層混在一起，直到沒有人知道哪個檔案才是權威。

## 為什麼這在多儲存庫團隊裡更重要

在單一儲存庫裡，一套混亂的上下文系統仍然可能湊合著用。在多儲存庫環境裡，它會以可預見的方式失敗：

- 一個儲存庫有更新過的 Cursor 規則，其他儲存庫沒有
- AGENTS.md 說的是一回事，工具專屬的規則說的又是另一回事
- 新儲存庫繼承了一個檔案，卻漏掉了其餘的
- 審查者無法判斷某次改動是破壞了策略，還是只是用了不同的本地設定

這就是我們既關心標準的內容，也關心標準放在哪裡的原因。

## 我們偏好的運作模式

對於跨多個儲存庫工作的團隊，我們偏好分層的模式：

1. `AGENTS.md`，用於跨 agent、跨工具的儲存庫指引
2. `.cursor/rules` 或 `.claude/commands` 這類工具本地的檔案，用於工作流程的專門化
3. 一個更高層的系統，負責跨儲存庫的清單、重用、依賴追蹤和上線紀律

第三層正是 VibeSmith 派上用場的地方。一旦團隊在許多儲存庫裡重用指令和元件，問題就不再只是提示詞的品質，而是系統的可見性。

如果你們現在的工作流程仍然依賴某一個人記得「真正的」指令放在哪裡，那麼這項標準還不夠持久。

## 相關閱讀

- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)
- [寫給多儲存庫團隊的 Claude Code Hooks 與斜線命令](/blog/claude-code-hooks-and-slash-commands-for-multi-repo-teams/)
- [寫給多儲存庫團隊的 GitLab Duo Agent Platform：治理從哪裡開始](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)

## 官方參考資料

- [Cursor Rules](https://docs.cursor.com/en/context/rules)
- [AGENTS.md 官方專案](https://agents.md/)
- [GitLab Duo 的 AGENTS.md 文件](https://docs.gitlab.com/development/documentation/agents_md/)
- [GitLab Duo Agent Platform 自訂](https://docs.gitlab.com/user/duo_agent_platform/)
