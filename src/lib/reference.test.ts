import { describe, expect, it } from 'vitest';
import lesson1 from '../content/lessons/lesson-01-cycles.md?raw';
import lesson2 from '../content/lessons/lesson-02-sounds.md?raw';
import { REFERENCE, referenceUpTo } from './reference';

/** Inline-code cells in the first column of a lesson's "Cheat card(s)" tables. */
function cheatCardCodes(md: string): string[] {
  const cards = md.slice(md.search(/^## Cheat cards?$/m));
  return [...cards.matchAll(/^\| `([^`]+)`/gm)].map((m) => m[1]);
}

describe('reference data', () => {
  it('only shows lessons you have reached', () => {
    expect(referenceUpTo(1).map((l) => l.lesson)).toEqual([1]);
    expect(referenceUpTo(2).map((l) => l.lesson)).toEqual([1, 2]);
  });
  it('keeps group order Sounds, Mini-notation, Functions', () => {
    expect(referenceUpTo(1)[0].groups.map((g) => g.group)).toEqual(['Sounds', 'Mini-notation', 'Functions']);
  });
  it('finds the cheat card codes', () => {
    expect(cheatCardCodes(lesson1)).toContain('(k,n)');
  });
  it.each([
    [1, lesson1],
    [2, lesson2],
  ])('covers every symbol and function on Lesson %i cheat card', (n, md) => {
    const known = REFERENCE.filter((e) => e.lesson <= n).flatMap((e) => [e.code, e.example ?? '']).join('\n');
    const loose = (s: string) => s.replace(/[.()"…]/g, '').trim();
    const missing = cheatCardCodes(md).filter((c) => !known.includes(c) && !loose(known).includes(loose(c)));
    expect(missing).toEqual([]);
  });
});
