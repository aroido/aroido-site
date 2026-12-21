---
title: "The Phone-Sized Test That Changed Two Words"
date: "2026-12-21T09:58:54+09:00"
excerpt: "A narrow WebKit viewport changed the wording of a Snow Village task. Reopening both builds showed exactly what the shorter label bought us."
slug: "the-phone-sized-test-that-changed-two-words"
coverImage: "/assets/blog/the-phone-sized-test-that-changed-two-words/after.webp"
tags:
  - snow-village
  - ai-workflows
  - localization
  - testing
draft: false
---

“Find 3 gift” was about as far as the instruction got. The rest disappeared into an ellipsis, right beside a perfectly legible Directions button. A player could ask [Snow Village](https://snow.aroido.com/) to point the way before they could read what they were supposed to find.

The screenshot below comes from reopening an intermediate build of the game’s English and Japanese localization. Snow Village is a browser game set in a shared winter park. The small bar under the countdown gives you a task and a way to get directions. During the localization work, a Playwright run surfaced an English overflow in that bar on the iPhone SE browser profile. The fix in the pull request took up one line. It changed “Next to-do · ” to “Next: ”.

![Historical English Snow Village build at 320 pixels, with the task cut off after “Find 3 gift”](/assets/blog/the-phone-sized-test-that-changed-two-words/before.webp)

*The intermediate localization build, reopened in Playwright WebKit at 320 CSS pixels. The Directions button fits. Part of the task name is clipped.*

### The width belongs to the action

The bar has two jobs. On the left is the description of the next task, assembled from a prefix, the task name and its progress count. On the right is a button that starts directions. The button needs room to be legible and tappable. The task line has the remaining room. So every extra word at the beginning of that line comes out of the space available to tell the player what they can do.

“Next to-do” and “Next” both tell you where you are in the sequence. In this bar, “Find 3 gift boxes” carries the detail a player can act on. The change kept those words together on the screen without shrinking the button or moving any controls. It was a copy decision that took the layout into account.

![English Snow Village after the wording change, showing “Next: Find 3 gift boxes” beside Directions](/assets/blog/the-phone-sized-test-that-changed-two-words/after.webp)

*The follow-up commit reopened at the same 320 CSS pixels. The task name is now readable. The progress count still falls beyond the visible text.*

In our replay, the space for the text was 184 CSS pixels in both builds. WebKit reported 238 pixels of scroll width with the old wording and 190 with the new wording. The 48 pixels came out of the contents of the line. At this width and in this browser run, some text still exceeded the space. Reading the two frames side by side made the benefit specific. You can now see that you are looking for gift boxes, while the exact count of boxes already found is still out of view in the bar.

The screenshot also gives a translator somewhere to start. They can see the prefix beside the button and judge how much the two cues repeat each other. A spreadsheet with the strings on separate rows would make that relationship easy to miss.

### What the test record can tell an agent

The [localization pull request](https://github.com/aroido/snow-village/pull/22) records two problems from the browser run. One was an expectation for the application iframe URL. The URL now carried a language parameter, so the test needed to expect it. The other was the English guide overflow. That sent the work back to the product copy. Both required editing a file, but the important decision was which file reflected the intended behavior.

That distinction is easy to lose when handing an AI coding agent a failed run. “Fix the failing tests” leaves it to infer whether the assertion or the rendered page is wrong. For this bar, a better instruction is to state what must be readable and what must stay actionable, then ask the agent to enter the game in English, save the frame and report what the browser measured. The image lets someone else check whether the words that remain visible are the words the player actually needs.

The original pull request also records rerunning the affected specs after the fix. This replay asked a narrower question about the historical builds. We held the viewport width constant and opened each build through the game’s join screen. We then checked the visible task line and its measured width. A positive test result and a screenshot are useful at different levels of detail. The screenshot tells us exactly which information a visitor could read in that state.

![The follow-up Snow Village build at 375 pixels, where the English task and its progress count are both visible](/assets/blog/the-phone-sized-test-that-changed-two-words/wide.webp)

*The follow-up commit at 375 CSS pixels in Playwright WebKit. The full task and progress count fit here. This is a wider viewport than the historical comparison.*

There is a small trap in using scroll width as the only check. It tells you that a line extends past its container. It cannot tell you whether the missing part is a task name, a count, or a bit of punctuation. Two labels can overflow by the same amount and leave players with very different information. For a small game, I would keep the measurements in the test output and ask the reviewer to read the visible label before deciding how serious the failure is.

### Give the next review a sentence to check

An agent can take screenshots at three widths in the time it takes me to remember which browser profile ran last. I still need to say what I want a person to learn from each frame. For this case, I would start with “At the narrowest supported width, a player can read the full task name and start directions.” I would then decide separately whether the progress count has to be visible in that same bar or can be read from the task list. The answer changes what we should measure and how much space the copy can use.

I would keep the screenshots next to the test record with the commit, language, viewport width and steps to get there. A review that says “the English HUD fits” leaves too much to reconstruct. A record that shows where the ellipsis went gives the next person something concrete to check when a longer task arrives. In this case, the result worth carrying forward is simple. At the narrower width, shortening the prefix made room for the missing noun. The evidence also shows the next question to ask about the progress count.
