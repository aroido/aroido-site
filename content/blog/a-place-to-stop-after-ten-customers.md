---
title: "A Place to Stop After Ten Customers"
date: "2026-12-21T09:58:54+09:00"
excerpt: "Kkochi Pocha put an optional closing time inside an upgrade break. The choice gave us a way to test whether an unfinished run needed a clearer ending."
slug: "a-place-to-stop-after-ten-customers"
coverImage: "/assets/blog/a-place-to-stop-after-ten-customers/closing-choice.webp"
tags:
  - kkochi-pocha
  - game-design
  - product-development
  - analytics
draft: false
---

The tenth customer has left the stall. The grill is quiet, and three upgrade cards are waiting for a tap. It is a good moment to decide whether to keep playing [Kkochi Pocha](https://kkochi.aroido.com/), our browser game about running a skewer stall. Until we added a closing choice to this screen, the cards only gave the pause a meaning if you wanted to continue. We used the space above those cards to show what you had already accomplished and the space below them to let you call it a day.

### Reading the end of an unfinished shift

The daily solo mode measures how far you can take a shift. You cook for successive customers and occasionally pause to choose a card that changes how the rest of the round plays. In our review of first daily runs by new visitors from December 8 to 14, 2026, around six in ten ended when the player left the screen without a recorded result screen. That tells us where the record stopped. It leaves the player's reason open.

The last customer served before people left was often a success, and many runs still had hearts. Among the first runs that ended with someone leaving after more than two minutes, almost all had already passed the tenth customer. Those details mattered because a much shorter round would have cut into a part of the game people were reaching on their own. The same review found that almost everyone who passed customer five continued to customer six. We kept five successful orders as the first goal shown to a new player and let the shift continue after they reached it.

Leaving midway could mean someone had enough fun for now, got interrupted, or simply lost interest. Those motives look alike in the event history. The design decision was to see what happened when a regular pause gave people a clear way to finish what they had started.

![Korean daily mode at customer ten, with three upgrade cards and a skip option](/assets/blog/a-place-to-stop-after-ten-customers/upgrade-break.webp)

*Current code replayed locally on a mobile browser profile, with the settlement panel switched off by the experiment assignment. The game waits for an upgrade choice or a skip.*

### Closing time goes inside a pause

The game already waits while you choose an upgrade, so we can ask about closing without making you read under a running timer. In the version with the new panel, a small receipt-like box above the cards tells you the first part of the shift is over. It shows customers served, the in-game takings and your current standing. A line says today's record will still be there if you close here. The option appears after customer ten and at later upgrade breaks, such as after fifteen and twenty.

![The same upgrade break with a settlement panel above the cards and a closing option below](/assets/blog/a-place-to-stop-after-ten-customers/closing-choice.webp)

*Current local replay with the panel enabled. The amounts are fictional proceeds from the test run. The three upgrade cards remain the main action on the screen.*

Closing has consequences. The first tap changes the button text to ask for another tap. The second tap within three seconds ends the shift via the game's existing close action. This let us use the ordinary result screen and its receipt instead of inventing a separate kind of finish. It also makes a casual tap less likely to end a round someone wanted to continue.

Putting the summary and the close option on opposite sides of the cards serves two different moments. At the top, you can take in how the shift went. At the bottom, after seeing the upgrades you could pick next, you can decide to stop. The cards still give someone who wants to continue a concrete reason to do so.

![Daily shift result shown after confirming the closing choice](/assets/blog/a-place-to-stop-after-ten-customers/finished-shift.webp)

*Current local replay after two taps on the closing option. The result page gives the practice run a receipt and offers another try.*

### Count the people who could make the choice

The [implementation record](https://github.com/aroido/kkochi-pocha/pull/241) describes a comparison in which the same browser is assigned consistently to one of two groups. Both groups record reaching the upgrade screen at customer ten. One group sees the settlement panel and the close option there. The other sees the original upgrade break. Both groups can keep cooking.

For this comparison, start with the new visitors whose first daily run actually reached that break. Including every person who opened the game would put people who never saw the choice into the denominator. From the moment the screen appears, the measurement plan asks whether a result screen or a new run follows within thirty minutes. It also checks how many people reach customer fifteen, since an easier exit could cut short shifts people would otherwise enjoy. The close button has its own event. It tells us whether someone used the new path, while result screens and new runs let us compare what happened across both groups.

The local replays confirmed that both assignments reached the same upgrade break, and that the closing choice led to results when confirmed. They cannot tell us how people will respond over a full observation window. The initial first-run review explains why we made the change. The comparison gives us a way to learn what the change does.

When you find incomplete sessions in your own game, look at the last successful thing someone did before leaving. Then find a pause where you can show what they achieved and let them choose whether to stop. Write down which players had a chance to make that choice before you check the result. For our stall, the tenth customer was a point where the grill was already quiet and a player had something worth taking away.
