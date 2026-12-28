# Choose visual and gameplay donors

Every suit starts from two characters in the game:

- The **visual base** is how it looks.
- The **gameplay donor** is how it plays: moves, gadgets and controls. This one must be playable.

You can mix them. Looking like an NPC doesn't give you that NPC's powers.

| You want to change | Go to |
| --- | --- |
| The whole look | Base → Change visual base |
| How it plays | The gameplay donor list, when you set the base |
| The body shape | Parts → Native body profiles |
| Hair, a cowl, a cape | Parts |
| Colors and prints | Materials, Textures or Faces |
| The whole body, with your own model | [Import a skinned mesh](skeletal-mesh-proof.md) |

## Set up a base { #start-from-a-known-good-base }

1. Create a suit in a mod and open **Base**.
2. Pick the look. Cutscene and `_Quest` characters work too.
3. Pick a playable gameplay donor if you're asked.
4. Check that both names are right.
5. Open **View in 3D**, then build and test before you change anything else.

Picked Joker but it says Batman 2025? Stop there. Refresh the game files and part index, then choose both again.

## Joker, Harley and DLC characters

You can use any that are installed on your PC. Your players need the same DLC.

After installing a DLC, choose **Refresh game assets → Refresh all character assets**, then **Refresh part index**.

If an old Joker or Harley suit is missing in the game, rebuild and reinstall the whole mod.

## Ivy, Freeze and other NPC visuals

Use the NPC as the look and a playable character for the gameplay. Some NPC bodies, faces and gadgets don't fit every playable character, so
test them.

To add Ivy or Freeze as their **own** character:

1. Make a [custom character](custom-characters.md), not only a suit.
2. Keep the name, but give it a [unique pawn-tag family](character-identity.md).
3. Choose [Normal, Mayhem or Both](character-modes.md).

## If a character has no menu data { #native-metadata-with-no-authored-ui-reference }

A few characters, such as Frozen Batman, have no menu icons in the game's files. Batcomputer makes that part for you. Set the icons as usual.

If the build says menu data is **missing**, refresh the game files.

## Body size { #body-size-is-not-rig-import-scale }

Minifig and Smallfig bodies share a skeleton but have different proportions. Choose the body before you add parts to it. Never resize an FBX
model to turn one into the other.

After changing the body, [match its takedowns and dodges](abilities.md#body-size-changes-paired-dodges-and-takedowns), then test fights, gliding
and faces.
