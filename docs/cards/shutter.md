---
description: "Shutter card for Home Assistant covers: a window you drag to set the height, slats for venetian blinds, options and YAML."
---

# Shutter

`custom:kachelwerk-shutter` · for `cover`

![Shutter: shutter in motion](../animations/shutter.webp){ width="480" }

Roller shutters, venetian blinds and awnings. The window is the slider: set the height right in it.

## Using it

- Click or drag in the window with a mouse or pen; on touch, tap (a swipe scrolls the page). The position is sent when you let go.
- Up, stop and down buttons beside the window.
- After a command the shutter travels to its target instead of jumping back to the old position many actuators report while they move. Set `travel_time` to your shutter's real travel time.
- Venetian blinds (covers with a tilt position) get a slats control under the name.
- Covers without positions open on a tap in the upper half and close on one in the lower half.
- On a focused window the arrow keys move in 5 % steps, Home opens and End closes fully.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `travel_time` | `20` | Seconds from fully closed to fully open, for the travel shown while the shutter moves. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-shutter
entity: cover.living_room
name: Living room
travel_time: 25
```

## What it calls

`cover.set_cover_position`, `cover.stop_cover`, `cover.set_cover_tilt_position`; `cover.open_cover` / `cover.close_cover` for covers without positions.

## Light and dark

![Shutter cards](../screenshots/shutter.png#only-light)
![Shutter cards](../screenshots/shutter-dark.png#only-dark)
