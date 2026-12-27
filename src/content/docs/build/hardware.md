---
filename: hardware
title: Hardware
description: Parts list for the recommended LibreCoach build using a Raspberry Pi Compute Module 5 and Waveshare CM5-IO-WIRELESS-BASE.
sidebar:
  order: 2
  label: Hardware
draft: false
---

These are the parts for the recommended build. The CAN interface, NVMe slot, and 7-36V power input are all built into the base board, and it comes with a case, so there are only four main components.

:::note[Already have a Raspberry Pi, or want to use a different CAN HAT?]
Use the [Raspberry Pi + CAN HAT parts list](/build-pi/hardware/) instead.
:::

_Disclosure: This site uses affiliate links. If you make a purchase through these links, I may earn a small commission at no additional cost to you. As an Amazon Associate, I earn from qualifying purchases._

## Main Components

1. Base board with case, Waveshare CM5-IO-WIRELESS-BASE: <a href="https://www.waveshare.com/cm5-io-wireless-base.htm?aff_id=LibreCoach" target="_blank" rel="noopener nofollow sponsored">Waveshare</a>
2. Raspberry Pi Compute Module 5, with wireless, 4GB RAM, 0GB (Lite) eMMC, part number CM5104000: <a href="https://www.waveshare.com/compute-module-5.htm?sku=30361&aff_id=LibreCoach" target="_blank" rel="noopener nofollow sponsored">Waveshare</a>
3. Cooling fan, Waveshare CM5-FAN-3007-B-5V: <a href="https://www.waveshare.com/cm5-fan-3007-b-5v.htm?aff_id=LibreCoach" target="_blank" rel="noopener nofollow sponsored">Waveshare</a>
4. NVMe SSD, 128GB, 2242 size: <a href="https://www.waveshare.com/sk-nvme-2242-128g-ssd-m.2.htm?sku=27379&aff_id=LibreCoach" target="_blank" rel="noopener nofollow sponsored">Waveshare</a>

![Image needed: the four main components laid out and labeled](../../../assets/placeholder.webp)
_Photo: the base board and its case, Compute Module 5, fan, and NVMe drive laid out side by side._

:::caution[Order the Wireless Version]
The Compute Module 5 is sold with and without wireless. LibreCoach needs the wireless version for Wi-Fi and for Bluetooth devices such as the MicroAir thermostat and Hughes Power Watchdog. Wireless part numbers start with **CM51**. "Lite" means there's no built-in storage, which is fine because the system runs from the NVMe drive.
:::

## For Setup and Connecting to Your RV

You'll also need these to write the drive, power the board during setup, and build the cable:

1. USB NVMe Enclosure: <a href="https://amzn.to/46lNDGo" target="_blank" rel="noopener noreferrer nofollow sponsored">Amazon</a>
2. USB-C Power Supply, 27W or higher: <a href="https://amzn.to/3LH7toM" target="_blank" rel="noopener noreferrer nofollow sponsored">Amazon</a> <a href="https://www.waveshare.com/psu-27w-usb-c-c.htm?aff_id=LibreCoach" target="_blank" rel="noopener nofollow sponsored">Waveshare</a>
3. CAN bus Cable: <a href="https://amzn.to/4tbb3YZ" target="_blank" rel="noopener noreferrer nofollow sponsored">Amazon</a>
4. 3M connector: <a href="https://www.digikey.com/short/33rz8qwt" target="_blank" rel="noopener">DigiKey</a> or <a href="https://mou.sr/4tt7vAH" target="_blank" rel="noopener">Mouser</a>
5. Ethernet cable, for the first startup

Thin gauge wire strippers are also useful: <a href="https://amzn.to/3LN2zXj" target="_blank" rel="noopener noreferrer nofollow sponsored">Amazon</a>
