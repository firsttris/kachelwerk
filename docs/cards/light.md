---
description: "Light card for Home Assistant: a pendant lamp casting its cone, as switch, dimmer, color light or socket, with options and YAML."
---

# Light

`custom:kachelwerk-light` · for `light`, `switch`, `input_boolean`

![Light: light in motion](../animations/light.webp){ width="480" }

![Light: dimmer in motion](../animations/dimmer.webp){ width="480" }

![Light: color light in motion](../animations/color-light.webp){ width="480" }

A pendant lamp in the light's color, as bright as it is dimmed. Which tile an entity gets follows what it can do.

## Using it

| Tile | For | Width in a section |
| --- | --- | --- |
| Light | on/off lights | a third |
| Dimmer | lights with brightness; adds a brightness bar | half |
| Color light | hue or color temperature; brightness, hue bar, quick colors and whites | whole |
| Socket | switches whose name doesn't sound like a light | a third |

- Tap the tile to toggle, hold it for more-info.
- A switch at the wall swings the lamp and shows "at the device" (the color light only swings).

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `tile` | by the entity | `light`, `socket`, `dimmer` or `color`, to choose the tile yourself. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-light
entity: switch.coffee_machine
tile: socket
```

## What it calls

`light.toggle` / `homeassistant.toggle`, `light.turn_on` with `brightness_pct`, `hs_color` or `color_temp_kelvin`, `light.turn_off`.

## Light and dark

![Light cards](../screenshots/light.png#only-light)
![Light cards](../screenshots/light-dark.png#only-dark)
