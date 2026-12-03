# 0032 - Mr Sparkles comes close to say what happens

Status: accepted

## Context

This adds to ADR 0018 and changes one detail of ADR 0021; the rest of both still holds.
Mr Sparkles is 58 CSS px on the map, so his standing and dozing moments are hard to see.
In a vehicle the filter lights nothing, but he kept his walking pose and only a line at the top of the screen said why; a weak or lost signal was also only that line, far from him.
The demo walk never stood still, rode or lost its signal, so a visitor never met those moments.
The owner asked for more motion during a walk: a close-up of him with a bubble that says what happens when you stand, and him in a vehicle when you go too fast, in the iPhone app and in the demo.
Of three prototypes (the camera pushes in and he grows, only he grows, a card with his portrait from below) the pick was the camera close-up.

## Decision

- He has a mood when he has something to say, the most pressing first (`moodOf` in `src/ui/ghost.ts`):
  - riding: the filter said `vehicle`; it holds through stops until a `walk` verdict, or 60 s with no `vehicle` (`RideSignal` in `src/core/rideSignal.ts`, on the fixes' own clock, so fixes that arrive together after a locked screen keep their times);
  - a weak signal: fixes refused for their accuracy for 8 s, until a fix is not refused;
  - a lost signal: a location error after the first fix;
  - ready: standing still before the walk's first step;
  - standing still: within 4 m of one place for 3 s (`Stand` in `src/core/stand.ts`), with no fix at walking pace by the GPS's own speed, so a turn back is no stand; it lasts until a fix at walking pace or 12 m of drift, so GPS noise does not end it, and the noise no longer shows him walking;
  - asleep: once he dozes off, 9 s after he last moved (`SLEEP_S`); a tap that wakes him ends his "Zzz".
- In a mood the camera pushes in 1.4 zoom levels (`FollowCamera.closeUp`), he grows to 2.15× on a spring (`PuckLayer.closeUp`), and a bubble over his head says it for 6 s (`#wl-say`, a second `Toasts`); once he walks again, both ease back.
  A pinch during a close-up keeps the walker's zoom.
- Riding, he sits in a tram of moonlight, with a pantograph that sparks on its wire and wind behind him, his eyes wide and his mouth round (the `ride` moment).
  One vehicle stands for every speed the filter refuses, a fast run too, so the words say too fast, not tram.
- With a weak or lost signal he fades to about half and flickers (`Pose.alpha`).
- The bubble takes over the lines for a ride, a weak signal and a lost signal.
  The line at the top keeps "Finding you…", the missing GPS and the map's network message, which come before he is on the map or are not about him.
- His words, in `SAY`: "Ready? Streets light up as you walk.", "Taking a break? Streets light up again when you walk.", "Zzz… Take a step to wake me.", "Whoa, too fast! I light streets only on foot.", "I can hardly see you. Weak GPS, so streets wait.", "Where did you go? Looking for GPS…".
- The demo walk meets the moments every 300 steps of its clock (5 minutes at 1×), from its first minute on (`MOMENTS` in `src/platform/simLocation.ts`): it stands for 15 s, walks on 8 s with no fixes and a location timeout each second, rides 35 s at 7.5 m/s, and sends 16 s of fixes 48 m off.
  The silence stays under the 10 s after which the walker jumps instead of gliding, and the demo calls it lost at once, where the iPhone app waits 30 s.
  It still never ends (ADR 0021).
- With reduced motion he grows without a spring, does not bump in the tram or flicker, and the bubble does not pop.

## Consequences

- What happens on a walk shows on him, big enough to see, and the top of the screen is free in those moments.
- During a close-up his canvas is 2.4× as wide and as tall, about six times the pixels, uploaded at the still rate of 15 fps (ADR 0008); the push in, the spring and the push out draw every frame for about a second.
- The demo walk lights nothing for about a minute in every five, and visitors see the tram even though nobody rides one.
  At `?sim=fast` a stand lasts 1.5 s, shorter than the wait for a close-up: check close-ups at `?sim`.
- The bubble follows him on the screen once a frame from the DOM, so during a drag of the map it trails him by a frame.
- `src/ui/ghost.test.ts` checks the ride's face and the tram, the faint pose and the order of the moods; `src/core/stand.test.ts` checks when a stand starts and ends; `src/core/rideSignal.test.ts` checks when a ride and a weak or lost signal start and end; `src/platform/simLocation.test.ts` checks that the demo stands, goes silent, rides and sends weak fixes in its windows.
  Nothing checks the look, the bubble's place or the camera's zoom.
