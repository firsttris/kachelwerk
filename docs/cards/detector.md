---
description: "Detector card for Home Assistant: smoke, motion, presence, water, rain, mains failure and sirens, red and pulsing on alarm."
---

# Detector

`custom:kachelwerk-detector` · for `binary_sensor`, `siren`

![Detector: detector in motion](../animations/detector.webp){ width="480" }

Smoke, motion, water and more, by device class: green when calm, blue while something happens, red and pulsing on alarm.

## Using it

- **Smoke** (also gas, carbon monoxide, heat): the smoke test button has to be held, it sounds the siren.
- **Motion** and **presence**: the time of the last change, the brightness and a detection switch.
- **Water** (moisture), **rain** (`kind: rain`), **mains failure** (device class `power`) and **sirens**.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `kind` | by the device class | `smoke`, `motion`, `presence`, `water`, `siren`, `rain` or `power`. |
| `test_entity` |  | A `button` that starts the smoke test. |
| `illuminance_entity` |  | The brightness a motion detector measures. |
| `detection_entity` |  | A switch that turns detection on and off. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-detector
entity: binary_sensor.hallway_smoke
test_entity: button.hallway_smoke_test
```

## What it calls

`button.press` for the smoke test, `homeassistant.turn_on` / `turn_off` for detection.

## Light and dark

![Detector cards](../screenshots/detector.png#only-light)
![Detector cards](../screenshots/detector-dark.png#only-dark)
