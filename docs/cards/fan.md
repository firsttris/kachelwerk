---
description: "Fan card for Home Assistant: blades that turn with the speed, with presets, oscillation and direction."
---

# Fan

`custom:kachelwerk-fan` · for `fan`

![Fan: two fans in motion](../animations/fan.webp){ width="480" }

A fan whose blades turn with the speed, with speed, preset, oscillation and direction.

## Using it

- Drag or tap the bar for the speed. It snaps to the fan's speeds (`percentage_step`: three speeds are 33, 66 and 100 %); 0 % turns the fan off.
- With a handful of speeds the state line reads "Speed 2 of 3".
- "Manual" is shown while no preset (`preset_modes`) is set; setting a speed ends a preset.
- Each control appears only where the fan supports it (`FanEntityFeature`: set speed, oscillate, direction, preset mode, turn on, turn off).
- A tap on the name opens more-info.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-fan
entity: fan.bedroom
```

## What it calls

`fan.turn_on`, `fan.turn_off`, `fan.set_percentage`, `fan.set_preset_mode`, `fan.oscillate`,
`fan.set_direction`.

## Light and dark

![Fan cards](../screenshots/fan.png#only-light)
![Fan cards](../screenshots/fan-dark.png#only-dark)
