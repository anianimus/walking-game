import { describe, expect, it } from 'vitest';
import { CLAIM_S, type Feeling, mixPose, poseAt, WALKERS, type Walker } from './ghost';

const face = (k: Feeling, t = 0.5, calm = false) => JSON.stringify(poseAt(k, t, 1, calm).face);

describe('the ghost light', () => {
  it('shows each moment with its own face', () => {
    const kinds: Feeling[] = ['walk', 'claim', 'still', 'sleep', 'tap'];
    expect(new Set(kinds.map((k) => face(k, 0.2))).size).toBe(kinds.length);
  });

  it('stretches up and glows for a new street, then settles back', () => {
    const peak = poseAt('claim', 0.35, 1, false), end = poseAt('claim', CLAIM_S, 1, false);
    expect(peak.sy).toBeGreaterThan(1.15);
    expect(peak.glow).toBeGreaterThan(1.5);
    expect(end.sy).toBeCloseTo(1, 5);
    expect(end.glow).toBeCloseTo(0.6, 5);
  });

  it('sinks and dims asleep', () => {
    const p = poseAt('sleep', 1, 1, false);
    expect(p.dy).toBeGreaterThan(3);
    expect(p.glow).toBeLessThan(0.3);
  });

  it('neither floats, leans nor looks around with reduced motion', () => {
    for (const now of [0.3, 2.1]) {
      const p = poseAt('walk', 0, now, true);
      expect([p.dy, p.rot]).toEqual([0, 0]);
    }
    expect(face('still', 1.5, true)).toBe(face('still', 3, true));
  });

  it('eases from one moment to the next', () => {
    const a = poseAt('walk', 0, 0, true), b = poseAt('sleep', 0, 0, true);
    expect(mixPose(a, b, 0.5).dy).toBeCloseTo((a.dy + b.dy) / 2, 5);
    expect(mixPose(a, b, 0.5).face).toBe(b.face);
    expect(mixPose(a, b, 1)).toBe(b);
  });

  it('gives each walker the same moments, his face where his head is', () => {
    const ghost = poseAt('walk', 0, 1, true);
    for (const w of Object.keys(WALKERS) as Walker[]) {
      const p = poseAt('walk', 0, 1, true, w);
      expect(p.face.length).toBe(ghost.face.length);
      expect(p.face[0].d === ghost.face[0].d).toBe(w === 'ghost');
    }
  });
});
