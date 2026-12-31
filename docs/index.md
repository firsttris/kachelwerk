---
title: Home Assistant cards that feel like an app
description: >-
  Kachelwerk is a set of 22 Lovelace cards for Home Assistant: shutters you drag like a window, lamps
  that cast their light into the tile, a thermostat dial, a Ferraris meter whose disc turns with your
  power. Light and dark with your theme, German and English, one file installed by HACS.
hide:
  - navigation
  - toc
---

<!-- The page to pass on: what Kachelwerk does, in pictures. The options of each card are on its own
     page; the pictures come from the demo page with bun run screenshots (development.md). -->

<div class="showcase-hero" markdown>

<p class="showcase-kicker">Lovelace cards for Home Assistant</p>

# Home Assistant cards that feel like an app.

<p class="showcase-claim">Shutters you drag like a window, lamps that cast their light into the tile,
a thermostat dial, a Ferraris meter whose disc turns with your power. 22 cards for the everyday
controls of a home, with any integration.</p>

[Install with HACS](installation.md){ .md-button .md-button--primary } [Source on GitHub](https://github.com/firsttris/kachelwerk){ .md-button }

<p class="showcase-hinweis" markdown>Light and dark with your theme, German and English, one file. [All cards at a glance](overview.md)</p>

</div>

<div class="showcase-shot showcase-shot--hero" markdown>
![Kachelwerk cards in two sections: lights, a thermostat dial, a media player, a shutter, a fan, a color light, the weather forecast, an alarm panel, who is home and a robot vacuum](screenshots/hero.png#only-light){ width="1044" height="831" }
![Kachelwerk cards in two sections: lights, a thermostat dial, a media player, a shutter, a fan, a color light, the weather forecast, an alarm panel, who is home and a robot vacuum](screenshots/hero-dark.png#only-dark){ width="1044" height="831" }
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Shutter</span>

## A window you drag

Tap anywhere in the window to set the height, or drag with the mouse; the shutter follows the pointer.
After a command it travels to its target instead of jumping back to the old position many actuators report
while they move. Venetian blinds get their slats.

[Shutter](cards/shutter.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk shutter cards: roller shutters drawn as windows at 60 % and closed, a venetian blind with its slats, an unreachable shutter greyed out; up, stop and down beside each](screenshots/shutter.png#only-light){ width="572" height="507" loading="lazy" }
![Kachelwerk shutter cards: roller shutters drawn as windows at 60 % and closed, a venetian blind with its slats, an unreachable shutter greyed out; up, stop and down beside each](screenshots/shutter-dark.png#only-dark){ width="572" height="507" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Thermostat</span>

## A dial, orange while it heats

Target and actual temperature in a dial you drag. Power, automatic or manual, comfort, eco and boost
right in it; a window contact shows "window open". Air conditioners blow their air in the mode's
color, floor heating fills its loop with warm water.

[Thermostat](cards/thermostat.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk thermostat cards: four dials with target and actual temperature, orange while heating, with boost, blue while holding comfort, grey when off](screenshots/thermostat.png#only-light){ width="572" height="734" loading="lazy" }
![Kachelwerk thermostat cards: four dials with target and actual temperature, orange while heating, with boost, blue while holding comfort, grey when off](screenshots/thermostat-dark.png#only-dark){ width="572" height="734" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Meter</span>

## The disc turns with your power

Electricity as a Ferraris meter whose disc turns faster the more flows, and backwards while you feed
in; gas as a diaphragm meter whose last roll turns while gas flows. The unit of the entity decides
which one you get.

[Meter](cards/meter.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk meter cards: an electricity meter feeding in 1,840 W with its reading and feed-in registers and the disc, and a gas meter with its rolls](screenshots/meter.png#only-light){ width="572" height="328" loading="lazy" }
![Kachelwerk meter cards: an electricity meter feeding in 1,840 W with its reading and feed-in registers and the disc, and a gas meter with its rolls](screenshots/meter-dark.png#only-dark){ width="572" height="328" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Safe controls</span>

## Nothing opens by accident

Locking is a tap, unlocking has to be held, opening the latch slid all the way. The garage door opens
only when held, the smoke test too. Wiping the wall tablet never opens the front door.

[Lock](cards/lock.md) · [Garage door](cards/garage.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk lock cards: the front door locked, with unlock by press and hold and slide to open, and an unlocked basement door with a lock button](screenshots/lock.png#only-light){ width="572" height="280" loading="lazy" }
![Kachelwerk lock cards: the front door locked, with unlock by press and hold and slide to open, and an unlocked basement door with a lock button](screenshots/lock-dark.png#only-dark){ width="572" height="280" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten" markdown>
<div markdown>
<span class="showcase-kicker">Media player</span>

## The cover behind the whole tile

What plays, with its cover blurred behind it: Sonos, Spotify, a TV, a Chromecast or an AV receiver.
Play and pause, the tracks, the volume, source and sound mode, each only where the player supports it.

[Media player](cards/media.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk media player cards: a speaker playing Spotify with its cover blurred behind it, a paused TV on HDMI 1, an AV receiver with source and sound mode, a kitchen radio that is off](screenshots/media.png#only-light){ width="572" height="555" loading="lazy" }
![Kachelwerk media player cards: a speaker playing Spotify with its cover blurred behind it, a paused TV on HDMI 1, an AV receiver with source and sound mode, a kitchen radio that is off](screenshots/media-dark.png#only-dark){ width="572" height="555" loading="lazy" }
</div>
</div>

<div class="showcase-feature showcase-feature--karten showcase-feature--flip" markdown>
<div markdown>
<span class="showcase-kicker">Robot vacuum and lawn mower</span>

## It drives its lanes

While it cleans or mows, the robot drives its lanes and leaves a clean stripe behind it; on its way
home it drives back to the station. Start, pause, dock, spot clean, locate and suction, with the
battery as a small bar.

[Robot vacuum and lawn mower](cards/robot.md)
</div>
<div class="showcase-shot" markdown>
![Kachelwerk robot cards: a robot vacuum cleaning with its suction, a docked mop robot, a lawn mower mowing and a mower with an error](screenshots/robot.png#only-light){ width="572" height="408" loading="lazy" }
![Kachelwerk robot cards: a robot vacuum cleaning with its suction, a docked mop robot, a lawn mower mowing and a mower with an error](screenshots/robot-dark.png#only-dark){ width="572" height="408" loading="lazy" }
</div>
</div>

<div class="showcase-center" markdown>

<span class="showcase-kicker">22 cards</span>

## For the everyday controls of a home

</div>

<div class="showcase-cards showcase-cards--sechs" markdown>
<div markdown>
**Light**

A pendant lamp casts its cone in the light's color; dimmer, color light or socket.
[Light](cards/light.md)
</div>
<div markdown>
**Window and detector**

Tilted or open as a picture; smoke, motion, presence, water, rain and sirens.
[Window](cards/window.md) · [Detector](cards/detector.md)
</div>
<div markdown>
**Climate and sensors**

Temperature with a humidity ring and dew point; one value large, CO₂ and particulate matter rated.
[Climate sensor](cards/climate-sensor.md) · [Sensor](cards/sensor.md)
</div>
<div markdown>
**Water and air**

Valves and irrigation, a water heater whose tank warms, a fan whose blades turn, a humidifier.
[Valve](cards/valve.md) · [Fan](cards/fan.md)
</div>
<div markdown>
**Buttons and alarm**

A keypad with short and long press; an alarm panel with arm modes and a keypad for the code.
[Buttons](cards/buttons.md) · [Alarm panel](cards/alarm.md)
</div>
<div markdown>
**Presence and weather**

Who is home, the zone and since when; the weather as a moving picture.
[Presence](cards/presence.md) · [Forecast](cards/forecast.md)
</div>
</div>

<div class="showcase-center" markdown>

## And why Kachelwerk?

<p class="showcase-claim">Home Assistant's tile cards show a percentage; Kachelwerk draws what you control.</p>

</div>

<div class="showcase-cards showcase-cards--sechs" markdown>
<div markdown>
**Any integration**

Homematic, Zigbee, Matter, Shelly, KNX: whatever gives Home Assistant the entity.
</div>
<div markdown>
**Your theme**

Colors, corners and shadows from your theme, light and dark with Home Assistant. [Look and feel](appearance.md)
</div>
<div markdown>
**Sections views**

Every card knows how wide it wants to be and rearranges itself on narrow cards.
</div>
<div markdown>
**Visual editor**

Almost every option can be set without YAML; more-info on a tap.
</div>
<div markdown>
**One file, no cloud**

`kachelwerk.js` with its font; nothing is loaded from elsewhere.
</div>
<div markdown>
**Open source**

AGPL-3.0, from the tiles of [ccu-addon-mui](https://github.com/firsttris/ccu-addon-mui). [Development](development.md)
</div>
</div>

<div class="showcase-hero" markdown>

## Your dashboard. <span class="showcase-akzent">Like an app.</span>

<p class="showcase-claim">Add this repository to HACS as a custom repository of the type Dashboard,
download Kachelwerk and reload the page. Then add a card:</p>

```yaml
type: custom:kachelwerk-light
entity: light.dining_table
```

[Install](installation.md){ .md-button .md-button--primary } [Source on GitHub](https://github.com/firsttris/kachelwerk){ .md-button }

</div>
