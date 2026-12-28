# Troubleshooting

Find your problem below. If you get an error, open **Diagnostics → Copy log** and look at the **first** error. The ones after it are often caused by it.

These four steps fix many problems, especially after a game update:

1. Check in Settings that your mappings match your game version.
2. Choose **Refresh game assets → Refresh all character assets**.
3. Choose **Refresh part index**.
4. Try again.

## Installing and setup

### It asks for .NET, or says it is up to date when it isn't<span id="the-download-asks-for-net-or-an-update-says-it-is-current"></span>

- **It asks for .NET:** you have the wrong ZIP, or it didn't extract fully. Get **Batcomputer-update-win-x64.zip** and extract all of it, including `app/`.
- **It says you're up to date:** you may be on the Stable channel. See [Stable and beta](../guides/app-updates.md#stable-and-beta-releases).

### Setup keeps opening<span id="setup-keeps-reopening-path-checks"></span>

One of these is missing:

- Your `.usmap` file.
- The game's `Content\Paks` folder.
- An extracted Content folder with `Characters` directly inside it.
- `Tools\retoc-oodle\retoc.exe` in the Batcomputer folder. If it's gone, extract the full ZIP again.

### Copying the game files fails<span id="extraction-fails-or-indexes-are-empty"></span>

- Make sure you have about 18 GB free.
- Select the game's own `Content\Paks`, not `~mods`.
- Close FModel and other tools that read the same files.
- Check that Setup points to the right extracted Content folder.
- Run the full refresh again after a game update.

### "Win64 is not a valid platform" { #the-registry-writer-says-win64-is-not-a-valid-platform }

This comes from Unreal Engine, not from your suit or mappings.

1. In Settings, make sure the Unreal path is the main 5.6 folder.
2. Make sure you extracted the full Batcomputer ZIP. Check that your antivirus didn't remove a DLL from it.
3. In the Epic Games Launcher, open the menu for Unreal 5.6 and choose **Verify**.
4. If the log mentions a different `BuildId`, open **Visual Studio Installer** and choose **Modify** for Visual Studio 2022. Install **Game development with C++**, **MSVC v143** and a **Windows 10 or 11 SDK**. If it asks, add the **.NET Framework 4.8 SDK** and **targeting pack** too.
5. Restart Batcomputer and try again.

### A window doesn't fit the screen<span id="a-window-does-not-fit-the-display"></span>

Resize or maximize it. If buttons are still cut off, try a lower scaling value in Windows display settings.

## Suits and parts

### The part list is empty or wrong<span id="the-part-browser-is-empty-or-has-the-wrong-characters"></span>

Choose **Refresh part index** from the main menu. If it's still empty, the copy of the game files isn't complete:
run **Refresh all character assets** first, then refresh the part index again.

### An older suit no longer opens<span id="an-older-suit-no-longer-loads-its-base"></span>

Follow [Update or repair a suit](../guides/update-repair-suit.md).

### No parts are shown after changing the base<span id="the-inspector-shows-no-components-after-a-base-change"></span>

Don't build yet. Refresh the game files and the part index, then choose the visual base and gameplay donor again.
Your earlier version is kept if the change fails.

### A quest character sends me back to the picker<span id="a-_quest-visual-returns-to-the-base-picker"></span>

A `_Quest` character is only a look. Pick it as the visual base, then pick a **playable** character as the gameplay donor.
If it isn't listed, refresh the game files and part index.

### My cape and glider are blocked<span id="a-capeglider-combination-is-blocked"></span>

They have to match, or the game can crash.

1. Apply a **Glide cape** preset first.
2. Then apply the regular cape from that same character version.

For a wingsuit or another kind of glider, remove the regular cape. Don't add the glider as a Torso part.

### Hair changes in gameplay but not in cutscenes<span id="hair-changes-in-gameplay-but-not-in-cutscenes"></span>

Apply the hair again, save and rebuild.

### Parts are missing after a DLC or mappings update

Make sure the DLC is installed, then refresh the game files. The first refresh after that can take longer.

## The 3D viewer

### The viewer is blank { #the-3d-viewer-is-blank }

- Install or repair Microsoft Edge WebView2.
- Check your mappings and game path, then refresh the game files.
- Open another character. If that works, the problem is in your project.

