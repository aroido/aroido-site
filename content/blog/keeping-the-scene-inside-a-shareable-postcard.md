---
title: "Keeping the Scene Inside a Shareable Postcard"
date: "2026-12-28T10:05:15+09:00"
excerpt: "When we turned a game snapshot into a postcard, we kept a path back to the clean scene. Here is what changed at capture, preview, and download."
slug: "keeping-the-scene-inside-a-shareable-postcard"
coverImage: "/assets/blog/keeping-the-scene-inside-a-shareable-postcard/postcard.webp"
tags: ["development", "snow-village", "sharing"]
draft: false
---

The photo button in [Snow Village](https://snow.aroido.com/) used to open a preview of the snowy park as the player saw it through the game camera. The picture had a snowman, lights or whatever happened to be in view. It could go straight into a message. Once it left the game, though, the picture carried very little information about where it came from. A friend seeing the image for the first time had to get the name or address from the person who sent it.

When we added sharing features to the park, we gave the photo a postcard frame. The new version had room for a greeting and the game's address. That made the file easier to understand on its own, but it also changed what the familiar photo button produced. Someone collecting pictures of their winter walks could now get a frame and text around the scene every time. We kept a way to take the plain picture from the new preview.

![Earlier Snow Village photo panel showing a snow-covered path without a postcard frame](/assets/blog/keeping-the-scene-inside-a-shareable-postcard/before.webp)

*The photo panel before the postcard change, reproduced from the earlier game build on a phone-sized browser.*

## Start with the picture the player already knows

The game already had a useful boundary between taking a picture and showing the controls for that picture. It rendered the scene from the current camera and exported the game canvas as a PNG. The browser buttons, menus and photo panel lived outside that canvas. They stayed on screen in the browser without becoming part of the image. That also meant the capture worked as a scene photo even when a player had several controls visible on a small display.

We kept that capture as the input to the postcard. A second canvas draws the scene into a cream-colored frame, with a strip of text under the picture. The scene scales to fill its window, with a centered crop when the aspect ratios differ. The card itself is 1,200 pixels wide. Its lower section can show the player's in-game name, a seasonal greeting or countdown, and the park's address. On a phone, the preview fits the panel while the exported image keeps its own dimensions.

![Current Snow Village photo panel with the park scene, cream postcard frame and scene-only option](/assets/blog/keeping-the-scene-inside-a-shareable-postcard/postcard.webp)

*The current postcard preview in a local park with a test nickname. The frame and text are part of the picture.*

Drawing the context into the image gives the address a chance to travel with the file when it is forwarded without its original message. The address is printed text. A recipient who wants to visit still has to open it separately. We also kept the text below the scene, where it can take up space without covering the avatar or the snow in the middle of the image. The framed window can still crop part of the view at its edges. For some pictures, those edges are exactly what the player wanted to keep.

## Let the player see what will leave the game

The new preview puts the postcard and the scene-only action together. A player can see what the frame adds before deciding whether they want it. Choosing the scene-only action opens a plain PNG preview in the same panel. The game renders the current camera again for that second picture. If the view has changed in the meantime, the new image can differ from the scene in the postcard.

![Current Snow Village scene-only preview with PNG download and no postcard frame](/assets/blog/keeping-the-scene-inside-a-shareable-postcard/plain.webp)

*The current preview after choosing to save just the scene. The postcard text and border are gone.*

Both previews use the same file controls. Where the browser supports sharing a file, the game prepares it before the click so it can open the share sheet directly from the player's tap. Browsers without that support show the PNG download option and explain that the image can be saved by pressing and holding. Download feedback says the file was requested. The browser can start that process, while the player may still have a step left before the picture reaches their photo library.

Keeping one preview panel helped us preserve those behaviors. The composition step decides what pixels go into the exported file. The panel handles showing the resulting image and offering the ways the browser can pass it along. A change to the frame can stay in the composition step. The scene-only path can reuse the same file handling even when the postcard gets a different layout.

The preview is also the first place we can judge the frame at the size someone will actually see. On a small screen, a caption that looks generous on the exported canvas can become hard to read. The larger file can be opened separately, so we check both views when we adjust the layout.

## Check the file as well as the button

We reopened the earlier build and the current build in a phone-sized browser for this article. The earlier photo button gave us a plain scene. In the current build, the same button produced a 1,200-pixel-wide card, and the scene-only option returned to the plain preview. We also used the download button and checked that the browser completed the file download. These checks cover the in-game choice and the browser file path. A phone's native share sheet and its destination apps are a separate check.

The files also made the distinction easy to check. In our local Pixel 7 browser profile, the plain preview measured 618 by 1,258 pixels, while the postcard measured 1,200 by 1,890. Those are the image dimensions for this run. The width of the phone preview is a layout choice and can be much smaller than either file.

For a feature like this, a useful review starts with two pictures you would actually want to keep. Pick one that needs a little context to make sense to a friend, and another where the view is the whole point. Open both through the same entry point, look at the preview at phone size, and save the files. If you can tell what will be exported before you tap, and the two files suit the two pictures, the frame has earned its place in the flow.
