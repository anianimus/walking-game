# 0028 - The settings open during a walk with the tap card

Status: accepted

## Context

This adds to ADR 0022, which put the moon button that opens the settings sheet on the start screen only.
The button sat inside the start screen, so a walk hid it with the rest of that screen, and the walker could change who walks or the flashlight only after End.
The walk view is only the map: a tap shows the small card with the walk's numbers and End for a few seconds, and End asks for a second tap so a stray touch in a pocket cannot end a walk (`src/ui/hud.ts`).
The walker asked whether a settings button makes sense during a walk.
From three prototypes on the demo walk, the map alone as before, the moon button with the tap card, and the moon button always on, the walker picked the moon button with the tap card.
A button that stays on would cover the map for the whole walk and give a stray touch one more target.

## Decision

- The moon button `#wl-set-open` moves out of the start screen's `<main>` to right after the tap card `#wl-hud` in `index.html`.
  It stays fixed at the top right, where the start screen showed it, and the start screen shows it as before.
- During a walk, CSS alone shows it only while the tap card shows: `.wl-walking .wl-hud[hidden] ~ .wl-set-open` hides it with the card's 0.3 s fade.
  `Hud` shows and hides the card as before, and no script knows about the button; it is right from the first paint, as the boot script sets `wl-walking` (ADR 0007).
- During a walk it sits under the notices, z-index 5 to their 6, so a long notice covers the button and not the other way round.
- It opens the same sheet as on the start screen.
  A change applies at once, as `applySettings` writes into the theme in place, and the walk goes on.
  Nothing about lighting changes (ADR 0004, ADR 0022).
- In the demo, the sheet keeps "Clear lit streets" during a walk too: it drops the demo walk with no summary and reloads, as ADR 0025 says.

## Consequences

- The walker can pick another character, or a longer or wider beam, in the middle of a walk, without ending it.
- The sheet covers most of the map on a phone, so the walker sees the new beam on the streets only after Done.
  A shorter sheet with the flashlight alone would show it at once; it is not built.
- A change during a walk changes what the seen memory keeps from then on: a longer beam remembers houses farther away for the rest of the walk.
- A stray touch can now open the sheet too; the walk goes on under it, and Done or a tap above it closes it.
- The CSS needs the button after `#wl-hud` in the markup, and a comment in `index.html` says so.
  Nothing checks it, or that the button shows only with the card.
