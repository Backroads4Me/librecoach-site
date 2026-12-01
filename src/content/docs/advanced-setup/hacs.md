---
filename: hacs
title: Marketplace
description: Access thousands of community-built integrations and dashboard cards.
sidebar:
  order: 4
draft: false
---

## What is the Marketplace?

The **Marketplace** is built into Home Assistant and gives you access to thousands of community-created integrations, dashboard cards, themes, and templates that aren't included in the core Home Assistant installation. It was previously known as **HACS (Home Assistant Community Store)**.

While Home Assistant provides official integrations for major devices, the community fills the gaps, often providing support for new devices, niche hardware, or experimental features long before they make it into the official release.

## Why Use the Marketplace?

- **Dashboard Upgrades**: Install custom dashboard cards (like <a href="https://github.com/piitaya/lovelace-mushroom" target="_blank" rel="noopener">Mushroom</a>).
- **Custom Integrations**: Connect to devices that don't have official Home Assistant support yet.
- **Easy Updates**: Updates for installed projects appear alongside your other Home Assistant updates.
- **Discovery**: Browse and discover new ways to extend your RV's capabilities directly from Home Assistant.

## Installing a Project

The Marketplace is included in Home Assistant 2026.11 and newer. There is nothing to set up, and no GitHub account is needed for projects in the catalog.

1. Go to **Settings** > **Marketplace**.
2. Search for the project and open its page.
3. Select **Install**, review the version, and select **Install** again. The first time, Home Assistant reminds you that community projects are not reviewed or supported by the Home Assistant project.
4. For dashboard cards, reload your browser so the new card loads.

To add a project that isn't in the catalog, select **Add from link** and enter its GitHub repository. Adding a custom repository requires connecting a GitHub account.

See the <a href="https://www.home-assistant.io/integrations/marketplace/" target="_blank" rel="noopener">Home Assistant Marketplace documentation</a> for details.

:::note
On Home Assistant 2026.10 or older, the same projects are installed through <a href="https://hacs.xyz/" target="_blank" rel="noopener">HACS</a>. Updating Home Assistant to 2026.11 or newer moves your HACS downloads to the Marketplace automatically.
:::

## Examples of What You Can Add

A few examples of what the Marketplace makes available:

_📌 All of the dashboard cards below are used in the LibreCoach dashboard screenshots._

### 1. Mushroom Cards

**<a href="https://github.com/piitaya/lovelace-mushroom" target="_blank" rel="noopener">Mushroom</a>** is a collection of clean, simple dashboard cards. They're easy to configure and work well on phones and wall tablets. Most of the LibreCoach dashboard is built with them.

### 2. Power Flow Card Plus

**[Power Flow Card Plus](https://github.com/flixlix/power-flow-card-plus)** allows you to visualize your RV's energy usage in real-time.

### 3. Button Card

**[Button Card](https://github.com/custom-cards/button-card)** allows you to create highly customizable buttons with templates for your dashboard.

### 4. Card Mod

**[Card Mod](https://github.com/thomasloven/lovelace-card-mod)** allows you to apply CSS styles to other cards, giving you fine-grained control over their appearance.
