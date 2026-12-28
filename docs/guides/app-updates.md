# Updating Batcomputer

Your version is shown under the logo. Click it, or choose **Updates** from the main menu.

## Download and restart

1. Choose **Check for updates** and read **What's new**.
2. Choose **Download** and wait for it to finish checking the file.
3. Save your work, choose **Restart now** and confirm.
4. Batcomputer closes, updates and opens again. A message shows the new version.

Prefer to wait? Choose **Install when I exit**, then close every Batcomputer window within ten minutes.
Closing only the Updates window doesn't install it. If you cancel because of unsaved work, save it and try again.

## Stable and beta releases

- **Stable** is the safe choice for most people.
- **Stable + beta** also shows test versions. Turn it on under **Settings & recovery**.
- Batcomputer never switches you to betas by itself, and never installs an update without asking.

Can't see a beta you heard about? Select **Stable + beta** and check again. Installing a beta by hand doesn't change this setting.

If your version has no **Updates** menu, [update by hand once](../getting-started/install.md#updating-an-existing-installation).

## What happens to projects and mods?

Nothing. An update only replaces the app's own files. Your projects, settings, game files and installed mods stay where they are.

Still [back up your projects](backups-and-moving.md) now and then. Undoing an app update does not bring back lost work.

## Smaller downloads

When it can, Batcomputer downloads only what changed. If that isn't possible, it downloads the full app.
You don't need to choose; the Updates window shows the size. Broken downloads are rejected.

## Recovery

If the new version fails to open, Batcomputer tries to put the old one back. To go back yourself:

1. Close Batcomputer.
2. Open **Settings & recovery → Backups / recovery**, or the `.batcomputer-updates` folder next to the app.
3. Open the folder for the update you want to undo. `status.txt` says which one it is.
4. In its `helper` folder, run `Batcomputer.exe` and follow the message.
5. Open the normal Batcomputer again and check the version.

This only restores the app, not projects or settings. Keep the folder until you're happy with the update.

## If an update fails

| Problem | Try this |
| --- | --- |
| The download fails its check | Download it again. Don't extract the rejected file. |
| A file is in use | Close every Batcomputer window and any program looking inside its folder. |
| It downloads but never installs | Close Batcomputer and move its **whole folder** somewhere shorter, such as `C:\Tools\Batcomputer`. |

Still stuck? Update by hand with the full ZIP. If you [report it](../help/reporting-issues.md), include your old version, the new
version and the text under **Technical details**.
