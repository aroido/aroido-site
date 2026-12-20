---
title: "為什麼團隊應該在未使用的 AI 元件污染上下文之前清理它們"
date: "2026-03-11T18:40:00+09:00"
excerpt: "沒用的 skills、agents、commands、hooks 和 rules 不是被動的雜物。它們會增加搜尋雜訊、扭曲 AI 上下文，並讓跨儲存庫重用更危險，除非團隊有意識地清理。"
slug: "why-teams-should-prune-unused-ai-components"
coverImage: "/assets/vibesmith-community/01-dashboard-en-light.png"
tags:
  - vibesmith
  - ai-coding
  - component-operations
draft: false
---

如果你的團隊在 Cursor 和 Claude Code 的專案裡一直在積累 `skills`、`agents`、`commands`、`hooks` 和 `rules`，麻煩通常不是從你建立第十個元件時開始的，而是從沒有人說得清哪五個還在用時開始的。

那一刻，「元件重用」就悄悄變成了上下文污染。

未使用的 AI 元件並不因為還留在 Git 裡就是無害的。它們會出現在搜尋結果裡，會繼續可以被複製貼上到下一個儲存庫，會在團隊早已轉向別處之後，依然留在預設集裡。最糟的情況下，它們會變成過時的指令，被 agent 或操作者誤認為是目前的基準。

這就是基於使用情況的清理之所以重要的原因。

## 要點

- 未使用的 AI 元件，在產生明顯的 bug 之前，就已經產生了維運成本。
- 真正的問題不是儲存空間，而是搜尋雜訊、上下文含糊和不安全的重用。
- 近期的研究表明，儲存庫的上下文檔案可能提升也可能損害 AI 程式設計的表現，取決於它們是否相關、是否精簡。
- VibeSmith 在這裡有用，因為使用訊號、清單和依賴檢視，讓團隊可以比隨手刪檔案更有章法地清理元件。

![VibeSmith 儀表板，顯示全儲存庫的狀態、衝突和覆蓋情況](/assets/vibesmith-community/01-dashboard-en-light.png "VibeSmith 儀表板總覽")

*當團隊能在一個地方看到狀態、衝突和元件覆蓋情況，而不是憑記憶還原目前基準時，清理就容易多了。*

## 未使用的元件不是被動的雜物

在 AI 程式設計的工作流程裡，指令並不是只躺在磁碟上。它們常常參與上下文的組裝。

Cursor 的文件把 Rules 描述為可以被包含進模型上下文的可重用指令。Anthropic 的文件把 Claude Code 的記憶描述為分層的系統，全域和專案的記憶檔案會被自動讀取。Anthropic 還把子 agent 描述為擁有各自提示詞和上下文視窗的獨立專家。

這意味著，一個舊元件不只是「多餘的文件」，它可能成為候選的指令。

嚴格地說，未使用的元件並**不會**僅僅因為存在於儲存庫裡就增加 token 成本。成本出現在你的工作流程把它們取回模型上下文、搜尋結果、到職檢查清單或重用決策的時候。這個區別很重要，但它並沒有讓清理的問題變小，而是讓清理的目標更清楚，也就是清掉那些不斷進入真實決策流程的東西。

## 清理無關上下文的研究依據

Anthropic 的長上下文指南建議引用長篇材料中最相關的部分，讓模型要篩掉的雜訊更少。Google Research 關於程式碼語意查詢的工作同樣發現，隨著程式碼上下文變長、混進無關程式碼，模型的表現會下降。

最新的證據更直接。2026 年 2 月的兩篇 `AGENTS.md` 預印本，得出的主要結論不同，但指向同一個維運教訓：

- 一項研究報告稱，範圍明確的 `AGENTS.md` 檔案在若干場景裡提升了效率，並降低了執行時間或輸出 token 的成本
- 另一項研究發現，不必要或對齊不佳的 `AGENTS.md` 檔案會降低任務成功率，並讓推論成本上升超過百分之二十

這兩者並不是互相矛盾的產品資訊，而是對上下文品質的一個警告。

重點不是「多加一些標準檔案」，而是「讓生效的上下文集合保持相關、精簡和清晰」。

這正是為什麼基於使用情況的清理應該放進運作模式裡，而不是成為一項沒人負責的季度大掃除。

## 搜尋雜訊也是一種人力成本

這不只是 LLM 的問題。

Google 關於開發者如何搜尋程式碼的案例研究報告稱，開發者平均每天進行多次程式碼搜尋工作階段，大約十幾次查詢。在多儲存庫環境裡，每一個已經沒用的元件，都增加了搜尋結果看起來可信、指向的卻是過時內容的可能性。

這造成兩種傷害：

- 人們浪費時間去判斷哪個元件是目前的
- AI agent 和操作者更可能重用錯誤的檔案，因為它看起來仍然是正式的

元件清單越大，含糊不清的代價就越高。

![VibeSmith 元件清單，顯示跨專案的搜尋和歸屬中繼資料](/assets/vibesmith-community/02-components-en-light.png "VibeSmith 元件清單")

*清理專案通常從清單檢視開始，因為第一個問題不是「我們該刪什麼？」，而是「到底什麼在用？」*

## 為什麼應該由使用情況來主導清理

盲目刪除有風險，盲目保留也有風險。

務實的答案是先看使用情況，再核實依賴。

使用情況給你一份候選名單：

