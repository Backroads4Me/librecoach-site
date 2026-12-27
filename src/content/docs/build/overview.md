---
filename: overview
title: Build Overview
description: A high-level roadmap for building and installing LibreCoach hardware.
sidebar:
  order: 1
  label: Overview
draft: false
---

The build uses standard, off-the-shelf parts. You'll assemble the hardware, write a ready-made image to a drive, install LibreCoach, and connect it to your RV's RV-C network.

## Recommended Build

This guide uses a Raspberry Pi Compute Module 5 on a Waveshare base board. **It's the build I recommend, and it's easier than the original Raspberry Pi 5 build:**

- The CAN interface is built into the board, so there's no CAN HAT to stack.
- The NVMe drive plugs straight into the board, with no adapter or ribbon cable.
- The base board comes with a case.
- The board accepts 7-36V, so it can run directly from your coach's 12V.

:::note[Already have a Raspberry Pi, or want to use a different CAN HAT?]
The original build is still available. Follow the [Raspberry Pi + CAN HAT guide](/build-pi/overview/) instead.
:::

## What You Are Building

A LibreCoach system has three main pieces:

- **The hardware**: a Compute Module 5, base board with case, fan, and NVMe drive
- **Home Assistant Operating System**
- **The LibreCoach app**

Once connected, LibreCoach listens to the RV-C network and creates Home Assistant entities for your coach systems, letting you monitor and control them from Home Assistant.

## Skill Level

If you can follow step-by-step instructions and are comfortable with basic technology, you can build LibreCoach. You do not need advanced electronics or networking experience. The guide walks you through every step with photos.

It helps to be comfortable handling small parts and following along carefully. If you'd rather not make the final connection to your RV's wiring yourself, any RV technician can help with that one step.

Rather not build it? A [pre-assembled kit](/kit/) is available.

## Build Path

Complete these steps in order. Each links to its full guide:

1. [Choose and Order Hardware](/build/hardware/)
2. [Prepare Home Assistant OS](/build/system-prep/)
3. [Assemble the Hardware](/build/assembly/)
4. [Build the CAN Cable](/build/can-cable/)
5. [Install LibreCoach](/build/software/)
6. [Connect to the RV-C Network](/build/connection/)
7. [Identify Your Devices](/configuration/identify-devices/)
