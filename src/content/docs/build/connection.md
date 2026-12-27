---
filename: connection
title: RV Connection
description: Guide to physically connecting LibreCoach hardware to your RV's CAN bus network.
sidebar:
  order: 7
  label: Connection
next:
  link: /configuration/identify-devices/
  label: Identify Devices
draft: false
---

:::caution[Safety First]
Working with your RV's electrical system carries risks. The RV-C network is low voltage, but accidental shorts, reversed wiring, or poor connections can damage sensitive electronics or blow fuses. If you are not comfortable identifying and connecting to RV wiring, consult a qualified RV technician.
:::

## Before You Connect

Confirm these items before plugging LibreCoach into the RV-C network:

- The LibreCoach app and supporting services have been installed and verified in Home Assistant.
- The device has been shut down and the USB-C power supply is unplugged.
- The CAN termination jumper is in the Off position unless you have a specific reason to add termination.
- The CAN high, CAN low, positive, and ground wires match the connector and the terminals on your base board or CAN HAT.
- The cable is routed and secured so it cannot pull loose or rub while driving.

LibreCoach is intended for monitoring and convenience control. Keep the RV's original switches, panels, and manual procedures available for essential systems.

## Locating Your RV-C Network

The first step is finding where to plug in the hardware. Your RV-C network runs throughout your coach, but you need to find an accessible "tap" or open port. This is a socket that the 3M Mini Plug fits. A common place to connect is to the main control panel "net" port. However, you can connect to any available drop plug in the network and these can be just about anywhere. Some RVs have many empty ports throughout the coach, others only have one or two.

### Common Panel Locations by Manufacturer

- **Tiffin**: Often found behind the panel above the driver's seat or in the main electrical bay in the basement. Look for the "Spyder" controls.
- **Newmar**: Typically located in the main electrical cabinet (often in the bathroom or bedroom) or near the cord reel bay.
- **Entegra**: Frequently found behind the panel above the entry door or in the basement near the precision circuit board.
- **Brinkley**: 2026+ G and Gx models with the Firefly control system will typically have a control panel with open ports in the storage compartment behind a removable panel.  
- **Other Brands**: Common spots include behind the main control panel keypad or in the electrical bay.

### What you're looking for

![RV-C Drop Tap](../../../assets/connection/connection_0.webp)
![RV-C Drop Tap](../../../assets/connection/connection_1.webp)
![RV-C Control Panel](../../../assets/connection/connection_2.webp)

## Connection

1. Check that the cable's screw terminal wires are connected to your base board, or plug the terminal connectors into your CAN HAT.
2. Plug the 3M connector into the open RV-C port. The cable supplies power, so the device should start up and boot into Home Assistant automatically.

![Image needed: device connected in the coach](../../../assets/placeholder.webp)
_Photo: the recommended build connected to an RV-C port in a coach._

If you built the [Raspberry Pi + CAN HAT version](/build-pi/overview/) and power it separately over USB-C, connect that power supply last.

_Once satisfied with the location, secure the device and wires for travel._

## What Happens Next

Within a few minutes of connecting to the RV-C network, LibreCoach will begin auto-discovering your RV's devices. Switches, lights, tanks, and other entities will start appearing in Home Assistant. Head to the [Identifying Your Devices](/configuration/identify-devices/) guide to map them to their physical controls.
