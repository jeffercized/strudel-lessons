import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { REFERENCE, referenceUpTo } from './reference';

/** Inline-code cells in the first column of a lesson's "Cheat card(s)" tables. */
function cheatCardCodes(file: string): string[] {
  const md = readFileSync(new URL(`../content/lessons/${file}`, import.meta.url), 'utf8');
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
  it.each([
    [1, 'lesson-01-cycles.md'],
    [2, 'lesson-02-sounds.md'],
  ])('covers every symbol and function on Lesson %i cheat card', (n, file) => {
    const known = REFERENCE.filter((e) => e.lesson <= n).flatMap((e) => [e.code, e.example ?? '']).join('\n');
    const loose = (s: string) => s.replace(/[.()"…]/g, '').trim();
    const missing = cheatCardCodes(file).filter((c) => !known.includes(c) && !loose(known).includes(loose(c)));
    expect(missing).toEqual([]);
  });
});
