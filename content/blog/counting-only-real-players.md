---
title: "Counting Only Real Players: Analytics Rules for a Small Multiplayer Game"
date: "2026-11-29T18:00:00+09:00"
excerpt: "A small game is tempting to pad with bots and inflated counters. Here is how Kkochi Pocha keeps fake players out of its rankings and measures visits separately."
slug: "counting-only-real-players"
coverImage: "/assets/kkochi-pocha/og-en.png"
tags:
  - kkochi-pocha
  - analytics
  - privacy
draft: false
---

When a multiplayer game is new, the lobby is often empty. Many games handle this by filling rooms with bots, showing a large "players online" number, or ranking imaginary players on the leaderboard. Those tricks make a game look alive for a day and make every later decision harder, because you no longer know which numbers describe people.

For [Kkochi Pocha](https://kkochi.aroido.com/) we wrote the opposite rule into the project instructions: **the game never pads player counts or rankings with bots or made-up entries.**

## Quick takeaways

- The game shows no fake player counts and adds no hidden bots.
- The only bot is a practice opponent that is clearly labeled and never reaches the server.
- First-party visit statistics use a browser ID, not a headcount.
- Testers and operators can exclude their own browsers, and only from the dashboard.
- Each piece of data has a written purpose and a matching line in the privacy policy.

## Honest numbers on screen

Rooms only contain people who joined with the room code. Leaderboards only list players who played every round of a game and served at least one correct skewer.

There is one bot in the game. While you wait for friends to join, you can practice against a practice opponent that runs entirely on your phone. It is labeled as a practice opponent on screen, it never talks to the server, and its rounds never count toward any ranking or statistic.

## First-party statistics

Most of the numbers we use come from our own server and a small SQLite database. First-party visit statistics use a random ID stored in the browser and do not include player names. One person using two browsers can be counted under two IDs. You can play without signing in, or choose to sign in to keep your game records across devices. When you link an account, we save the name you enter, up to ten characters, so it carries over to other devices. Separately, leaderboard records include the names shown in the rankings. There is no free-text chat; players can use a fixed set of emotes.

The browser can report a short, fixed list of events, such as reaching the first screen, starting a game, finishing a round, playing a second round, and sharing a result. The server rejects any event name that is not on the list, ignores requests from known crawler user agents, and limits how many events one address can send per minute. That keeps the data small and makes it hard to pollute.

From those events the dashboard draws a simple funnel from first screen to game start, first finished round, a second round, and sharing. Automated insights on the dashboard are marked as reference only when they rest on fewer than thirty data points. Small samples are easy to over-read.

## Excluding ourselves without breaking the data

A small game's numbers are easily distorted by the people building it. We test on production every day, and those sessions should not look like players.

Any browser can be marked as excluded, and its sessions then disappear from first-party statistics and from Google Analytics loading. Game records such as rankings stay intact, because those are real games.

We made two deliberate choices here. First, the exclusion can only be switched on from the private statistics dashboard. It cannot be turned on with a parameter in a link. A link travels further than you expect, and a shared link that silently removed real players from the data would be worse than not excluding anyone.

Second, room events follow the people in the room. A game start is excluded only when every connected player is excluded. If one real friend joins a tester's room, that game counts.

## Protecting the dashboard

The dashboard opens with a long secret key once. The server swaps the key for a signed cookie and redirects to an address without the key, so the key does not linger in browser history or get copied with the link. Rotating the key invalidates every old cookie, and anyone without a valid key or cookie gets a plain not-found page.

## One outside tool, on purpose

We added Google Analytics later, when we needed country and language data and search registration. It loads only on the production address. Room codes and challenge IDs are redacted from page addresses before they are sent. The privacy policy lists what is collected, in each supported language, and we treat a new tracking field as incomplete until that policy is updated.

## Why this matters for a small team

Honest data is less flattering. It also lets you trust a change in a number. When we adjust the first-round tutorial or a cooking hint, any movement in the funnel comes from people behaving differently. For a small team deciding what to build next, that is worth more than a busy-looking lobby.
