# Requirements

## To make mods

| You need | Why |
| --- | --- |
| Windows, 64-bit | Batcomputer is a Windows app. |
| Microsoft Edge WebView2 | It draws the 3D windows and the update screen. Most PCs already have it. |
| The game, installed on your PC | Batcomputer reads your game files and installs test builds into it. |
| A mappings file (`.usmap`) | It tells Batcomputer how to read the game's files. It must match your game version. |
| Unreal Engine 5.6 | Needed when you build a mod. You can browse and edit without it. |
| About 18 GB of free space | The copy of the game files that Batcomputer works from is big. |
| Loomirr's LOTDK UE4SS | The game needs this to load custom mods. Use a version made for your current game version. |

Making a character that works in **Mayhem**? You also need a recent version of the framework. See
[Character game modes](../guides/character-modes.md). If you use a DLC character, both you and your players need that DLC.

## Bundled with Batcomputer

- The .NET runtime, so there is nothing extra to install.
- The tools it uses to unpack and package game files.
- A helper script for Blender.

It never includes game textures or models.

## Not bundled

You supply these yourself:

- The game and any files taken from it.
- A `.usmap` mappings file.
- Unreal Engine.
- `oo2core_9_win64.dll`, a file the game's compression needs. It comes with Unreal Engine.
- Loomirr's LOTDK UE4SS.

If your copy of Unreal Engine 5.6 is a different build from the one Batcomputer expects, you may also need Visual Studio 2022.
Batcomputer tells you if that happens. [Troubleshooting](../help/troubleshooting.md#the-registry-writer-says-win64-is-not-a-valid-platform) lists what to install.

## To use finished mods

Players do **not** need Batcomputer, Unreal Engine or mappings. They need:

1. A game version that matches the mod.
2. Loomirr's LOTDK UE4SS.
3. The finished mod.

Next: [Install Batcomputer](install.md).
