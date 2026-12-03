# 0027 - The demo reads nothing live from the phone

Status: accepted

## Context

This changes a detail of ADR 0013: the Start tap asked for motion access in Safari on iPhone, because in a phone browser the demo's beam followed where the phone pointed.
The rest of ADR 0013 still holds, and the iPhone app does not change.
In a phone browser the demo read the phone's compass: Safari on iPhone asked for motion access on every Start tap until it had it, and Chrome on Android read the compass without asking.
The demo walks New York (ADR 0021), so the phone's real heading turned the beam on a street the visitor does not stand on, and the prompt asked for a sensor the demo did not need.
The owner's call: on a phone, the demo is only a demonstration, and nothing live from the phone drives it.

## Decision

- In the demo, the app has no compass.
  `src/app/app.ts` gives `SightController` a compass only in the iPhone app (`sim ? null : createCompass()`), so the demo never listens for `deviceorientation`, and its beam follows the way the demo walk goes.
- The Start tap in `index.html` asks for motion access only in the iPhone app (`!B.sim`); a browser never asks.
- `__sparkles.look(deg)` still turns the demo's beam, as a compass would, for checks in the console.
- The demo still asks for no location (ADR 0013), and the wake lock stays: it keeps the screen on and reads nothing.

## Consequences

- A phone browser shows the demo as a desktop does: no prompt, and the beam turns only with the demo walk.
- A visitor can no longer look around the demo city by turning the phone; the iPhone app still can.
- Nothing checks that the demo never reads the compass or asks for motion access; review holds both.
