# Use your own held-item model { #held-item-model-editor }

Give an item in your character's hand a new look. Its attacks stay the same.

## Replace a model

1. Open **Abilities → Held items**, choose an item and open the model editor.
2. Import your OBJ file, up to 8 MB.
3. Line it up with the original model. **W** moves, **R** rotates and **E** resizes.
4. Choose a material for each part of the model.
5. Choose **Validate bake & use model**. Some versions of the window call it **Validate & use item**.
6. Save each window, then build the mod.

Your model is saved in the project, so you can move the original file. Remove it to go back to the original item.

## Tips for lining it up { #what-the-preview-shows }

- Show the original and your model together, then hide the original.
- Is it far too big or small? Use **Import size help** to say if it was made in centimeters, meters, millimeters or inches.
- **Match original size** and **Center on original** give you a good start.
- The lines in the view mark the middle of the model, not where the hand holds it. Check the grip in the game.
- Colors in the preview are close, not exact.

## What stays the same

Hits, damage, attack timing and animations don't change, even if your model is bigger.

Leave extra effects and on-hit statuses off. They can [crash the game](abilities.md#held-items-and-sword-combat).

## Before sharing

Test it standing, running, climbing and fighting. Check each hand if you use both.

## Is this the right tool? { #related-workflows }

| You want | Use |
| --- | --- |
| Something in the hand | This page |
| A gadget you can select | [Custom equipment](equipment-workshop.md) |
| Something fixed to the body, such as a helmet | [Custom static meshes](custom-meshes.md) |
