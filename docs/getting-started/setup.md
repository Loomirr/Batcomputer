# First-time setup

Batcomputer walks you through this the first time you open it. To see it again, choose
**Settings → General → Run first-time setup again**.

![Batcomputer first-time setup window](../assets/screenshots/first-run-wizard.jpg){ .bc-doc-shot loading=lazy }

## 1. Workspace folder

This is where your projects and the big copy of the game files go. Leave it blank to keep everything next to
`Batcomputer.exe`, or pick a folder on a drive with more space.

## 2. Mappings (`.usmap`)

Mappings tell Batcomputer how to read the game's files. Get the file that matches **your game version** from the
[mapping download page](https://github.com/Loomirr/Batcomputer/tree/main/.usmap). The page lists the game version it was tested with.

!!! warning "After a game update"
    Get new mappings and refresh the game files before you build again. Old files can seem fine in Batcomputer and still
    break in the game. [Update or repair a suit](../guides/update-repair-suit.md) has the full order.

## 3. Game `Content\Paks` folder

Select this folder inside your game install:

```text
...\LEGOBatmanLotDK\Content\Paks
```

Batcomputer only reads the original game files here. It ignores mods in `~mods`.

## 4. Extracted game Content

"Extracting" means making a readable copy of the game's files. If you already have an up-to-date copy, select it.
Otherwise leave this blank and accept the full extraction at the end.

- It needs about 18 GB and takes several minutes.
- It includes installed DLC. A DLC you own but haven't downloaded can't be included.
- Your game files are never moved or changed.
- The copy can go on a different drive from the game.

## 5. Unreal Engine 5.6

Select the main folder of your Unreal Engine 5.6 install. You can skip this while you look around, but you need it to build a mod.

If Batcomputer needs anything else, such as a Visual Studio component, it names it.

## 6. Oodle runtime

Select `oo2core_9_win64.dll` from your Unreal Engine install. The game's files are compressed with Oodle, and Batcomputer
isn't allowed to include this file. It stays on your PC and is never added to your mods.

## Finish: extract the files { #confirm-the-extraction }

Choose **Extract assets** and wait for all three steps:

1. The game files are copied with no failures.
2. The files are checked with no errors.
3. The lists of parts and templates are built.

![First-time game asset extraction](../assets/screenshots/game-asset-extraction.jpg){ .bc-doc-shot loading=lazy }

That's it. Now [create your first suit](../guides/first-suit.md).

Not sure about a path? Hover over its dot in Settings. [Settings](../reference/settings.md#path-indicators) explains the colors.
