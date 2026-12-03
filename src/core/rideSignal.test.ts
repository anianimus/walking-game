import { describe, expect, it } from 'vitest';
import type { Verdict } from './gpsFilter';
import { RideSignal } from './rideSignal';
import type { Fix } from './types';

const at: Fix = { lon: -74.0028, lat: 40.7336, acc: 5, t: 0 };
const V: Record<string, Verdict> = {
  vehicle: { kind: 'vehicle', speedMps: 8 },
  still: { kind: 'still' },
  walk: { kind: 'walk', from: at, to: at, distM: 1.4, radiusM: 6 },
  weak: { kind: 'reject', reason: 'accuracy' },
  jump: { kind: 'reject', reason: 'jump' },
};

describe('RideSignal', () => {
  it('rides from a vehicle verdict through stops, until a walked step', () => {
    const r = new RideSignal();
    r.fix(0, V.still);
    expect(r.riding).toBe(false);
    r.fix(1000, V.vehicle);
    for (let t = 2000; t <= 40_000; t += 1000) r.fix(t, V.still);
    expect(r.riding).toBe(true);
    r.fix(41_000, V.walk);
    expect(r.riding).toBe(false);
  });

  it('stops riding after 60 s with no vehicle verdict', () => {
    const r = new RideSignal();
    r.fix(0, V.vehicle);
    r.fix(60_000, V.still);
    expect(r.riding).toBe(true);
    r.fix(60_001, V.jump);
    expect(r.riding).toBe(false);
  });

  it('is weak after 8 s of fixes refused for their accuracy, until a fix is not refused', () => {
    const r = new RideSignal();
    for (let t = 0; t <= 8000; t += 1000) r.fix(t, V.weak);
    expect(r.signal).toBeNull();
    r.fix(8500, V.weak);
    expect(r.signal).toBe('weak');
    r.fix(9000, V.jump);
    expect(r.signal).toBe('weak');
    r.fix(10_000, V.still);
    expect(r.signal).toBeNull();
  });

  it('is lost on a location error, until the next fix, even a refused one', () => {
    const r = new RideSignal();
    r.lost();
    expect(r.signal).toBe('lost');
    r.fix(1000, V.weak);
    expect(r.signal).toBeNull();
  });

  it('forgets the ride and the weak signal when the walk ends', () => {
    const r = new RideSignal();
    r.fix(0, V.vehicle);
    for (let t = 1000; t <= 10_000; t += 1000) r.fix(t, V.weak);
    expect([r.riding, r.signal]).toEqual([true, 'weak']);
    r.reset();
    r.fix(11_000, V.weak);
    expect([r.riding, r.signal]).toEqual([false, null]);
  });
});
