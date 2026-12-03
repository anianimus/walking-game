import { describe, expect, it } from 'vitest';
import { metresPerDegree } from '../geo/geo';
import { Stand } from './stand';

const LON0 = -74.0028, LAT0 = 40.7336;
const M = metresPerDegree(LAT0);
/** Drawn `x` m east and `y` m north of the start at `t` ms: does he stand? */
const drawn = (s: Stand, x: number, y: number, t: number) => s.frame(LON0 + x / M.lon, LAT0 + y / M.lat, t);

describe('Stand', () => {
  it('stands after 3 s within 4 m of one place, whatever GPS noise nudges him', () => {
    const s = new Stand();
    expect(drawn(s, 0, 0, 0)).toBe(false);
    expect(drawn(s, 1.5, -1, 1000)).toBe(false);
    expect(drawn(s, -1, 2, 2999)).toBe(false);
    expect(drawn(s, 2, 1.5, 3000)).toBe(true);
  });

  it('waits again from a step more than 4 m away', () => {
    const s = new Stand();
    drawn(s, 0, 0, 0);
    expect(drawn(s, 5, 0, 2000)).toBe(false);
    expect(drawn(s, 5, 0, 4999)).toBe(false);
    expect(drawn(s, 5, 0, 5000)).toBe(true);
  });

  it('once he stands, only 12 m of drift ends it', () => {
    const s = new Stand();
    drawn(s, 0, 0, 0);
    expect(drawn(s, 0, 0, 3000)).toBe(true);
    expect(drawn(s, 10, 0, 4000)).toBe(true);
    expect(drawn(s, -1, -8, 6000)).toBe(true);
    expect(drawn(s, 13, 0, 7000)).toBe(false);
  });

  it('a fix at walking pace ends it, so a turn back is no stand; an unknown speed does not', () => {
    const s = new Stand();
    // Out 2.8 m and back at 1.4 m/s: always within 4 m, but walking.
    for (const [i, x] of [0, 1.4, 2.8, 1.4, 0].entries()) {
      s.fix(1.4);
      expect(drawn(s, x, 0, i * 1000)).toBe(false);
    }
    drawn(s, 0, 0, 5000);
    expect(drawn(s, 0, 0, 8000)).toBe(true);
    for (const speed of [null, undefined, -1, 0.3]) s.fix(speed);
    expect(drawn(s, 0, 0, 8100)).toBe(true);
    s.fix(1.2);
    expect(drawn(s, 0, 0, 8200)).toBe(false);
  });

  it('forgets the stand when the walk ends', () => {
    const s = new Stand();
    drawn(s, 0, 0, 0);
    expect(drawn(s, 0, 0, 3000)).toBe(true);
    s.reset();
    expect(drawn(s, 0, 0, 3100)).toBe(false);
  });
});