**Only one part is missing?** Use **Show every part**, then reopen the character. For a vehicle, see
[Preview settings](../reference/settings.md#preview): very large bodies are replaced by the original car in the preview.

**A model looks inside out?** Check its face direction, normals and negative scale in your 3D program.

Small differences from the game are normal.

## Textures and materials

### A new material doesn't show up<span id="a-generated-material-does-not-appear"></span>

- Make sure you applied it to the right part and slot.
- For a face, use a material made for that kind of face.
- Close the suit and open it again.

### The build says a material is missing something<span id="build-says-a-material-dependency-is-missing-from-the-workspace-source"></span><span id="an-older-material-still-references-a-missing-workspace-dependency"></span>

Open **Materials → Your materials** and choose **Repair materials**.

If it names a texture, open the suit that owns the texture and reimport it. If you deleted the texture, put it back or change the material to use another one.

### A material says a part can't be found<span id="material-apply-says-a-saved-part-donor-cannot-be-resolved"></span>

Every time you apply a material, Batcomputer rebuilds the whole suit, so one broken part can stop it. Refresh the part index.
If that doesn't help, remove the part it names, add it again and reapply the material.

### A texture breaks unless Texture Quality is Epic<span id="a-suit-texture-is-corrupt-unless-texture-quality-is-epic"></span>

The smaller versions of the texture are broken, and Epic hides it. Don't tell players to use Epic. Instead:

1. Make sure you still have the original PNG.
2. Check that the texture has the right type: color, mask, normal or icon.
3. Use **Reimport image**, or **Change cook profile** for an older texture.
4. Build and test again.

### Metal or shine looks wrong<span id="metalness-or-roughness-looks-wrong"></span>

Use the type **Native 2K DXT1 MMR** for this map. Red is metal, blue is roughness, and green isn't used.
Older projects may have saved it as a normal color texture: right-click it and choose **Change cook profile**.

### An icon is broken or crashes on hover<span id="a-ui-icon-is-corrupt-or-crashes-on-hover"></span>

Import it again with the matching [icon type](../guides/materials-textures-faces.md#ui-icons). Don't reuse an icon made with an old experimental type.

## Custom models

### My model stays gray<span id="a-custom-mesh-stays-gray"></span>

- Apply the material to the model's **own** slot, not to `CharacterMesh0`.
- Reopen the 3D viewer.
- Choose **Bake to game** before you build.

### My model moves or resizes itself<span id="a-custom-mesh-returns-to-its-original-size-or-position"></span>

Set its position, save, and choose **Bake to game**. Batcomputer remembers it from then on.

### A model with several materials crashes the game<span id="a-multi-material-custom-mesh-crashes-the-game-at-startup"></span>

It was probably made with an older version. Open it, check each material and choose **Bake to game** again. Then rebuild the mod.

### An FBX model is tiny, huge or stretched<span id="a-skinned-mesh-is-tiny-huge-or-stretched-in-game"></span>

Export a fresh reference from Batcomputer, run the Blender helper **once**, and keep the import scale at **1.0000**.
Scaling by 0.01 or 100 doesn't fix it. If only a few pieces stretch, check their weights.
The [FBX error table](../guides/skeletal-mesh-proof.md#fix-an-import-error) has more.

### "Filename is too long" { #skinned-import-filename-is-too-long }

Your model is fine; a folder name is too long for Unreal. Update Batcomputer and use **Reimport saved FBX**. If it still fails, give the model a shorter name.

### Vehicle bones don't match the reference<span id="vehicle-rig-rotations-do-not-match-the-reference"></span>

Export a fresh reference with the current version and don't rotate its bones. See [Custom vehicles](../guides/vehicles.md).

## In the game

### The suit doesn't show in the menu<span id="the-suit-does-not-appear-in-the-menu"></span>

1. Fully restart the game.
2. Make sure Loomirr's LOTDK UE4SS is installed and loads.
3. Run **Check mod** and look for a duplicate ID or pawn tag.
4. Check that the suit is set for the character you're looking at.
5. Refresh the game files, rebuild and install the **whole** mod.

For older Joker and Harley suits, rebuilding fixes an old unlock tag that hid them. You don't need to reset your save.

### My character is missing in Mayhem<span id="a-custom-character-is-missing-in-mayhem"></span>

Follow [this checklist](../guides/character-modes.md#suits-work-but-my-new-character-is-missing).

### Access denied while building or installing

Close the game, FModel, UAssetGUI and any other Batcomputer window, then build again. Don't keep your workspace in Program Files.

### The game crashes

First find out which mod causes it.

1. Close the game and back up your saves.
2. Take out the mod you added last. Remove **all** of its [files](../reference/workspace.md#game-install-layout), not only the pak.<span id="old-test-mods"></span>
3. Start the game. If it works, add your changes back one at a time.

Never remove `LOTDKExpandedCoreRegistry`; it isn't part of your mod. Also make sure you don't have two versions of the same mod installed.

If you [report the crash](reporting-issues.md), include what you did just before it, the Batcomputer log and the UE4SS log.<span id="gather-a-focused-report"></span>

Still stuck? [Report a problem](reporting-issues.md).
