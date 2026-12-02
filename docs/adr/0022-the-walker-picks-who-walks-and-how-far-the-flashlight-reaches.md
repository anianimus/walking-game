# 0022 - The walker picks who walks and how far the flashlight reaches

Status: accepted

## Context

This adds to ADR 0018, which made Mr Sparkles the ghost light, and to ADR 0020, which fixed the flashlight at a 110 m reach and a half-angle of 27°.
The walker asked for a settings screen with two settings: the character who walks, and the width and depth of the flashlight.
From prototypes on the demo walk, the walker picked a sheet that opens from the start screen, with the characters as cards that leave room for more, and a flashlight set by dragging the corner of its beam.
Of three pairs of new characters, the pick was the night animals: a moon moth and a lantern snail.
The walker chose that the flashlight changes only what is seen, the beam, the fog under it and the seen houses, and never what lights a street (ADR 0004, ADR 0005).
The walker chose a range near today's beam, so the frame cost stays close to today (ADR 0008).
The start screen must show the chosen character before any script loads (ADR 0007), and nothing leaves the phone (ADR 0001).

## Decision

- A round moon button at the top right of the start screen opens the settings sheet, "Your walk".
  Its markup and CSS are in `index.html`; `src/ui/settings.ts` draws it and wires it once the app is up.
- Three walkers, each in `WALKERS` in `src/ui/ghost.ts`, drawn by `drawWalker` with the same moments as the ghost (ADR 0018):
  - the ghost light, as before;
  - the moon moth: a round body of moonlight `#e6e2ff` with two wings of light that flutter where the ghost's hem sways, and two feelers;
  - the lantern snail: a mint `#d6f0f1` body under a shell of light `#f2fbfb` with a `#9ccfd2` spiral, his eyes on his head; he barely floats and does not lean.
  Each has his own face position, light and shadow; the moments, faces and timings are shared.
- The flashlight has two settings:
  - reach, the beam's length, `theme.fog.coneM`: 70 to 150 m in steps of 5 m;
  - width, its half-angle, `theme.fog.coneHalfDeg`: 15° to 40°, shown on screen as the whole width, 30° to 80°.
  Full strength runs to 4° inside the edge (`coneInnerDeg`), and the seen memory remembers houses to 80% of the reach (`seen.beamM`), as the 23° and 88 m of today's 27° and 110 m.
  The defaults stay 110 m and 27°.
  The pool the seen memory paints around you (`lanternM`, `seen.aroundM`) does not change.
- `applySettings` writes the values into `nightTheme` in place, so the fog, the shadows, the sight and the seen memory read them at once.
  `OccluderCache` takes its radius from the theme on each call, and gathers the walls again when the reach changes.
- Nothing about lighting changes: what lights a street, a piece, a block or a house stays as ADR 0004 and ADR 0005 say.
- The settings are one boot value, `wl-settings` in `localStorage`: `{ walker, reachM, halfDeg }`, shared by the demo and real walks.
  `parseSettings` checks it and falls back to the defaults for anything it does not know.
  The boot script in `index.html` reads the walker and sets `wl-w-ghost`, `wl-w-moth` or `wl-w-snail` on `<html>` before the first paint; the start screen holds all three as inline SVG and CSS shows the one that class names.

## Consequences

- The walker meets their own character on the first screen and on the map, and can trade a long narrow beam for a short wide one.
- A 150 m reach gathers walls within 180 m instead of 140 m, about 1.7 times as many: the shadow pass and the sight sweep do more work while the walker moves.
  Standing still still costs almost nothing, as the masks are kept while unchanged (ADR 0008).
- A wider beam sees more houses on every walk, but lights no more streets.
- The start screen repeats each walker's walking pose by hand: a change in `ghost.ts` needs the same change in `index.html`.
- The app icons and the start screen's words still show the ghost light.
- `src/ui/settings.test.ts` checks the parsing, the limits and that the defaults give today's beam; `src/ui/ghost.test.ts` checks each walker's faces.
  Nothing checks the look itself, or that the start screen matches the map.
