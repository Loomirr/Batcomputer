# Install Batcomputer

## Fresh installation

1. Open [GitHub Releases](https://github.com/Loomirr/Batcomputer/releases) and pick the latest stable release.
2. Download **Batcomputer-update-win-x64.zip**. The name says "update", but it is the full app.
3. Extract the **whole** ZIP to a normal folder, such as `C:\Tools\Batcomputer`.
4. Run **Batcomputer.exe** and follow the [first-time setup](setup.md).

!!! warning "Three things that go wrong"
    - Don't download **Source code** or a file named `update-from-…`. Neither is the full app.
    - Don't move just the EXE. It needs the folders next to it.
    - Don't install into Program Files, the game folder or a cloud-synced folder.

If Windows asks you to install .NET, you probably have the wrong ZIP or it did not extract fully.

## What you should see { #expected-portable-layout }

```text
Batcomputer/
  Batcomputer.exe
  app/             the app itself
  Tools/           helper tools
  gamedata/        lists Batcomputer uses
  Documentation/   a copy of these guides
  licenses/        license notices
```

More folders appear as you use the app. [Workspace and files](../reference/workspace.md) explains them.

## Updating an existing installation

If your version has an **Updates** menu, [use that](../guides/app-updates.md). To update by hand:

1. Close Batcomputer and back up your settings and projects.
2. Extract the new full ZIP into the **same folder** and let it replace files.
3. Don't delete the old folder first. Your settings and projects are in there.
4. Open Batcomputer, check the version, then open a project.
5. Run **Check mod** before you build.

Some old files may stay behind. That is fine; leave folders you don't recognize alone.

Want a new folder instead? See [Back up and move a workspace](../guides/backups-and-moving.md).

## Check a download's SHA-256

This is optional. It proves your download is complete and unchanged. Each release has the ZIP and a small `.sha256` text file.

Run this in PowerShell, with the path to your ZIP:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\Downloads\Batcomputer-update-win-x64.zip'
```

Compare the result with the `.sha256` file from the same release. If they differ, download the ZIP again.

## What players need

Players install **Loomirr's LOTDK UE4SS** first, then your finished mod. They don't need Batcomputer or Unreal Engine.
See [Requirements](requirements.md#to-use-finished-mods).
