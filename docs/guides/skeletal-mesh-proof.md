# Import a skinned character mesh

Use this to replace a body, or a part that bends, with your own model. "Skinned" means the model moves with the character's bones.

For something that doesn't bend, such as a helmet, [an OBJ accessory](custom-meshes.md) is much easier.

!!! warning "Experimental, and not a beginner guide"
    You need to know how to weight a model in Blender. Batcomputer can't add bones or weights for you, and it can't use a model's own skeleton. Work
    on a copy of your suit.

## 1. Export the reference { #1-choose-the-rig-you-actually-need }

1. Set the suit's [visual base and gameplay donor](choosing-donors.md).
2. In **Parts**, open the skinned-mesh workshop.
3. Under **Which native rig did you use?**, choose what you're replacing. For a whole body, choose **CharacterMesh0**.
4. Choose **Export native reference + rig (GLB)…**.

You get the original model with its skeleton, and a small Blender script. If the part you want isn't listed, add it to the suit first.

## 2. Prepare the model in Blender

Follow [Prepare a rig in Blender](blender-rig-preparation.md). In short: import the reference, run the script once, fit and weight your model, and export it as
FBX.

Don't use the **Export GLB** file from the character viewer. It's a different file.

## 3. Import and assign materials

1. Keep the import scale at **1.0000**.
2. Choose **Import / replace weighted FBX…** and pick your file.
3. Wait for the checks to finish.
4. Choose a game material for every slot. Blender materials don't carry over.
5. Compare **Original**, **Custom** and **Skeleton**. Move a few bones to see how it bends.
6. Hide the original parts that your model covers.
7. Choose **Use skinned mesh**.

## 4. Save, rebuild and test

Run **Check mod**, build and restart the game. Test standing, running, fighting, gliding and a cutscene. A model can look perfect standing still and stretch when
it moves.

If you changed between a tall and short body, [match the takedowns and dodges](abilities.md#body-size-changes-paired-dodges-and-takedowns).

**Changed it in Blender?** Use **Import / replace weighted FBX…** again. **Reimport saved FBX** only reuses the copy Batcomputer already has.

If you change the suit's base later, export a new reference and import your model again.

## Fix an import error

| What you see | What to do |
| --- | --- |
| An extra bone named after your model | Rename the armature **object** to `Armature`. Don't rename bones. |
| Too many bones | Turn off **Add Leaf Bones** and export only your model and its armature. |
| Root rotation is off by 90° or 180° | Start again from a fresh reference and run the script once. |
| Root scale is off by 99 or 0.99 | Keep the import scale at 1.0000 and export again from a fresh reference. |
| The whole skeleton is tiny or giant | Export a fresh reference. A tiny Root marker at the feet is normal. |
| A few points stretch across the screen | Fix the weights on those points. |
| The import works but cooking fails | Read `cook.log`. It's often [a name that's too long](../help/troubleshooting.md#skinned-import-filename-is-too-long). |

Never try to fix an error by scaling with 0.01 or 100.

When you [report a problem](../help/reporting-issues.md), include `rig-comparison.json`, `import.log` and `cook.log`.

## Making room for accessories { #attachment-body-clearance }

That's a setting for [OBJ accessories](custom-meshes.md#body-clearance). It doesn't fix an FBX model.
