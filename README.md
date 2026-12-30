<div align="center">

<h1>Kachelwerk: Home Assistant cards that feel like an app.</h1>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/hero-dark.png">
  <img src="docs/screenshots/hero.png" alt="Kachelwerk cards in two sections: lights, a thermostat dial, a media player, a shutter, a fan, a color light, the weather forecast, an alarm panel, who is home and a robot vacuum" width="900">
</picture>

**22 Lovelace cards for Home Assistant that draw what you control: for anyone whose dashboard should look like an app, not a spreadsheet.**

Shutters you drag like a window, lamps that cast their light into the tile, a thermostat dial, a Ferraris meter whose
disc turns with your power. From the tiles of [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui), for any
integration; light and dark with your theme, German and English, one file installed by HACS.

[![CI](https://github.com/firsttris/kachelwerk/actions/workflows/ci.yml/badge.svg)](https://github.com/firsttris/kachelwerk/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/firsttris/kachelwerk?logo=github&label=release)](https://github.com/firsttris/kachelwerk/releases/latest)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-firsttris.github.io%2Fkachelwerk-0f766e?logo=astro&logoColor=white)](https://firsttris.github.io/kachelwerk/)
[![HACS: custom](https://img.shields.io/badge/HACS-custom-41bdf5?logo=homeassistantcommunitystore&logoColor=white)](https://firsttris.github.io/kachelwerk/installation.html)
[![Home Assistant 2025.1+](https://img.shields.io/badge/Home%20Assistant-2025.1%2B-18bcf2?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)

[Why?](#why-kachelwerk) •
[Features](#features) •
[Quick start](#quick-start) •
[FAQ](#faq) •
[Documentation](https://firsttris.github.io/kachelwerk/) •
[Development](#development)

🖼️ **[Tour in pictures](https://firsttris.github.io/kachelwerk/)**: shutter, thermostat, meter, lock, media player and robot, without installing anything

🤖 **Let an agent set it up**: give Claude Code or another coding agent this repository and access to your Home Assistant configuration, see [Quick start](#quick-start)

<sub>Deutsch: Kachelwerk sind 22 Lovelace-Karten für Home Assistant, die sich wie eine App anfühlen: Rollladen zum Ziehen, Lampen mit Lichtkegel, ein Thermostat-Drehregler, ein Ferraris-Zähler. Die Karten sprechen Deutsch und Englisch (nach deinem Home-Assistant-Profil), die [Dokumentation](https://firsttris.github.io/kachelwerk/) ist auf Englisch.</sub>

</div>

## Why Kachelwerk?

**Home Assistant's tile cards show a percentage; Kachelwerk draws what you control.**

The built-in tile cards are tidy, but a shutter is a percentage, a lamp an icon and a thermostat a number. Kachelwerk
draws the window you drag, the lamp that lights its tile and the dial you turn, and keeps Home Assistant's way of
doing things underneath: entities in, services out, more-info on a tap.

**For whom?** Anyone with Home Assistant 2025.1 or later who builds dashboards for the whole household, a wall tablet
or a phone. It works with any integration: Homematic, Zigbee, Matter, Shelly, KNX, whatever gives Home Assistant a
cover, a light or a climate entity. No Homematic CCU needed.

- **Pictures instead of icons**: the shutter is a window you drag, the lamp hangs into the tile and lights it in its
  own color, the floor heating loop fills with warm water as far as its valve is open
- **It shows what happens**: a shutter travels to its target instead of jumping back to the old position the actuator
  reports while it moves; a light switched at the wall swings and says so
- **Safe where it matters**: opening the garage has to be held, the front door slid open, so a stray tap on the wall
  tablet never opens anything
- **Made for your dashboard**: your theme's colors, light and dark, the widths of a sections view, a visual editor
  for every option, see [Look and feel](https://firsttris.github.io/kachelwerk/appearance.html)

## Features

Briefly per area; the details are on the linked page of the [documentation](https://firsttris.github.io/kachelwerk/).

| Area | What Kachelwerk does |
|---|---|
| 🪟 [Shutters and doors](https://firsttris.github.io/kachelwerk/cards/shutter.html) | A window to drag that travels to its target, slats for venetian blinds; a [garage door](https://firsttris.github.io/kachelwerk/cards/garage.html) that opens only when held; [windows](https://firsttris.github.io/kachelwerk/cards/window.html) tilted or open as a picture, window handles that turn their knob |
| 💡 [Light](https://firsttris.github.io/kachelwerk/cards/light.html) | A pendant lamp with its cone of light in the light's color: on/off, dimmer, color light with hue bar and quick colors, or a wall socket for switches |
| 🌡️ [Heating and air](https://firsttris.github.io/kachelwerk/cards/thermostat.html) | Thermostat dial with boost, automatic/manual, comfort and eco, window open; [air conditioner](https://firsttris.github.io/kachelwerk/cards/aircon.html), [floor heating](https://firsttris.github.io/kachelwerk/cards/floor.html), [water heater](https://firsttris.github.io/kachelwerk/cards/water-heater.html), [fan](https://firsttris.github.io/kachelwerk/cards/fan.html) and [humidifier](https://firsttris.github.io/kachelwerk/cards/humidifier.html), each drawn as what it does |
| 🔒 [Security](https://firsttris.github.io/kachelwerk/cards/lock.html) | Lock with a tap, unlock by holding, open by sliding; [alarm panel](https://firsttris.github.io/kachelwerk/cards/alarm.html) with arm modes and a keypad; [detectors](https://firsttris.github.io/kachelwerk/cards/detector.html) for smoke, motion, presence, water, rain, mains failure and sirens, the smoke test held |
| ⚡ [Meters and sensors](https://firsttris.github.io/kachelwerk/cards/meter.html) | Ferraris meter whose disc turns with the power (backwards while feeding in), gas meter; [climate sensor](https://firsttris.github.io/kachelwerk/cards/climate-sensor.html) with humidity ring and dew point; [one value large](https://firsttris.github.io/kachelwerk/cards/sensor.html) with CO₂, particulate matter and soil moisture rated; [valves](https://firsttris.github.io/kachelwerk/cards/valve.html) and irrigation |
| 🎵 [Media and robots](https://firsttris.github.io/kachelwerk/cards/media.html) | Media player with the cover blurred behind it, tracks, volume, source and sound mode; [robot vacuum and lawn mower](https://firsttris.github.io/kachelwerk/cards/robot.html) driving their lanes, with start, pause, dock and suction |
| 🏠 [Home](https://firsttris.github.io/kachelwerk/cards/presence.html) | Who is home with pictures, zone and since when; the [forecast](https://firsttris.github.io/kachelwerk/cards/forecast.html) as a moving picture; [buttons](https://firsttris.github.io/kachelwerk/cards/buttons.html) as a keypad with short and long press |

Also: your theme's colors, corners and shadows, light and dark with Home Assistant
([Look and feel](https://firsttris.github.io/kachelwerk/appearance.html)), a width per card for
[sections views](https://firsttris.github.io/kachelwerk/appearance.html#width) that rearranges itself on narrow cards,
a visual editor for every option, more-info on a tap, glow and motion per card
([`effects: off | subtle | strong`](https://firsttris.github.io/kachelwerk/appearance.html#effects)) and nothing moving
with "reduce motion", German and English as set in your profile, one file `kachelwerk.js` with its font and nothing
loaded from elsewhere.

## Screenshots

Every card in motion; light and dark with all options are on its page in the
[documentation](https://firsttris.github.io/kachelwerk/).

| | |
| --- | --- |
| **[Shutter](https://firsttris.github.io/kachelwerk/cards/shutter.html)** `cover`<br>A window to drag; travels to its target, slats for venetian blinds.<br><img src="docs/animations/shutter.webp" width="400" alt="Shutter cards"> | **[Light](https://firsttris.github.io/kachelwerk/cards/light.html)** `light` `switch`<br>A pendant lamp with its cone of light; dimmer, color light or socket.<br><img src="docs/animations/light.webp" width="400" alt="Light cards"> |
| **[Thermostat](https://firsttris.github.io/kachelwerk/cards/thermostat.html)** `climate`<br>A dial; boost, automatic/manual, comfort and eco, window open.<br><img src="docs/animations/thermostat.webp" width="400" alt="Thermostat cards"> | **[Floor heating](https://firsttris.github.io/kachelwerk/cards/floor.html)** `number` `switch`<br>The heating loop fills with warm water; the pump.<br><img src="docs/animations/floor.webp" width="400" alt="Floor heating cards"> |
| **[Window](https://firsttris.github.io/kachelwerk/cards/window.html)** `binary_sensor` `sensor`<br>Tilted or open as a picture; window handles turn their knob.<br><img src="docs/animations/window.webp" width="400" alt="Window cards"> | **[Detector](https://firsttris.github.io/kachelwerk/cards/detector.html)** `binary_sensor` `siren`<br>Smoke, motion, presence, water, rain, mains failure, sirens.<br><img src="docs/animations/detector.webp" width="400" alt="Detector cards"> |
| **[Lock](https://firsttris.github.io/kachelwerk/cards/lock.html)** `lock`<br>Lock with a tap, unlock by holding, open by sliding.<br><img src="docs/animations/lock.webp" width="400" alt="Lock cards"> | **[Garage door](https://firsttris.github.io/kachelwerk/cards/garage.html)** `cover`<br>A sectional door; opening has to be held.<br><img src="docs/animations/garage.webp" width="400" alt="Garage door card"> |
| **[Meter](https://firsttris.github.io/kachelwerk/cards/meter.html)** `sensor`<br>A Ferraris meter whose disc turns with the power, a gas meter.<br><img src="docs/animations/meter.webp" width="400" alt="Meter cards"> | **[Climate sensor](https://firsttris.github.io/kachelwerk/cards/climate-sensor.html)** `sensor` `weather`<br>Temperature, a humidity ring, dew point, wind and rain.<br><img src="docs/animations/climate-sensor.webp" width="400" alt="Climate sensor cards"> |
| **[Sensor](https://firsttris.github.io/kachelwerk/cards/sensor.html)** `sensor`<br>One value large; CO₂, particulate matter and soil moisture rated.<br><img src="docs/animations/sensor.webp" width="400" alt="Sensor cards"> | **[Valve](https://firsttris.github.io/kachelwerk/cards/valve.html)** `valve` `switch` `cover`<br>Valves, irrigation, window drives.<br><img src="docs/animations/valve.webp" width="400" alt="Valve cards"> |
| **[Buttons](https://firsttris.github.io/kachelwerk/cards/buttons.html)** `button` `script` `event`<br>A keypad: short and long press, presses at the device light up.<br><img src="docs/animations/buttons.webp" width="400" alt="Button cards"> | **[Air conditioner](https://firsttris.github.io/kachelwerk/cards/aircon.html)** `climate`<br>Air streams out in the mode's color; target or range, modes, fan and swing.<br><img src="docs/animations/aircon.webp" width="400" alt="Air conditioner card"> |
| **[Robot vacuum and lawn mower](https://firsttris.github.io/kachelwerk/cards/robot.html)** `vacuum` `lawn_mower`<br>The robot drives its lanes and back to its station; start, pause, dock, suction.<br><img src="docs/animations/robot.webp" width="400" alt="Robot vacuum and lawn mower cards"> | **[Media player](https://firsttris.github.io/kachelwerk/cards/media.html)** `media_player`<br>The cover blurred behind it, play and pause, tracks, volume, source and sound mode.<br><img src="docs/animations/media.webp" width="400" alt="Media player cards"> |
| **[Water heater](https://firsttris.github.io/kachelwerk/cards/water-heater.html)** `water_heater`<br>A tank whose water rises and warms with its temperature; target, modes, away.<br><img src="docs/animations/water-heater.webp" width="400" alt="Water heater card"> | **[Alarm panel](https://firsttris.github.io/kachelwerk/cards/alarm.html)** `alarm_control_panel`<br>A shield in the state's color; arm modes, a keypad for the code.<br><img src="docs/animations/alarm.webp" width="400" alt="Alarm panel cards"> |
| **[Fan](https://firsttris.github.io/kachelwerk/cards/fan.html)** `fan`<br>Blades that turn with the speed and sweep while oscillating; presets, direction.<br><img src="docs/animations/fan.webp" width="400" alt="Fan cards"> | **[Humidifier](https://firsttris.github.io/kachelwerk/cards/humidifier.html)** `humidifier`<br>Mist rising, or a dehumidifier collecting drops; target humidity and mode.<br><img src="docs/animations/humidifier.webp" width="400" alt="Humidifier cards"> |
| **[Presence](https://firsttris.github.io/kachelwerk/cards/presence.html)** `person` `device_tracker`<br>Who is home: pictures, the zone and since when.<br><img src="docs/animations/presence.webp" width="400" alt="Presence card"> | **[Forecast](https://firsttris.github.io/kachelwerk/cards/forecast.html)** `weather`<br>The weather as a moving picture; the coming days or hours.<br><img src="docs/animations/forecast.webp" width="400" alt="Forecast card"> |

## Kachelwerk and the alternatives

Kachelwerk draws each device as a picture of itself and keeps the details to Home Assistant's own dialogs; it can sit
next to any of these in the same dashboard.

| | What it is | Where Kachelwerk differs |
|---|---|---|
| [Tile card](https://www.home-assistant.io/dashboards/tile/) | Home Assistant's built-in card: icon, state and features | The device drawn instead of an icon, a shutter that travels to its target, safe gestures for locks and garage doors |
| [Mushroom](https://github.com/piitaya/lovelace-mushroom) | A collection of clean, minimal cards, popular via HACS | Pictures and motion instead of a minimal look, a fixed card per device type instead of a general one |
| [Bubble Card](https://github.com/Clooos/Bubble-Card) | Cards and pop-ups for a mobile dashboard | No pop-ups of its own; more-info stays Home Assistant's dialog |
| [button-card](https://github.com/custom-cards/button-card) | A card you build yourself with templates and CSS | Nothing to template: every option in the visual editor |

## Quick start

Kachelwerk is one JavaScript file, `kachelwerk.js`, that Home Assistant loads as a dashboard resource. You need Home
Assistant 2025.1 or later; HACS makes updates one click.

Pick the way that suits your setup:

- **HACS:** ⋮ → **Custom repositories** → `https://github.com/firsttris/kachelwerk`, type **Dashboard** → download
  **Kachelwerk** → reload the page. See [HACS](https://firsttris.github.io/kachelwerk/installation.html#hacs).
- **Manually:** `kachelwerk.js` from the [latest release](https://github.com/firsttris/kachelwerk/releases/latest) to
  `config/www/kachelwerk/`, then add `/local/kachelwerk/kachelwerk.js` as a JavaScript module under
  **Settings → Dashboards → Resources**. See [Manually](https://firsttris.github.io/kachelwerk/installation.html#manually).
- **From an agent:** Give Claude Code or another coding agent this repository and access to your Home Assistant
  configuration (the SSH or Samba add-on) and say: "Install Kachelwerk and build me a dashboard with my lights,
  shutters and thermostats, following the [installation guide](https://firsttris.github.io/kachelwerk/installation.html)
  and the card pages."

Then **Edit → Add card** in a dashboard and search for **Kachelwerk**: the card picker shows every card with a preview
of one of your entities. Or in YAML:

```yaml
type: custom:kachelwerk-light
entity: light.dining_table
```

The options of every card are on its page in the [documentation](https://firsttris.github.io/kachelwerk/),
widths and effects under [Look and feel](https://firsttris.github.io/kachelwerk/appearance.html).

> [!IMPORTANT]
> Installed by hand, browsers keep the old file after an update: change the resource URL to
> `/local/kachelwerk/kachelwerk.js?v=2` (any new value). If a card says `Custom element doesn't exist: kachelwerk-…`,
> the resource is missing or the page is still the old one, see
> [Check that it is loaded](https://firsttris.github.io/kachelwerk/installation.html#check-that-it-is-loaded).

## FAQ

<details>
<summary><b>What does Kachelwerk cost?</b></summary>

Nothing. The cards are free and open source under the AGPL-3.0.
</details>

<details>
<summary><b>Do I need a Homematic CCU?</b></summary>

No. The cards come from ccu-addon-mui, a web UI for the Homematic CCU, but in Home Assistant they work with entities
and services only, from any integration.
</details>

<details>
<summary><b>Why is my switch shown as a socket?</b></summary>

A `switch` becomes a lamp when its name (or its entity id) sounds like a light: "Licht", "Lampe", "light", "lamp",
"LED" and the like. Anything else is a socket with a plug. `tile: light` decides it yourself, see
[Light](https://firsttris.github.io/kachelwerk/cards/light.html).
</details>

<details>
<summary><b>Can I change how wide a card is?</b></summary>

Yes, in a sections view under **Layout** in the card editor. Every card brings a width that suits it and rearranges
itself on narrow cards. See [Look and feel](https://firsttris.github.io/kachelwerk/appearance.html#width).
</details>

<details>
<summary><b>The shutter's travel in the card is faster or slower than the real one.</b></summary>

Set `travel_time` to the seconds your shutter takes from fully closed to fully open, see
[Shutter](https://firsttris.github.io/kachelwerk/cards/shutter.html).
</details>

<details>
<summary><b>Can I turn the glow and the animations off?</b></summary>

`effects: off` per card, or `strong` for more. With "reduce motion" in your operating system nothing moves. See
[Effects](https://firsttris.github.io/kachelwerk/appearance.html#effects).
</details>

## Documentation

Everything in detail, with search: **https://firsttris.github.io/kachelwerk/**. To get going
[Installation](https://firsttris.github.io/kachelwerk/installation.html), for every card its own page with options and
an example (all of them in the [overview](https://firsttris.github.io/kachelwerk/overview.html)), for theme, widths
and effects [Look and feel](https://firsttris.github.io/kachelwerk/appearance.html), and how the cards are built under
[Development](https://firsttris.github.io/kachelwerk/development.html).

## Development

[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)](https://bun.sh)
[![Preact](https://img.shields.io/badge/Preact-673ab8?logo=preact&logoColor=white)](https://preactjs.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Playwright](https://img.shields.io/badge/Playwright-2ead33?logo=playwright&logoColor=white)](https://playwright.dev)

Requires Bun in the version of `packageManager` in `package.json` and Git. Bun is runtime and package manager at once.

```bash
git clone https://github.com/firsttris/kachelwerk && cd kachelwerk
bun install
bun run dev            # the demo page with example entities, http://localhost:4210
bun run test           # unit tests
bun run test:e2e       # the cards clicked through in a browser
bun run build          # dist/kachelwerk.js
```

How a card is built, the demo page, screenshots, animations and releases are under
[Development](https://firsttris.github.io/kachelwerk/development.html); notes for coding agents in [CLAUDE.md](CLAUDE.md).

| Folder | Content |
|---|---|
| `src/cards/<card>` | The tile as in ccu-addon-mui, the model from entity to props and back to a service call (with unit tests), the Home Assistant side |
| `src/ha` | `defineCard`: custom element, card picker, visual editor; Tailwind and the font on the document |
| `src/components`, `src/hooks` | Shared tile parts and gestures: hold, slide, drag |
| `src/i18n` | Texts of the tiles and the editor's labels, German and English |
| `demo` | The demo page: every card with a fake `hass` that changes entities as Home Assistant would |
| `tests` | Playwright: cards clicked through, heights while a scene plays, screenshots and animations |
| `docs` | The documentation |
| `website` | Builds `docs/` into the documentation site (Astro Starlight) |

## Contributing

Issues and pull requests are welcome. A good bug report names the Home Assistant version, the integration and the
entity's attributes (from **Developer tools → States**). Please run
`bun run typecheck && bun run test && bun run test:e2e` before opening a pull request; a new card needs the pieces
listed in [CLAUDE.md](CLAUDE.md).

---

<div align="center">

⭐ **Like Kachelwerk?** A [star on GitHub](https://github.com/firsttris/kachelwerk) helps others find it.

[Report a bug](https://github.com/firsttris/kachelwerk/issues/new) &nbsp;·&nbsp; [Request a card](https://github.com/firsttris/kachelwerk/issues/new) &nbsp;·&nbsp; [Documentation](https://firsttris.github.io/kachelwerk/) &nbsp;·&nbsp; [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui)

<sub>License: <a href="LICENSE">AGPL-3.0</a>, like ccu-addon-mui · © Tristan Teufel and contributors<br>
Kachelwerk is not affiliated with Home Assistant, the Open Home Foundation or the makers of the devices and integrations named here.</sub>

</div>
