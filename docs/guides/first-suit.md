# Create your first suit

This guide takes you from an empty mod to a suit you can wear in the game. It uses parts the game already has, so you don't need any art.
Get this working once before you add your own textures or models.

Want a whole new character instead? Make a suit first, then read [Custom characters](custom-characters.md).

## 1. Create the mod

A mod is the package players install. It can hold one suit or many. On **Home**, create a mod and fill in:

- **Display name:** the name people see.
- **Mod ID:** a short name with no spaces. Players never see it.
- **Description:** one line about the mod.

!!! danger "Don't change the Mod ID after you share a mod"
    The game uses it to find your files. Changing it later makes it a different mod.

## 2. Add a suit

Create a suit inside your mod. Give it a display name and its own suit ID.

## 3. Choose the base and body

You make two choices here:

- **Visual base:** who your suit looks like.
- **Gameplay donor:** a playable character whose moves, gadgets and controls it uses.

They can be the same character. [Choosing donors](choosing-donors.md) helps if you want to mix.

1. Open **Base** and pick the look you want.
2. If a second list opens, pick a playable character for the gameplay.
3. Choose **Use as base** and wait for it to finish.

Batcomputer picks the right body for you. Only change it, under **Parts → Native body profiles**, if you're copying a character with an
unusual body. If you do, also match its [takedowns and dodges](abilities.md#body-size-changes-paired-dodges-and-takedowns).

![Base character browser](../assets/screenshots/base-character-picker.jpg){ .bc-doc-shot loading=lazy }

![Gameplay donor browser](../assets/screenshots/gameplay-donor-picker.jpg){ .bc-doc-shot loading=lazy }

![Suit base workspace](../assets/screenshots/suit-base-workspace.jpg){ .bc-doc-shot loading=lazy }

![Native body profile browser](../assets/screenshots/native-body-profiles.jpg){ .bc-doc-shot loading=lazy }

## 4. Customize the character

Use the buttons on the left:

- **Parts:** hair, hats, capes, torsos and accessories.
- **Materials:** colors and finishes from the game.
- **Faces:** face prints that fit your character's face.
- **Textures:** your own images.
- **Equipment, Gliders, Animations:** borrow these from another character.

Right-click a part and choose **Inspect part in 3D** to see it before you use it. Change one or two things for now.

![Native part inspector](../assets/screenshots/native-part-inspector.jpg){ .bc-doc-shot loading=lazy }

### Add a cape to a character that glides without one { #give-a-glide-only-character-a-regular-cape }

Some characters use a wingsuit. To give one a normal cape, **do these in order**:

1. Open **Gliders → Glider presets** and find a **Glide cape**.
2. Open it and choose **Use preset**. The matching regular cape is added for you if the character had none.
3. Check that both the cape and glider are listed on the right.
4. Run **Check mod**, then test standing, gliding and landing in the game.

If you already added another cape, remove it first. Don't add the glider as a Torso part. Capes and gliders that don't match are blocked,
because they can crash the game.

## 5. Set the name and icons { #5-set-identity-and-icons }

Open **Native identity** and check:

- The **PawnTag**. This is the ID the game uses for your suit. It must be different from every other suit.
- The name and description.
- The four icons. The suit tile is **256px**; the menu, left and right portraits are **512px**.

You can make all four icons in the app. See [Icons](materials-textures-faces.md#ui-icons).

## 6. Look at it in 3D { #6-inspect-in-3d }

Open **3D viewer** and check the body, face, materials and parts. It's a close preview, not exactly how the game looks.

If you added your own model, choose **Bake to game** after you position it. Otherwise your changes stay in the preview.

## 7. Check and build

1. Close the game.
2. On **Home**, choose **Check mod**.
3. Fix every error. Read the warnings.
4. Choose **Build mod**.

Batcomputer builds the mod and installs it on your PC. If the build fails, your last working version stays.

## 8. Try it in the game { #8-cold-launch-test }

Restart the game completely, then check:

- The suit is under the right character, with the right icon and name.
- You can select it and play.
- It's still selected after you go back to the menu and return.
- Textures, equipment, gliding and animations work.

It works? See [Build, test and share](build-test-share.md) to make a ZIP for other people.
