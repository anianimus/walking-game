# 0019 - The city is a moon lantern night

Status: accepted

## Context

This supersedes ADR 0017, which brought back the dark city in fog with gold streets, warm lamplight and amber controls.
It also changes the type of ADR 0012: Nunito and Instrument Serif become the stand-ins.
With Mr Sparkles now a ghost light of flat moonlight (ADR 0018), the gold and amber of the dark city no longer matched him.
The walker picked the Moon lantern look from a round of night prototypes: an ink-blue city, every walked street in one of four soft moon tints, and a milky lilac flashlight that walls stop.
The walker asked for the whole app to follow it: the map, the start screen, the walk readout and the summary.
A walker who stands still still costs almost nothing (ADR 0008), and only real walking lights a street (ADR 0004).

## Decision

- The map is ink blue: the basemap, fog, mist, seen moonlight and seen houses in `nightTheme` (`src/theme.ts`) move from blue-grey and gold to `#15152e` night, `#0c0c1d` fog and lilac.
- Every walked street keeps one of four moon tints, `theme.fog.hues`: lilac `#d6d0ff`, periwinkle `#b2bcfa`, rose `#f2c6d8` and mint `#bce2e4`.
  `hueOf` in `src/map/fog/geometry.ts` picks the tint from the street's name, or its way id when it has none, so a street has one tint along its whole length and on every walk.
- Each lit segment carries its tint as a tenth float.
  After the fog's composite, a thread pass (`THREAD_VS`, `THREAD_FS`) draws a wide faint glow and a narrow one in the tint and a fine pale core along every lit street; it follows the unlock wave.
  It replaces the composite's gold centre line.
- A lit house is dusk blue `#29284d` a tenth of the way to its tint, with windows most of the way from its tint to `#faf7ff`; the house shader takes the tint from the house's seed, as `hueOf` does from its id.
- A walked street's name is written in its tint, most of the way to white, through the `h` property `nameLines` adds (`src/map/names.ts`, `src/map/style.ts`).
- The flashlight is milky lilac: a 25 m pool around you and a 110 m beam with a half-angle of 27°, both brighter than the old lamplight, still stopped by walls (ADR 0006).
- The screens in `index.html`:
  - Didot in italic for his name, the summary's number and street names, and Avenir Next for the rest, both on every Apple device; elsewhere the shipped Instrument Serif and Nunito stand in.
  - The start screen shows his name, "A ghost light who walks you home." and his own words, with Start as a lantern of solid moonlight.
  - The walk readout is a card with time, distance and steps, each with its label, and a rose End.
  - The summary closes with "Sleep well. The moon keeps them now."
- The iPhone shell, its launch screen and `theme-color` use the night `#15152e`.
- `public/welcome.jpg` is a new capture of the demo walk in this look.
- The app icons show him on a night street, the stretch he walked a lilac thread behind him and his beam on the street ahead.
  `scripts/make-icons.mjs` draws them all from one set of shapes: the bookmark SVG, the home-screen PNG and the iPhone app icon.

## Consequences

- Walked streets read apart from each other, and the map, Mr Sparkles and the screens share one palette.
- The thread pass draws every lit segment a second time each frame it draws; that is one instanced draw call, the same count as the mask pass.
- The palette lives twice: in `src/theme.ts` for the map and as CSS custom properties in `index.html`, which must paint before any script; a change to one needs the same change in the other.
- `hueOf` must stay in step with the house shader's `floor(seed) % 4`, and `nameLines` with the thread: the same street name gives the same tint.
- The README pictures still show the gold look until they are captured again.
- The icons copy his outline from `ghost.ts` by hand: a change to his shape needs `node scripts/make-icons.mjs` run again with it.
- `npm run typecheck` and `npm test` check the code; `src/map/names.test.ts` checks the tint a name line carries; nothing checks the look itself.
