# Workspace and files

By default your workspace sits next to `Batcomputer.exe`. You can move it to a bigger drive in Settings.

```text
Batcomputer/
  Batcomputer.exe
  Batcomputer.settings.json     your settings
  Data/
    Mappings/                   your .usmap file
  Generated/
    GameExtracts/               copy of the game files (large)
    NativeSuitModProjects/      your mods
    NativeSuitGuiProjects/      your suits and characters
    VehicleProjects/            your vehicles
    NativeSuitMaterials/        your materials
    AnimationLibrary/           your animations
    VoiceWorkshop/              your voice recordings
    NativeSuitModBuilds/        finished builds
    Preview/                    temporary 3D previews
```

## Files to back up

- `Batcomputer.settings.json`
- `Generated/NativeSuitModProjects`
- `Generated/NativeSuitGuiProjects`, including the folders inside it
- `Generated/VehicleProjects`
- `Generated/NativeSuitMaterials`
- `Generated/AnimationLibrary`
- `Generated/VoiceWorkshop`
- Your own art, OBJ, FBX and Blender files

Not sure? Copy the whole workspace. See [Back up and move a workspace](../guides/backups-and-moving.md).

## Rebuildable data

You can delete these if you need space, but they take time to make again:

- `GameExtracts`
- `Preview`
- `NativeSuitModBuilds`

Don't empty all of Generated to fix a preview problem. Your own work is in there.

If an error message says a recovery backup was kept, leave that folder alone until the project opens and passes **Check mod**.

## Game install layout

A mod isn't one file. Batcomputer installs all of these, and players need all of them:

```text
LEGOBatmanLotDK/
  Config/Tags/<ModId>Tags.ini
  Content/Paks/~mods/Expanded/<ModId>_P.pak
  Content/Paks/~mods/Expanded/<ModId>_P.ucas
  Content/Paks/~mods/Expanded/<ModId>_P.utoc
  Binaries/Win64/ue4ss/LOTDKExpanded/
    Mods/<ModId>/mod.json
    RegistryPlugins/<ModId>Registry/...
```

`LOTDKExpandedCoreRegistry` belongs to Loomirr's LOTDK UE4SS. Your mod must never replace it.
