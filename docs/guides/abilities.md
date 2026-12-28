# Suit abilities

Change how a suit moves, fights and sounds. Everything here affects **only the suit you're editing**. Other suits and your game files aren't touched.

| You want to | Go to |
| --- | --- |
| Run faster, jump higher, get more health | [Character attributes](#character-attributes) |
| Use your own voice recordings | [Character voices](#character-voices) |
| Fight like another character | [Fighting styles](#fighting-styles-and-weapons) |
| Hold a sword, bat or prop | [Held items](#held-items-and-sword-combat) |
| Fix takedowns after changing the body | [Body size](#body-size-changes-paired-dodges-and-takedowns) |
| Remove a gadget | [Equipment](#equipment-and-upgrades) |

Work on a copy of your suit, and change one thing at a time.

## Character attributes

Open **Abilities → Character attributes**. Tick a value, change it, then save and build. Values you don't tick stay as they are.
**Reset all** clears everything.

| Control | What it does |
| --- | --- |
| Run speed | 100% is normal. 150% is one and a half times as fast. |
| Sprint speed | A set speed. 900 is 9 meters per second. |
| Jump height | 100% is normal. |
| Glide speed | How fast you glide forward. |
| Glide descent rate | Lower means you fall more slowly. |

These groups are **experimental**:

| Group | What you can change |
| --- | --- |
| Ground | Speeding up, slowing down, crouching and grip |
| Air | Steering in the air, gravity and fall speed. Gravity also changes jump height. |
| Grapple | Speed and pull |
| Glide handling | Turning and braking |
| Health & combat | Health, defense, attack, critical hits and how long you're stunned when hit |
| Focus | How much you can hold and how fast you earn it |

Good to know:

- **Power** values are points, not percentages. The game's difficulty and upgrades still count.
- These don't give a character new moves. A character that can't glide still can't.
- If a character can't use a value, the build stops and tells you.
- Some characters have their own sprint. Leave **Sprint speed** unticked for them.

Test very high or low values in the game before you share.

## Character voices

Open **Abilities → Character voices** to replace lines with your own recordings.

**First, set up the audio tools.** Batcomputer doesn't include them:

- `vgmstream-cli`, to play the game's sounds and to build voices. Select it under **Audio setup…**.
- `wav2wem.exe`, to build your recordings into the mod. Select it under **Encoder…**.

**Then replace a line:**

1. Choose **Import WAVs…** or **Import folder…**. Use 16-bit PCM WAV files.
2. Pick a voice line on one side and your recording on the other.
3. Choose **Use selected recording**. **Silence line** makes it quiet, and **Use original** brings it back.
4. Listen with **Original**, **Assigned** or **Recording**.
5. Choose **Save voice draft**.
6. Choose **Use for builds**. If you skip this, your voices won't be in the mod.
7. Build the mod and test it.

**Volume** makes a recording louder or quieter. **Use native voice** turns your voices off without deleting them.

You can't add new lines, only replace ones the game already plays. Some lines only play in certain situations. Lines spoken by a partner can be heard
but not changed.

An extra suit can take its character's voices with [Rebase from character → Voice profile](custom-characters.md#refresh-a-suit-from-its-character).

### Voices in your own animations { #animation-voice-triggers }

See [Animation voice cues](animations.md#animation-voice-cues).

## Fighting styles and weapons

Open **Abilities → Edit suit abilities** and use the **Fighting style** list. You can pick Batman, Catwoman, Nightwing, Batgirl, Gordon, Talia, Lucius,
Robin, several versions of Bruce, and **Sword**.

- A suit has one fighting style at a time. Choosing a new one replaces the old one.
- Some story versions are limited. Young-adult Bruce has no Focus, critical hits, grabs or air attacks. Read the note next to each style.
- Styles made for tall or short bodies can look wrong on the other.
- Enemy styles marked **needs player adapter** are only there to look at.

A style from another character is experimental. Test every attack, plus gadgets, gliding and respawning.

## Held items and sword combat

A held item is something in your character's hand. By itself it's **only for looks**. To fight with it, you also need a matching fighting style.

### Add an item { #custom-held-items-current-findings }

1. Open **Abilities → Held items** and add an item. There's a sword, baseball bat, stun baton, umbrella, batarang, spray cans and more.
2. Choose the hand: **Right**, **Left** or **Both**.
3. Choose when it shows: **Always held**, **Only while attacking**, **During combat or attacks**, or **Hide during combat / attacks**.
4. Choose **Use held items**, save and build.

Each hand can have one item. The game may hide it while you use a gadget or climb.

### Fight with it

1. Add the sword, bat or baton to the **right hand**. Make sure it shows during attacks.
2. Choose the matching fighting style: **Sword**, **Baseball bat** or **Baton — player adapter**.
3. Open **Combat settings…** to change the attack speed, from 0.5 to 3 times, or whether you need a target.
4. Save and build.

A bigger model doesn't reach further. Hits still use the original weapon's size.

!!! warning "Leave effects and on-hit status off"
    Extra effects and on-hit statuses have crashed the game when hovering over a suit. Keep **On-hit status** at **None** and don't add effects.
   <span id="cosmetic-item-effects"></span><span id="on-hit-status-settings-experimental"></span>

### Use your own model { #models-and-material-previews }

In **Held items**, open an item and choose **Import custom OBJ**. [Held-item models](weapon-model-editor-plan.md) has the steps.

## Change items a character already holds { #replacing-a-characters-native-held-items }

Open **Abilities → Held items → Native items** to change things like Catwoman's claws or Nightwing's sticks.

- **Edit appearance** swaps in another model or your own OBJ.
- **Materials** changes colors. **Use original** undoes it.
- **Hide visuals** hides the item. The attacks still work.
- **Reset changes** undoes everything for that item.

Each hand is separate, so change both claws. Items marked **inspect only** can't be changed.

**Keep prop over animation empty-hand requests** is for props that should never disappear, such as claws. Leave it off for everything else.

## Animation-spawned items

Some animations make an item appear for a moment. Open **Held items → Animation items** to find them. You can swap one for your prop with
**Use extra prop**, or choose **Hide selected**. **Restore original** undoes it.

Check how it sits in the hand in the game.

## Equipment and upgrades

To remove a gadget, open **Equipment → Manage equipped gadgets** and choose **Remove equipment**. **Restore inherited** brings it back.
Build the mod and restart the game to see the change.

To make your own gadget, see [Custom equipment](equipment-workshop.md).

## Body size: match dodges and takedowns { #body-size-changes-paired-dodges-and-takedowns }

Tall Minifig and short Smallfig bodies need different moves. If you changed the body, set **both** of these in the Ability workshop:

| Setting | Tall body | Short body |
| --- | --- | --- |
| **Takedowns…** | Minifig · Batman | Smallfig · Robin |
| **Dodges…** | Minifig · Batman | Smallfig · Robin |

Takedowns alone don't fix jumping over enemies; that's the dodge setting. Choose your fighting style first, because it can undo these.

Then build and test takedowns, dodges, jumping over normal enemies from both sides, and sliding under big ones.

## Advanced: ability sets { #edit-the-loadout }

**Current loadout** shows the groups of abilities your suit has. You can add, remove and reorder them, or bring in groups from other characters.
**Reset to donor** undoes all of it.

Core groups are locked because the character may not move, fight or save without them.<span id="protected-and-required-sets"></span> You can unlock them with
**Advanced: allow removing or editing core ability entries**. Only do this on a copy.

If a group belongs to a gadget or glider, remove that gadget or glider first.

## Test your changes { #recommended-test-flow }

1. Run **Check mod** and fix every error.
2. Build and restart the game.
3. Test moving, fighting, gadgets, gliding and respawning.
4. If something is broken and you can't find why, use **Reset to donor**.
