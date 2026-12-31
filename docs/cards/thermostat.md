---
description: "Thermostat card for Home Assistant climate entities: a dial to drag, presets, window contact and a compact layout for many rooms."
---

# Thermostat

`custom:kachelwerk-thermostat` · for `climate`

![Thermostat: thermostat in motion](../animations/thermostat.webp){ width="480" }

A dial with the target and actual temperature, in °C or °F as Home Assistant is set. Orange: heating; blue: holding the temperature; grey: off.

## Using it

- Drag the dial or use − and +. With the keyboard: Tab to the dial, then the arrow keys, Home and End.
- In the dial, where the thermostat has them: power off, automatic/manual (`hvac_mode` auto ↔ heat), comfort, eco and boost.
- The badge shows boost, an open window, holiday (preset `away`), off, or the mode.
- `layout: compact` is a small tile for pages with many rooms; a tap opens the dial in a dialog.
- Range and step come from the entity (`min_temp`, `max_temp`, `target_temp_step`), limited to 5–30 °C (41–86 °F).
- For a `heat_cool` range (two targets) use the [air conditioner card](aircon.md).

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `layout` | `dial` | `dial`, or `compact`: a small tile, a tap opens the dial. |
| `window_entity` |  | A window contact: the badge and an icon show "window open". |
| `valve_entity` |  | The valve opening in percent, shown under the name. |
| `humidity_entity` |  | A humidity sensor, for thermostats without `current_humidity`. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-thermostat
entity: climate.bathroom
window_entity: binary_sensor.bathroom_window
valve_entity: sensor.bathroom_valve
```

## What it calls

`climate.set_temperature`, `climate.set_hvac_mode`, `climate.set_preset_mode`.

## Light and dark

![Thermostat cards](../screenshots/thermostat.png#only-light)
![Thermostat cards](../screenshots/thermostat-dark.png#only-dark)
