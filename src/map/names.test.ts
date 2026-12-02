import { describe, expect, it } from 'vitest';
import { houseSeed, hueOf } from './fog/geometry';
import { nameLines } from './names';

const piece = (name: string, way: string, idx: number, coords: number[]) => ({ name, way, idx, kind: 'road', coords });

describe('the names of walked streets', () => {
  it('carry the moon tint of their street, the one its thread and houses get', () => {
    const lines = nameLines([
      piece('Bleecker Street', 'w1', 0, [-74.0040, 40.7390, -74.0030, 40.7392]),
      piece('Bleecker Street', 'w1', 1, [-74.0030, 40.7392, -74.0020, 40.7394]),
      piece('Perry Street', 'w2', 0, [-73.9990, 40.7400, -73.9980, 40.7402]),
    ]);
    expect(lines.map((l) => [l.properties.n, l.properties.h])).toEqual([
      ['Bleecker Street', hueOf('Bleecker Street')],
      ['Perry Street', hueOf('Perry Street')],
    ]);
  });

  it('give every street one of the four tints, as the house shader works it out from the seed', () => {
    for (const n of ['Bleecker Street', 'Hudson Street', 'Christopher Street', 'Jane Street', '8123456']) {
      expect(hueOf(n)).toBe(Math.floor(houseSeed(n)) % 4);
      expect([0, 1, 2, 3]).toContain(hueOf(n));
    }
  });
});
