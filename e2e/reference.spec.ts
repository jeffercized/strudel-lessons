import { expect, test } from '@playwright/test';

const L1 = '/lessons/lesson-01-cycles/';
const L2 = '/lessons/lesson-02-sounds/';

test('reference shows only lessons reached, current one open', async ({ page }) => {
  await page.goto(L2);
  const ref = page.locator('[data-reference]');
  await expect(ref.locator('[data-ref-lesson]')).toHaveCount(2);
  await expect(ref.locator('[data-ref-lesson="2"]')).toHaveAttribute('open', '');
  await expect(ref.locator('[data-ref-lesson="1"]')).not.toHaveAttribute('open', '');
  await page.goto(L1);
  await expect(ref.locator('[data-ref-lesson]')).toHaveCount(1);
});

test('an earlier lesson you open stays open next time', async ({ page }) => {
  await page.goto(L2);
  const toggle = page.locator('[data-ref-open]');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(page.locator('[data-reference]')).toBeInViewport({ ratio: 1 });
  }
  await page.locator('[data-ref-lesson="1"] summary').click();
  await expect(page.locator('[data-ref-lesson="1"]')).toHaveAttribute('open', '');
  // The choice is saved on the details "toggle" event, which fires just after the click.
  await expect.poll(() => page.evaluate(() => localStorage.getItem('strudel-lessons:reference-open'))).toContain('"1":true');
  await page.reload();
  await expect(page.locator('[data-ref-lesson="1"]')).toHaveAttribute('open', '');
});

test('wide screens: sections on the left, reference on the right, no drawer button', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(L1);
  await expect(page.locator('.lesson-toc')).toBeVisible();
  await expect(page.locator('[data-reference]')).toBeInViewport();
  await expect(page.locator('[data-ref-open]')).toBeHidden();
  await page.locator('[id="5---play-layers-at-the-same-time"]').evaluate((h) => window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 50));
  await expect(page.locator('.lesson-toc [aria-current]')).toHaveText('5. ,');
});

test('narrow screens: Reference opens as a drawer and Escape closes it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(L1);
  await expect(page.locator('.lesson-toc')).toBeHidden();
  const open = page.locator('[data-ref-open]');
  await expect(page.locator('[data-reference]')).not.toBeInViewport();
  await open.click();
  await expect(open).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-reference]')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(open).toHaveAttribute('aria-expanded', 'false');
  await expect(open).toBeFocused();
});
