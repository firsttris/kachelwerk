---
description: "Climate sensor card for Home Assistant: temperature, a humidity ring with dew point, and wind, rain and sunshine from a weather station."
---

# Climate sensor

`custom:kachelwerk-climate-sensor` · for `sensor`, `weather`

![Climate sensor: climate sensor in motion](../animations/climate-sensor.webp){ width="480" }

Temperature, humidity with "dry", "comfortable" or "humid" and the dew point, and what a weather station adds.

## Using it

- Take a temperature sensor and name the other sensors in the options.
- A `weather` entity brings temperature, humidity and wind itself.
- Temperature and dew point are in the sensor's unit (a `weather` entity's `temperature_unit`), else Home Assistant's.
- Wind is converted to km/h, sunshine to minutes.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `humidity_entity` |  | Humidity in %. |
| `wind_entity` |  | Wind speed (m/s, km/h, mph, kn). |
| `rain_entity` |  | A `binary_sensor` (raining) or an amount in mm. |
| `illuminance_entity` |  | Brightness in lx. |
| `sunshine_entity` |  | Sunshine duration (s, min or h). |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-climate-sensor
entity: sensor.living_room_temperature
humidity_entity: sensor.living_room_humidity
```

## What it calls

None, the card only shows.

## Light and dark

![Climate sensor cards](../screenshots/climate-sensor.png#only-light)
![Climate sensor cards](../screenshots/climate-sensor-dark.png#only-dark)
