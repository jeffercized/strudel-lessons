import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Automated accessibility scan (axe-core). It finds things like missing labels, broken
// ARIA and low color contrast. It can't judge everything, but it stops regressions.
for (const path of ['/', '/lessons/lesson-00-start/', '/lessons/lesson-01-cycles/', '/lessons/lesson-02-sounds/', '/lessons/lesson-01-cycles/practice/']) {
  test(`no serious accessibility problems on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      // Strudel's own editor markup is outside our control.
      .exclude('.strudel-block__editor')
      .exclude('.practice-engine')
      .analyze();
    const serious = results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);
    expect(serious).toEqual([]);
  });
}
