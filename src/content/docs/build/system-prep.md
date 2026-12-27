---
filename: system-prep
title: System Prep
description: Writing the preconfigured Home Assistant OS image for LibreCoach to your NVMe drive.
sidebar:
  order: 3
  label: System Prep
draft: false
---

The LibreCoach image is Home Assistant OS with the CAN interface already turned on. Write it to your NVMe drive and it's ready to use, with no files to edit.

:::note[Using a Raspberry Pi and CAN HAT?]
Follow the [Raspberry Pi + CAN HAT system prep](/build-pi/system-prep/) instead. It includes manual steps for other CAN HATs.
:::

## Download

1. Download the [LibreCoach image (.img.xz)](#download). There's no need to unzip it.

   <!-- TODO: replace the #download link with the release URL. The same placeholder is in build-pi/system-prep.md. -->

   :::caution[Download Coming Soon]
   The image isn't published yet. The link will be added here when it's ready.
   :::

2. Download and install <a href="https://www.raspberrypi.com/software/" target="_blank" rel="noopener">Raspberry Pi Imager</a>

## Write the Image

:::danger
Writing the image erases everything on the selected drive. Double-check that you've chosen the NVMe drive.
:::

3. Install the NVMe drive in the USB NVMe enclosure
   _(No need to screw it down.)_

   ![Image needed: NVMe drive in the USB enclosure](../../../assets/placeholder.webp)
   _Photo: the NVMe drive seated in the open USB enclosure._

4. Connect the USB enclosure to your computer
5. Open Raspberry Pi Imager
6. Click **Choose Device** → Select **Raspberry Pi 5**. The Compute Module 5 uses the same image.
7. Click **Choose OS** → **Use custom**, then select the image you downloaded

   ![Image needed: Use custom option in Raspberry Pi Imager](../../../assets/placeholder.webp)
   _Screenshot: Raspberry Pi Imager with **Use custom** highlighted._

8. Click **Choose Storage** → Select your NVMe drive
9. Click **Next**. If you're asked about customizing settings, choose **No**. Those settings are for Raspberry Pi OS.
10. Click **Write**, confirm, and wait for it to finish
11. Safely eject the drive, then remove it from the enclosure

### Your drive is now ready to install!

The image is an unofficial, preconfigured copy of Home Assistant OS. It isn't published or supported by the Home Assistant project.
