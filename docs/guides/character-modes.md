# Character game modes

A custom character can appear in **Normal**, in **Mayhem**, or in **Both**.

## Set the mode

1. Open **Characters** and open the character itself, not an extra suit.
2. Choose **Character identity & modes**.
3. Set **Game modes** and choose **Save details**.
4. Run **Check mod**, build, and install the **whole** mod.
5. Restart the game and test each mode you chose.

Extra suits use the same mode as their character. The **Mayhem Mode** theme in Settings only changes Batcomputer's colors.

## Required framework

Mayhem and Both need a **LOTDKExpanded** version with **character modes API 1**. An older one may load normal suits and still not support this.
Batcomputer checks for you before it builds.

- Install the whole framework release, not a single DLL.
- If you used the old Mode Access helper, remove it by following the framework's instructions.
- Updating Batcomputer doesn't update the framework.

After a game update, a Mayhem-only character may show up in Normal. That means the framework needs an update. You don't need to rename the character or
reset your save.

Using Joker or Harley as the gameplay donor? Their DLC must be installed.

## Suits work, but my new character is missing

Check these in order:

1. The **character** is turned on in the mod, not only an extra suit.
2. You're looking in the right game mode, after a full restart.
3. You installed the whole mod, not only the pak files.
4. The framework loads and supports the mode.
5. Its [pawn-tag family](character-identity.md) isn't used by the game or another mod.
6. No older version of the same mod is still installed.

Don't rebuild the character from scratch or reset your save. Neither one fixes this.
