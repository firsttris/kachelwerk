---
description: "How the Kachelwerk cards take colors from your Home Assistant theme, how to set glow and motion, and how wide each card is in a sections view."
---

# Look and feel

## Theme

The cards take their colors from your Home Assistant theme:

| Theme variable | Used for |
| --- | --- |
| `--ha-card-background`, `--card-background-color` | the tile |
| `--primary-text-color`, `--secondary-text-color` | names and states |
| `--divider-color` | borders |
| `--primary-color` | switches, focus |
| `--ha-card-border-radius`, `--ha-card-border-width`, `--ha-card-box-shadow` | corners, border and shadow |

Dark mode follows Home Assistant, not only the browser. The font, [Geist](https://vercel.com/font), is built
into `kachelwerk.js` (latin with umlauts); characters it lacks come from your theme's font.

## Effects

Set glow and motion per card:

```yaml
effects: subtle   # off, subtle (default) or strong
```

`off` suits an old wall tablet, `strong` a big screen. With "reduce motion" set in the operating system,
nothing moves.

## Width

In a sections view every card brings its own width:

| Card | Columns (of 12) |
| --- | --- |
| Light on/off, socket | 4 |
| Color light | 12 |
| All others | 6 |

Change it under **Layout** in the card editor, down to 6 columns (4 for light on/off and socket). On narrow
cards the tiles rearrange.
