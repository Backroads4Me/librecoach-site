---
filename: assembly
title: Assembly
description: Step-by-step guide to assembling the Raspberry Pi Compute Module 5, Waveshare base board, fan, and NVMe drive for LibreCoach.
sidebar:
  order: 4
draft: false
---

There are four parts to put together: the Compute Module 5, the fan, the NVMe drive, and the base board. Keep the board unplugged until you've finished.

_Building with a Raspberry Pi and CAN HAT? Use the [original assembly guide](/build-pi/assembly/)._

## Required Tools

- Phillips screwdriver (small)
- Tweezers (helpful for the jumper)
- Clean, static-free workspace

## Get to Know the Board

![Image needed: labeled top view of the base board](../../../assets/placeholder.webp)
_Photo: top view of the base board, with labels for the Compute Module connectors, M.2 M-key slot, fan header, CAN terminal, CAN termination jumper, 7-36V power terminal, USB-C port, and ethernet port._

## Install the Compute Module 5

1. Line up the two connectors on the underside of the Compute Module with the matching connectors on the base board. Check that the mounting holes line up too.

   ![Image needed: Compute Module aligned over the base board](../../../assets/placeholder.webp)
   _Photo: the Compute Module held above its connectors, showing the correct orientation._

2. Press down evenly on both sides until the connectors click into place. It should sit flat and level.

   ![Image needed: Compute Module fully seated](../../../assets/placeholder.webp)
   _Photo: side view of the fully seated Compute Module._

## Install the Fan

3. Remove the plastic backing from the thermal tapes and apply them to the chips on the Compute Module as shown

   ![Image needed: thermal tape positions](../../../assets/placeholder.webp)
   _Photo: thermal tapes in place on the Compute Module._

4. Remove the plastic from the top of the thermal tapes, then set the fan on top and line up the screw holes
5. Secure the fan with the included screws. Tighten them a little at a time in a diagonal pattern, and stop when they're snug.

   ![Image needed: fan secured](../../../assets/placeholder.webp)
   _Photo: the fan screwed down, with all screw positions visible._

6. Plug the fan cable into the 4-pin fan header on the base board

   ![Image needed: fan cable connected](../../../assets/placeholder.webp)
   _Photo: close-up of the fan cable in the fan header._

## Install the NVMe Drive

Use the drive you wrote the image to in [System Prep](/build/system-prep/).

:::caution[Use the M-Key Slot]
The board has two M.2 slots. The NVMe drive goes in the **M-key** slot. The B-key slot is for cellular and LoRa modules, and isn't used in this build.
:::

7. Insert the drive into the M-key slot at a slight angle

   ![Image needed: NVMe drive entering the M-key slot](../../../assets/placeholder.webp)
   _Photo: the drive going in at an angle, with the M-key slot clearly identified._

8. Press the drive down gently and secure it with the screw

   ![Image needed: NVMe drive secured](../../../assets/placeholder.webp)
   _Photo: the drive lying flat and screwed down._

## Turn Off CAN Termination

9. Find the jumper for the 120Ω CAN termination resistor and make sure it's in the **Off** position. Your RV-C network already has its own termination.

   ![Image needed: CAN termination jumper in the Off position](../../../assets/placeholder.webp)
   _Photo: close-up of the jumper in the correct Off position._

### Your hardware is now assembled!

![Image needed: finished assembly](../../../assets/placeholder.webp)
_Photo: the complete assembled board._
