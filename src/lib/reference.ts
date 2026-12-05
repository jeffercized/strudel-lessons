/**
 * Everything the Reference panel shows, tagged with the lesson that teaches it.
 * Entries come from each lesson's own text and cheat cards; reference.test.ts checks that
 * every code on a lesson's cheat card is here, so the two can't drift apart.
 */
export type RefGroup = 'Sounds' | 'Mini-notation' | 'Functions';

export interface RefEntry {
  lesson: number;
  group: RefGroup;
  code: string;
  meaning: string;
  example?: string;
}

export const GROUPS: RefGroup[] = ['Sounds', 'Mini-notation', 'Functions'];

export const REFERENCE: RefEntry[] = [
  // Lesson 1
  { lesson: 1, group: 'Sounds', code: 'bd', meaning: 'bass drum (kick)' },
  { lesson: 1, group: 'Sounds', code: 'sd', meaning: 'snare' },
  { lesson: 1, group: 'Sounds', code: 'hh', meaning: 'closed hi-hat' },
  { lesson: 1, group: 'Sounds', code: 'oh', meaning: 'open hi-hat' },
  { lesson: 1, group: 'Sounds', code: 'cp', meaning: 'clap' },
  { lesson: 1, group: 'Mini-notation', code: 'space', meaning: 'next step (equal split)', example: 'bd sd' },
  { lesson: 1, group: 'Mini-notation', code: '~', meaning: 'rest', example: 'bd ~' },
  { lesson: 1, group: 'Mini-notation', code: '*n', meaning: 'n times inside one step', example: 'hh*8' },
  { lesson: 1, group: 'Mini-notation', code: '[ ]', meaning: 'subdivide one step', example: 'bd [sd sd]' },
  { lesson: 1, group: 'Mini-notation', code: ',', meaning: 'layers at once', example: 'bd*4, hh*8' },
  { lesson: 1, group: 'Mini-notation', code: '< >', meaning: 'one per cycle', example: '<sd cp>' },
  { lesson: 1, group: 'Mini-notation', code: '!n', meaning: 'repeat, no squeeze', example: 'bd!3 sd' },
  { lesson: 1, group: 'Mini-notation', code: '@n', meaning: 'stretch a step', example: 'bd@3 sd' },
  { lesson: 1, group: 'Mini-notation', code: '?', meaning: 'maybe skip', example: 'hh*16?' },
  { lesson: 1, group: 'Mini-notation', code: '(k,n)', meaning: 'Euclidean: k hits over n steps', example: 'bd(3,8)' },
  { lesson: 1, group: 'Functions', code: 's(...)', meaning: 'play sounds by name', example: 's("bd sd")' },
  { lesson: 1, group: 'Functions', code: '.bank(...)', meaning: 'choose the drum machine', example: '.bank("RolandTR909")' },
  { lesson: 1, group: 'Functions', code: '.gain(...)', meaning: 'volume: 1 is normal', example: '.gain(0.8)' },
  { lesson: 1, group: 'Functions', code: 'setcpm(...)', meaning: 'tempo in cycles per minute (BPM ÷ 4)', example: 'setcpm(130/4)' },
  { lesson: 1, group: 'Functions', code: '$:', meaning: 'not a function: starts a new layer', example: '$: s("bd*4")' },
  // Lesson 2
  { lesson: 2, group: 'Sounds', code: 'rim', meaning: 'rimshot' },
  { lesson: 2, group: 'Sounds', code: 'rd', meaning: 'ride cymbal' },
  { lesson: 2, group: 'Sounds', code: 'cr', meaning: 'crash cymbal' },
  { lesson: 2, group: 'Sounds', code: 'lt mt ht', meaning: 'low / mid / high tom' },
  { lesson: 2, group: 'Sounds', code: 'cb sh tb', meaning: 'cowbell, shaker, tambourine' },
  { lesson: 2, group: 'Mini-notation', code: 'name:n', meaning: 'choose a variation', example: 'hh:2' },
  { lesson: 2, group: 'Functions', code: '.n(...)', meaning: 'choose variations as a pattern', example: '.n("<0 1 2 3>")' },
  { lesson: 2, group: 'Functions', code: '.gain("…")', meaning: 'volume as a pattern: accents', example: '.gain("[1 0.5]*4")' },
  { lesson: 2, group: 'Functions', code: '.speed(...)', meaning: 'pitch up/down, negative = reverse', example: '.speed(0.8)' },
];

/** Entries for lessons up to and including `upTo`, grouped by lesson, then by group. */
export function referenceUpTo(upTo: number, entries: RefEntry[] = REFERENCE) {
  const lessons = [...new Set(entries.map((e) => e.lesson))].filter((n) => n <= upTo).sort((a, b) => a - b);
  return lessons.map((lesson) => ({
    lesson,
    groups: GROUPS.map((group) => ({ group, entries: entries.filter((e) => e.lesson === lesson && e.group === group) })).filter(
      (g) => g.entries.length > 0,
    ),
  }));
}
