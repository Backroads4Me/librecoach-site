---
filename: software
title: Software Installation
description: Initial Home Assistant setup and installing LibreCoach software.
sidebar:
  order: 6
  label: Software Installation
draft: false
---

## First Boot

:::note[Ethernet Required]
The initial startup requires a **wired ethernet** connection for initial access to Home Assistant. You'll configure Wi-Fi through the Home Assistant interface, then you can disconnect ethernet. The hardware does not yet need to be connected to your RV.
:::

1. Connect the device to your router via ethernet cable
2. Connect a USB-C power supply to the device. On the recommended base board, use the port labeled **TYPE-C**.
3. It should start up when plugged in. If it doesn't, press the power button (labeled **PSW** on the recommended base board).
4. Wait ~5 minutes for the initial boot and setup to complete

## Access Home Assistant

5. Open a web browser on a device connected to the same network
6. Navigate to: <a href="http://homeassistant.local" target="_blank" rel="noopener">http://homeassistant.local</a>
   - If that doesn't work, find the device's IP address in your router's admin page and use `http://<IP_ADDRESS>`
   - If Home Assistant is configured to use a custom web server port, append it to the address, for example `http://<IP_ADDRESS>:8123`
7. Follow the Home Assistant onboarding wizard

## Configure Wi-Fi (optional)

_Note: Where possible, a hardwired ethernet connection is more reliable._

If you want to use Wi-Fi instead of ethernet:

8. Go to **Settings** → **System** → **Network**
9. Click **wlan0** under **Configure network interfaces**
10. Select your Wi-Fi network then scroll down and select one of the security options (likely **WPA-PSK**) and enter the password

## Install LibreCoach

The LibreCoach app automatically installs and configures the following supporting services:

- LibreCoach (includes built-in CAN and Bluetooth bridge)
- Node-RED
- Mosquitto MQTT broker

### Add the Repository

Click the button below to add the LibreCoach app repository:

[![Open your Home Assistant instance and show the app repository dialog with a specific repository URL pre-filled.](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbackroads4me%2Fha-addons)

Or manually:

- Go to **Settings** → **Apps**
- Click the three dots (⋮) in the top right → **Repositories**
- Add: `https://github.com/backroads4me/ha-addons`
- Click **Add** → **Close**

### Install the App

11. In the Apps section (**Settings** → **Apps**), find **LibreCoach** in the repository list
    ![LibreCoach in the Apps repository list](../../../assets/software/software_0.webp)
12. Open it and click **Install**
    ![Installing LibreCoach](../../../assets/software/software_1.webp)
13. After installation, go to the **Info** tab and click **Start**
    ![Starting LibreCoach](../../../assets/software/software_2.webp)
14. After starting, go to the **Log** tab to monitor installation progress
15. LibreCoach will automatically install several components, then pause, requiring user intervention.
    ![LibreCoach installation log showing pause for user intervention](../../../assets/software/software_3.webp)
16. Follow the instructions in the log and go to **Settings** → **Devices & Services**, then find **MQTT** and click **Add**
    ![Adding MQTT integration](../../../assets/software/software_4.webp)
17. Return to **Settings** → **Apps** → **LibreCoach** and click **Start**, then monitor the remaining installation progress in the log
    ![LibreCoach installation log showing installation complete](../../../assets/software/software_5.webp)

## Verify Installation

18. In Home Assistant, go to **Settings** → **Apps**
19. You should see:
    - **Mosquitto broker** (running)
    - **Node-RED** (running)
    - **LibreCoach** (running)

    CAN and Bluetooth communication run as built-in services inside LibreCoach. No separate app required.

### LibreCoach is now installed!

### Shut down and connect to the RV

20. **Settings** → **System**, **Power Button** (top right), **Advanced options**, **Shutdown system**
    ![System shutdown options](../../../assets/software/software_6.webp)
21. Wait a minute, then unplug the USB-C power supply before moving on to the [RV Connection](/build/connection/)
