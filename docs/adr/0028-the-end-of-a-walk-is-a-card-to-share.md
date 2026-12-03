# 0028 - The end of a walk is a card to share

Status: accepted

## Context

This changes one detail of ADR 0023: the summary's visible "Walk again" button.
It was the largest thing on the summary, but a walker who just ended a walk is home or where they meant to go, and does not want another.
The start screen already starts the next walk with a tap anywhere, so the button had no job.
The walker asked for numbers worth posting as an achievement instead: the streets new on this walk and in all, the steps in all.
There is no social layer, so nothing compares one walker with another, and percentages of a city or a district need boundaries and street totals the app does not have.

## Decision

- The summary leads with discovery: the number of new streets, large, in place of the distance, which moves to the line under it with the time and the steps.
  A walk that lit no named street keeps the distance as its large number.
- A small line above it names the one special thing about the walk, if there is one, picked in this order by `badgeOf` in `src/ui/summaryText.ts`:
  the first walk; the 10th, 25th, 50th, 100th, 250th, 500th, 1,000th, 2,500th or 5,000th street; the 10th, 25th, 50th, 100th, 250th, 500th or 1,000th walk;
  the most new streets in one walk and the longest walk, from the third walk on; three or more days in a row; a walk begun between 18:00 and 06:00 within a day of the full moon.
- Under the street names, a row "So far" shows the streets lit, the estimated steps and the walks, over every kept walk; a phone on its side leaves it out.
- "Walk again" is gone from the summary; Start stays for the start screen (ADR 0023).
  In its place: "Share", the large button, and "Done", a quiet one that goes back to the start screen.
- Share draws a 1080 × 1920 image on the phone (`src/ui/shareCard.ts`): the lit streets around the walk on the night blue, this walk's bright and the rest dim, in their moon tints, the walker from the settings, the badge, the new streets, the distance and the time, the streets so far, and the name Mr Sparkles.
  The image has no base map, no street names, no coordinates and no steps, which are an estimate.
- It is drawn 1.6 s after the summary shows, once the camera behind it has settled, so a tap hands it to `navigator.share` at once; a browser that cannot share files downloads it instead.
  No plugin is added: the iPhone app shares through the web view's Web Share.

## Consequences

- The walk's best moment is the first thing the walker reads, and one tap posts it.
- The app still sends nothing: the share sheet is the phone's, and the image goes only where the walker sends it (ADR 0001).
- The shape of lit streets can still show a place to someone who knows it; the image leaves out everything else.
- If the iPhone web view turns out to lack Web Share for files, Share there downloads nothing visible, and the fix is `@capacitor/share` with its own record.
- `src/ui/summaryText.test.ts` checks the badge order and each badge's rule.
- Nothing checks the share image's content; review holds that it carries no street name, base map or coordinate.
