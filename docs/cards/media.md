---
description: "Media player card for Home Assistant: the cover blurred behind the tile, play and pause, tracks, volume, source and sound mode."
---

# Media player

`custom:kachelwerk-media` · for `media_player`

![Media player: a speaker and a TV in motion](../animations/media.webp){ width="480" }

What plays on Sonos, Spotify, a TV, a Chromecast or an AV receiver, with its cover, playback controls and volume.

## Using it

| Control | Does |
| --- | --- |
| Middle button | pause (`media_pause`, or `media_stop` where it can't pause) and play (`media_play`) |
| Previous, next | where supported (`PREVIOUS_TRACK`, `NEXT_TRACK`) |
| Volume bar | drag or tap (`volume_set`), arrow keys step 5 %; step-only players (`VOLUME_STEP` without `VOLUME_SET`) get − and + (`volume_up`, `volume_down`) |
| Speaker | mute and unmute (`volume_mute`) |
| Source, sound mode | where supported and listed (`source_list`, `sound_mode_list`) |
| Power | `turn_on`, `turn_off`, each where supported |
| Name | more-info: shuffle, repeat, seeking, browsing |

Off or in standby, the tile shows only name and power button. A cover (`entity_picture`) that doesn't load is left out.

## Options

| Option | Default | |
| --- | --- | --- |
| `entity` | required | The entity the card shows. |
| `name` |  | Shown instead of the entity's name. |
| `effects` | `subtle` | Glow and motion: `off`, `subtle` or `strong`. See [Look and feel](../appearance.md#effects). |

All options can be set in the visual editor too.

```yaml
type: custom:kachelwerk-media
entity: media_player.living_room
```

## What it calls

`media_player.media_play`, `media_player.media_pause`, `media_player.media_stop`,
`media_player.media_previous_track`, `media_player.media_next_track`, `media_player.volume_set`,
`media_player.volume_up`, `media_player.volume_down`, `media_player.volume_mute`,
`media_player.select_source`, `media_player.select_sound_mode`, `media_player.turn_on`,
`media_player.turn_off`.

## Light and dark

![Media player cards](../screenshots/media.png#only-light)
![Media player cards](../screenshots/media-dark.png#only-dark)
