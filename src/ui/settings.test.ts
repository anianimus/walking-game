import { describe, expect, it } from 'vitest';
import { nightTheme } from '../theme';
import { applySettings, DEFAULTS, parseSettings } from './settings';

describe('the settings', () => {
  it('fall back to the defaults for a missing, broken or unknown value', () => {
    // The lantern snail gave way to the little star (ADR 0033): his walkers walk as the ghost.
    for (const raw of [null, '', '{', '"moth"', '[]', '{"walker":"dragon","reachM":"far","halfDeg":null}', '{"walker":"snail"}']) {
      expect(parseSettings(raw)).toEqual(DEFAULTS);
    }
  });

  it('keep the reach and width in range, in their steps', () => {
    expect(parseSettings('{"walker":"star","reachM":999,"halfDeg":2}')).toEqual({ walker: 'star', reachM: 150, halfDeg: 15 });
    expect(parseSettings('{"walker":"moth","reachM":93,"halfDeg":33.6}')).toEqual({ walker: 'moth', reachM: 95, halfDeg: 34 });
  });

  it('give today\'s beam by default, and move the seen reach with the beam', () => {
    const t = structuredClone(nightTheme);
    applySettings(t, DEFAULTS);
    expect(t).toEqual(nightTheme);
    applySettings(t, { walker: 'ghost', reachM: 150, halfDeg: 40 });
    expect([t.fog.coneM, t.fog.coneHalfDeg, t.fog.coneInnerDeg, t.seen.beamM]).toEqual([150, 40, 36, 120]);
  });
});
