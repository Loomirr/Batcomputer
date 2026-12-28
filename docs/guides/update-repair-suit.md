# Update or repair a suit

Do this when an older suit stops opening or building, often after a game update. "Rebasing" a suit means connecting it to your current game files again. Your edits stay.

!!! tip "A working suit can stay as it is"
    If it opens, passes **Check mod**, builds and works in the game, leave it alone. A new Batcomputer version doesn't mean you have to do this.

??? question "How can I tell whether a suit needs repair?"
    - The game updated and you have new mappings.
    - The base list keeps coming back.
    - No parts are shown after you change the base.
    - A message says a donor or base can't be found.
    - A message says the part index belongs to another Content folder.

## Before you start

1. Close the game and any tools that read its files.
2. [Back up your workspace](backups-and-moving.md).

**Rebase suit to current dump** is the one you want here. **Rebase from character** is something else: it
[copies changes from a custom character](custom-characters.md#refresh-a-suit-from-its-character) to its suit.

## 1. Refresh the game files { #1-make-the-dump-current }

1. In Setup, check that the mappings, game folder and extracted Content folder are for your current game version.
2. Choose **Refresh game assets → Refresh all character assets** and wait.
3. Choose **Refresh part index**.

## 2. Rebase the suit

1. Open the suit.
2. In the main menu, choose **Rebase suit to current dump…**.
3. Read the preview, then confirm.

If it says a template is missing, stop. Refresh that character's files or pick the base again.

## 3. Put your edits back on { #3-re-stage-the-base }

Open **Base** and choose **Use as base**. Batcomputer rebuilds the suit and puts your parts, materials and models back on.

If it fails, your earlier version is kept. Read the **first** error in Diagnostics instead of trying again and again.

## 4. Fix what's left { #4-fix-anything-that-cannot-replay }

| Problem | Fix |
| --- | --- |
| A part can't be found | Refresh the part index. Still missing? Remove that part and add it again. |
| A material can't be found | Choose the game material again. |
| A material is missing something | **Materials → Your materials → Repair materials** |
| All textures need updating | **Textures → Reimport all** |
| One texture changed | Right-click it and choose **Reimport image**, or **Replace image…** for a different file |
| An FBX model is out of date | **Reimport saved FBX** |
| Both bases are missing | Choose the visual base and gameplay donor again |

Don't swap in a character with a similar name. It may look the same and still work differently.

## 5. Check, build, and test

1. Run **Check mod** and fix every error.
2. Choose **Build mod**.
3. Restart the game.
4. Test the menu, normal play, equipment and gliding.

Does the mod have several suits? Repair and test one first.

Still stuck? Try [Troubleshooting](../help/troubleshooting.md) or [report it](../help/reporting-issues.md).
