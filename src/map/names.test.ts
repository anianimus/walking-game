import { describe, expect, it } from 'vitest';
import { houseSeed, hueOf } from './fog/geometry';
import { nameLines } from './names';

const piece = (name: string, way: string, idx: number, coords: number[]) => ({ name, way, idx, kind: 'road', coords });

describe('the names of walked streets', () => {
  it('carry the moon tint of their street, the one its thread and houses get', () => {
    const lines = nameLines([
      piece('Bloemgracht', 'w1', 0, [4.8800, 52.3760, 4.8810, 52.3762]),
      piece('Bloemgracht', 'w1', 1, [4.8810, 52.3762, 4.8820, 52.3764]),
      piece('Leliegracht', 'w2', 0, [4.8850, 52.3770, 4.8860, 52.3772]),
    ]);
    expect(lines.map((l) => [l.properties.n, l.properties.h])).toEqual([
      ['Bloemgracht', hueOf('Bloemgracht')],
      ['Leliegracht', hueOf('Leliegracht')],
    ]);
  });

  it('give every street one of the four tints, as the house shader works it out from the seed', () => {
    for (const n of ['Bloemgracht', 'Westerstraat', 'Prinsengracht', 'Lindengracht', '8123456']) {
      expect(hueOf(n)).toBe(Math.floor(houseSeed(n)) % 4);
      expect([0, 1, 2, 3]).toContain(hueOf(n));
    }
  });
});
