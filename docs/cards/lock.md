---
description: "Lock card for Home Assistant: tap to lock, hold to unlock, slide to open, so a stray tap on the wall tablet never opens the door."
---

# Lock

`custom:kachelwerk-lock` · for `lock`

![Lock: lock in motion](../animations/lock.webp){ width="480" }

A door with its bolt: green when locked, amber when unlocked.

## Using it

| To | Do |
| --- | --- |
| Lock | tap |
| Unlock | **hold** |
| Open the latch (locks with the open feature) | **slide** all the way, so wiping the wall tablet never opens the door |

- A jammed lock shows a fault.
- The card sends no code: a lock that requires one needs a default code in Home Assistant.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-lock
entity: lock.front_door
```

## What it calls

`lock.lock`, `lock.unlock`, `lock.open`.

## Light and dark

![Lock cards](../screenshots/lock.png#only-light)
![Lock cards](../screenshots/lock-dark.png#only-dark)
