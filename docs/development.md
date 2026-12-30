---
description: "Build and test Kachelwerk with Bun: commands, how a card is put together, the demo page, screenshots, animations and releases."
---

# Development

```sh
bun install
bun run dev            # the demo page with example entities (demo/), http://localhost:4210
bun run test           # unit tests (vitest)
bun run test:e2e       # the cards clicked through in a browser (Playwright)
bun run build          # dist/kachelwerk.js
bun run screenshots    # docs/screenshots, light and dark
bun run animations     # docs/animations, the moving pictures (needs ffmpeg)
```

## How a card is built

- `src/cards/<card>/<Tile>.tsx`: the tile as in ccu-addon-mui's `src/controls/`, with neutral props (values and
  callbacks) instead of a CCU channel. Ported with as few changes as possible, so fixes move both ways.
- `src/cards/<card>/<domain>Model.ts`: pure functions from a Home Assistant entity to the tile's props,
  and from the tile's actions to a service call, with unit tests beside them.
- `src/cards/<card>/<Tile>Card.tsx`: the Home Assistant side: reads `hass.states`, calls services, opens
  more-info.
- `src/main.ts` registers it with `defineCard`: the custom element, the card picker, the visual editor.

## Stack

Preact with `preact/compat` (ccu-addon-mui's React code at a fraction of the size), Tailwind 4 in each card's shadow
root (`src/ha/styles.ts` puts Tailwind's `@property` rules and the font on the document), Lucide icons,
one file built by Vite.

## The demo page

`demo/` renders every card with a fake `hass` whose services change the entities as Home Assistant
would. URL parameters: `only=light,thermostat`, `ids=cover.kueche,…`, `theme=light|dark`, `lang=en`,
`width=540` (a narrow section), `sections=a,b;c,d` (sections side by side, as for the README's picture).

## Screenshots and animations

`tests/screenshots.spec.ts` takes a still of every card, light and dark; the **Update screenshots**
workflow takes them anew after every change on main. `tests/animations.spec.ts` plays a short scene (`tests/scenes.ts`)
per card (state changes as Home Assistant reports them, taps on buttons), records it with Chrome's
screencast and joins the frames with ffmpeg into an animated WebP, as ccu-addon-mui's tile pictures.
They change on every run, so **Update animations** runs by hand only;
`ANIMATIONS=shutter,light bun run animations` takes some of them.
`tests/heights.spec.ts` (part of `bun run test:e2e`) plays the same scenes and fails when a tile
changes its height on the way, so a dashboard doesn't jump.

## Releases

**Actions → Bump version** raises the version in `package.json`, tags it and starts the release, which
attaches `kachelwerk.js` to the GitHub release that HACS installs.
