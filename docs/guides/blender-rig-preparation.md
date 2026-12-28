# Prepare a rig in Blender { #prepare-a-native-rig-in-blender }

This guide gets your model ready for the [character importer](skeletal-mesh-proof.md). You fit your model to the game's skeleton, not the other way
around.

**The one rule:** never move, scale, rename or delete the game's bones.

## Before editing

1. Export **native reference + rig (GLB)** from Batcomputer.
2. Keep the script `Batcomputer_PrepareBlenderRig.py` next to it. There's also a copy in `Tools/SkinnedMesh`.
3. Import the GLB into a new Blender file and save it.

Use a fresh export. Ones from old versions can have a skeleton that's far too small.

## Run the script once { #run-the-preparation-helper-once }

1. In Object Mode, select the **armature**.
2. Open the **Scripting** tab and open the script.
3. Choose **Run Script**.
4. Check that the armature is now called **Armature**.

It makes the skeleton easier to see and sets it up for export. It doesn't add weights. If something goes wrong, import the reference again instead of running it
twice.

!!! note "A tiny Root marker at the feet is normal"
    The rest of the skeleton should still match the body. Some parts have a bone called **AttachRoot** instead.

## Fit and weight the custom mesh

1. In **Edit Mode**, move and resize your model to match the reference.
2. Parent it to the armature and give it weights.
3. Give every point a weight. A hard piece can follow one bone at 1.0. Parts that bend need a smooth mix.
4. In **Pose Mode**, move one bone at a time and look for pieces that follow the wrong one.
5. Clear the pose when you're done. Don't apply it.

Automatic weights are a good start, but they often stick loose pieces to the wrong bone.

## Export checklist

Join your model into one mesh. Select only that mesh and the armature, then export:

| Setting | Value |
| --- | --- |
| Format | Binary FBX |
| Selected objects only | On |
| Armature name | `Armature` |
| Only Deform Bones | On. Make sure no game bones are missing. |
| Add Leaf Bones | Off |
| Armature FBXNode Type | Null |
| Bake Animation | Off |
| Apply Modifiers | Off. Apply the ones you need yourself first, but not the armature. |

Don't change the scale to make up for size. Try one quick import before you spend hours on details.

## Validate in Batcomputer

Import it with the scale at **1.0000**. Batcomputer compares every bone with the original. If one is wrong, `rig-comparison.json` names it.

Next: [import it and add materials](skeletal-mesh-proof.md#3-import-and-assign-materials). Keep your `.blend` file.
