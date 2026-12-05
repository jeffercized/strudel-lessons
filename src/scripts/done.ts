import { createStore, safeLocalStorage } from '../lib/storage';

const store = createStore(safeLocalStorage());

for (const mark of document.querySelectorAll<HTMLElement>('[data-done-mark]')) {
  mark.hidden = !store.isDone(mark.dataset.doneMark ?? '');
}

// Home page: "6 / 13" sections complete per lesson.
for (const el of document.querySelectorAll<HTMLElement>('[data-section-progress]')) {
  const slugs = JSON.parse(el.dataset.slugs ?? '[]') as string[];
  const done = store.loadSections(el.dataset.sectionProgress ?? '');
  const n = slugs.filter((s) => done.has(s)).length;
  el.textContent = `${n} / ${slugs.length}`;
  el.title = `${n} of ${slugs.length} sections complete`;
  const bar = document.querySelector<HTMLElement>(`[data-section-bar="${CSS.escape(el.dataset.sectionProgress ?? '')}"]`);
  if (bar) bar.style.width = `${slugs.length ? (100 * n) / slugs.length : 0}%`;
}

// Home page: once you've started, the main button picks up where you left off.
const resumeButton = document.querySelector<HTMLAnchorElement>('[data-resume]');
const resumeData = document.getElementById('resume-data');
if (resumeButton && resumeData) {
  type Lesson = { id: string; number: number; title: string; sections: { slug: string; title: string }[] };
  const lessons = JSON.parse(resumeData.textContent ?? '[]') as Lesson[];
  const started = lessons.some((l) => store.isDone(l.id) || store.loadSections(l.id).size > 0);
  const next = lessons.find((l) => !store.isDone(l.id));
  if (started && next) {
    const done = store.loadSections(next.id);
    const section = next.sections.find((s) => !done.has(s.slug));
    resumeButton.href = `/lessons/${next.id}/${section ? `#${section.slug}` : ''}`;
    resumeButton.textContent = `Continue: Lesson ${next.number}${section ? `, ${section.title}` : ''} →`;
  } else if (started) {
    resumeButton.hidden = true;
  }
}

const button = document.querySelector<HTMLButtonElement>('[data-done-button]');
if (button) {
  const lesson = button.dataset.doneButton ?? '';
  const paint = () => {
    const done = store.isDone(lesson);
    button.textContent = done ? '✓ Done (tap to undo)' : 'Mark lesson done';
    button.setAttribute('aria-pressed', String(done));
  };
  paint();
  button.addEventListener('click', () => {
    store.setDone(lesson, !store.isDone(lesson));
    paint();
  });
  // Completing every section marks the lesson done (src/scripts/sections.ts).
  document.addEventListener('lesson-done-changed', paint);
}
