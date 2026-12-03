import { describe, expect, it } from 'vitest';
import { badgeOf, fullMoon, newOnMap, type WalkLike } from './summaryText';

const walk = (newStreets: string[], newPieces = newStreets.length * 4, distanceM = 1570) => ({
  distanceM,
  newPieces,
  newStreets,
});

describe('newOnMap', () => {
  it('names the new streets, then counts the houses', () => {
    expect(newOnMap(walk(['Bank Street', 'Jane Street']), 11)).toEqual({
      names: 'Bank Street, Jane Street',
      long: false,
      more: 'and 11 houses',
      empty: false,
    });
    expect(newOnMap(walk(['Bleecker Street']), 1).more).toBe('and 1 house');
    expect(newOnMap(walk(['Bleecker Street']), 0).more).toBe('');
  });

  it('names three streets at most and counts the rest', () => {
    const r = newOnMap(walk(['Bleecker Street', 'Grove Street', 'Bedford Street', 'Barrow Street', 'Perry Street']), 4);
    expect(r.names).toBe('Bleecker Street, Grove Street, Bedford Street');
    expect(r.more).toBe('and 2 more streets and 4 houses');
    expect(newOnMap(walk(['A', 'B', 'C', 'D']), 0).more).toBe('and 1 more street');
  });

  it('sets long names a size down', () => {
    expect(newOnMap(walk(['West Washington Place', 'Christopher Street']), 0).long).toBe(true);
  });

  it('speaks of stretches when no new street was lit whole', () => {
    expect(newOnMap(walk([], 6), 3)).toEqual({ names: 'Stretches of street', long: false, more: 'and 3 houses', empty: false });
  });

  it('says why nothing lit up', () => {
    expect(newOnMap(walk([], 0, 20), 0)).toMatchObject({ names: null, empty: true, more: 'Walk along a street to light it.' });
    expect(newOnMap(walk([], 0, 900), 0)).toMatchObject({ names: null, empty: true, more: 'All of it was lit already. Try a new street next time.' });
  });
});

describe('badgeOf', () => {
  const day = (d: number, h = 12) => new Date(2026, 10, d, h).getTime();
  const w = (startedAt: number, distanceM = 1000, streets = 1): WalkLike => ({
    startedAt,
    distanceM,
    newStreets: Array.from({ length: streets }, (_, i) => `Street ${i}`),
  });
  const before = [w(day(1), 2000, 3), w(day(5), 2000, 3)];

  it('names the first walk, then milestones, then bests, then a streak', () => {
    expect(badgeOf(w(day(9)), [], 1)).toBe('Your first walk');
    expect(badgeOf(w(day(9), 1000, 4), before, 101)).toBe('Your 100th street');
    expect(badgeOf(w(day(9)), Array.from({ length: 9 }, (_, i) => w(day(i + 1), 2000, 3)), 40)).toBe('Your 10th walk');
    expect(badgeOf(w(day(9), 1000, 4), before, 30)).toBe('Most new streets in one walk');
    expect(badgeOf(w(day(9), 2500, 1), before, 30)).toBe('Your longest walk yet');
    expect(badgeOf(w(day(7)), [...before, w(day(6), 2000, 3), w(day(5, 8), 2000, 3)], 30)).toBe('3 days in a row');
    expect(badgeOf(w(day(9)), before, 30)).toBeNull();
  });

  it('counts no bests before the third walk', () => {
    expect(badgeOf(w(day(9), 9000, 9), [w(day(1))], 20)).toBeNull();
  });

  it('finds the full moon, and names it only at night', () => {
    // A full moon: 2024-01-25 17:54 UTC.
    expect(fullMoon(Date.UTC(2024, 0, 25, 17, 54))).toBe(true);
    expect(fullMoon(Date.UTC(2024, 0, 18, 17, 54))).toBe(false);
    expect(badgeOf(w(new Date(2024, 0, 25, 21).getTime()), before, 30)).toBe('A walk under the full moon');
    expect(badgeOf(w(new Date(2024, 0, 25, 12).getTime()), before, 30)).toBeNull();
  });
});
