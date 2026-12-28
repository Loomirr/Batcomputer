# Back up and move a workspace

Your workspace holds everything you make. A project is more than one file: it also uses your images, models, materials and
animations. Keep them together.

## Make a backup { #before-a-big-edit-or-update }

Do this before a big edit, an update or a game update.

1. Save your work and close Batcomputer.
2. Copy **Batcomputer.settings.json** and the **Generated** folder somewhere safe.
3. Also copy your mappings, and any art, FBX or Blender files you keep elsewhere.

Copying all of Generated is the easy way, but it can be large. To save space, copy only the folders listed in
[Files to back up](../reference/workspace.md#files-to-back-up).

An **editable copy** is for giving a mod to another creator. It isn't a full backup, and it can't include imported animations.

## Move only the application

If your workspace is already in its own folder:

1. Extract Batcomputer into the new folder.
2. Copy your settings file across.
3. Check the paths in Settings, then open a project.

If your projects are next to the EXE, copy those too. Keep the old folder until a project opens and builds in the new place.

## Move the workspace to another drive

1. Close Batcomputer and **copy** the workspace to its new place. Don't delete the old one yet.
2. Change **Settings → Paths → Workspace folder**.
3. Check the other paths on that page. They don't all change by themselves.
4. Open a project and look at its materials, textures and custom models.
5. Run **Check mod**, build, and test in the game.
6. Now you can delete the old copy.

If something is missing, use **Reimport** or **Replace** in the editor that made it.

## What can be regenerated?

Batcomputer can rebuild previews, part lists and the copy of the game files.

It can't rebuild your imported animations, materials, texture images or custom models. Don't delete those just because they are inside Generated.
