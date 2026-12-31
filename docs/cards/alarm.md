---
description: "Alarm panel card for Home Assistant: a shield in the color of its state, arm modes and a keypad for the code."
---

# Alarm panel

`custom:kachelwerk-alarm` · for `alarm_control_panel`

![Alarm panel: arming, armed, pending, triggered](../animations/alarm.webp){ width="480" }

A shield in the color of its state: green disarmed, blue armed, amber arming, pending or disarming, red when triggered.

## Using it

- The segments are disarm and the arm modes the entity supports (`supported_features`: arm home 1, away 2, night 4, custom bypass 16, vacation 32).
- With a `code_format`, disarming asks for the code, and arming too while `code_arm_required` is true (Home Assistant's default). Without one a tap is enough.
- `code_format: number` gets a number pad (up to 12 digits), `text` a password field. The code is shown as dots, never logged and forgotten once the pad closes.
- While `pending` or `triggered` the pad to disarm is open right away.
- The siren button (`supported_features` trigger 8) sets the alarm off; it has to be held.
- `changed_by` is shown under the state where the integration reports it.
- A tap on the name opens more-info.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-alarm
entity: alarm_control_panel.home
```

## What it calls

`alarm_control_panel.alarm_disarm`, `alarm_arm_home`, `alarm_arm_away`, `alarm_arm_night`,
`alarm_arm_vacation`, `alarm_arm_custom_bypass` and `alarm_trigger`, each with `code` when one was typed (`alarm_trigger` never).

## Light and dark

![Alarm panel cards](../screenshots/alarm.png#only-light)
![Alarm panel cards](../screenshots/alarm-dark.png#only-dark)
