# Compatibility and limits

Batcomputer 1.1 is the current stable release. Some tools are still marked **experimental**: they may work well for one
character and not for another, so test them in the game.

## What you can make { #available-in-11 }

| Area | You can | Keep in mind |
| --- | --- | --- |
| Suits and characters | Add suits, new characters and extra suits for them | Each needs its own ID and a playable character to copy behavior from |
| Game modes | Choose Normal, Mayhem or Both | Mayhem needs a recent framework |
| Looks | Use playable, cutscene and some quest characters, including installed DLC | An NPC's look doesn't bring its powers |
| Bodies | Use nine LEGO body types from the game | You can't add new skeletons |
| Parts and materials | Use game parts, materials, textures, faces and icons | Faces only work with matching face materials |
| Models | Add OBJ accessories; replace bodies and parts with FBX (experimental) | FBX models must use the game's own skeleton |
| Abilities and held items | Change moves, fighting styles and items in hand | A held item alone doesn't add attacks |
| Equipment | Change supported gadgets and their icons (experimental) | Not every gadget works for playable characters |
| Vehicles | Change body, parts, materials and lights (experimental) | Handling and collision stay as in the original car |
| Animation | Replace, make or import animations | Only for the game's own skeleton |
| Voice | Swap in your own recordings | The game still decides when a line plays |
| Icons | Make all four icons in the app | The preview is close, not exact |
| Sharing | Make a ZIP for players or an editable copy for creators | Editable copies can't include imported animations |

The nine bodies are: Minifig, Minifig 08, headless Minifig, armless Minifig, Minifig without its left hand, Minifig without
its upper body, Smallfig, Smallfig 08 and armless Smallfig.

## Not provided

- New story scenes, missions, dialogue triggers or unlock challenges.
- Turning enemy AI into a playable moveset.
- New skeletons, cloth, face shapes or collision.
- New Red Bricks. The Red Brick colors in the 3D viewer are only a preview.
- Mixing any cape with any glider. Use a [matching pair](faq.md#capes-and-gliders).

The 3D viewer shows a close match, not the game's exact lighting, cloth or physics.

## Experimental combinations

Test each of these on its own: custom FBX bodies, custom equipment, fighting styles from another character, unusual body
sizes, custom vehicles and co-op. A mod that builds can still misbehave in the game.

!!! warning "Leave held-item effects off"
    Extra particle effects and on-hit statuses on held items have crashed the game when hovering over a suit. Don't use them in a mod you share.

Keep a vehicle's old **size** setting at 100%. To resize a car, change the model itself. Builds with another value are blocked.

## Safety note { #dependency-advisories }

One image library that Batcomputer uses has known security warnings that this release doesn't fix. Only import images from people you trust.

## After a game update

1. Get mappings for the new game version.
2. Refresh the game files and the part list.
3. [Repair](../guides/update-repair-suit.md) only the projects that need it.
4. Check, build and test in the game.
