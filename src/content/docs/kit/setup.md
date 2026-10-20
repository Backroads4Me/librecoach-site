---
filename: setup
title: Setting Up Your Kit
description: Step-by-step setup for the pre-assembled LibreCoach kit, from unboxing to a working dashboard.
sidebar:
  hidden: true
prev: false
next: false
draft: false
---

Your kit arrives with Home Assistant and LibreCoach already installed. These steps take you from the box to controlling your coach from your phone. Plan on about an hour, most of it walking through the coach near the end.

## What's in the Box

- The LibreCoach device
- The RV-C cable, already attached to the device

## What You'll Need

- A **USB-C power supply** rated 27W or higher, for the first setup only
- An **ethernet cable** and a free port on your router
- A phone, tablet, or computer connected to the same router

_If you added a power supply or ethernet cable to your order, they're in the box._

## 1. Power On and Connect to Your Network

1. Plug an ethernet cable into the device and into a free port on your router.
2. Plug the USB-C power supply into the device. It turns on by itself.
3. Wait about 5 minutes for the device to start up.

## 2. Log In

1. On a phone, tablet, or computer connected to the same router, open a web browser and go to <a href="http://homeassistant.local" target="_blank" rel="noopener">http://homeassistant.local</a>
   - If that doesn't work, find the device's IP address in your router's admin page and go to `http://<IP_ADDRESS>` instead.
2. Log in with:
   - **Username:** `admin`
   - **Password:** `librecoach`

## 3. Change Your Password

Every kit ships with the same password, so change it now.

1. Click your user name in the bottom left corner to open your profile.
2. Open the **Security** tab.
3. Click **Change password**, enter `librecoach` as the current password, then choose a new one.

Write the new password down somewhere safe.

## 4. Set Up Wi-Fi

Choose the Wi-Fi network the device will use in your RV. If you're setting it up somewhere else, such as at home, it won't connect once it's in the coach.

_Skip this step if the device will stay plugged into your RV's router. A wired connection is more reliable._

1. Go to **Settings** → **System** → **Network**.
2. Click **wlan0** under **Configure network interfaces**.
3. Select your Wi-Fi network, choose a security option (usually **WPA-PSK**), and enter your Wi-Fi password.
4. Click **Save**.

## 5. Shut Down

1. Go to **Settings** → **System**, click the **Power Button** in the top right, open **Advanced options**, and click **Shutdown system**.
2. Wait a minute, then unplug the USB-C power supply and the ethernet cable.

You won't need the power supply again. In the coach, the RV-C cable powers the device.

## 6. Connect to Your Coach

The RV-C cable carries both data and power, so the device turns on as soon as you plug it in.

1. Find an open RV-C port in your coach. A common place is the "net" port on the main control panel, but open ports can be almost anywhere. The [common panel locations](/build/connection/#common-panel-locations-by-manufacturer) list shows where to look for your brand of coach.
2. Plug the connector on the end of the RV-C cable into the port. It only fits one way.
3. If you skipped Wi-Fi, plug the ethernet cable into your RV's router.
4. Wait about 5 minutes, then go to <a href="http://homeassistant.local" target="_blank" rel="noopener">http://homeassistant.local</a> again to confirm it loads.

Leave the device loose for now. You'll secure it for travel once everything works.

![RV-C Drop Tap](../../../assets/connection/connection_0.webp)
![RV-C Drop Tap](../../../assets/connection/connection_1.webp)
![RV-C Control Panel](../../../assets/connection/connection_2.webp)

_If you'd rather not handle this step, any RV technician can do it for you._

## 7. Install the Phone App

Most people use LibreCoach from their phone. Follow the [Mobile App guide](/configuration/mobile/) to install the Home Assistant app and connect it to your device.

## 8. Name Your Devices

Within a few minutes of connecting, LibreCoach finds your coach's lights, switches, tanks, and other devices. They start out with generic names like `switch_3`, so the next step is walking through the coach, flipping switches, and renaming each one to something like **Kitchen Light**.

The [Identify Devices guide](/configuration/identify-devices/) walks you through it.

## 9. Secure the Device

Once everything works, secure the device and cable so they can't pull loose or rub while driving.

## Need Help?

Ask in the <a href="https://www.facebook.com/groups/librecoach/" target="_blank" rel="noopener noreferrer">Facebook group</a> or on <a href="https://discord.gg/VZCAESHn2h" target="_blank" rel="noopener noreferrer">Discord</a>, or email **ted@librecoach.com**.