- 很久沒有被動過的元件
- 從未出現在目前工作流程裡的元件
- 用途相同、名字不同的重複元件
- 只是因為沒人願意當刪除它的人才留下來的元件

依賴給你一道安全檢查：

- 哪些元件仍然與在用的元件關聯
- 哪些看起來過時的檔案，其實在支撐一個現行的預設集或命令流程
- 哪裡的「小清理」會破壞另一個專案裡的重用

Google 關於單體程式碼庫的研究強調了可見性和集中式依賴管理的價值。Google Research 的 Smart Paste 研究也說明了複製貼上並不是中性的操作，貼上的程式碼經常需要結合上下文調整。同樣的邏輯適用於 AI 元件。當一條過時的規則或命令仍然可以跨專案重用時，團隊只差一次複製，就會在新儲存庫裡重現舊的錯誤。

所以一個有用的清理循環是：

1. 用使用情況找出可疑對象
2. 用依賴審查避免意外的破壞
3. 封存或刪除，以減少未來的含糊

## 團隊在清理之後得到什麼

如果清理做得仔細，收穫不只是表面上的。

### 1. 更乾淨的搜尋和更快的決策

第一個收穫是操作者和審查者不再翻檢那些已經沒用的選項。搜尋結果更精準，「哪個才是目前的？」這個問題也變短了。

### 2. 更低的上下文污染

更少的無關元件，意味著過時指令進入提示詞、到職文件或預設集套件的機會更少。這並不是說每次清理都會自動降低 token 開銷，而是說你減少了無關上下文被載入的可能範圍。

### 3. 更安全的跨儲存庫重用

你背負的無用清單越少，團隊把過時的規則集、hook 或 agent 複製進新儲存庫的可能性就越低。

### 4. 更可信的標準

只有當人們能分辨哪些在生效時，標準才有效。清理讓基準重新變得可見。

### 5. 更好的發布審查

當沒用的元件被移除或明確封存後，審查者花在理清某次改動用的是預期的運作模式，還是歷史遺留之物上的時間更少。

![VibeSmith 依賴圖，顯示相互關聯的元件和耦合路徑](/assets/vibesmith-community/03-dependencies-en-light.png "VibeSmith 依賴圖")

*使用情況告訴你該先檢查什麼。依賴的可見性告訴你，什麼可以安全地封存、合併或移除。*

## 一個實用的 VibeSmith 清理循環

如果你已經在用 VibeSmith，一個有力的清理工作流程是這樣的：

1. 從儀表板和元件清單開始，找出訊號低或明顯重複的元件。
2. 檢查哪些元件在目前專案裡仍然處於使用狀態，而不是憑直覺。
3. 在刪除任何可能仍在支撐現行預設集、hook 鏈或可重用命令路徑的東西之前，先開啟依賴圖。
4. 封存或移除未使用的、已被取代的或沒有負責人的元件。
5. 更新基準預設集或共享元件套件，讓下一個儲存庫不會繼承舊的雜物。
6. 衡量清理之後，搜尋、到職和重用決策是否變得更簡單。

這個維運的想法很簡單：

> 使用情況是候選名單，依賴審查是護欄

這比「刪掉看起來舊的東西」要持久得多。

## 重點不是為極簡而極簡

團隊取勝，不是因為檔案更少，而是因為現行的系統變得更容易信任。

你在各個儲存庫裡營運的 AI 程式設計元件越多，區分下面這些就越重要：

- 在用的與歷史的
- 可重用的與過時的
- 權威的與本地實驗

如果這條界線仍然模糊，清理就不是家務，而是系統維護。

這也是使用 VibeSmith 的理由所在。這款產品的價值不在於儲存了更多元件，而在於幫助團隊看清哪些元件是活的、有關聯的、值得繼續帶著走的。

如果你想先了解更寬泛的背景，可以從 [VibeSmith 產品頁面](/projects/vibesmith/)和我們之前的文章[為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)開始。

## 相關閱讀

- [為什麼多儲存庫 AI 程式設計在第三個儲存庫之後會變得混亂](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)
- [Cursor Rules 與 AGENTS.md：團隊應該在哪裡、統一什麼](/blog/cursor-rules-vs-agents-md/)
- [MCP 為 AI 程式設計工作流程帶來了什麼改變，又有什麼沒變](/blog/what-mcp-changes-for-ai-coding-workflows/)

## 官方參考資料

- [Cursor Rules for AI](https://docs.cursor.com/context/rules-for-ai)
- [Claude Code Memory](https://docs.anthropic.com/en/docs/claude-code/memory)
- [Claude Code Subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
- [Anthropic 長上下文技巧](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips)
- [How Developers Search for Code: A Case Study](https://research.google/pubs/how-developers-search-for-code-a-case-study/)
- [Advantages and Disadvantages of a Monolithic Codebase](https://research.google/pubs/advantages-and-disadvantages-of-a-monolithic-codebase/)
- [Smart Paste for Context-Aware Adjustments to Pasted Code](https://research.google/blog/smart-paste-for-context-aware-adjustments-to-pasted-code/)
- [Learning to Answer Semantic Queries Over Code](https://research.google/pubs/learning-to-answer-semantic-queries-over-code/)
- [Evaluating AGENTS.md's Effectiveness in Enhancing AI-Assisted Software Engineering](https://arxiv.org/abs/2602.16903)
- [On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents](https://arxiv.org/abs/2602.11252)
