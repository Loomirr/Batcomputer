# Character animations

You can replace an animation with another one from the game, import one, or make your own. Each change affects **only the suit you're editing**.

## Replace an animation { #explore-a-characters-animation-setup }

1. Open **Animations** and choose **Edit character animations**.
2. Find the action you want to change. **Simple tree** groups them in an easy way.<span id="character-animation-tree"></span>
3. Choose **Replace animation**, pick a new one and apply it.
4. Build the mod, restart the game and do that action.

**Reset to donor** brings the original back. **Changed on this character** shows only what you've replaced.

Start with one action. Check going into it and out of it, not only the first pose.

![Animation Explorer](../assets/screenshots/animation-explorer.jpg){ .bc-doc-shot loading=lazy }

!!! note "Layers"
    Swapping a whole layer, such as all movement, from another character is experimental. You can't swap the whole movement layer **and** change
    single idle, walk or run animations inside it. Batcomputer asks you to undo one of them.

## Import a cooked animation pack

If someone gives you a finished animation pack:

1. Choose **Import animation pack** and select its `.utoc`, `.ucas` or `.pak` file.
2. Use the **Imported** filter to find the animations.

Every suit in your workspace can use them. Greyed-out ones don't fit the slot you picked; click one to see why.

If you see a warning about an unknown rig, be careful. The wrong bones can crash the game.

![Animation replacement picker](../assets/screenshots/animation-replacement-picker.jpg){ .bc-doc-shot loading=lazy }

## Make your own animation { #pose-and-keyframe-a-draft-in-the-3d-viewer }

Open the **3D viewer** and choose **Create**. This works for the standard LEGO body.

1. Name the clip and set its length, up to 30 seconds. It runs at 30 frames per second.
2. Pick a bone from the list, or turn on **Show joints** and click one.
3. Go to a frame, then move or rotate the bone.
4. Choose **Set key**. Batcomputer fills in the movement between keys.
5. Press **Play** to watch it, and fix what looks wrong.
6. Choose **Save to your animations**.

Drag a diamond on the timeline to change its timing. A key's **Transition** can be straight, smooth or held.

| Key | Action |
| --- | --- |
| W, R, E | Move, rotate, resize |
| K | Add a key |
| Space | Play or pause |
| Left, Right | One frame. Hold Shift for five. |
| Ctrl+Z, Ctrl+Y | Undo, redo |

### Start from an animation that exists { #edit-motion-from-an-existing-clip }

This is easier than starting from nothing.

- **From the game:** load it in **Motion**, open **Create** and choose **Edit selected Motion clip**.
- **From your library:** under **Start from existing motion**, choose **Copy to editable draft**.
- **From Blender:** choose **Import Blender action…** and pick your `.blend` file. It must use the body exported from this viewer, with the same bones. Other rigs don't work.

The original is never changed. Only body movement is copied, not the face, cape or sounds.

### Work with several bones { #select-several-bones-and-organize-divisions }

Hold **Ctrl** to pick more bones, or **Shift** for a range. Changes then apply to all of them.

**Bone groups** keep long lists tidy. Name one, such as Arms, and choose **Create from selection**. Groups don't change the animation.

### Mark combat timing { #plan-combat-timing-in-the-viewer }

**Combat timing** lets you mark when a hit should start, land and end. These are only notes for you. They **don't** add damage or hits in the game,
and you can't cook a draft that still has them. Keep a copy, then remove them.

### Your animations

**Animations → Your animations** lists your drafts and finished clips. If you change a draft, it says **cook again** until you do. The suit keeps
the old version until you assign the new one.

A draft can be up to 2 MB. If yours is too big, make it shorter or remove keys you don't need.

## Put your animation in the game

"Cooking" turns a draft into a file the game can use. You need Unreal Engine 5.6 set up.

1. On the **Animations** page, choose **Cook animation draft** and pick your draft.
2. The first time, it asks for a body FBX. See below.
3. When it's done, open **Edit character animations** and assign your clip to an action.
4. Build the mod, restart the game and try that action.

**The body FBX** is a one-time step. Export **native reference + rig (GLB)** with the standard Minifig body from the
[skinned-mesh workshop](skeletal-mesh-proof.md), [prepare it in Blender](blender-rig-preparation.md) and export it as FBX. Keep it on your PC and
never share it.

A character can have several idle animations, and the game picks one. To be sure yours works, put it on the main idle of a test suit.

## Animation voice cues

In the editor, choose **Voice cues → Add voice here** to make your character grunt or shout at a frame. Pick the kind of sound. Turn on
**Play on empty swings** for attacks that don't need to hit.

The character's own voice is used, or [your recordings](abilities.md#character-voices) if you added some. Save, cook and assign the animation again
afterwards.

## Test it safely { #safe-test-flow }

1. Use a copy of your suit.<span id="in-game-checks"></span>
2. Change one animation at a time.
3. Run **Check mod**, build, and restart the game.
4. If it looks wrong, use **Reset to donor**.
