# 0021 - The demo walks the West Village and never stops

Status: accepted

## Context

This changes details of earlier records: the demo city of ADR 0010 and ADR 0014, the picture of the demo city on the start screen (ADR 0012), and the route and records of the browser's demo walk (ADR 0013).
The rest of each still holds.
The demo walked a 4.2 km loop through the Jordaan in Amsterdam and then stood still at its end, so a visitor who left the demo open saw nothing new after about fifty minutes, or five at `?sim=fast`.
The owner's call: the demo moves to New York, and the demo walk never stops.
Walking the same loop again would light nothing new after the first lap, so the walk goes on into streets it has not lit yet.

## Decision

- The demo city is New York.
  Every place in code, tests, comments, docs and examples comes from the demo walk in `src/platform/simRoute.ts`, or is made up inside New York.
- The demo walk starts with a 3.0 km loop through the West Village from Sheridan Square: Christopher Street, Greenwich Street, Perry Street, West 4th Street, Bank Street, Bleecker Street, Hudson Street, Jane Street, Grove Street, Bedford Street, Commerce Street, Barrow Street and Seventh Avenue South.
  The loop follows the street lines of the app's own OpenFreeMap z14 tiles, decoded by `parseTile` and routed between named crossings, so every point lies on a street the app loads.
- After the loop, the demo walk wanders (`nextBlock` in `src/platform/simLocation.ts`).
  At the end of each block it takes a block of the loaded street graph that starts within 4 m.
  It takes an unlit block when there is one, never turns back unless the street ends, and chooses among the rest with its seeded random numbers.
  When no tile around it has loaded yet, it stands still until one has.
- The block it walks is kept in `sessionStorage` with its place on the route, so a reload walks on along it.
- The demo's records start again for New York: the database `wanderlight-ny`, the `-ny` keys in `localStorage` and the `wanderlight-ny` key in `sessionStorage`.
- The fine print under Start reads "A walk through New York, no location needed.", and `public/welcome.jpg` is a capture of the app's own map in the West Village.
- The iPhone app does not change.

## Consequences

- A demo left open keeps lighting new streets, at any speed, for as long as the tab stays open.
- The demo's lit streets from Amsterdam stay in each browser's storage, under `wanderlight-sim` and the `-sim` keys, and are no longer shown; nothing moves them.
- Where the walk wanders depends on which tiles have loaded and on what is lit, so it is not the same in every browser after the first loop.
- The wander turns only at block ends: a street that meets the middle of a block, with no end of its own there, is passed by.
- `src/platform/simLocation.test.ts` checks that the walk keeps moving past the end of the loop, takes an unlit block first and turns back only at a dead end.
- Nothing checks that tests and docs name only New York; review holds that.
