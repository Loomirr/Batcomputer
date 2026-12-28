# Custom static meshes

Add your own model as an accessory, such as a helmet, cowl or belt piece. It stays attached to one spot on the character and doesn't bend.

Need it to bend with the body? Use [a skinned mesh](skeletal-mesh-proof.md) instead.

You need an **OBJ file** from Blender or another 3D program.

## Import

1. Open **Parts** and start a custom mesh import.
2. Choose your OBJ and give it a clear name.
3. Choose what kind of part it is and where it attaches.
4. Import it, then open the suit in the 3D viewer.

![Custom static-mesh import window](../assets/screenshots/custom-mesh-import.jpg){ .bc-doc-shot loading=lazy }

## Place the mesh

1. Select your part in the 3D viewer and open **Placement**.
2. Move, rotate and resize it until it fits. Distances are in centimeters.
3. Choose **Bake to game**. This puts your changes into the mod.

If you skip **Bake to game**, the part won't be in the right place in the game. [More about placing parts](character-workshop.md#position-imported-custom-parts).

### Make room for it { #body-clearance }

A thick chest piece can cut into the neck. Edit the part, turn off **Use default clearance** and raise **Body clearance**. This moves the body a little to make
space. Rebuild and check it in the game.

## Apply a material

Your part has its own material slots. Pick or make a material and drag it onto the slot. Colors from your 3D program don't carry over.

**More than one material?** Give the faces different named materials before you export the OBJ. Each name becomes a slot, up to 64.

For a cowl or helmet with your own textures, start with **Textured cowl / custom mesh (paired)**. It works in both gameplay and cutscenes.

If you made a part with several materials in an old beta, open it and choose **Bake to game** again.

## Edit or remove a custom mesh

In **Parts**, use **Edit custom mesh** or **Remove from suit**. Keep your own copy of the OBJ too.

## Current limits

- Only OBJ files, and only parts that don't bend.
- No custom collision or physics.
- A few very unusual models may be rejected.

Always test it in the game before you share it.
