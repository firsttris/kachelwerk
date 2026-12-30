---
description: "Robot card for Home Assistant vacuums and lawn mowers: start, pause, dock, suction and battery while the robot drives its lanes."
---

# Robot vacuum and lawn mower

`custom:kachelwerk-robot` · for `vacuum`, `lawn_mower`

![Robot vacuum and lawn mower in motion](../animations/robot.webp){ width="480" }

A robot vacuum or a mower that drives its lanes while it works and back to its station afterwards.

## Using it

- The big button starts (`vacuum.start`, `lawn_mower.start_mowing`), pauses and resumes. A robot that can't pause gets Stop instead.
- **Dock** sends it home (`vacuum.return_to_base`, `lawn_mower.dock`).
- Vacuums also get **Spot clean** (`vacuum.clean_spot`), **Locate** (`vacuum.locate`, it beeps) and **Suction** (`fan_speed_list`).
- A button only appears where the robot supports it (`VacuumEntityFeature`, `LawnMowerEntityFeature`).
- For the battery bar give the robot's battery sensor in `battery_entity`. Current Home Assistant no longer reports `battery_level` for vacuums (never for mowers); an older vacuum's `battery_level` is used without a sensor.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The `vacuum` or `lawn_mower` entity. |
| `name` |  | Shown instead of the entity's name. |
| `battery_entity` |  | A battery sensor (percent) for the bar. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-robot
entity: vacuum.robot_vacuum
battery_entity: sensor.robot_vacuum_battery
```

## What it calls

`vacuum.start`, `vacuum.pause`, `vacuum.stop`, `vacuum.return_to_base`, `vacuum.clean_spot`,
`vacuum.locate`, `vacuum.set_fan_speed`; `lawn_mower.start_mowing`, `lawn_mower.pause`,
`lawn_mower.stop`, `lawn_mower.dock`.

## Light and dark

![Robot cards](../screenshots/robot.png#only-light)
![Robot cards](../screenshots/robot-dark.png#only-dark)
