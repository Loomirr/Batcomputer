# Custom vehicles (experimental)

Make your own car or bike that players can select. You start from a vehicle in the game and give it a new body, materials and lights. It **drives like the
original**: handling, collision and animations stay the same.

You can also just recolor a car and add parts, with no 3D program. In that case, start with step 1 and skip to [step 6](#6-finish-in-the-3d-workshop).

## Choose a vehicle to start from

| Vehicle | What to know |
| --- | --- |
| 1995 Batman Forever | The best choice for a first try. You can change all its lights. |
| 1997 Batman & Robin, Talia's sports car | You can change the headlights |
| 1989 Batmobile, 2005 Tumbler | Experimental. Lights stay as they are. |
| Batmobeast | Experimental. You and your players need the Party Pack DLC. |
| 2022 Batbike | Experimental. It has its own two-wheel skeleton. |

## 1. Start the vehicle { #1-get-the-reference }

1. If vehicles are missing, choose **Refresh game assets → Add vehicle driving bases (quick)**.
2. Open **Vehicles → + New vehicle**.
3. Under **Body & setup**, set its name and which character owns it.

**Using your own 3D model?** Also do this:

4. Open **Body & materials → Import / edit rigged FBX…**.
5. Choose **Export native reference + rig (GLB)…**.
6. Import that file into Blender and save your own copy.

## 2. Fit your car in Blender { #2-fit-the-car-in-blender }

Fit your car to the game's skeleton. Never move, rename or scale the bones.

- **Wheels:** the middle of each wheel must sit exactly on its bone, or it will wobble.
- **Size:** stay close to the original wheel size. Bigger wheels don't change how the car sits or drives.
- **Body:** leave room around the wheels and above the ground.
- **Roof and steering wheel:** line them up with the originals so they turn in the right place.
- **Seats:** leave room for two people.

Left and right always mean the **car's** left and right.

![Custom vehicle fitted to the driving rig](../assets/vehicles/driving-model.png){ .bc-doc-shot loading=lazy }

## 3. Attach the pieces to bones { #3-assign-rigid-weights }

Cars are hard plastic, so nothing should bend. Give each whole piece a weight of **1.0 to one bone**. Don't use automatic weights; they make panels stretch.

1. Select your car, then the armature. Choose **Parent → Armature Deform → With Empty Groups**.
2. In Edit Mode, select a whole piece.
3. Pick the group with the bone's name, set the weight to 1.000 and choose **Assign**.
4. Make sure the piece isn't in any other group.

New to this? See [Blender's guide to parenting](https://docs.blender.org/manual/en/5.0/animation/armatures/skinning/parenting.html).

![Driving-model weight regions: body, wheels and canopy](../assets/vehicles/driving-weights.png){ .bc-doc-shot loading=lazy }

*Blue-gray is the body, green the wheels and cyan the roof.*

### Bones for the Batman Forever car { #batman-forever-driving-rig }

| Bone | Pieces |
| --- | --- |
| `Body` | Everything that doesn't move, including light lenses |
| `Wheel_FL`, `Wheel_FR` | Front left and right wheels |
| `Wheel_BL`, `Wheel_BR` | Back left and right wheels |
| `Canopy` | The roof that opens |
| `SteeringWheel` | The steering wheel |
| `ChassisAttach_…` | Wheel mounts that don't spin |
| `Root`, `Chassis` | Leave these empty, but keep them |

**Bigger wheels?** You may raise a `ChassisAttach_` bone straight up, by up to 100 cm. This is the only bone you may move. Don't turn it, move it sideways or
touch the wheel bone below it.

Now test it in Pose Mode: turn a wheel, the steering wheel and the roof. Clear the pose before you export.

## 4. Name your materials { #4-split-material-and-light-regions }

Use a separate material for paint, glass, tires, metal and lights. Some names save you work later:

| Name in Blender | What you get |
| --- | --- |
| `LEGO_Solid`, `LEGO_Metallic`, `LEGO_Transparent` | That kind of LEGO plastic |
| `BC_Headlight_L`, `BC_Headlight_R` | Headlights |
| `BC_BrakeLight_L`, `BC_BrakeLight_R` | Brake lights |
| `BC_RearLight_L`, `BC_RearLight_R` | Rear lights |
| `BC_Accent_01` to `BC_Accent_04` | Accent lights |

A light material should be only on the lens, and the lens must be on `Body`. Use each light name once. Blender colors don't carry over.

## 5. Export and import { #5-export-and-import-the-driving-fbx }

**In Blender**, export your car and the whole armature as **binary FBX**:

- Leave out the reference model, cameras and lights.
- Turn off extra leaf bones and animation.
- Turn on **Custom Properties**, so Batcomputer can check that you used the right car.

**In Batcomputer:**

1. Choose **Import / replace weighted FBX…** and keep the scale at **1.0000**.
2. Choose a material for every slot.
3. Look at the preview, then choose **Use skinned mesh**.

If the bones don't match, export a fresh reference and check your export settings. `rig-comparison.json` tells you which bone is wrong. Don't scale by 0.01 or
100.

Changed it in Blender? Import it again. **Reimport saved FBX** only reuses the old copy.

If an older car asks you to **Rebuild and open**, do it. Your settings are kept and a backup is made.

If you see the original car in the preview, yours is just too big to show. It's still in the mod. You can raise the limit in
[Settings](../reference/settings.md#preview).

## 6. Finish in the 3D workshop

Choose **Save vehicle** when you're done with any of these.

### Paint and materials { #native-paint-and-older-vehicles }

1. Click a surface and choose **Change selected surface…**.
2. Choose **Create a copy** to change only this one. **Edit material** changes every surface that uses it.
3. Pick a color and a finish: **Solid**, **Metallic** or **Transparent**.

For an older car with simple colors, **Upgrade simple colors…** gives it real LEGO paint.

### Lights

Open **Lights**, pick a headlight and change its **Beam color** and position. The glowing lens and the beam on the road are separate, so check both.

To make a lens light up, select it and choose its **Light behavior**. If you used the names in step 4, choose **Use named light slots**.

### Add, swap and remove parts { #parts-toybox-and-vehicle-size }

- **+ Parts toybox** adds pieces from other vehicles. A piece that looks like a lamp won't light up.
- **Choose replacement shape** changes a part but keeps what it does. Use this for working lamps.
- **Remove part from mod** hides a part. You can bring it back.

Hold **Ctrl** or **Shift** to move several parts together.

### Seats, weapons and exhausts

Turn on **Seated figures** to place the driver and passenger. You can also move the launcher, the grapple and the boost flames. This doesn't add new weapons.

### Boost and sound styles

Open **Vehicle setup → Vehicle**:

- **Boost style:** choose another car's boost flames.
- **Two boost outlets:** adds a second flame. Place it in the workshop.
- **Boost speed** and **Boost acceleration:** turn on **Custom** to change them.
- **Sound style:** choose another car's engine sound. To hear most of them in the app, you need `vgmstream-cli` set up in **Settings → Tools**.

### Boost flame color { #boost-flame-color-forever-batmobile-test }

This only works on the 1995 Batman Forever car. Open **Boost flame → Choose color…**. For now, you can't combine it with another boost style, two outlets or a
custom boost speed.

### Check the movement { #motion-preview }

Open **Motion** to turn the wheels, steer and open the roof. It's only a preview and isn't saved.

### Vehicle menu icon

Open **Body & setup → Menu icon → Import PNG…**. Use a **512 × 340** PNG with a transparent background. **Use donor icon** brings back the original.

### Resizing

Resize the model in Blender, not in Batcomputer. If you see **Legacy size %**, keep it at 100%. Other sizes caused problems and won't build.

For the 2022 bike only, an experimental **wheelbase** option lets you move the two wheel mounts forward, back, up or down.

## 7. Add it to a mod

1. On **Vehicles**, choose the mod, tick the vehicle and save.
2. Choose **Build selected mod**. The mod doesn't need a suit.
3. Install the **whole** mod and restart the game.

Test all of these: the menu picture, steering, wheels, boost, weapons, both seats, the roof, and the Batcave. Also check that the original car still works.
[Build, test and share](build-test-share.md) covers the ZIP.

## Summoning and the Batcave { #driving-versus-parked-and-summon-appearance }

Your new body is used for driving and in the menu. When you summon the car or see it parked in the Batcave, the game uses another model. You can change that too:
see [Summon and parked models](vehicle-summon-models.md).
