---
title: "What Our AI Agents Could Verify on a Map"
date: "2026-11-30T18:56:56+09:00"
excerpt: "A Hobocode map test exposed large-text layout problems and showed us how to tell where an agent’s test evidence ends."
slug: "what-our-agents-could-verify-on-a-map"
coverImage: "/assets/hobocode/og.jpg"
tags:
  - hobocode
  - ai-coding
  - quality-assurance
  - accessibility
draft: false
---

During an October 2026 test of [Hobocode](https://aroido.com/hobocode/), our location notes app, we gave two AI agents a map screen to check. One took iOS and the other took Android. We wanted to know what happened with larger text and when someone moved the map between regions served by different map providers. The agents found layout problems we could see in screenshots. They also ran into a less visible problem. Their tools could move the test location, but we couldn't exercise the map gesture we wanted to verify.

## Quick takeaways

- Give an agent the interaction you want tested, including how it should start and what state should survive it.
- Record the environment and input method alongside the result. A change in test location covers a specific path through the app.
- Save screenshots for visual findings. Keep checks that require touch or spoken output open until you can observe them.

## Give each agent a screen to test

We split the work by platform and asked both agents to leave the source alone. That gave us two sets of observations from a single test round. It also meant the screenshots showed what each agent actually encountered before any layout fixes. Each report distinguished between cases that ran and ones the agent couldn't exercise. We brought the findings together in a single QA issue.

Larger text gave the agents a concrete task. On iOS, they flagged the summary of the collapsed map panel and saw the confirmation control crowd the picker title with the keyboard open. On Android, the map obscured part of the search guidance at a larger font size. Each observation gave us a screen and a setting to reproduce. A general instruction to review accessibility would have made it easy to spend the whole session listing labels and miss the layout people see while searching.

The reports also showed the limits of a screenshot. Both agents could inspect accessibility labels and view structure to some extent. We still had an open question about how VoiceOver and TalkBack read the controls in use. For a screen that changes as you move through search results, what gets focus after the change matters as much as whether each button has a label.

## Specify who moves the map

The harder case had two actions that could lead to a similar screenshot. The test tooling could change the reported location, and the app could move the map to that position. A person browsing the map could also drag the viewport to a new region. Both actions can put a new area on screen. The second one requires the app to follow a gesture across a boundary and settle with the right map provider.

The difference matters in the code. On Android, the provider logic has separate entry points for an anchor change, the start of a camera gesture, and the moment the camera settles. The code can decide which region a settled camera belongs to. A test that changes the location can still tell us something about rendering and location handling. The way it enters the app determines which part of that code it can cover.

We could change the test coordinates during the review. We couldn't carry out the intended finger-driven transition with the available input tooling. The open test needed to check the transition in both directions, what happens near the boundary, and whether the camera and panel stay where the user expects when the provider changes. We kept those cases open in the combined report. That gave the next person a specific interaction to run on a device, without asking them to repeat every emulator check.

## Keep tooling failures in the report

Even the simpler inputs took some care. On iOS, one launch mode prevented the simulated location change from taking effect. The agent used a different launch mode for location-dependent checks. On Android, an attempt to enter longer text failed. That left the long-card scrolling check unrun, even though the agent could still report the search guidance problem from the screen it reached.

Those details were worth preserving because they explain how to resume. A tester picking up the iOS location check can start with the launch mode that accepted the input. A tester picking up the Android scrolling check needs a reliable way to enter enough text and then actually scroll the card. In both cases, we know where the earlier attempt ended. A report that only says it tested maps on two platforms would lose the information that lets the next check start in the right place.

## Write the handoff as a reproducible action

For a similar feature, I'd start with three lines in the test brief. Name the starting state, describe what a person does with their hands or assistive technology, and spell out what they should see or hear afterward. In the map case, that means opening the panel, moving the map by touch, and checking the panel and viewport after the provider changes. Give the person running the check a clear stopping point when their tools can't perform an input.

Then ask for a result at the same level of detail. A screenshot can support a finding about an obscured line of text. A gesture test can report which directions were tried and whether the camera and panel held their state. A spoken-accessibility check can record where focus went and what the screen reader announced. These are short observations that someone else can verify or follow up on.

We could use the agents' findings as soon as the reports came in. The larger-text observations gave us concrete screens to revisit. The unrun cases gave us a smaller, better defined device test. That is the handoff I'd aim for whenever an agent has access to only part of the environment where a feature will run.
