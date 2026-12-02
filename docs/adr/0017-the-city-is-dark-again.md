# 0017 - The city is dark again

Status: superseded by 0019

## Context

This reverses ADR 0015, the coloring book: the white page, the crayons, the yellow cover, the crayon box and the fridge.
The walker wants the app back as it was before that redesign: a dark city in fog, where every walked street lights up for good.
The dark build is the tree of `main` at `c19d152`, the last merge before the coloring book work began.
The work that came after it and is not about the look stays: agents keep private data out of git (ADR 0014), and `main` uploads to TestFlight from CI (ADR 0016).

## Decision

The app code, `index.html`, `public/`, the iPhone shell's colors and launch screen, and the icons return to their state at `c19d152`.
ADR 0012 (Mr Sparkles is a firefly) and the fog and shadows of ADR 0006 describe the look again.
The coloring book prototype in `docs/design/coloring-book/` and the README pictures of it are deleted.
The git hook and `scripts/check-public.sh` stay gone, as ADR 0014 decided.

## Consequences

The map, the start screen and the iPhone shell are dark again, with the status bar text light.
A later redesign starts from this dark build and writes a record that supersedes this one.
`npm test` and `npm run typecheck` check the restored code; nothing checks the look itself.
