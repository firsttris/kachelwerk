---
description: "Humidifier card for Home Assistant humidifiers and dehumidifiers: target humidity, mode and power, with mist or drops."
---

# Humidifier

`custom:kachelwerk-humidifier` · for `humidifier`

![Humidifier: a humidifier and a dehumidifier at work](../animations/humidifier.webp){ width="480" }

Humidifiers and dehumidifiers (`dehumidifier` device class): target and room humidity, mode and power.

## Using it

- − and + step the target (`target_humidity_step`, else 1 %) in whole percents within `min_humidity` and `max_humidity`.
- The state line shows what the device does (`action`: humidifying, drying, idle, off); without it, a device that is on works as its class does.
- Without a target the room's humidity (`current_humidity`) is shown large.
- The mode (`available_modes`) appears with the `MODES` feature.
- A tap on the name opens more-info.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-humidifier
entity: humidifier.bedroom
```

## What it calls

`humidifier.turn_on`, `humidifier.turn_off`, `humidifier.set_humidity`, `humidifier.set_mode`.

## Light and dark

![Humidifier cards](../screenshots/humidifier.png#only-light)
![Humidifier cards](../screenshots/humidifier-dark.png#only-dark)
