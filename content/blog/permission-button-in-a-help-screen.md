---
title: "The Permission Button in a Help Screen"
date: "2026-12-09T09:57:32+09:00"
excerpt: "A Siri permission button inherited the styling and accessibility behavior of a help illustration. We changed the help step and added a simulator check for the action itself."
slug: "permission-button-in-a-help-screen"
coverImage: "/assets/hobocode/og.jpg"
tags:
  - hobocode
  - ios
  - accessibility
  - product-development
draft: false
---

When we reviewed the Siri help screen in [Hobocode](https://aroido.com/hobocode/), our location notes app, the control for allowing Siri looked like part of an example. It was a real button sitting inside the same kind of gray tile we used to illustrate what to say. A comment about how it looked sent us back to the SwiftUI view. There we found a second problem with the same cause. The container hid its contents from accessibility because it had been built for illustrations.

## Quick takeaways

- A shared help component can impose accessibility behavior as well as padding and color.
- Give a permission action the same visual treatment as other primary actions in the app, and expose it as its own control.
- Put the test on the path that leads to the button. Reaching the help screen alone tells you little about whether the action is available there.

## The first step asked the reader to do something

The Siri screen was built as a sequence of numbered help steps. An example step could show a microphone symbol and a sample utterance. Seeing the example was enough to carry on reading. The first step, where iOS had yet to receive a permission decision, had a different job. The reader had to identify a control and use it to request Siri access. Surrounding the control with the same treatment as an example gave the two steps a similar visual rhythm, even though only one required a tap.

The feedback came from looking at the screen. That mattered because the code had a SwiftUI `Button` with an action and a minimum height. Reading that line in isolation would give you good reason to expect a tappable control. On the screen, the surrounding gray tile made the label read like sample content. We followed the button out through its parent views to see what else came with that presentation.

## The gray tile came with an accessibility rule

The shared view wrapped its illustration in a padded gray tile and applied `accessibilityHidden(true)` to that content. For a purely decorative picture, hiding it can keep someone using VoiceOver from landing on artwork while reading the instructions. In the permission step, the real button occupied the illustration's place in the view. It inherited the hidden state along with the tile.

That explained why a visual fix on the button alone would have been incomplete. Giving it a more prominent shape would help someone recognize it on screen, while the ancestor could still keep it out of the accessibility tree. Changing the container for every step would go further than the problem called for. The decorative steps still had a reason to have their own grouping and presentation.

We added an explicit interactive mode to the numbered step. The Siri permission step uses it to show its content directly below the heading, without the illustration tile or its accessibility hiding. The step contains its children as separate accessibility elements so the button can be exposed on its own. The button itself uses the app's existing primary button style. Numbering still connects the action to the instructions that follow. The difference is visible at the point where the reader has a decision to make.

## We tested the button by going through Settings

The change landed in Hobocode's development branch on November 30. We extended an existing simulator test that navigates through Settings and opens the help pages. After it opens the Siri entry, it waits for the permission button to appear and checks that the button is hittable. Both assertions passed on the iPhone simulator used for that review. Looking up a button by its identifier makes the assertion about the control itself. A heading or a line of help text can appear even when the button is missing.

The screenshot taken along that route let us review the button's visual weight beside the other steps. The simulator assertions answered whether the UI test could locate and reach the button in that state. A VoiceOver pass would need to follow focus through the heading, control, and next instruction, and listen to what is announced. The permission dialog and Siri's handling of an actual spoken note also require their own checks. We kept the claim about the November change to the control and the simulator evidence we had.

Permission state matters when writing a regression test like this. In Hobocode, the request button appears before the user has made a decision. Once access is granted, the step can show a status instead. A test that merely asserts the button is always present would mistake a legitimate state for a regression. The question we cared about was whether the action is available and recognizable when the person still needs it.

## Read a help screen as a sequence of decisions

When reviewing a similar screen, start at its entry point and follow the steps in order. For each step, write down what the reader is supposed to do next. Some steps ask them to read an example or understand a status. Others ask them to tap a control, grant permission, or move to another screen. That distinction tells you which content should appear in the accessibility tree and where a person should be able to act without guessing.

Then inspect any shared wrapper around those actions. Grouping is useful in a guide, and decorative treatments can help readers understand what is an example. Both can also change how a nested control is presented or reached. If the layout needs to support both kinds of step, make that choice visible where the step is declared. When a future change puts a real control inside another guide, the developer has somewhere to express what the control needs.

With this screen, a small piece of visual feedback gave us a concrete test to keep. We can return to Settings, open Siri help in the state where a decision is due, and check for an actual button. That is a much closer match for the moment we were designing than a test that simply opens the page.
