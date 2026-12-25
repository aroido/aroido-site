---
title: "Three Journeys Before a Game Release"
date: "2026-12-25T09:56:44+09:00"
excerpt: "We moved three existing browser tests into the Kkochi Pocha release script and gave coding agents a rule for when the expected behavior can change."
slug: "three-journeys-before-a-game-release"
coverImage: "/assets/blog/three-journeys-before-a-game-release/practice.webp"
tags: ["Kkochi Pocha", "AI coding", "End-to-end testing", "Release engineering"]
draft: false
---

On December 19, we changed what happens when we run the release command for [Kkochi Pocha](https://kkochi.aroido.com/). Before the script reads deployment credentials or takes the release lock, a browser opens the game and plays it. The browser learns the skewer gestures, runs a solo stall, and plays a match with two other browser sessions. A failed check stops the release before anything is uploaded. The game already had browser tests. The change that mattered was putting three of them on the path we actually use to ship.

Our continuous integration was checking types, running unit tests, and building the game. The browser suite sat outside that sequence. An engineer or coding agent could run it, and we had done so for individual changes, but a green CI result alone didn't tell us whether the three journeys still worked. The release change kept the existing CI checks and gave the deployment command a separate job.

## Choose an ending a player recognizes

We picked journeys with a point at which the outcome becomes visible. Loading the home page would miss the handoff from practice to a real round. Loading a room would miss the match itself. We reused tests that already went far enough to make those distinctions.

- **First visit.** Open the daily run in a fresh browser, work through the four practice gestures, and continue into the daily run. The code paths for a new visitor and a returning player diverge before the first order.
- **Solo stall.** Serve three customers, choose the first upgrade, serve one more customer, and close the stall. Check that the game shows the result and puts the run on the daily board.
- **Three friends.** Open separate browser sessions, join the same room, and play through the match. An invitation that opens the lobby only gets the players halfway there.

![The current first practice lesson showing a skewer and the gesture guide](/assets/blog/three-journeys-before-a-game-release/practice.webp)

*Current local build, captured during the first-visit test with Playwright’s Pixel 7 profile. Practice begins before the daily run.*

The solo test offers a useful example of how much to ask from a release check. It looks for the upgrade choice at the point where a player expects it, selects a card, and waits for the next customer. Later, it checks the result and ranking. A screenshot of the upgrade screen would tell us that the choices rendered at least once. Continuing to the next customer and the result gives us evidence about what those choices do.

![Three upgrade choices in the current solo stall after three customers](/assets/blog/three-journeys-before-a-game-release/upgrade.webp)

*Current local build, captured during the solo test. The test selects a card and continues past this screen.*

## Make the release command own the check

The smaller selection has a command that an agent can run without attempting a deployment.

```sh
npm run test:e2e:smoke
```

That command selects three existing tests by name on the Android browser profile. The release script calls it and checks its exit status. We tested both sides while preparing the change. The three browser journeys passed in about four minutes on the release Mac. An intentionally failing substitute exercised the error path and caused the release check to exit with an error. That experiment verified the stop before deployment, and the change record leaves the actual deployment outside that run.

Running the check before taking the lock also means the browser spends those minutes outside the part of the release that reserves the server. The usual dry run includes the browser check. There is an explicit skip option for outage recovery, so the release operator can see when that exception was used. The ordinary command keeps the three tests in the path by default.

## Give the agent a rule for a red test

Once a test can stop a release, changing what it expects has consequences outside its own file. We added a rule to the repository instructions that Codex and Claude read. If an implementation disagrees with an end-to-end expectation, the agent should investigate the difference. A pull request that changes the expectation should explain why, and a person should review the change. If one of the selected tests is renamed, its name in the release selection needs to change with it.

Consider the solo upgrade. If the card renders and the next customer never arrives, deleting the assertion about the next customer would turn a stalled game into a green check. The useful work for an agent is to reproduce the stall and trace the transition. If we deliberately redesign when upgrades appear, the expectation can move with that decision. The pull request should state what a player will now see and what action advances the game.

Three journeys leave plenty for other checks. A Pixel 7 browser profile gives us repeatable evidence for those paths on one mobile layout. We still need other evidence for additional languages, devices, and the public build. We also kept the wider browser suite available, so a change to a narrow interaction can run the tests written for that interaction.

For another project, I would open the release script before writing a new test. Trace the checks it actually executes, then pick an existing journey with an ending a person would recognize: a saved draft reopens, an invitation leads to a completed match, or an order reaches its receipt. Put that check where the release can act on its result. Write down who decides when the ending should change. The next agent can then use a failure to find a bug, and the next release has a concrete reason to wait.
