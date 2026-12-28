# Character replacers (experimental)

A replacer changes how an existing character looks, everywhere that character appears. It doesn't add a new suit to the menu.

1. Open **Replacers → New replacer** and pick the exact character to change.
2. Name it, then change **Materials**, **Faces**, **Textures** and **Parts** as usual.
3. Save it and add it to a mod.
4. Build and test like any other mod.

A character can have separate versions for playing, quests and cutscenes. Changing one doesn't change the others.

## It only changes the look { #appearance-only-output }

Voice, moves, gadgets, AI and quests stay as they are. Your game files aren't overwritten. Remove the mod and the original look comes back.

## Limits { #current-safety-limits }

- It works for base game characters, not DLC ones yet.
- You can change materials, swap parts and move them. Adding completely new parts may fail.
- Two mods that change the same character conflict. So do two replacers in one mod.
- Back up your save, and test quests and cutscenes in the game.

Older `.replacement.json` files don't open here. They are left alone.
