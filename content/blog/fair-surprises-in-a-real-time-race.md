---
title: "Making a Surprise Fair in a Real-Time Race"
date: "2026-11-29T18:30:00+09:00"
excerpt: "Kkochi Pocha has a fickle customer who changes an order partway through. Triggering that change on a timer felt unfair. Triggering it on each player's own progress fixed it."
slug: "fair-surprises-in-a-real-time-race"
coverImage: "/assets/kkochi-pocha/og-en.png"
tags:
  - kkochi-pocha
  - game-design
draft: false
---

Surprises keep a racing game interesting. In [Kkochi Pocha](https://kkochi.aroido.com/), the harder modes include a fickle customer. Partway through building a skewer, the customer changes their mind and swaps one of the last three ingredients on the order for a different one from the same stage's bowls.

The first question was when the change should happen. The answer turned out to matter more than the twist itself.

## Quick takeaways

- A surprise on a shared timer hits players at different points in their build, which makes the race uneven.
- Triggering the change on each player's own progress means everyone meets the same surprise at the same point.
- The change never touches a piece that is already on the skewer.
- Because the rule ships with the round, the phone applies it instantly and the server judges with the same rule.

## Why a timer felt wrong

The simplest design is a clock. Ten seconds into the round, the order changes for everyone. Everyone sees the change at the same moment, so it looks fair on paper.

It falls apart once you watch people play. A fast player might already have placed the changed ingredient by the ten-second mark. A slower player might not have reached that part of the order yet, so the change costs them almost nothing. The surprise ends up punishing the players who are doing best.

A timer also has an unpleasant edge case. If the change lands on a piece that is already on your skewer, you now have to pull pieces off to fix it. That feels like the game took something away from you instead of challenging you.

## Progress as the trigger

We moved the trigger from the clock to each player's own build. The change for a given slot fires at the moment you skewer the piece two slots before it. Only your order changes at that moment, and other players get theirs when they reach the same point.

That gives three properties we wanted:

1. Everyone meets the surprise exactly once before serving.
2. Everyone has the same two-slot warning, regardless of speed.
3. A piece you have already placed is never changed.

All players in a room still receive the same order and the same change. The difference is only when each person meets it.

## Making it feel instant

A change that depends on each player's progress could easily feel laggy if the phone had to ask the server what happens next. Instead, the full set of rules for a round, including which slot will change and what it changes to, is sent to every phone when the round starts.

The phone applies the change the instant your swipe crosses the trigger point. The server holds the same rules and judges your serve against the order you actually saw. Both sides import the same rule module, so the change on screen and the change the server expects cannot drift apart.

## Stacking twists without overload

The fickle customer is one of several twists. In the hardest mode, the order sheet folds away after three and a half seconds, with two short peeks allowed per round. Later rounds can flip the order sheet upside down, cover one bowl with a lid, or show the order only as silhouettes. The order of the twists is fixed by round number, so players learn them one at a time before they start to combine.

When we combined twists, the same principle helped. Each twist should hit every player at the same point in their own build, and none should undo work a player has already done well.

## The general lesson

In a race, fairness has less to do with everyone seeing the same thing at the same second. It comes from every player facing the same challenge at the same point in their own attempt. Once we framed it that way, the fickle customer stopped feeling like bad luck and became something players could anticipate and beat.
