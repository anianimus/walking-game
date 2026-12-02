# 0020 - The flashlight has a crisp edge and the map names no shops

Status: accepted

## Context

This changes two parts of the map look and keeps the rest of ADR 0019 and ADR 0006.
On a walk through seen streets, the milky lilac flashlight of ADR 0019 was almost invisible: its soft pool and beam added little light over a city the seen memory already moonlit.
The seen shops, cafés and pharmacies each had a dot and a name over the fog, which crowded the map around the walked streets.
The walker asked for the place names to go and for more contrast between the flashlight and the city.
From prototypes on the demo walk, the walker picked a sharp-edged flashlight over a plain brighter beam and over a spotlight that darkens the city around it, and picked no landmark mark at all over a dot without a name.
Neighbourhood and city names stay.

## Decision

- The map draws no landmark: the `seen-places` layer, its source and the landmark dot are gone from `src/map/style.ts` and `src/map/mapView.ts`, with the `landmark` colours in `nightTheme` (`src/theme.ts`).
- The seen memory still finds and stores the landmarks you see (`SeenMemory`, the `places` store), for the place-in-sight moment ADR 0018 leaves for later; nothing shows them.
- The flashlight keeps its milky colour, its 25 m pool and its 110 m beam with a half-angle of 27° (ADR 0019), and gets a crisp edge (`LAMP_FS`, `COMP_FS` in `src/map/fog/shaders.ts`):
  - the pool is at full strength to 72% of its radius, the beam to 70% of its reach, then each fades out in a short edge;
  - the beam is at full strength to 23° from its axis, up from 14° (`theme.fog.coneInnerDeg`);
  - the beam is whiter, `#e8e5ff`, and the pool and beam add about half again as much light, and clear the fog under the beam almost fully;
  - a thin bright border runs where the light ends.
- `coneInnerDeg` also shapes the seen memory, so the beam now remembers houses at its full 88 m reach to 23° from its axis, as wide as it now draws.

## Consequences

- The flashlight reads as a clear shape in front of the walker, also in streets that are already seen.
- The map shows fewer labels: street names, district names and nothing for shops.
- A slightly wider band ahead becomes seen at full reach on every walk.
- The change sets constants in passes that already run every frame, so it adds no work (ADR 0008).
- The seen memory still spends a little work per look on landmarks that nothing shows, until the place-in-sight moment uses them or a later decision drops them.
- `npm run typecheck` checks that no code still asks for the removed layer, source or colours; `src/core/seenMemory.test.ts` checks the seen cone; nothing checks the look itself.
