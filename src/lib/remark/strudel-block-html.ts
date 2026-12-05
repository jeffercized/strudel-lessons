import { escapeHtml } from '../escape-html';
import { strudelUrl } from '../strudel-url';

/** Static markup for a ```strudel fence. The client script turns it into a live editor. */
export function renderStrudelBlock(code: string, index: number, title?: string): string {
  const escaped = escapeHtml(code);
  // Screen readers hear which block a button belongs to: "Play, 4 sounds in a cycle".
  const titleId = `strudel-block-${index}-title`;
  const titleHtml = title ? `<div class="strudel-block__title" id="${titleId}">${escapeHtml(title)}</div>` : '';
  const describe = title ? ` aria-describedby="${titleId}"` : '';
  return [
    `<div class="strudel-block" data-index="${index}" data-code="${escaped}">`,
    titleHtml,
    `<div class="strudel-block__editor"><pre><code>${escaped}</code></pre></div>`,
    '<div class="strudel-block__controls">',
    `<button type="button" data-action="play"${describe}>▶ Play</button>`,
    `<button type="button" data-action="stop"${describe}>■ Stop</button>`,
    `<button type="button" data-action="reset"${describe}>Reset</button>`,
    `<a class="button" data-action="open" href="${escapeHtml(strudelUrl(code))}" target="_blank" rel="noopener">Open in strudel.cc ↗</a>`,
    '<button type="button" data-action="grid" aria-pressed="false">Show grid</button>',
    '</div>',
    '<div class="strudel-block__live-grid" hidden></div>',
    '<p class="strudel-block__status" role="status"></p>',
    '</div>',
  ].join('');
}
