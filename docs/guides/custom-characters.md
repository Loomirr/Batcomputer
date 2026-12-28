# Custom characters

A custom character gets its own place in the character list, with its own suits. A normal suit belongs to a character the game already has.

New here? [Make one suit](first-suit.md) first. The tools are the same.

## Create a character

1. Open **Characters → New character**. To start from a suit you made, choose **Copy a saved suit**.
2. Enter a name and an ID, such as `Ragman`. Use only letters and numbers, and start with a letter. **You can't change the ID later.**
3. Pick a [visual base and gameplay donor](choosing-donors.md).
4. Change parts, materials, face, abilities and equipment, as you would for a suit.
5. Set the icons under **Base → Set icons**.
6. Add the character to a mod on **Home**, then choose **Build mod**.

The character comes with a first suit, already unlocked. Copying a suit doesn't change the original.

If a copy stops because a texture is missing, open the original suit, reimport that image and try again.

## Add another suit

1. Open the character and choose **Add a suit**.
2. Give it its own ID, such as `NoHood`.
3. Change what you want. It starts as a copy of the character.

The character is always built together with its extra suits. You can't delete a character until you remove its extra suits.

An extra suit can use the character's textures: open **Textures** and choose **Base character textures**. To change one for this suit only,
import a new image.

## Refresh a suit from its character

Extra suits don't update by themselves when you change the character. To bring changes over:

1. Save the character, then open its extra suit.
2. Choose **Base → Rebase from character**.
3. Tick what you want to copy. **Update gameplay · keep visuals** copies abilities, animations and voice, and leaves the look alone.
4. Choose **Rebase suit**, then rebuild the mod.

Anything you don't tick stays as it is. A backup is saved first. Ticking a look section replaces the suit's own look, so check before you confirm.

**Check mod** tells you when a character has changed since you last did this. It's a reminder, not an error.

## What goes in the mod { #what-ships }

Use **Manage content** on **Home** to choose which characters and suits are in the mod. Always share the **whole** release ZIP. The pak files
alone aren't enough.

Every character needs an ID that no other installed mod uses. Don't install two builds of the same character at once.

There's no set limit on how many characters you can add, but very large numbers haven't been tested.

## Character emblems

This is the small white symbol for your character in menus and on screen. It isn't the same as the suit icons.

1. Make a **PNG with a transparent background**. 512×256 works well. Leave some empty space around the edges and use bold shapes.
2. Open **Characters → Character symbol** and choose **Native character emblem**.
3. Import the PNG. Change **Outline thickness** if you like; start at **0.30**.
4. Choose **Save symbol** and rebuild the mod.
5. Check it in the game's menu and while playing.

Only the shape matters. The game makes it white with a black outline, so colors are ignored, and anything that isn't transparent becomes part of the
shape. Don't draw your own outline. **Use default symbol** goes back to the original.

A symbol you saved earlier may use **Legacy 64×64**. Change it if you want the sharper one.

## Limits { #current-boundaries }

- New characters don't appear in story cutscenes.
- You can use [your own voice recordings](abilities.md#character-voices), but not write new dialogue.
- All suits start unlocked.
- Upgrades work like the gameplay donor's.
- Leave held-item effects and on-hit statuses off. They can crash the game.

**Character vehicle** sets the car your character starts with: the original, another game vehicle, your own, or none. Your own vehicle must also be turned on in the mod.

For Normal and Mayhem, see [Character game modes](character-modes.md).

## Changing a character's pawn-tag family

If your character has the same name as one in the game, such as Poison Ivy, it needs a different pawn-tag family.
[Change a character's identity](character-identity.md) shows how. You can keep the name.
