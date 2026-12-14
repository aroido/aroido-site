---
title: "Giving the Game HUD a Background"
date: "2026-12-14T19:02:00+09:00"
excerpt: "A dark backing made the controls easier to read in Kkochi Pocha. A clipped label taught us to give the background its own room."
slug: "giving-the-game-hud-a-background"
coverImage: "/assets/blog/giving-the-game-hud-a-background/after.webp"
tags:
  - kkochi-pocha
  - mobile-ui
  - player-feedback
  - css
draft: false
---

The lanterns in [Kkochi Pocha](https://kkochi.aroido.com/) hang right where you look for the controls. They help make the browser game feel like a skewer stall at night. In November, they also helped hide part of the interface. Someone playing on a phone pointed out that the top menu in Tycoon mode was hard to see against the tent. It was the kind of report that sent us straight to the screen, where a few bright patches in the illustration could explain more than a list of text colors.

We started on the stall screen, where players check their shop before opening. We put a dark translucent surface behind the heading and lightened the smaller cash text. The player checked the fix on a phone and said the menu was easier to see, then asked us to look through the rest of the mode. We went through morning preparation, the shop tabs, service and the receipt. The next place that needed work was in the middle of play, while a skewer order was on the counter.

## The problem moved with the player

The service screen has two rows worth looking at. The upper row carries the customer number and controls. The next row sits under the timer and carries play information. In the solo practice run below, it holds the hearts and the sales total. The two rows cross several parts of the illustration, from dark tent fabric to pale lantern glass. A text color that works at one end of that strip can be harder to read at the other.

![Before the fix, the customer count and sound control sit directly on the tent art and bright lanterns show through the hearts and sales row](/assets/blog/giving-the-game-hud-a-background/before.webp)

*November build before the service-screen fix, rerun locally at 390 CSS pixels. Solo practice with the first customer at the counter.*

We applied a dark, translucent background to both rows. You can still see lanterns behind the status row after the change, but the sales total and hearts have a more consistent surface underneath them. The game also uses colored treatments to distinguish a player's own row from other rows. Those treatments went above the new dark base, so each state could keep its tint.

![After the fix, the control strip and the row with hearts and sales have separate dark backgrounds](/assets/blog/giving-the-game-hud-a-background/after.webp)

*November build with the service-screen fix, rerun locally at the same 390 CSS pixels and the same stage of solo practice.*

We had to follow the CSS through to the browser to find where the second surface belonged. One stylesheet defines the list rows and another loads later and sets their visible background. The latter also gives the player's own row a separate background. Changing the first rule can look perfectly reasonable in a diff. In the running game, the later declaration still wins. Inspecting the painted row told us where to make the change and which states to check.

## What the padding cost

The first version of the upper background was padded in from the edges of the row. It looked fine while there was spare space. When the restock cue appeared at 390 CSS pixels, the game cut the Korean text short with an ellipsis. Its actual wording is “재료가 바뀌어요,” which tells the player that the ingredients are changing. The opening scenes above show the new surfaces. The clipped cue was found in a separate state during the November check.

We wanted the text to keep the width it already had. The shipped rule extends the background beyond the row's original sides and uses padding to bring the content back into line with the rest of the interface. These are the declarations that do the work in the game stylesheet:

```css
.hud {
  margin-inline: -6px;
  padding: 2px 6px;
  border-radius: 12px;
  background: rgba(24, 16, 10, 0.78);
}
```

In the 390-pixel solo captures, the header went from 366 CSS pixels to 378 measured across its outer box. Six pixels of padding on each side brought the space inside back to 366. That calculation explains why the background gets more room without the controls having to share a smaller area. We checked the layout at both 390 and 320 pixels in November. The 390-pixel check mattered because that was where the restock cue had visibly broken.

![At 320 CSS pixels, the current game shows the customer number and two controls on the dark strip above the status row](/assets/blog/giving-the-game-hud-a-background/current.webp)

*Current local build at 320 CSS pixels. The compact customer number sits on the same dark surface in solo practice.*

Solo practice was a useful place to repeat the check. It uses the same service header as Tycoon, and we could open a fresh round on each local build without creating a live play record. The first customer and the day's ingredients can differ between runs. We compared the strips above the order, where the layout under test is the same. We also kept the phone check in perspective. It confirmed the original shop-screen fix on someone's device. The service-screen comparison here comes from a browser at phone-sized widths.

## Check the text that comes and goes

The phone report gave us a place to start. Following the player from the shop into service showed us where the same visual problem came back. By then the job included two different checks. Could you read the interface across the artwork? Could the same amount of information still fit when an extra label appeared? A screenshot of an opening order answers the first question for that scene. The second takes a state where the game actually has something extra to say.

For another interface over artwork, start by finding the busiest part of the image under the controls. Open the screen there and record which rule supplies the background you see. Then bring up a real temporary label, warning or status chip and see what it does to the row. Pick a width where the full text is just able to fit, and check it again after moving the edges of the surface. In our game, that extra pass let us leave the lanterns where they were and keep the restock message readable when it mattered.
