# Frequently asked questions

## Using Batcomputer

### Will updating keep my projects? { #will-installing-11-over-an-older-version-keep-my-projects }

Yes. Extract the full ZIP into the same folder and don't delete the old folder first. Make a backup anyway.
See [Install](../getting-started/install.md#updating-an-existing-installation).

### Does the updater update my mods or UE4SS too?

No. It only updates Batcomputer.

### Do players need Batcomputer?

No. They need Loomirr's LOTDK UE4SS and your finished mod.

### Does this only work for Batman?

No. You can make suits for any playable character, and new characters of your own.

### Can one mod contain several suits?

Yes, as many as you like.

### Can people use suit mods from different authors together? { #can-suit-mods-from-different-authors-be-installed-together }

Yes, as long as each mod has its own IDs and pawn tags.

### Can I open a player's ZIP and edit it? { #why-cant-i-import-a-players-release-zip-as-an-editable-mod }

No. That ZIP only has the finished files. Ask the author for an **editable copy**. See [Import and export](../guides/import-export.md).

### Can I resize the windows?

Yes, all of them. If a button is still cut off, lower the scaling in Windows display settings.

### Can I change Batcomputer's theme?

Yes. Open **Settings → Visual** and choose **Classic**, **Alternate** or **Mayhem Mode**. It only changes how the app looks.

## Bases, bodies and moves

### What's the difference between a visual base and a gameplay donor? { #why-are-the-visual-base-and-gameplay-donor-separate }

The **visual base** is how your character looks. The **gameplay donor** is a playable character whose moves and controls yours will use.
They're separate because many characters you'd like to look like can't be played. More in
[Choose visual and gameplay donors](../guides/choosing-donors.md).

### Can I use Batmite or another quest character? { #can-i-use-batmite-or-another-_quest-character-as-the-visual-base }

Yes, as the look, if it's in the list. You still need a playable gameplay donor.

### When should I choose a Native body profile?

Usually never; the right body is picked for you. Change it only if the character you're copying uses a different body, such as a
Smallfig or one without arms. Do it before you add new arms, hands or heads.

### Do I need to choose a skeleton for a Minifig or Smallfig? { #do-i-need-to-choose-or-transfer-a-skeleton-for-minifig-and-smallfig-bodies }

No. All nine bodies use the same one.

### Why do takedowns or dodges break after I change the body?<span id="takedowns-work-but-vaulting-over-normal-enemies-does-not"></span> { #why-do-takedowns-stop-after-switching-minifig-and-smallfig }

Tall and short bodies need different takedowns and dodges. Open the **Ability workshop** and match both to your body:

- **Takedowns…**: **Minifig · Batman** or **Smallfig · Robin**
- **Dodges…**: **Minifig · Batman** or **Smallfig · Robin**

Pick your fighting style first, because changing it can undo these. Then rebuild and test. If you jump over enemies wrong, it's the dodge setting.

### Can I change a character's pawn tag without changing its name? { #can-i-change-a-custom-characters-pawn-tag-without-changing-its-name }

Yes. Follow [Change a character's identity](../guides/character-identity.md).

### Can a character have its own symbol? { #can-a-custom-character-have-its-own-symbol }

Yes. See [Character emblems](../guides/custom-characters.md#character-emblems).

### If I change my character, do its extra suits change too? { #will-changes-to-my-character-automatically-update-its-extra-suits }

No. Each suit is its own copy. Use **Rebase from character** to bring changes over. See
[Refresh a suit](../guides/custom-characters.md#refresh-a-suit-from-its-character).

## Animations

### Does replacing an animation change it for every character?

No, only for the suit you're editing.

### Can my other suits use an animation I imported? { #are-imported-animations-available-to-my-other-suits }

Yes. Open **Animations → Imported animation library**, or use the **Imported** filter.

### Why can I see an animation but not select it? { #why-is-an-imported-animation-visible-but-disabled }

It's the wrong type for that slot, or it's incomplete. Click it to see why.

## Game files and older projects { #dumps-indexes-and-older-projects }

### Do I need to repair every suit after updating Batcomputer? { #do-i-need-to-rebase-every-suit-after-updating-batcomputer }

No. If a suit opens, builds and works, leave it alone.

### What's the difference between refreshing game assets and the part index? { #what-is-the-difference-between-refreshing-game-assets-and-refreshing-the-part-index }

- **Refresh game assets** makes a new copy of the game's files.
- **Refresh part index** makes a new searchable list from that copy.

After a game update, do the first one, then the second.

### Why are DLC characters missing? { #why-are-dlc-characters-or-parts-missing-from-the-picker }

The DLC must be installed, not only owned. Let Steam finish downloading it, then choose **Refresh all character assets**.

### What's the safe way to repair an old suit?<span id="why-did-an-older-suit-point-at-a-deleted-extract-folder"></span> { #what-is-the-safe-order-for-repairing-an-old-suit }

Follow [Update or repair a suit](../guides/update-repair-suit.md).

### Will repairing a suit erase my work? { #will-rebasing-erase-my-parts-materials-or-custom-meshes }

No. Your parts, materials and models are put back on afterwards. If that fails, the old version stays. Keep a backup anyway.

### Why does it say a donor can't be found?<span id="why-does-the-inspector-show-zero-components-after-selecting-a-base"></span> { #why-does-a-part-or-material-say-its-donor-cannot-be-resolved }

A donor is the original game item your part or material was copied from. Refresh the game files and the part index. If it still can't be
found, remove that one item and add it again.

### Why does it say a file is in use? { #why-did-selecting-a-saved-suit-say-its-staged-blueprint-was-in-use }

Another program has the file open. Close asset viewers, wait a few seconds and try again.

## Capes and gliders

### What order should I add the cape and glider? { #what-order-should-i-apply-the-cape-and-glider }

1. Apply a **Glide cape** preset with **Use preset**.
2. If the matching regular **Cape** wasn't added for you, apply it from **Parts**. Use the same character version.
3. Run **Check mod**.

### Can Nightwing or Joker use a regular cape?<span id="can-joker-use-the-same-paired-cape-workflow"></span> { #can-nightwing-keep-his-normal-playstyle-and-use-a-regular-cape }

Yes, in the order above. They keep their own moves and use the cape's animation only while gliding.

### Why is my cape and glider combination blocked?<span id="the-glider-mesh-belongs-to-torso-in-the-game-should-i-add-it-as-a-torso-part"></span> { #why-does-batcomputer-block-my-capeglider-combination }

They don't match, and the game could crash. Use a pair from the same character version, or remove the regular cape and keep only the glider.
Don't add a glider as a Torso part.

### Can I change the cape materials?<span id="why-did-an-older-build-say-head-belonged-to-the-cape-shell"></span> { #can-i-still-change-the-cape-and-gliding-cape-materials }

Yes. Change them on both the regular cape and the gliding cape, then rebuild.

### Do Joker and Harley keep their own abilities? { #why-do-joker-and-harley-reference-shared-animation-or-ability-assets }

Yes. They keep their own moves, voices and upgrades. A new cape only changes the gliding part.

## Materials, models and previews { #materials-models-and-previews }

### Can I reuse a material in another suit? { #can-i-reuse-a-material-i-created-in-another-suit }

Yes. Open **Materials → All tool materials**. You can't rename or delete a material while another suit uses it.

### Can I look at a part before I use it? { #can-i-inspect-a-base-game-part-before-applying-it }

Yes. Right-click it and choose **Inspect part in 3D**.

### Can I make a custom face?

Yes. Start from a face material that matches the face you're using. See [Faces](../guides/materials-textures-faces.md#faces).

### Why are some icons 256px and others 512px? { #why-are-some-suit-icons-256px-and-others-512px }

The small suit tile is 256px. The three portraits are 512px. Pick **Suit selector icon** for the tile and **Character icon** for the others.

### Why did see-through parts of my texture turn black? { #why-did-transparent-pixels-in-my-imported-texture-turn-black }

The texture type has no transparency. Import it again as **BGRA8**, **DXT5** or **BC7**.

### Why did a normal map I exported look wrong? { #why-did-an-extracted-normal-map-have-no-blue-channel }

The game leaves out the blue channel. Batcomputer now adds it back when it exports. Export the map again.

### Can I import a model?

Yes. Use an OBJ for [an accessory](../guides/custom-meshes.md), or a rigged FBX for [a body or a part that bends](../guides/skeletal-mesh-proof.md).

### Why did my custom model move back? { #why-did-my-custom-mesh-move-back-after-another-edit }

Set its position, save and choose **Bake to game**.

### How do I move a custom part? { #how-do-i-position-an-imported-custom-part-with-arrows }

Open the suit in the 3D workshop, select the part and use **Placement**. See
[the workshop guide](../guides/character-workshop.md#position-imported-custom-parts).

### Can I make room at the neck for a chest piece? { #can-a-custom-chest-part-make-room-at-the-neck }

Yes. Edit the custom part, turn off **Use default clearance** and raise **Body clearance**. See
[Custom static meshes](../guides/custom-meshes.md#body-clearance).

### What can the 3D viewer show?<span id="how-do-i-inspect-a-part-in-the-character-viewer"></span> { #which-meshes-and-material-effects-does-the-viewer-include }

It shows all the character's parts, close-up materials and the glider next to the character. It can't show cloth, special effects or exact game
lighting. See [Character 3D workshop](../guides/character-workshop.md).

### Can I export my character to Blender? { #can-i-export-the-assembled-character-to-blender }

Yes, with **Export GLB…** in the 3D workshop. It's good for renders and checking size. You can't import it back as a game model.

### Can I create Red Bricks?

No. The Red Brick option only previews the game's own colors.

## Building and sharing

### Why do I need Unreal Engine 5.6? { #why-does-building-require-unreal-engine-56 }

Batcomputer uses it to make a file the game needs before it can find your custom items.

### Where do I make the ZIP? { #where-is-the-installable-zip-action }

Build the mod first. Then open **Home → Import/Export** and choose **Create release ZIP**.

### Why must I restart the game after installing? { #why-should-i-fully-restart-the-game-after-installing-a-build }

The game only looks for new suits and characters when it starts.

### Why does an error name a part I didn't touch? { #why-does-a-hip-material-error-mention-a-torso-or-a-build-say-its-stage-is-incomplete }

Batcomputer rebuilds the whole suit each time, so an older broken part can stop a new edit. Fix or remove the part it names, then build again.
