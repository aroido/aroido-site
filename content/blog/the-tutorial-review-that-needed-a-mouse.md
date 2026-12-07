---
title: "The Tutorial Review That Needed a Mouse"
date: "2026-12-07T18:59:02+09:00"
excerpt: "An independent AI review caught a mismatch in our game’s practice instructions. The fix started with tracing which words a player actually sees."
slug: "the-tutorial-review-that-needed-a-mouse"
coverImage: "/assets/kkochi-pocha/og-en.png"
tags:
  - kkochi-pocha
  - ai-coding
  - code-review
  - onboarding
draft: false
---

In the November 25 update to [Kkochi Pocha](https://kkochi.aroido.com/), we set out to clarify a few lines in the practice round. A new player could put an ingredient on the skewer, see more ingredients on the counter, and assume the next move was to pick one up. Depending on the lesson, the game first expected them to grill the piece they had just skewered or brush it with sauce. We rewrote the English and Traditional Chinese instructions around that moment. An independent AI review caught a detail we could easily have missed by reading only the main set of translations. Mouse players could be reading a different line.

## Quick takeaways

- Ask an AI reviewer to trace the active instruction from the game state through the language and input settings.
- Put the immediate move first when a player is waiting for the game to advance.
- Record which tutorial states you saw on screen. Keep that evidence alongside the automated test result.

## Start where the player is waiting

The order of operations made sense after a few practice attempts. Skewer a piece, finish any preparation it needs, then go back for the next ingredient. For someone on their first attempt, the counter gives a competing cue. The remaining ingredients are right there. Picking another one feels like a natural continuation of the gesture the player just learned.

The practice records drew our attention to the transition around grilling and sauce. They showed where to look. We still had to inspect the interaction to decide what advice belonged there. A line that identifies a piece as needing to be grilled leaves the timing implicit. A line that tells the player to grill that piece first helps explain why the next ingredient can wait. For sauce, we needed to communicate both where the motion happens and which direction to move.

We kept the change in the existing message dictionaries. The game already knew which step was pending, and the update used that context to give the instruction a clearer order. That was a useful boundary for the coding agent. It could trace the change against the actual interaction and propose words that fit the step. We could judge whether those words answered the question a first-time player was likely to have.

## Follow the instruction through the mouse override

The dictionaries contain one set of messages for the base instructions and overrides where mouse controls need different wording. The game can pick a message because sauce is pending, while the language layer determines which wording that message produces for the current input. Finding the key in the base dictionary is only part of finding the sentence the player will see.

That mattered because the distinction between inputs shows up in the verb. A player using a mouse holds the button down and drags across the grill to apply sauce. Touch instructions can describe the motion in terms that feel natural under a finger. In both cases the player is doing the same job, but the sentence has to match what they can do with the controls in front of them.

The review surfaced a mismatch between the mouse and touch wording and flagged the order of words in the Traditional Chinese sauce instruction. We incorporated both findings. The shipped change touched the main tutorial and recovery messages as well as their mouse counterparts in English and Traditional Chinese. The final diff was small. Its meaning depended on following the same lesson through several paths that use similar language.

This is where a second pass by an AI agent earned its place in the work. A general request to polish the translation could have produced fluent sentences for every file it happened to open. The review had a concrete question it could resolve against the project. When a player has just placed this piece and the game is waiting for sauce, which words reach that player, and do they describe the action the game accepts?

## Be specific about what passed

The update merged after CI passed, and our work record shows the tutorial end-to-end checks passing. We also checked a screenshot of the first instruction. That gave us a view of the opening step, while the line wrapping of the later grill and sauce messages on an iPhone SE was still unverified in that round.

That distinction matters because the instructions appear at different moments. The opening hint fits into a space before the player has started cooking. Later messages include an ingredient name and have to tell the player how to move. The first screenshot gives us something concrete to say about the opening hint. To judge the longer messages, we would need to advance the tutorial and look at each one while it was active. Passing the automated suite also leaves open the question of how many players get through the lesson after the change. We did not establish an improvement in completion from this work.

## Give the next reviewer one moment to investigate

For a similar change, I would start the review request with a single scene. The player has just skewered an ingredient that needs sauce and is trying to reach the next piece. Ask the reviewer to find the pending state, resolve the final message for each input, and compare the verbs to what the controls actually accept. If there are separate text overrides, include them in the review scope explicitly. A short list of states and inputs is enough to make the result easy to check.

Then play through to that moment on the smallest screen you care about. Read the instruction while the game is waiting for you. A sentence can be accurate on its own and still leave the next move buried at the end. In our case, putting the required preparation first and making the gesture specific gave the player a more direct instruction. The review helped us carry that decision through to the version a mouse player sees.
