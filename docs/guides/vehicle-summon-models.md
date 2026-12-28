# Summon and parked vehicle models

A car has more than one model. The one you drive is **not** the one that builds itself when you summon it.

| Where you see it | Model |
| --- | --- |
| Driving, and in the vehicle menu | The driving body |
| Being summoned or sent away | The summon model |
| Your current car, parked in the Batcave | The summon model |

Finish [the driving body](vehicles.md) first. Skip this page if you're happy with the original summon animation.

!!! warning "Experimental"
    This needs a second skeleton with its own bones. For the Forever Batmobile there are 42. It may work better for some cars than others.

## 1. Make a second copy { #keep-a-second-model-copy }

In Blender, copy your finished car into its own collection. Keep the same size, position and material names, so it doesn't jump when the animation ends.

Keep the bricks as separate pieces, even if they're in one mesh.

```text
Reference     the game's driving model and summon model
Driving       your car with the driving skeleton
Summon        your car with the summon skeleton
```

## 2. Weight it to the summon skeleton { #use-the-summon-rig-not-the-wheel-rig }

1. In Batcomputer, open **Body & setup → Assembly model** and export the summon reference.
2. Give each whole piece a weight of **1.0 to one bone**. Several pieces can share a bone and will move together.
3. Keep all of the game's bones, even ones you don't use. Don't rename them.

For the Forever Batmobile:

| Bone | Pieces |
| --- | --- |
| `P05_Wheel_BR_PosY` | Back-right wheel |
| `P06_Wheel_FR_PosY` | Front-right wheel |
| `P07_Wheel_BL_NegY` | Back-left wheel |
| `P08_Wheel_FL_NegY` | Front-left wheel |
| `P01_Body_AxisNegZ` and other `P##_Body_…` bones | Body pieces |
| `Root` | Nothing |

![Rigid groups on an assembled custom vehicle](../assets/vehicles/summon-groups.png){ .bc-doc-shot loading=lazy }

*Each color is one group that moves together. This car has 296 pieces in 32 groups.*

You can't change how the pieces fly in. The game controls that.

**Want a quick test?** Put the whole car on one bone. It won't build up piece by piece, but you can see if it works.

## 3. Check it { #check-the-grouped-copy }

In Pose Mode, move one bone at a time. Whole pieces should move without stretching, and wheels shouldn't pull the body. Clear the pose before you export.

![Exploded illustration of the grouped vehicle](../assets/vehicles/summon-exploded.png){ .bc-doc-shot loading=lazy }

*A picture from Blender, not the game.*

## 4. Import and test { #import-build-and-test-the-assembly-model }

1. In **Assembly model**, import the FBX with the scale at **1.0000**. Don't put it in the driving body slot.
2. Check the materials. **Use matching body materials** copies them from the driving body by name.
3. Save the vehicle, build the mod and restart the game.
4. Summon the car, drive it, send it away and look at it in the Batcave.

If driving works but summoning doesn't, leave the driving body alone and [report the summon model](../help/reporting-issues.md). **Use native assembly** goes
back to the original.

You can't change wreckage or every display stand. The [menu picture](vehicles.md#vehicle-menu-icon) is a separate image.
