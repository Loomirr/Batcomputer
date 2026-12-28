# Import and export projects

Open **Home → Import/Export**. First choose the mod under **Select mod to export**.

## Pick the right archive

| ZIP | Who it's for |
| --- | --- |
| Release ZIP | Players. They install it in the game. |
| Editable copy | Another creator. They open it in Batcomputer. |

A release ZIP can't be turned back into a project. If you want to edit someone's mod, ask them for an **editable copy**.

## Make a ZIP for players { #export-a-player-release }

1. Save, then choose **Home → Build mod**.
2. Run **Check mod** and build.
3. Go to **Import/Export** and choose **Create release ZIP**.
4. Test that exact ZIP after restarting the game.
5. Share it, and say what players need.

**Build before packaging** means there's no finished build yet. Changed something after building? Build again, or the ZIP won't have it.

## Make a copy for another creator { #export-an-editable-copy }

1. Save your projects.
2. Choose **Export editable copy**.
3. If a file is missing, put it back and export again.
4. Tell the other person your game version, DLC and Batcomputer version.

It includes your mod, suits, vehicles, images, models and materials. It doesn't include the game, mappings, UE4SS or save files.

!!! warning "Imported animations aren't included"
    A project that uses them can't be exported this way yet. An editable copy is also not a [full backup](backups-and-moving.md).

## Open someone else's copy { #import-another-creators-archive }

1. Back up your workspace, or use a separate one.
2. Choose **Home → Import/Export → Import editable mod** and pick the file.
3. Open the mod and look through it.
4. Run **Check mod**, build and test on your own PC.

Import stops if you already have something with the same ID, pawn tag or file path. It never overwrites your work. Don't rename files inside
the ZIP to get around this. Use a separate workspace, or ask the author to change the ID and export again.
