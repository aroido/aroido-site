---
title: "Rehearsing a Booth That Wasn’t Open Yet"
date: "2026-12-11T19:01:09+09:00"
excerpt: "An approved booth would first appear in the middle of the night. We used the game’s own schedule to rehearse the visit locally and gave the coding agent a concrete scene to verify."
slug: "rehearsing-a-booth-before-it-opened"
coverImage: "/assets/blog/rehearsing-a-booth-before-it-opened/later-scene.webp"
tags:
  - snow-village
  - ai-collaboration
  - testing
  - multiplayer
draft: false
---

At three in the morning, a new stall was due to appear in [Snow Village](https://snow.aroido.com/), our multiplayer winter park. We were making a short video to introduce it. The booth artwork had already shipped, but the stall it belonged to had yet to appear in the public park. The agent handling the capture had to answer a simple question before it could pick a camera angle: where would a visitor actually find the stall?

In November, the park had more approved projects than rotating stalls. You could approve an application and ship its poster while another project still occupied the space in the park. Our run record puts this booth's next scheduled appearance in a one-hour window on the southeast side of the pond lane. There was a precise place to stand and a precise time at which the scene would make sense. Neither came from the artwork change.

That gave us a more useful assignment for the agent than “get a shot of the new booth.” It had to find a future schedule entry, recreate the corresponding park locally, then use that park to record the clip. We could review what it had captured while leaving the public schedule to run normally.

## Two visits to the same stall

The images here come from a December rehearsal using the current game and made-up projects. For the first visit, we calculated a booth lineup for one hour and entered through the link for the project at the selected stall. For the second visit, we fed the game the lineup for the following hour and used the link for the project that took its place. The game ran locally in both cases. Both visitors arrived at the same physical booth.

![A snowy market stall with a Birch Journal sign and a rabbit avatar standing in front](/assets/blog/rehearsing-a-booth-before-it-opened/earlier-scene.webp)

*Current local game, earlier hour. The stall belongs to Birch Journal, a sample project created for this rehearsal.*

![The same snowy market stall displays Pine Weather during the next hour](/assets/blog/rehearsing-a-booth-before-it-opened/later-scene.webp)

*Current local game, following hour. Pine Weather now occupies the same stall. The December captures illustrate what the agent had to reproduce in November.*

The camera is only part of the check. On the second visit we also opened the booth panel and checked the project name there. A stall can look perfectly plausible from across the path. The panel tells you which project the player is interacting with in that scene, and the schedule tells you whether a visitor could have entered that scene during the stated hour.

![The open Pine Weather panel shows the sample project and the next rotation time](/assets/blog/rehearsing-a-booth-before-it-opened/later-panel.webp)

*Current local game, following hour. Opening the stall displays the sample project and the server’s next change time.*

Notice what stays in frame between the first two images. The roof, path and tree give the viewer a place to recognize, while the sign and the interaction label change together. When you hand two screenshots like these to someone reviewing the work, they can compare the state before they have watched a single cut. That makes a misplaced booth easier to catch while the scene is still cheap to reshoot.

## Let the server choose the scene

The useful property of the schedule was determinism. With the same ordered set of eligible candidates and the same time, the booth selector produces the same assignments. The server divides its timestamp into hour buckets. This excerpt shows the input to the calculation and the step that identifies the hour.

```ts
export function pickRotation(candidates: RotationCandidate[], nowMs: number): MarketplaceBooth[] {
  // Candidate counts and weights are prepared here.
  const hour = Math.floor(nowMs / ROTATION_MS);
  // The selection logic assigns projects to physical slots.
}
```

In November the agent used the public booth data and the game's selector to work out when and where the newly approved project was due to appear. It then recreated that slot in a separate local database for filming. The time calculation and the filming setup were two distinct jobs. The first tied the location to the live configuration as it stood during the run. The second gave the camera a scene that could be opened on demand.

For the December images we passed sample data through the same selector and had Playwright deliver those computed lineups to the running client. We kept the order and weights fixed between visits and advanced the timestamp by one hour. One project entered the lineup at the boundary. We found its stall in the second response, then checked who occupied that stall in the first. The game drew the scene and handled booth entry and interaction. This let us show the transition without copying any applicant data or relying on whoever happened to be in the live park.

## Give the agent a result you can inspect

The artwork change gave us a poster we could put in the scene. The deliverable we could actually review was a clip of the booth as a visitor would see it. Tracing the scene back to a specific assignment let us compare the recording with the visit described in the invitation.

For a similar task, write the state you need in terms a teammate can check. “The booth is live” covers several events that can occur hours apart. “The project is assigned to this stall for this hour, and a visitor can open its panel” gives an agent three things to bring back: an assignment, a rendered scene and a working interaction. It also makes the public wording easier to review. A screenshot gives you a particular visit. It takes the schedule to say when someone else can make it.

The same approach works for a page that changes at midnight, a daily puzzle or a feature with a limited release window. Start with the inputs the product already uses to decide what to show. Run them through the existing rule and capture the result through the normal visitor path. Check the preceding state when a boundary matters. Our most useful direction to the agent in this case was to make the booth visit reproducible. Once we had that, someone could open the scene twice, compare what the game displayed and get on with choosing the shot.
