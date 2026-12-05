import { expect, test } from '@playwright/test';

// Review finding: if the Strudel script never loads, players must not go blank.
test('players keep the code and explain when the Strudel script fails to load', async ({ page }) => {
  test.setTimeout(60000);
  await page.route('**/vendor/strudel-repl@*/**', (route) => route.abort());
  await page.goto('/lessons/lesson-01-cycles/');
  const first = page.locator('.strudel-block').first();
  await first.scrollIntoViewIfNeeded();
  await expect(first.locator('.strudel-block__status')).toContainText('did not load', { timeout: 30000 });
  await expect(first.locator('.strudel-block__editor pre')).toContainText('s("bd sd bd sd")');
});

test('the lesson text shows before the Strudel player has loaded', async ({ page }) => {
  // Hold the player script back: the page must not wait for it.
  let release!: () => void;
  const held = new Promise<void>((r) => (release = r));
  await page.route('**/vendor/strudel-repl@*/index.js', async (route) => {
    await held;
    await route.continue();
  });
  await page.goto('/lessons/lesson-01-cycles/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.strudel-block').first().locator('pre')).toContainText('s("bd sd bd sd")');
  // Page scripts run without the player too: section toggles are already there.
  await expect(page.locator('.section-done button').first()).toBeVisible();
  release();
});
