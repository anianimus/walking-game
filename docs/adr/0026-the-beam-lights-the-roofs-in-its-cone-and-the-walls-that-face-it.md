# 0026 - The beam lights the roofs in its cone and the walls that face it

Status: accepted

## Context

This changes one part of ADR 0020, the empty B channel of the fog's mask, and one part of ADR 0006, walls that darken both lantern channels; it keeps the rest of both.
Walls stop the beam, so in a street the beam was only as wide as the street, and the houses on both sides read as if they sat on top of the light.
The walker saw a thin strip, not the width of the flashlight the settings sheet sets (ADR 0022).
The walker asked for the map, the houses and the flashlight to work together: the houses should give back some of the light and not eat it.
From prototypes on the demo walk, the walker picked lit roofs over a drawn outline of the cone and over one even wash over everything, then picked lit roofs with the walls that face the beam catching its light, and no outline.

## Decision

- The lamp pass writes the cone into B and A of the mask (`LAMP_FS` in `src/map/fog/shaders.ts`), and the wall shadows darken only A (`src/map/fog/shadows.ts`).
  B is the cone as if no wall stood in it; A is the light that reaches the ground, as before.
- Roofs in the cone catch a soft share of it: `ROOF_LIGHT` in `shaders.ts` adds the beam colour times B, at 0.3 on lit houses (`HOUSE_FS`) and 0.42 on seen houses (`MOON_FILL_FS` in `src/map/fog/seenLayer.ts`).
  Seen roofs cover the composite and lit ones sit under it, so the 0.12 below reaches lit roofs from the composite and seen roofs carry it themselves.
- A roof edge where the ground just outside it gets the beam (A) and the roof does not catches a bright rim, 0.8 of the beam colour, 5 px wide: the wall there faces the light.
  `ROOF_LIGHT` finds it from twelve reads of the mask on a 5 px ring, only on roofs in the cone.
- Ground in the cone that walls shade, a yard or a gap between houses, gets 0.12 of the beam colour (B minus A, `COMP_FS`), so the cone's whole width shows.
- The beam on the street keeps its strength, its crisp edge and its bright border from ADR 0020, and nothing draws an outline of the cone.
- The glow on seen walls that face the light reads A only (`MOON_EDGE_FS`), so a back wall stays dark.

## Consequences

- The walker sees the beam's full width and reach across the houses, while the street it falls on stays the brightest part.
- Front walls light up as the walker turns, so the houses read as standing in the light, not on top of it.
- The mask's B channel is in use again: a new kind of light needs another place.
- What lights a street and what the seen memory keeps do not change (ADR 0004, ADR 0022).
- The mask passes do the same work and the mask memo still holds (ADR 0008); roofs in the cone read the mask thirteen times a pixel, roofs out of it once.
- The start screen's fog scene keeps its beam as ADR 0024 draws it: its houses are a picture.
- `src/map/fog/shadows.test.ts` checks that the shadows darken only A; nothing checks the look itself.
