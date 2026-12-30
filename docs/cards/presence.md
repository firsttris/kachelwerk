---
description: "Presence card for Home Assistant persons and device trackers: who is home, in which zone and since when."
---

# Presence

`custom:kachelwerk-presence` · for `person`, `device_tracker`

![Presence: people coming and going](../animations/presence.webp){ width="480" }

Who is home: each person with picture or initials, where they are and for how long.

## Using it

- `home` is shown as Home, `not_home` as Away, any other state as the zone's name.
- The time is since the last change (`last_changed`): "for 25 min", "for 4 hr", "for 2 days".
- Set pictures (`entity_picture`) under **Settings → People**.
- A tap on a person opens the dialog with map and history.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The first person. |
| `entities` |  | More people: entity ids, or `entity` and `name` each. |
| `name` | Presence | The title of the tile. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

The visual editor sets all options except the `name` of a person in `entities`: that is YAML only. The first person can't be renamed.

```yaml
type: custom:kachelwerk-presence
name: Family
entity: person.anna
entities:
  - person.ben
  - entity: device_tracker.grandpas_phone
    name: Grandpa
```

## What it calls

Nothing: it only shows where people are.

## Light and dark

![Presence cards](../screenshots/presence.png#only-light)
![Presence cards](../screenshots/presence-dark.png#only-dark)
