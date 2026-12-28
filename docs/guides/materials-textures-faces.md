# Materials, textures, and faces

- A **texture** is an image.
- A **material** decides how a surface looks: its color, shine and textures.
- A **face** is made of materials that can move.

You always start from a material the game already has, and change it.

## Import a texture { #importing-textures }

1. Open **Textures** and choose **Import texture**, or **Batch import** for several.
2. Name it and check its type. Batcomputer guesses the type from the file name, so make sure it's right.
3. Choose **Import**. You can keep working while it runs.
4. Use it in a material.

If one fails, hover over it to see why and choose **Retry**. Finish your imports before you close the app.

### Which type do I choose? { #textures }

| Your image is | Type | File name often ends in |
| --- | --- | --- |
| A normal color picture for the body or clothes | Character texture | `_BC` |
| A bump map | Normal map | `_NRM`, `_DNRM` |
| Metal and shine | Roughness/spec mask, set to **Native 2K DXT1 MMR** | `_MMR` |
| Areas to recolor | Color mask | `_ColorMask` |
| Fine surface detail | CT map | `_CT`, `_CTUV` |
| Roughness and shadow | RAO map | `_RAO` |
| Part of a face | Face detail, or Face detail normal | |
| An icon | One of the [icon types](#ui-icons) | |

If your image has see-through parts, choose **BGRA8**, **DXT5** or **BC7**. **DXT1** turns them solid.

### Metal and shine (MMR) { #mmr-packed-maps }

This image uses its colors as numbers:

- **Red** is metal. Use 0 for plastic and 255 for real metal.
- **Green** isn't used.
- **Blue** is roughness. About 64 to 89 looks like LEGO plastic. Lower is shinier.

Never import it as a normal color picture. If you did, right-click it and choose **Change cook profile**.

### CT and RAO maps

These are small detail maps. Use **Native 512px DXT1 CT** and **Native 1K DXT1 RAO**. If you don't have your own, leave the original in place.

### Change a texture later { #existing-legacy-textures }

Right-click it and choose:

- **Reimport image** after editing the same file.
- **Replace image…** to use a different file.
- **Change cook profile** if you picked the wrong type.

**Reimport all**, at the top of the list, updates every texture in the suit. The old version is backed up first. Always keep your original PNGs.

## Make a material { #materials }

1. Select the part, then the material slot.
2. Open **Materials** and pick a game material that's close to what you want.
3. Change only the colors or textures you need.
4. Generate it and apply it to the slot.

**Your materials** are for this suit. **All tool materials** shows everything you've made. To make another version, right-click one and choose
**Use as base**. Editing a material changes it everywhere it's used.

You can't rename or delete a material while a suit is using it. If a material is missing something, choose **Repair materials**.

![Shared tool-material library](../assets/screenshots/all-tool-materials.jpg){ .bc-doc-shot loading=lazy }

### Choose one that fits { #material-families }

Materials are made for a kind of part: bodies, accessories, metal, cloth or faces. Batcomputer warns you if one doesn't fit. Faces are the strictest: a
standard LEGO face and a Superhero face can't share materials.

![Material template browser](../assets/screenshots/material-template-picker.jpg){ .bc-doc-shot loading=lazy }

### Leave it blank, Set None or Set dummy? { #set-dummy-set-none-or-inherit }

| Choice | What happens |
| --- | --- |
| Leave it blank | Keeps the original texture |
| **Set dummy** | Swaps it for a plain one. Use this to remove an old detail. |
| **Set None** | Removes it completely. This can look wrong. |

### More options

- **Surface / UV…** has settings for fabric and small details. **Reduce cape fuzz** makes a cape less fluffy.
- Right-click a texture row and choose **Extract texture…** to save it as a PNG.
- **Part UV set** in the 3D viewer only changes the preview.

### Keep the LEGO look { #native-lego-surface-detail }

The game adds tiny scratches and grain to plastic by itself. Don't paint them into your textures, or you'll see them twice.

For a helmet or cowl you modeled yourself, start with **Textured cowl / custom mesh (paired)**.

## Faces

Faces move, so they have separate layers for eyes, brows and mouth. Keep the character's own face part and change its material. If you delete the face and
add another, it may stop moving.

**Match the face.** Standard, Superhero, Joker '89, Mr. Freeze and FaceTex faces are all different. A material for one won't work on another.

| You want to change | Start with |
| --- | --- |
| The mouth | **Animated mouth + left-eye donor** |
| Both eyes | **Editable two-eye face**. Change both eye textures. |
| Brows and prints under the eyes | **Bruce face print layers** |
| A mouth under a cowl, with no eyes | **Joker '89 lower-face print — no eyes** |

No single material lets you change both eyes **and** the mouth.

Keep the see-through parts of eye and mouth images. The game uses them to decide what shows.

![Face-aware material editor helpers](../assets/screenshots/face-helper-material-editor.jpg){ .bc-doc-shot loading=lazy }

**See what's what:** in the 3D viewer, click the face and open **Material editor**. **Solo layer** shows one piece at a time, and **Restore face** brings
the rest back.

### Face image sizes { #face-detail-textures }

Use the same size as the image you're replacing. A bigger one won't add detail.

| Image | Type |
| --- | --- |
| Small prints and brows | Native 256×128 BC7 facial detail |
| Moving eyes and mouth | Native 512px BC7 animated face art |
| Full face paint, masks and wraps | Native 2K BC7 full face detail |
| Small bumps | Native 128px BC5 facial normal |
| Full face bumps | Native 512px BC5 face normal |

Test a new face in a cutscene where someone talks. Some story scenes always use a set costume, so they won't show your suit.

## UI icons

A suit has four icons:

| Icon | Size | Type |
| --- | --- | --- |
| Suit tile | 256px | Suit selector icon |
| Menu, left and right portraits | 512px | Character icon |

### Make them in Batcomputer

1. Open the suit's **3D viewer** and choose **Icon studio**.
2. Pick a layout, then zoom and move the camera. Each icon keeps its own camera.
3. Change the light with **Blue rim**, **Warm rim** and **White / key strength**.
4. Choose **Create and assign all character icons**, or **Create and assign selected icon** for one.
5. Build the mod to see them in the game.

Want to edit one first? Choose **Create selected PNG…**, change it, import it in **Textures** and pick it in **Set icons**.

**Export settings JSON…** saves your camera and light setup, so you can use it again or share it.

![Suit icon assignment window](../assets/screenshots/suit-icons.jpg){ .bc-doc-shot loading=lazy }

Gadget icons work differently. See [Equipment icons](equipment-workshop.md#equipment-icons).

## See your suit move { #movement-previews-in-the-3d-viewer }

In the 3D viewer, choose **Motion** and pick **Idle**, **Walk**, **Run** or another animation. **Rest pose** goes back to normal. Cloth and some face
movement aren't shown.

To make your own, see [Character animations](animations.md).<span id="create-an-animation-draft"></span>

## Red Brick colors { #color-masks-and-red-brick-previews }

Characters with a color mask can show the game's Red Brick colors in the 3D viewer. It's only a preview. You can't make new Red Bricks.
