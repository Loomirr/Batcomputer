# Settings and preview performance

Open **Settings** from the main menu. Choose **Save** when you're done.

## Path indicators

Each path has a colored dot. Hover over it to see the folder in use and any problem.

| Dot | Meaning |
| --- | --- |
| Green | The path looks right |
| Grey | The folder will be created when it's needed |
| Red | Something is missing or wrong |

A blank path means Batcomputer picks it for you. Green means the path is right, not that a mod will work in the game.

- **Mappings:** a `.usmap` file that matches your game version.
- **Unreal Engine:** the main folder of a 5.6 install.
- **Game Paks:** the game's `Content\Paks` folder, not `~mods`.
- **Extracted Content:** the folder that has `Characters` inside it.
- **Oodle runtime:** your own copy of the DLL.
- **Workspace** and **extraction output:** folders you can write to.

## General

- **Run first-time setup again** reopens the setup guide.
- **Keep previous asset extracts** keeps the old copy of the game files when you refresh. Turn it off to save a lot of space. Never store your own files inside an extraction folder.
- **Clean generated 3D previews automatically** deletes old previews. Leave it on.
- **Review options** change how [Review](../guides/review-changes.md) looks.
- **Build storage** controls the [build cache](../guides/build-test-share.md#repeat-builds-and-disk-space).

You don't need the developer research tools to make mods.

## Visual

Choose **Classic**, **Alternate** or **Mayhem Mode** colors. This only changes how Batcomputer looks, not your character's game mode.
Turn off **Enable animations** if you want less movement.

## Preview

| Setting | What it does |
| --- | --- |
| Preview quality | How sharp the vehicle preview is |
| Viewer frame-rate cap | 30, 60, 120 or no limit |
| Detailed attachment budget | How many vehicle parts show in full detail at once |
| Vehicle geometry cache | How much space saved vehicle previews can use |
| Protect against oversized custom bodies | Shows the original car instead of a very large custom body |
| Custom-body safe limit | How large a body can be before that protection starts |

**Is the vehicle workshop slow?** Try **Memory saver**, **30 FPS** and a smaller part budget, then reopen it. Turn off
**Part meshes** too.

These settings only change the preview. If you see the original car instead of yours, your custom body is still in the mod.
