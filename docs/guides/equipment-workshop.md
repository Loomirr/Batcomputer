# Custom equipment (experimental) { #equipment-workshop-experimental }

Make your own version of a gadget, with a new model, materials and icon. It keeps the original's controls and abilities, and only your suit gets it.

If you just want something in the character's hand, use a [held item](abilities.md#held-items-and-sword-combat) instead.

## Make a gadget { #workflow }

1. Open a suit and choose **Equipment → + Custom equipment**.
2. Pick a gadget to start from. A banner says whether it's tested.
3. Select its model and choose **Import / align a 3D model**. Import your OBJ and line it up.
4. Give each part a material, then confirm.
5. Do the same for the thrown or fired model. It's separate from the one in the hand.
6. Choose **Save equipment**, pick a slot and build the mod.

**Copy model and settings** and **Paste model and settings** save time when you want the same model in several places. Upgraded versions can have their own
models too, so check those.

The game still shows the original gadget's name.

### Gadgets that bend or move { #skeletal-equipment }

Some gadgets have bones. For those, choose **Import / edit weighted FBX** and follow the [FBX workflow](skeletal-mesh-proof.md), using the reference from **this** window.
Gordon's pistol has been tested in the game. Others may work.

## Equipment icons

Draw a **white shape on a transparent background**, 256×256, with about 32px of empty space on every side. The game adds the outline.

Want a glowing accent? Paint that area pure green, `#00FF00`. Make it at least 12px wide.

1. In **Textures**, import it as **Equipment SDF icon (white + green PNG)**.
2. In the equipment workshop, choose **Set up HUD icon material…** and pick your icon.
3. Change the look if you want, then choose **Use material**.
4. Save, build and restart the game.

Importing an icon doesn't add it to the gadget. You have to do step 2.

### Change how the icon looks { #material-appearance }

- **Fill** and **outline:** color and how solid they are.
- **Outline width:** starts at 0.2.
- **Glow strength:** starts at 0.5. Use 0 for no accent.
- **Texture grain** and **edge sharpness:** start at 0.5 and 8.

**Native defaults** resets all of these. If the glow touches the frame, leave more space around your drawing.

### Other icon slots { #individual-bindings-advanced }

| Slot | Use |
| --- | --- |
| Suggested: BCA | An **Equipment color icon (BCA)**. This one keeps your colors, so don't use green marks. |
| Upgrade icons | The same icon, or a different one for the upgrade |
| Aiming reticle | An image made for that reticle |

Most gadgets only need the main icon.

### Change an icon later { #existing-cooks-and-later-edits }

Use **Reimport image** or **Replace image** in the project that made it. Icons made in older versions keep working. Test upgraded gadgets too; their icons
haven't all been checked.<span id="current-limit"></span>

## Choose upgrades { #upgrade-choices-experimental }

This works for gadgets based on the Batarang. Open **Upgrades…** and tick the ones yours can use.

- **Scatterang** throws several at once.
- **Batarang Combo** lets you throw more, faster.

Players still have to unlock upgrades in the game. If you limit the upgrades, the suit can only have **one** Batarang-type gadget.

## Materials and effects

Most effects and sounds can't be changed. For Batarangs, you can change the model that's left behind after a hit: look for **After-hit / ground model**.

## Limits and testing

- A new model doesn't change damage, speed or how the gadget works. Hits use the original size.
- Gadgets from bosses and NPCs may not work for playable characters.
- Items marked view-only can't be changed.

Test all of this before you share:

- Equipping it and switching to another gadget.
- The icon.
- Quick fire and aimed fire.
- Every upgrade you turned on.
- Restarting the game.
- That a normal suit still has the original gadget.

Change one model or icon at a time. It's much easier to find what broke.
