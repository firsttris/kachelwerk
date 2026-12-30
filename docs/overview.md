---
description: "All 22 Kachelwerk cards at a glance, with the entities they work with and what they have in common: your theme, your language, safe controls."
---

# Overview

22 Lovelace cards for Home Assistant, for any integration: each shows an entity and calls Home Assistant's
services. They are the tiles of [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui), a web UI for the
Homematic CCU.

![Kachelwerk cards in two sections: lights, a thermostat, a media player, a shutter, a fan, a color light, the weather forecast, an alarm panel, presence and a robot vacuum](screenshots/hero.png#only-light)
![Kachelwerk cards in two sections: lights, a thermostat, a media player, a shutter, a fan, a color light, the weather forecast, an alarm panel, presence and a robot vacuum](screenshots/hero-dark.png#only-dark)

## The cards

| Card | What you see |
| --- | --- |
| [Shutter](cards/shutter.md)<br>`cover` | A window to drag; travels to its target, slats for venetian blinds |
| [Light](cards/light.md)<br>`light`, `switch`, `input_boolean` | A pendant lamp with its cone of light; dimmer, color light or socket |
| [Thermostat](cards/thermostat.md)<br>`climate` | A dial; boost, automatic/manual, comfort and eco, window open |
| [Air conditioner](cards/aircon.md)<br>`climate` | Air streams out in the mode's color; target or range, modes, fan and swing |
| [Floor heating](cards/floor.md)<br>`number`, `sensor`, `input_number`, `switch`, `binary_sensor` | A heating loop that fills with warm water; the pump |
| [Window](cards/window.md)<br>`binary_sensor`, `sensor` | A window that tilts or swings open; window handles |
| [Garage door](cards/garage.md)<br>`cover` | A sectional door; opening has to be held |
| [Lock](cards/lock.md)<br>`lock` | A door with its bolt; unlock by holding, open by sliding |
| [Climate sensor](cards/climate-sensor.md)<br>`sensor`, `weather` | Temperature, a humidity ring, dew point, weather |
| [Meter](cards/meter.md)<br>`sensor` | A Ferraris meter for electricity, a gas meter |
| [Sensor](cards/sensor.md)<br>`sensor`, `number`, `input_number` | One value large; CO₂, particulate matter and soil moisture rated |
| [Detector](cards/detector.md)<br>`binary_sensor`, `siren` | Smoke, motion, presence, water, rain, mains failure, sirens |
| [Valve](cards/valve.md)<br>`valve`, `switch`, `input_boolean`, `cover` | Valves, irrigation, window drives |
| [Buttons](cards/buttons.md)<br>`button`, `input_button`, `script`, `scene`, `automation`, `event` | A keypad: short and long press, presses at the device light up |
| [Robot vacuum and lawn mower](cards/robot.md)<br>`vacuum`, `lawn_mower` | The robot drives its lanes and back to its station; start, pause, dock, suction, battery |
| [Media player](cards/media.md)<br>`media_player` | The cover blurred behind it; play and pause, tracks, volume, source and sound mode |
| [Water heater](cards/water-heater.md)<br>`water_heater` | A tank whose water rises and warms with its temperature; target, modes, away |
| [Alarm panel](cards/alarm.md)<br>`alarm_control_panel` | A shield in the state's color; arm modes, a keypad for the code, the alarm by hand |
| [Fan](cards/fan.md)<br>`fan` | Blades that turn with the speed; speeds, presets, oscillation, direction |
| [Humidifier](cards/humidifier.md)<br>`humidifier` | Mist rising or drops collecting; target humidity and mode |
| [Presence](cards/presence.md)<br>`person`, `device_tracker` | Who is home: pictures, the zone and since when |
| [Forecast](cards/forecast.md)<br>`weather` | The weather as a moving picture; the coming days or hours |

## What they have in common

- **Your theme and language:** light and dark, colors and corners from your theme ([Look and feel](appearance.md));
  German or English as in your Home Assistant profile.
- **Sections views:** every card brings its width and rearranges itself on narrow cards.
- **Visual editor:** options without YAML; only the names and long presses of extra [keys](cards/buttons.md) and
  [people](cards/presence.md) need it.
- **Safe controls:** hold to open the garage, slide to open the front door, hold for the smoke test.
- **More-info:** tap a name, or hold a light (not on the Buttons card).
- **One file:** `kachelwerk.js`, with its font; nothing is loaded from elsewhere.

Next: [Installation](installation.md).
