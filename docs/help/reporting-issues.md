# Report a problem

Use the [bug report form](https://github.com/Loomirr/Batcomputer/issues/new/choose) on GitHub.

## Include

- Your Batcomputer version.
- Your game version and mappings version.
- What you did, step by step.
- What you expected, and what happened.
- The text from **Diagnostics → Copy log**, from the first error on.
- A screenshot, if you can see the problem.
- Whether it still happens after restarting the game.

If it goes wrong **in the game**, also say whether another custom suit works, and add the lines from the UE4SS log.

## For build failures

Add the list from **Check mod**. Say whether it builds without your newest texture, material, part or model.

## For meshes or missing characters

| Problem | Also include |
| --- | --- |
| A custom FBX model | The original part it replaces, your Blender version, and the text of `rig-comparison.json`, `import.log` and `cook.log` |
| The 3D viewer | Whether other characters show correctly, and whether the part is custom |
| A missing character | Its ID, pawn-tag family, game mode, gameplay donor and framework version. Is the character missing, or only an extra suit? |
| An update | Your old and new version, and the error text |

## Protect your machine and game data

- Never upload game files, such as `.pak`, `.ucas`, `.utoc`, `.uasset`, `.uexp` or `.ubulk`.
- Remove your Windows name and private folder names from logs and project files.
- Paths that start with `/Game/` are safe to share and very helpful.

## A good minimal report

```text
Batcomputer: 1.1.0
Game/mappings: <build and date>
What I did: Build Mod
Expected: the mod installs
What happened: Check mod stops on the menu icon
Happens again: yes, after a restart
Refreshed game files: yes

Log:
<paste only the relevant lines>
```
