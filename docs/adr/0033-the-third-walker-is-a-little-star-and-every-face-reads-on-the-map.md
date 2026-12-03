# 0033 - The third walker is a little star, and every face reads on the map

Status: accepted

## Context

This changes part of ADR 0022: its lantern snail gives way to a little star; the ghost light, the moon moth and the flashlight stay as it says.
On the map a walker's 64-unit box is 58 CSS px (`BOX` in `src/map/puckLayer.ts`), so a unit is less than a pixel.
The walker found the moth and the snail too detailed for that size: the moth's legs took space, and the faces that show how they feel were too small to read.
The walker asked for bigger bodies, so the faces read, and kept the cuteness.
From prototypes on the demo walk, the moth's pick was a big round body with two wings and feathered feelers.
No snail held up: without its spiral the shell looked apart from the body, with it the details were too fine, and the walker wanted the ghost's colour.
The walker asked to rethink the third character, and from a little star, a moon cat and a paper lantern picked the little star.

## Decision

- Three walkers in `WALKERS` in `src/ui/ghost.ts`, all in the ghost's moonlight `#e6e2ff`:
  - the ghost light, as before;
  - the moon moth: a round body 28 units wide that hovers with no legs, an upper and a lower wing of light that flutter, and two feelers that each end in a soft leaf;
  - the little star: a puffy five-point star with rounded tips, his face in the middle, and a soft comet glow behind him that fades out and sways where the ghost's hem sways.
- A walker may scale the shared face about the middle of his eyes (`face` in `WALKERS`): the moth's is 1.3 times the ghost's, the star's 1.35.
  The marks, the moments and the timings stay shared (ADR 0018).
- The walker ID is `star`.
  A stored `snail` in `wl-settings` is unknown, so `parseSettings` and the boot script in `index.html` give the ghost.
- No walker has colours of his own any more, so `WalkerInk` and the shell and spiral colours are gone.
- The start screen repeats the star's walking pose as inline SVG, with his tail as a gradient that sways by CSS, as the moth's wings do.

## Consequences

- On the map the faces are about a third larger, and the shapes have few, large parts.
- The three walkers read as one family in one colour, told apart by their shapes.
- A walker who picked the snail walks as the ghost until they pick again.
- The star's top is about where the ghost's head is, so his bubble keeps `TOP_U` in `src/map/puckLayer.ts`.
- The start screen still repeats each walker's pose by hand: a change in `ghost.ts` needs the same change in `index.html`.
- `src/ui/ghost.test.ts` checks that each walker has the shared moments with his face where his head is, and `src/ui/settings.test.ts` that the walkers parse.
  Nothing checks the look itself, or that the start screen matches the map.
