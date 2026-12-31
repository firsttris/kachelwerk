---
description: "Weather forecast card for Home Assistant: the weather as a moving picture with the coming days or hours."
---

# Forecast

`custom:kachelwerk-forecast` · for `weather`

![Forecast: the weather changing](../animations/forecast.webp){ width="480" }

The weather now as a moving picture, with temperature, today's high, low and chance of rain, and the coming days or hours.

## Using it

- Where the entity offers days, hours and day and night (`twice_daily`), a switch changes between them.
- The strip shows up to ten days, a day of hours or a week of days and nights; scroll sideways for more.
- Each entry shows the chance of precipitation from 10 %, or the amount where there is no chance.
- Today's high, low and rain chance need a daily forecast.
- At night (`sun.sun` below the horizon) the moon replaces the sun.
- A tap on the name opens the weather entity's dialog.
- For a weather station's current values (humidity, dew point, wind, rain) use the [climate sensor](climate-sensor.md).

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `forecast_type` | first offered | `daily`, `hourly` or `twice_daily`: what the strip shows first. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-forecast
entity: weather.home
forecast_type: hourly
```

## What it calls

Nothing: it subscribes to the forecast (`weather/subscribe_forecast`), as Home Assistant's weather card does, and shows it.

## Light and dark

![Forecast cards](../screenshots/forecast.png#only-light)
![Forecast cards](../screenshots/forecast-dark.png#only-dark)
