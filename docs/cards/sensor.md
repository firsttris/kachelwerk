---
description: "Sensor card for Home Assistant: one value large, with CO₂, particulate matter and soil moisture rated for you."
---

# Sensor

`custom:kachelwerk-sensor` · for `sensor`, `number`, `input_number`

![Sensor: sensor in motion](../animations/sensor.webp){ width="480" }

One value large with its unit, rated where a rating means something.

## Using it

| Value | Rating |
| --- | --- |
| CO₂ (German Environment Agency, indoor air) | below 1000 ppm good, up to 2000 ppm ventilate, above bad |
| Particulate matter PM2.5 | European Air Quality Index |
| Soil moisture | dry, moist or wet |
| Anything else | value and unit only |

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `kind` | by the device class | `co2`, `pm25`, `soil`, `illuminance` or `plain`. |
| `pm10_entity` |  | PM10 below the value. |
| `temperature_entity` |  | Temperature below the value, in the sensor's unit. |
| `humidity_entity` |  | Humidity below the value. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-sensor
entity: sensor.office_co2
```

## What it calls

None, the card only shows.

## Light and dark

![Sensor cards](../screenshots/sensor.png#only-light)
![Sensor cards](../screenshots/sensor-dark.png#only-dark)
