---
filename: can-cable
title: CAN Cable Assembly
description: Instructions for assembling the RV-C cable that carries data and 12V power to the LibreCoach base board.
sidebar:
  order: 5
  label: CAN Cable
draft: false
---

This cable connects the base board to your RV's CAN bus. It carries both the RV-C data and the 12V that powers the board.

_Building with a Raspberry Pi and CAN HAT? Use the [original cable guide](/build-pi/can-cable/)._

## Recommended CAN bus cable

- NMEA 2000 Backbone/Drop Cable <a href="https://amzn.to/4tbb3YZ" target="_blank" rel="noopener noreferrer nofollow sponsored">Amazon</a>
- _Specs_: 22AWG/2C and 24AWG/2C, shielded.

## Prepare the Cable

1.  Cut the connectors off both ends of the NMEA 2000 cable. Only the raw cable is needed.

## Prepare End A

This end will connect to the RV using the 3M Mini-Clamp connector.

2.  Strip back the black outer jacket about **1 inch**. **Do not** strip the insulation from the individual small wires on this end. The 3M connector is designed to cut through the insulation.
    ![Exposed wires](../../../assets/cable/cable_0.webp)
3.  Insert the unstripped wires into the 3M Mini-Clamp connector exactly as shown. From the side with the retaining clip the color order is red, white, blue, black. Ensure they are fully seated.
    ![Inserting wires into 3M connector](../../../assets/cable/cable_1.webp)
4.  There will be a raised side to the connector.
    ![Raised side of 3M connector](../../../assets/cable/cable_2.webp)
5.  Squeeze the connector closed using pliers to lock the wires in place and make the electrical connection.
    ![Crimping the connector](../../../assets/cable/cable_3.webp)

## Prepare End B

This end connects to two separate screw terminals on the base board: one for power and one for CAN.

| Wire color | Purpose | Base board terminal |
| --- | --- | --- |
| Red | 12V positive | **DC 7~36V**, positive (**VIN** on the case, **+** on the board) |
| Black | Ground | **DC 7~36V**, ground (ground symbol on the case, **-** on the board) |
| White | CAN High | **CAN**, **H** |
| Blue | CAN Low | **CAN**, **L** |

The two terminals are at opposite ends of the green connectors. The ones in between are for GPIO and RS485 (CH1 and CH2), and stay empty.

:::danger[Check the Labels Before Tightening]
Match each wire to the labels on the case. Connecting 12V to any other terminal, or reversing power and ground, can damage the board. Never connect a power supply to the round DC jack while the cable is wired to the DC 7~36V terminal.
:::

6.  Strip back the black outer jacket far enough for the wires to reach both ends of the green connectors. Then strip approximately **1/4 inch** of insulation off the ends of the colored wires.

    ![Image needed: End B stripped](../../../assets/placeholder.webp)
    _Photo: the stripped cable end, showing how much jacket to remove._

7.  Insert the red and black wires into the **DC 7~36V** terminal and tighten the screws

    ![Image needed: power wires connected](../../../assets/placeholder.webp)
    _Photo: close-up of the red and black wires, with the VIN and ground labels on the case readable._

8.  Insert the white and blue wires into the **CAN** terminal and tighten the screws

    ![Image needed: CAN wires connected](../../../assets/placeholder.webp)
    _Photo: close-up of the white and blue wires, with the H and L labels readable._

9.  Tug each wire gently to check that it's held firmly and that no loose strands touch another terminal

    ![Image needed: finished cable](../../../assets/placeholder.webp)
    _Photo: the finished cable connected to the base board._

Don't plug the cable into your RV yet. You'll install the software first, using USB-C power.

### Your CAN cable is now ready!
