---
description: "Water heater card for Home Assistant: a tank that shows the water temperature, with target, operation mode and away mode."
---

# Water heater

`custom:kachelwerk-water-heater` · for `water_heater`

![Water heater: a tank heating up](../animations/water-heater.webp){ width="480" }

A hot water tank that shows the water temperature and the target: for boilers, heat pump water heaters and instantaneous heaters.

## Using it

- − and + step the target (`target_temp_step`, else 0.5 in °C and 1 in °F).
- Temperatures are in °C or °F as Home Assistant is set.
- The water's temperature (`current_temperature`) is under the target, or large where there is no target to set.
- "Heating" means: on and the water below the target, else "Holding temperature" (Home Assistant reports no heating state).
- The mode buttons are the entity's `operation_list`, without `off`.
- The power button uses `water_heater.turn_off`/`turn_on` where supported, else the operation mode `off` (and, to turn on, the first other mode).
- Away mode appears where supported.
- `target_temp_low`/`target_temp_high`, which some heaters report, are only shown; Home Assistant sets one temperature.
- The target ranges from `min_temp` to `max_temp`; the tank's scale from cold tap water (10 °C / 50 °F) to `max_temp`. From 45 °C / 113 °F it steams.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-water-heater
entity: water_heater.hot_water_tank
```

## What it calls

`water_heater.set_temperature`, `water_heater.set_operation_mode`, `water_heater.set_away_mode`,
`water_heater.turn_on`, `water_heater.turn_off`.

## Light and dark

![Water heater cards](../screenshots/water-heater.png#only-light)
![Water heater cards](../screenshots/water-heater-dark.png#only-dark)
