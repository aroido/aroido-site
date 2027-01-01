---
title: "When Two Links Lead to the Same Place"
date: "2027-01-01T10:10:02+09:00"
excerpt: "An AI-assisted update to Trend Atlas added a second card for an existing space. Inspecting the embedded page changed the decision, and a narrowly scoped rollback preserved the original entry."
slug: "when-two-links-lead-to-the-same-place"
coverImage: "/assets/blog/when-two-links-lead-to-the-same-place/finder.webp"
tags:
  - trend-atlas
  - ai-collaboration
  - automation
draft: false
---

During our December 17 update of [Trend Atlas](https://aroido.com/#app-gyebo), an AI agent opened a candidate link for the directory. The page loaded, showed an entrance, and displayed an indication of people being connected. The address differed from the ones already in the catalog. The agent added a card to the local working copy. A closer look at the page turned up an embedded address that matched one of our existing entries. The new card was a second way into a space we already listed.

Trend Atlas is a directory of shared online spaces. A visitor browsing it expects each card to describe a place they can explore. If two cards point to the same space, someone can think they have found two destinations and wind up at the same entrance twice. Running an update routinely makes small errors like this worth examining. A plausible addition can become part of the directory unless the update captures the evidence behind it.

![Trend Atlas heading, directory link, and search form in English](/assets/blog/when-two-links-lead-to-the-same-place/finder.webp)

*The current English landing screen, captured January 1, 2027. The directory and search are where visitors look for individual spaces.*

## What we found inside the page

The first comparison used the address in the browser. It was a reasonable way to catch a link we had already stored verbatim. In this case the candidate page was a wrapper. It loaded another page in an inline frame, an HTML element usually called an iframe. The outer page could have its own address while showing a destination we had cataloged before. Opening the wrapper gave us the information needed to look one level deeper.

These were the observations that changed the decision that evening.

- **Address in the browser.** The candidate address differed from the stored one. It looked eligible for a closer review.
- **Visible entrance.** The page displayed an entry screen and a connection indicator. Those details showed what the page presented to a visitor.
- **Address inside the frame.** The iframe pointed to the same destination as an existing card. That gave us a concrete reason to keep a single entry.

The connection indicator is worth keeping in that list. It was easy to see, and it helped make the page look like a real place someone could visit. It answered a question about what the candidate displayed. Uniqueness called for a comparison with the catalog. Keeping those observations distinct lets someone follow the agent's decision and see exactly where it went wrong.

## Giving the agent a small repair

We had already let the update write a draft card locally. The maintenance tool had a command for undoing a new addition from the current run. Its scope mattered because we wanted to keep the original card with its existing history. We also wanted the next pass through the update to understand why the candidate had been skipped.

The current rollback command checks the candidate against a snapshot taken before the run and the run's recorded decisions. This is a simplified view of the checks and the write order.

```text
Require exactly one matching card in the working catalog
Require its identifier to be absent from the starting snapshot
Require an add decision for that address in this run
Require that no rollback backup exists for this card
Save a backup of the card
Remove the card from the working catalog
```

A valid match gives the tool a narrow piece of data to remove. The snapshot protects entries from earlier runs. The decision record ties the removal to an addition the current run actually made, and the backup keeps the removed entry available for inspection. We rolled back the added card, recorded the duplicate decision, and ran the apply step again. It reported no additions. The run finished without a material page change and did not deploy a new version.

That sequence also clarifies where judgment belonged. The maintenance command could enforce the rollback conditions consistently. Deciding that the card was a duplicate depended on comparing what the candidate loaded with what the catalog already contained. Once that comparison was recorded, the agent could carry out the repair and leave an explanation for the next run.

## Write down the observation that would change your mind

The same evening's daily review had a separate check for the evidence recorded on each card. The first submission failed because some entries were too terse or used the wrong result value. The current checker requires an allowed result, a concrete evidence entry of at least twenty characters, and distinct evidence across reviewed cards. A length requirement can catch an empty gesture like “looks fine.” A useful note also tells the next reviewer what to reopen or compare.

For a directory update, we would ask the agent to keep the submitted link, the destination it actually saw, and the reason for the listing decision. If a wrapper embeds a page, the comparison should include the embedded address and preserve any parameters that select the actual space. If the destination is still ambiguous, the entry can stay pending until there is a specific observation that resolves it. Two addresses can be a reason to investigate, and two different-looking entrances can still deserve the same card.

The same approach works for a catalog of demos, tools, or public resources. Before letting an agent add an entry, decide what a visitor expects to be distinct. Keep a record of the evidence that supports that distinction and give the update a bounded way to undo its own additions. In our case, one field inside the page supplied the missing evidence. Because the rollback was scoped to the current run, we could act on that evidence while preserving the directory entry visitors already had.
