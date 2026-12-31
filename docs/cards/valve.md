---
description: "Valve card for Home Assistant: valves, irrigation switches and window drives with open, close and stop."
---

# Valve

`custom:kachelwerk-valve` · for `valve`, `switch`, `input_boolean`, `cover`

![Valve: valve in motion](../animations/valve.webp){ width="480" }

Valves, irrigation and window drives: a status line and buttons.

## Using it

| Entity | Use | Buttons |
| --- | --- | --- |
| `valve` | valve | open, close; stop where it can stop |
| `switch`, `input_boolean` | irrigation | open, close |
| `cover` | window drive, e.g. a skylight, with its position | open, close, stop |

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-valve
entity: valve.main_water
```

## What it calls

`valve.open_valve`, `valve.close_valve`, `valve.stop_valve`; `homeassistant.turn_on` / `turn_off`; `cover.open_cover`, `cover.close_cover`, `cover.stop_cover`.

## Light and dark

![Valve cards](../screenshots/valve.png#only-light)
![Valve cards](../screenshots/valve-dark.png#only-dark)
