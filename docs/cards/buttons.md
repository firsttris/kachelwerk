---
description: "Buttons card for Home Assistant: a keypad for buttons, scripts, scenes and automations with short and long press."
---

# Buttons

`custom:kachelwerk-buttons` · for `button`, `input_button`, `script`, `scene`, `automation`, `event`

![Buttons: buttons in motion](../animations/buttons.webp){ width="480" }

Several keys in one tile, like a wall switch or remote: tap for a short press, hold for a long one.

## Using it

- Buttons are pressed, scripts and scenes run, automations are triggered.
- A key in `entities` with `hold` runs that entity on a long press.
- An `event` entity lights its key up when it is pressed at the device.
- The title is what all key names share ("Hallway switch" for "Hallway switch up" and "… down"), or `name`.
- The first key (`entity`) has neither its own name nor `hold`.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | The tile's title. |
| `entities` |  | More keys: entity ids, or `entity`, `name` and `hold` each. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

The visual editor sets all options except a key's `name` and `hold`: those are YAML only.

```yaml
type: custom:kachelwerk-buttons
entity: script.good_night
entities:
  - entity: script.good_morning
    hold: script.all_off
  - scene.movie_night
```

## What it calls

`button.press`, `input_button.press`, `script.turn_on`, `scene.turn_on`, `automation.trigger`.

## Light and dark

![Buttons cards](../screenshots/buttons.png#only-light)
![Buttons cards](../screenshots/buttons-dark.png#only-dark)
