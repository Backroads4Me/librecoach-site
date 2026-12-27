---
filename: assembly
title: Assembly
description: Step-by-step guide to assembling the Raspberry Pi Compute Module 5, Waveshare base board, fan, and NVMe drive for LibreCoach.
sidebar:
  order: 4
draft: false
---

There are four parts to put together: the Compute Module 5, the fan, the NVMe drive, and the base board, which comes in its own case. Keep the board unplugged until you've finished.

_Building with a Raspberry Pi and CAN HAT? Use the [original assembly guide](/build-pi/assembly/)._

## Required Tools

- Phillips screwdriver (small). One is included with the base board.
- Tweezers (helpful for the jumper)
- Clean, static-free workspace

## Open the Case

1. Remove the four screws from the corners of the case lid, then lift off the lid. Keep the screws for later. The base board stays in the bottom half of the case.

   ![Image needed: case opened](../../../assets/placeholder.webp)
   _Photo: the lid removed, with the four screw locations visible._

## Get to Know the Board

The parts you'll use are labeled on the board:

| Label | What it's for |
| --- | --- |
| **CM5-IO-WIRELESS-BASE** outline | Compute Module 5 |
| **M.2 M KEY** | NVMe drive |
| **FAN** | Fan cable |
| **CAN** (L and H) | RV-C data wires |
| **DC 7~36V** (+ and -) | 12V power from your coach |
| **PWR** | USB-C power during setup |
| **PSW** | Power button |
| **BOOT** | Leave this switch **OFF** |

The M.2 B KEY, SIM, TF Card, GPIO, CH1, and CH2 connections aren't used in this build.

![Image needed: labeled top view of the base board](../../../assets/placeholder.webp)
_Photo: top view of the bare base board, with the parts in the table above labeled._

## Attach the Fan to the Compute Module 5

2. Apply the thermal tapes to the four chips on the Compute Module as shown. Don't cover the silver wireless module. Remove the plastic backing from both sides of each piece.

   ![Image needed: thermal tape positions](../../../assets/placeholder.webp)
   _Photo: the four thermal tapes in place, with the wireless module uncovered._

3. Set the fan on top of the Compute Module, line up the four screw holes, and press down gently so it sticks to the thermal tape

   ![Image needed: fan and Compute Module joined](../../../assets/placeholder.webp)
   _Photo: the fan and Compute Module joined as one unit, before installing it._

## Install the Compute Module 5

4. Hold the Compute Module and fan over the outline on the base board. Line up the four mounting holes and the two connectors underneath. The wireless module goes at the end marked with the wireless symbol.

   ![Image needed: Compute Module aligned over the base board](../../../assets/placeholder.webp)
   _Photo: the unit held above its connectors, showing the correct orientation._

5. Press down evenly on both sides until the connectors click into place. It should sit flat and level.

   ![Image needed: Compute Module fully seated](../../../assets/placeholder.webp)
   _Photo: side view of the fully seated unit._

6. Secure it with the **long black screws** that came with the fan. The short silver screws aren't used. Tighten them a little at a time in a diagonal pattern, and stop when they're snug.

   ![Image needed: fan secured](../../../assets/placeholder.webp)
   _Photo: all four long black screws installed, with a short silver screw beside them for comparison._

7. Plug the fan cable into the **FAN** connector

   ![Image needed: fan cable connected](../../../assets/placeholder.webp)
   _Photo: close-up of the fan cable in the FAN connector._

## Install the NVMe Drive

Use the drive you wrote the image to in [System Prep](/build/system-prep/).

:::caution[Use the M-Key Slot]
The board has two M.2 slots. The NVMe drive goes in the slot labeled **M.2 M KEY**, near the middle of the board. The slot labeled M.2 B KEY is for cellular and LoRa modules.
:::

8. Insert the drive into the **M.2 M KEY** slot at a slight angle

   ![Image needed: NVMe drive entering the M-key slot](../../../assets/placeholder.webp)
   _Photo: the drive going in at an angle, with the M.2 M KEY label visible._

9. Press the drive down gently and secure it with a screw at the position marked **2242**

   ![Image needed: NVMe drive secured](../../../assets/placeholder.webp)
   _Photo: the drive lying flat and screwed down at the 2242 position._

## Check the CAN Termination Jumper

10. Find the yellow jumper directly above the **CAN** terminal and make sure it's on the **NC** side, not the **120R** side. NC means the termination resistor is off. Your RV-C network already has its own termination.

    ![Image needed: CAN termination jumper on NC](../../../assets/placeholder.webp)
    _Photo: close-up of the CAN jumper on the NC side, with the 120R and NC labels readable._

## Close the Case

11. Check that the **BOOT** switch is **OFF**, and that the fan cable is clear of the fan blades and won't be pinched
12. Replace the lid and secure it with the four screws. The green screw terminals stay accessible with the lid on.

    ![Image needed: finished assembly](../../../assets/placeholder.webp)
    _Photo: the finished device in its closed case, showing the terminal side._

### Your hardware is now assembled!
