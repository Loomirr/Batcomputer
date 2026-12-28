# Character 3D workshop

Choose **View in 3D** on a suit or character to see it from every side, check its materials and position your own parts.

- **Drag** to turn, **right-drag** to move, **scroll** to zoom.
- **Fit** and the front, back, side and top buttons move the camera.
- **My library** lists your characters and suits.

![Character and suit labels in the saved library](../assets/screenshots/character-library.png){ loading=lazy }

![Character workshop with a separately displayed glider](../assets/screenshots/character-workshop.png){ .bc-doc-shot loading=lazy }

## Look at the parts { #inspect-the-complete-assembly }

Click a part, or pick it in the list.

- **Focus** (or **F**) zooms in on it.
- **Isolate** hides everything else.
- **Hide part** and **Show every part** do what they say.

These only change the view, not your mod. The glider stands next to the character so you can see it. You can't move the game's own parts.

## Check materials and light { #materials-uvs-and-lighting }

- **Surfaces** shows the materials on a part.
- **Face** shows the layers of the face.
- **Scene** changes the light, brightness and floor, and previews Red Brick colors.

This is close to the game, but not exact. None of it changes your mod.

## Position imported custom parts

You can move parts you imported from an OBJ file.

1. Select the part and open **Placement**.
2. Click the 3D view, then use **W** to move, **R** to rotate or **E** to resize. You can also type numbers.
3. Turn on snapping for exact steps. Use **Ctrl+Z** and **Ctrl+Y** to undo and redo.
4. Choose **Bake to game**.
5. Rebuild the mod and test it.

Your position is saved as a draft while you work. It isn't in the game until you bake and rebuild.

**Ghost surrounding parts** helps you see the fit. **Reset to loaded** goes back to where the part was when you opened the window.

## Export a GLB

**Export GLB…** saves the character as you see it, for use in Blender. It's good for renders and checking size. You can't import it back as a game
model.

Other things you may be looking for:

- To replace a body or part, use the [FBX workflow](skeletal-mesh-proof.md). It has its own export.
- To make a pose or movement, open **Create** and see [Character animations](animations.md).
- To make icons, open **Icon studio** and see [Icons](materials-textures-faces.md#ui-icons).
- To give your project to someone else, use [Export editable copy](import-export.md#export-an-editable-copy).

Does a part look wrong? See [The viewer is blank](../help/troubleshooting.md#the-3d-viewer-is-blank).
