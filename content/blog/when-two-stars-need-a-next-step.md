---
title: "When a Two-Star Result Needs a Next Step"
date: "2026-12-02T19:05:31+09:00"
excerpt: "Why we kept the three-star target in Kkochi Pocha and used the season receipt to show players what they could change next."
slug: "when-two-stars-need-a-next-step"
coverImage: "/assets/kkochi-pocha/og-en.png"
tags:
  - kkochi-pocha
  - game-design
  - player-feedback
draft: false
---

On November 30, we were looking at the Tycoon mode in [Kkochi Pocha](https://kkochi.aroido.com/), our browser game about running a skewer stall. The season dashboard showed no three-star finishes. That left us with two questions. Was the dashboard missing results? And if it was counting them correctly, would a player who had just finished a season know what to do differently the next time?

## Quick takeaways

- Check which event can actually produce the result before interpreting an empty dashboard bucket.
- In a weighted score, the lowest percentage and the largest contribution to the shortfall can come from different categories.
- Put one concrete action beside the result, while the player still has the outcome in mind.

## Follow the result from the receipt to the dashboard

A Tycoon season advances on days played at tavern grade. The first six days can show season progress, but the star result appears on the seventh day’s receipt. That distinction determines what belongs in the dashboard. We traced the rating from the server’s season calculation to the day event and then to the aggregate. A daily event can exist without a season result. The dashboard counts a star rating only when the event carries one.

The completed receipts we reviewed agreed with the dashboard. At the time of that check, none had reached three stars. We also confirmed that playing on starts a new season with the same shop. This mattered for the next design decision. A player can carry an ingredient collection or a furnishing choice into another attempt, so the season receipt can help them decide what to do before they open again.

The early finishes left the difficulty question open. We could see where points went missing in those receipts, but we had little evidence about what players would achieve over repeat seasons. Lowering the cutoff at that point would have changed the goal while we were still learning how well we had explained it.

## Find the gap that matters to this score

The receipt already broke the result into four bars. Food reflects how the visits from judges went. Menu measures how much of the ingredient roster the shop owns. Mood comes from the furnishings placed in the shop, and Buzz comes from word of mouth across the season. Together they form a weighted score. Food contributes half, Menu a fifth, and Mood and Buzz contribute fifteen percent each.

Imagine a receipt where Food is at 85% and Mood is at 60%. These are made-up values. Mood has the shorter bar, with 40 percentage points between its current rating and a full bar. Since Mood contributes 15% of the total, that gap costs six points on a 100-point scale. Food is only 15 percentage points short of full, but it accounts for half the score, so its gap costs seven and a half points. If Menu and Buzz are full, the receipt shows the Food tip.

We used the same calculation for each category: multiply its weight by the part of the displayed rating that is missing. The receipt picks the biggest result. This tells us which category accounts for the most missing points on that receipt. It says little about how quickly someone can improve the category. Buying an available furnishing and improving every judge visit have different costs in time and effort. We wanted a reason to look at one part of the result, and the bars remain there for anyone weighing the other options.

## Give the player a verb

The missing piece was the connection between a label on the receipt and an action in the game. A low Menu bar might lead someone to change how they assemble skewers. The actual lever is ingredient ownership. The Menu tip points to acquiring more ingredients and mentions the condition for unlocking them. With Mood, it points to filling furnishing slots with better props. The Food tip focuses on getting the judge’s skewers right and serving them quickly. The Buzz tip connects the score to getting orders right across successive days.

We added one of those lines below the four bars whenever a completed season earned fewer than three stars. The position mattered. Just above the line are the scores that give it context. Just after reading it, the player can go back to the shop or play another day. We also expanded the season information to explain the four scoring areas before the player reaches the result.

We shipped the tips in all seven supported languages and kept the weights and cutoffs as they were. During development we rendered the result panel with scenarios that surfaced the Menu and Mood tips. That let us check the connection between the displayed result and the action underneath it. Whether more people earn three stars after seeing that line takes another observation, across seasons played after the change.

## Try it on a result screen of your own

Pick a result people can act on the next time they use your product. Start by finding out exactly when that result is recorded. If you compare a count of ordinary activity with a count of completed attempts, you can miss where the problem actually begins.

Next, take a sample result and read it from the user’s side. Can you name one action to try, and can you explain why it follows from the displayed result? Try again with two examples that should lead to different actions. In our case that meant checking that a shop short on ingredients received a different suggestion from a shop short on furnishings. The wording had to be specific enough for the player to find the right part of the game.

The next question for our season screen is whether people use that information when they return to the shop. A three-star finish takes a full season. The first opportunity to act on the feedback can come as soon as the receipt closes.
