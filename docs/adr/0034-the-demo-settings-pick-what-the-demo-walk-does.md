# 0034 - The demo settings pick what the demo walk does

Status: accepted

## Context

This adds to ADR 0025 and ADR 0032; the rest of both still holds, and the iPhone app does not change.
The demo walk meets Mr Sparkles' moments only in its own windows of every five minutes (ADR 0032), so seeing one again means waiting for it.
The owner asked to keep controls for his moments in the demo, standing and the signal among them, so they can set them.
The demo's settings sheet already holds the one control that is the demo's alone, "Clear lit streets" (ADR 0025).

## Decision

- In the demo, the settings sheet shows "Demo walk" above "Clear lit streets": six buttons, one pressed.
  - Auto: the walk meets its moments in their windows, as before (ADR 0032).
  - Walk: it only walks, with no moments.
  - Stand, Ride, Weak GPS, No GPS: it holds that moment, with the same fixes as in its window, until another button is picked.
- With No GPS held, the walk waits where it is, so the walker does not jump when the signal comes back.
- Each moment shows through the same filter and rules as on a real walk (`RideSignal`, `Stand`): Mr Sparkles comes close a few seconds after the pick, and standing on, he dozes off.
- The pick is `moment` on the demo walk (`createSimLocation` in `src/platform/simLocation.ts`), kept with its place in `sessionStorage`.
  It lasts through a reload and from walk to walk; "Clear lit streets" sets it back to Auto.
- The sheet changes it during a walk too, as it does the walker and the beam (ADR 0028).

## Consequences

- Every moment can be seen at once and for as long as needed, at `?sim` and at `?sim=fast`.
- A held Stand or No GPS lights nothing, as on a real walk; Auto or Walk walks on.
- `src/platform/simLocation.test.ts` checks that a held moment stands, rides, sends weak fixes or goes silent without moving, and that Walk has no moments.
- Nothing checks that the buttons stay in the demo only; review holds it, as for "Clear lit streets".
