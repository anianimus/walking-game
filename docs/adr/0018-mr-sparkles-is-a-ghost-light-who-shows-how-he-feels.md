# 0018 - Mr Sparkles is a ghost light who shows how he feels

Status: accepted

## Context

This changes who Mr Sparkles is in ADR 0012, which ADR 0017 brought back; the welcome scene still holds, and ADR 0019 changes its words and type.
The firefly is one round light with no face, so he cannot react to the walk.
A round of night characters followed: the walker wanted one that is imaginary, made of night and light, plain and flat, and not mainstream.
The pick was a ghost light, a dome of moonlight whose hem ends in three soft flames: an earlier wisp with a long thin tail read as sperm.
Of four ways to show his feelings (eyes only, eyes and mouth, body and light, little marks), the pick was body and light, with the eyes, small mouth and blush of eyes and mouth.
Only real walking lights a street (ADR 0004), and a walker who stands still costs almost nothing (ADR 0008).

## Decision

- Mr Sparkles is the ghost light: flat moonlight `#e6e2ff`, eyes and mouth `#24244c`, blush `#f2c4d6`, and his own small light `#efeaff`, in `theme.puck`.
  He is seen from the side and faces the way he goes on screen, left or right.
  His flashlight is still the fog's beam.
- `src/ui/ghost.ts` holds his shape and his poses; `src/map/puckLayer.ts` draws him with it on a small canvas each frame and sends it to the GPU, drawn in the same frame as the map.
  His 64-unit box is 58 CSS px on the map, his foot on you.
- How he feels, by moment:
  - Walking, he floats and leans forward, his hem swaying fast, with dot eyes and a smile.
  - A new street: he stretches up and glows brighter, with happy eyes, an open smile and a blush, for 1.9 s.
  - Standing still, he stands upright, breathes and looks back over his shoulder and ahead, with a flat mouth.
  - After 9 s still he dozes off: he sinks, spreads and dims, his eyes shut.
  - A tap on him: he squashes and wobbles, his eyes squeezed and his mouth wavy, for 1.4 s; the tap also shows the walk's numbers, and it lights nothing (ADR 0004).
  - A change of moment eases over 0.3 s.
  - With reduced motion his face and shape still change, but he does not float, lean, sway, wobble or look around.
- On the start screen he is static SVG in `index.html` in his walking pose, larger, with his own light; CSS floats him and makes him blink, SMIL sways his hem, and the scene's script turns him the way he wanders.
- The prototype's two other moments, a place in sight and the walk done, wait for an event and a screen that show them: the app has no event for a place in sight, and the summary shows no character.

## Consequences

- He reacts to the walk, so a new street reads at a glance on him, not only in its name.
- He is drawn on a canvas and uploaded every frame he is drawn, also standing still at the still frame rate, because he floats and his hem sways; that is a canvas of about 80 × 70 CSS px.
  During a new street or a tap the app draws every frame, so they do not stutter.
- The start screen repeats his walking pose and colors by hand: a change in `ghost.ts` needs the same change in `index.html`.
- `src/ui/ghost.test.ts` checks a face for each moment, the stretch and glow of a new street, sleep, reduced motion and the easing.
  Nothing checks the look itself, or that the start screen matches the map.
