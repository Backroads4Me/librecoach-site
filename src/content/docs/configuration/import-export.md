---
filename: import-export
title: Import & Export
description: Import and export LibreCoach configurations to share setups with other RV owners.
sidebar:
  order: 9
  label: Import & Export
draft: false
---

LibreCoach has two types of exports: **Configuration Export** (entity names for sharing with other owners) and **Dashboard Prompt Export** (a structured prompt for dashboard creation).

Each export arrives as a Home Assistant notification with a download link, and the import page opens from a notification the same way. These links open behind your Home Assistant login and work for one hour after the notification appears. If a link has expired, run the export or import again from the menu. LibreCoach deletes exported files after a day, so save the file to your device when you download it.

## Dashboard Prompt Export

LibreCoach can generate a structured prompt from your actual devices. You can use that prompt with tools like ChatGPT or Claude to create a Home Assistant dashboard for your specific RV. The prompt includes your LibreCoach entity IDs, names, areas, units, and device types.

There are two variants:

- **Mushroom Cards**: uses custom cards for a polished visual style. Requires the [Marketplace cards](/advanced-setup/hacs/) to be installed.
- **Standard Cards**: uses only native Home Assistant cards. Works out of the box with no additional installs.

### How to Export a Dashboard Prompt

1. Open your **LibreCoach Dashboard**.
2. Navigate to the **Menu**.
3. Click **Export AI Dashboard Prompt (Mushroom Cards)** or **Export AI Dashboard Prompt (Standard Cards)**.
4. Open the **LibreCoach AI Dashboard Prompt** notification in Home Assistant and click its **Download** link to save the generated `.txt` file.
5. Attach the file to a new chat in your preferred tool and ask it to follow the prompt.
6. Review the resulting YAML.
7. In Home Assistant, go to **Settings → Dashboards → + Add Dashboard → New dashboard from scratch**, give it a name, and click **Create**.
8. Open the new dashboard, click **✏️ Edit**, then **⋮ → Raw configuration editor**, paste the YAML, and click **Save**.

## Configuration Export

LibreCoach lets you export your RV-specific configuration and share it with other owners of the same motorhome or trailer. If you've fully set up a **2024 Tiffin Allegro Bus** with all the correct entity names, another owner of the same coach can import your configuration and instantly get a matching setup.

### Exporting a Configuration

1.  Open your **LibreCoach Dashboard**.
2.  Navigate to the **Menu**.
3.  Click **Export LibreCoach Configuration**.
4.  Open the **LibreCoach Export Complete** notification in Home Assistant and click its **Download** link to save a file named `[Manufacturer]_[Model]_[Year].json` (e.g., `Tiffin_Allegro-Bus_2024.json`) to your device.

The exported file contains only the entity names you've customized. Devices that haven't been renamed from their defaults are skipped.

### Importing a Configuration

:::caution
Importing a configuration will overwrite your current LibreCoach entity names.
:::

1.  Open your **LibreCoach Dashboard**.
2.  Navigate to the **Menu**.
3.  Click **Import LibreCoach Configuration**.
4.  Open the **LibreCoach Import** notification in Home Assistant and click **Open Import Page**.
5.  Select a previously exported `.json` file.
6.  Click **Import**.
7.  LibreCoach will apply the entity names and send a summary notification to Home Assistant when complete. No restart is needed.

Lights, shades, locks, tanks, pumps, batteries, and thermostats show exactly the name in the file. On Home Assistant 2026.11 and newer, an entity that belongs to a piece of equipment shows the equipment's name first. For example, an input named `Step Light` on a TM102A module appears as `TM102A Step Light`. To show a shorter name on a dashboard, set the name on the card.
