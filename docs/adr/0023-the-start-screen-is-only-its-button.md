# 0023 - The start screen is only its button

Status: accepted

## Context

This changes one detail of ADR 0019: the start screen's words.
The start screen showed the name Mr Sparkles, "A ghost light who walks you home.", a paragraph in his own words, the streets lit so far, a line about location, and the hint "drag me, I leave the lights on" in the fog scene.
The walker asked for all of that text to go, the name too, and for one button that invites you to set out.
The fog scene and the map behind the screen already show what the game does, so the words only repeated it.

## Decision

- The start screen shows one button, "Light up the city", in the iPhone app and in the demo alike.
  It sits where Start sat, over the map or over Mr Sparkles in the fog (ADR 0012, ADR 0018).
- Gone from `index.html`: the title, the tagline, the paragraph, the lifetime stats line, the location line and the drag hint, with their CSS and script.
- The lifetime stats (`wl-stats` in `localStorage`, `Splash.setLifetime`) go too, since nothing shows them now.
- Still on the screen when needed: the map credit wherever the map shows (OpenStreetMap's licence asks for it), a message when something goes wrong, and the summary after a walk, with "Walk again".
- The page title and the home screen name stay Mr Sparkles (ADR 0011).

## Consequences

- The first paint is lighter: fewer nodes and no stats read before it.
- A first-time walker learns the game from the scene alone; no line says that a drag moves him or that only walked streets light.
- A browser no longer says that it is a demo or that it needs no location.
- Nothing checks that the start screen stays free of text; review holds it.
