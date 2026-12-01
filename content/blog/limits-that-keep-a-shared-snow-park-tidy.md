---
title: "The Small Limits That Keep a Shared 40-Person Snow Park Tidy"
date: "2026-11-29T19:30:00+09:00"
excerpt: "In Snow Village, up to forty people share one park, and everyone can build snowmen and hang ornaments. Without limits the park would fill with clutter in an hour. Here are the caps, timers, and melt rules we use."
slug: "limits-that-keep-a-shared-snow-park-tidy"
coverImage: "/assets/snow-village/winter-market.png"
tags:
  - snow-village
  - multiplayer
  - game-design
draft: false
---

[Snow Village](https://snow.aroido.com/) is a shared winter park in the browser. Up to forty real people can be in one room at a time. Everyone can roll snowballs, stack them into snowmen, hang ornaments on a shared tree, and pick up gifts hidden around the park.

Shared building is the best part of a space like this, and it is also how a space gets ruined. If every visitor leaves three half-built snowmen behind, the park is a field of lumps by evening. We do not have moderators watching the park, so the rules themselves have to keep it tidy.

## Quick takeaways

- Every shared object has a room limit and a lifetime.
- Snowmen melt five minutes after they are finished or abandoned, with a visible melting effect.
- Each person can keep at most two snowmen, and starting a third melts their oldest finished one.
- A full room makes space by melting the oldest finished snowman, so newcomers can always build.
- Idle visitors are warned at nine minutes and leave at ten, without automatic reconnection.

## Snowballs that stack the way you expect

A snowball grows as you roll it, up to a fixed maximum size, and snowmen can be stacked up to three tiers. We decided early that the game would never quietly fix a player's choice. If you put a large ball on top of a small one, it stays that way. The odd snowmen people build are part of the fun, and silently resizing them would feel like the game correcting you.

## Every snowman has an end

A room can hold up to thirty snowmen. A finished snowman melts five minutes after it was completed. An unfinished one melts five minutes after the last person added to it. Both play a melting animation, so a snowman never simply vanishes in front of someone.

The timer for unfinished snowmen restarts with each contribution. A snowman that several people keep adding to stays alive as long as they are working on it, and one that was started and forgotten disappears on its own.

## Two snowmen per person

Each visitor can have at most two snowmen standing at once, finished or not. If you start a third, your oldest finished snowman melts. A single enthusiastic visitor can enjoy building without crowding out everyone else.

When the room reaches its snowman limit, the oldest finished snowman melts so a new one can be started. The rule always takes from finished work, so nobody loses a snowman they are in the middle of building, and a newcomer never arrives at a park where building is blocked.

## A tree that fills up slowly

The tree in the middle of the park accepts up to sixty ornaments per room, and each visitor can hang one. Everyone in the room sees each new ornament as it appears, and a sign beside the tree shows the real number of ornaments hung. Limiting each person to one makes every ornament feel like a small contribution from a different visitor.

## Gifts that move on

Shared gifts appear around the park. The first person to reach a gift takes it, and fifteen seconds later it reappears somewhere else. Collecting three earns a star decoration. Because gifts move, a visitor who arrives late still has something to find, and nobody can camp in one spot.

## Leaving empty seats for real people

With forty seats per room, an idle tab takes a seat from someone who wants to join. After nine minutes without input, the game shows a warning. At ten minutes, it gives up the seat. It does not reconnect automatically, and a "rejoin" button brings you back when you return. Automatic reconnection would quietly put idle tabs back into the room and defeat the point of the rule.

## State that does not outlive the season

Rooms, snowmen, gifts, and ornaments live in server memory. A redeploy clears them, which suits a park where snow is supposed to be temporary. The few things a visitor would be upset to lose, such as booth stamps collected toward a decoration, carry over for two hours after a disconnect within the same room.

## What these rules have in common

Each limit answers the same question. What happens to this object when nobody is looking after it? Once every shared object had an answer, the park stayed tidy without moderators, and we could add new things to build without worrying that they would bury the old ones.
