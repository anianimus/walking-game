# 0034 - Buttons on the demo's map pick what the demo walk does

Status: accepted

## Context

This changes one detail of ADR 0032: the demo walk meets Mr Sparkles' moments in its windows only when asked; the rest of ADR 0032 still holds, and the iPhone app does not change.
The demo walk met his moments only in its own windows of every five minutes (ADR 0032), so seeing one again meant waiting for it, and a visitor met them whether they wanted to or not.
The owner asked for controls for his moments in the demo, standing and the signal among them, on the map, to test them while the demo walks.
A first try put them in the settings sheet, which covers the map; the owner wanted them on the map instead, the walk to only walk by default, and the controls to come only after a tap.

## Decision

- During a demo walk, a column of buttons under "Demo" sits at the left edge of the map, the one the walk does pressed (`#wl-moments` in `index.html`, wired in `src/app/app.ts`).
  - Walk, the default: it only walks, with no moments.
  - Stand, Ride, Weak GPS, No GPS: it holds that moment, with the same fixes as in its window, until another button is picked.
  - Auto: the walk meets its moments in their windows, as ADR 0032 has it.
- The column comes and goes with the tap card, by CSS alone, as the moon button does (ADR 0028): a tap on the map shows both for 4 s, and a tap on a button keeps them up.
- The buttons show only in the demo, which unhides them, and only during a walk (the `wl-walking` class); the iPhone app never shows them.
- With No GPS held, the walk waits where it is, so the walker does not jump when the signal comes back.
- Each moment shows through the same filter and rules as on a real walk (`RideSignal`, `Stand`): Mr Sparkles comes close a few seconds after the pick, and standing on, he dozes off.
- The pick is `moment` on the demo walk (`createSimLocation` in `src/platform/simLocation.ts`), kept with its place in `sessionStorage`.
  It lasts through a reload and from walk to walk; "Clear lit streets" sets it back to Walk.

## Consequences

- Every moment can be seen at once and for as long as needed, at `?sim` and at `?sim=fast`, without leaving the map.
- The public demo only walks and lights streets until a visitor picks a moment, and the map stays clear until a tap.
- A held Stand or No GPS lights nothing, as on a real walk; Walk or Auto walks on.
- `src/platform/simLocation.test.ts` checks that the walk only walks by default, that a held moment stands, rides, sends weak fixes or goes silent without moving, and that Auto meets its windows.
- Nothing checks that the buttons stay out of the iPhone app or come only with the tap card; review holds both.
