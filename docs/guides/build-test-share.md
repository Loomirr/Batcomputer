# Build, test, and share

## 1. Check the mod { #run-the-build-check }

Open the mod and choose **Check mod**. You must fix **errors**. **Warnings** are things to look at; they may be fine.

Common errors:

- Two suits have the same ID or pawn tag.
- A texture or icon is missing.
- A game file is missing or out of date.
- Unreal Engine 5.6 isn't set up.
- Loomirr's LOTDK UE4SS isn't installed.

![Build check with an error and warning](../assets/screenshots/build-check-errors.jpg){ .bc-doc-shot loading=lazy }

## 2. Build it { #build-and-install }

Close the game, then choose **Build mod**. Batcomputer packages everything that's turned on in the mod and installs it on your PC.
If something fails, your last working version stays installed.

**Restart the game after every build.** It only looks for new suits when it starts.

![Build Mod workspace](../assets/screenshots/build-mod-workspace.jpg){ .bc-doc-shot loading=lazy }

![Successful build check](../assets/screenshots/release-preflight-passed.jpg){ .bc-doc-shot loading=lazy }

### Watching a build

A window shows what Batcomputer is doing. **Copy activity log** copies the text. Closing the window doesn't stop the build.

When it's done, you can copy the file paths or open the folder.

## 3. Test it { #test-matrix }

| Test | What to look for |
| --- | --- |
| Menu | Right character, name, description and icon |
| Hover | The preview looks right and doesn't crash |
| Select | You can switch to it |
| Play | Moving, fighting, gadgets, gliding |
| Animations | The ones you changed, and going in and out of them |
| Restart | It still works after closing the game |
| Other mods | It works next to another custom suit |

## 4. Make the ZIP { #create-the-zip }

1. Open **Home → Import/Export** and select your mod.
2. Choose **Create release ZIP**.
3. Remove the installed mod, then install from the ZIP to test it.

Players extract it into their Steam library's `steamapps/common` folder. The ZIP already has the game folder inside, so they shouldn't put it
inside another one.

## 5. Before you share it { #before-publishing }

- Back up the project and your art.
- Make sure the Mod ID is final.
- List what players need: Loomirr's LOTDK UE4SS, the game version and any DLC.
- Say what's in the mod and what doesn't work yet.
- Don't include Batcomputer, Unreal Engine, mappings or game files.
- Don't change files inside the ZIP. Make a new one instead.

For custom equipment, also go through [its checklist](equipment-workshop.md#limits-and-testing).

## Share an editable project

To let another creator edit your mod, use **Export editable copy** instead. See
[Import and export](import-export.md#export-an-editable-copy).

## Faster builds and disk space { #repeat-builds-and-disk-space }

Batcomputer reuses files that are exactly the same, so ten suits don't need ten copies. This happens by itself.

You can also turn on **Reuse unchanged suit preparation** in Settings. It's off by default.

- It saves time when you build again without changing every suit. The first build isn't faster.
- It uses up to 256 MB per workspace. You can change that under **Settings → General → Build storage**.
- **Clear build cache** is safe. It doesn't delete projects or mods.
