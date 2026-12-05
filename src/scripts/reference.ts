import { KEY_PREFIX, safeLocalStorage } from '../lib/storage';

// The Reference panel: which lesson groups are open (remembered), Expand/Collapse all,
// and, on narrow screens, opening and closing it as a slide-out drawer.
const panel = document.querySelector<HTMLElement>('[data-reference]');
const storage = safeLocalStorage();
const KEY = `${KEY_PREFIX}reference-open`;

if (panel) {
  const current = panel.dataset.current ?? '';
  const groups = [...panel.querySelectorAll<HTMLDetailsElement>('[data-ref-lesson]')];
  let saved: Record<string, boolean> = {};
  try {
    saved = JSON.parse(storage?.getItem(KEY) ?? '{}') as Record<string, boolean>;
  } catch {
    saved = {};
  }
  // The current lesson starts open; earlier lessons keep whatever you chose last time.
  for (const d of groups) {
    const n = d.dataset.refLesson ?? '';
    if (n !== current && n in saved) d.open = saved[n];
  }
  const allButton = panel.querySelector<HTMLButtonElement>('[data-ref-all]')!;
  const paintAll = () => {
    allButton.textContent = groups.every((d) => d.open) ? 'Collapse all' : 'Expand all';
  };
  const save = () => {
    for (const d of groups) saved[d.dataset.refLesson ?? ''] = d.open;
    try {
      storage?.setItem(KEY, JSON.stringify(saved));
    } catch {
      // Blocked storage: the choice just won't be remembered.
    }
  };
  for (const d of groups) {
    d.addEventListener('toggle', () => {
      paintAll();
      save();
    });
  }
  allButton.addEventListener('click', () => {
    const open = !groups.every((d) => d.open);
    for (const d of groups) d.open = open;
  });
  paintAll();

  // Drawer (narrow screens only; on wide screens the panel is always visible and the button hidden).
  const openButton = document.querySelector<HTMLButtonElement>('[data-ref-open]')!;
  const closeButton = panel.querySelector<HTMLButtonElement>('[data-ref-close]')!;
  const setOpen = (open: boolean) => {
    panel.classList.toggle('is-open', open);
    openButton.setAttribute('aria-expanded', String(open));
    if (open) closeButton.focus();
    else openButton.focus();
  };
  openButton.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  closeButton.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
  });
}
