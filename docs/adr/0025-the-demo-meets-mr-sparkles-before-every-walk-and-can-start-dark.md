# 0025 - The demo meets Mr Sparkles before every walk and can start dark

Status: accepted

## Context

This changes details of ADR 0012, ADR 0021 and ADR 0024: what the demo's start screen shows after its first walk, where its later walks go, and that its lit streets are kept for good.
The rest of each still holds, and the iPhone app does not change.
After the demo's first walk, its start screen showed the demo's own map instead of Mr Sparkles in the fog, so there was no fog to clear and no one to drag.
Every walk began the same 3.0 km loop again, which lit nothing new until it was over.
The walker asked for the fog and a draggable Mr Sparkles on the demo's start screen, another route on every walk after the first, and a way, in the demo only, to put out the lit streets.

## Decision

- In the demo, the start screen before a walk always shows Mr Sparkles in the fog (ADR 0012, ADR 0024), over the demo's map too.
  The boot script in `index.html` marks the demo with the class `wl-sim`; the scene hides behind a map only without it.
  After a walk, the summary still shows the demo's map behind it, with no scene.
  While the scene covers the map, the map does not redraw (`Splash.coversMap`).
- The demo walks its loop only while nothing is lit.
  Once a street is lit, a walk starts at the loop's start in Sheridan Square and wanders from there (`nextBlock`), unlit blocks first.
  Each walk wanders with a seed of its own, so two walks from the same lit city still part ways.
  `createSimLocation` takes `dark()` to ask; the app passes "no lit piece".
- The settings sheet shows "Clear lit streets" in the demo only.
  A first tap arms it as "Tap again to clear" for 3 s; a second tap deletes the database `wanderlight-ny`, the `-ny` keys in `localStorage` and the demo walk's place in `sessionStorage`, and reloads.
  The demo then starts as on a first open: the city in fog, and the loop on the next walk.

## Consequences

- A demo visitor can play with Mr Sparkles before every walk, and every walk after the first lights streets it has not lit yet.
- The demo's map behind the start screen is no longer seen before a walk; the summary still shows what a walk lit.
- A walk after the first starts by waiting for the tile at Sheridan Square, as the wander does at every block end.
- Clearing the demo is final and needs no second screen; it never touches the iPhone app's records, which live in the database `wanderlight`.
- `src/platform/simLocation.test.ts` checks that a walk in a lit city wanders from the start instead of walking the loop.
- Nothing checks that the scene shows before every demo walk or that the clear button stays in the demo; review holds both.
