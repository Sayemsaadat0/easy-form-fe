import { expect, test } from '@playwright/test';

/** Auth pages must fit the viewport without the page scrolling, even with every error showing. */
for (const path of ['/login', '/signup']) {
  test(`${path} fits the screen without scrolling`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole('button', { name: /log in|create account/i }).click();
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({
      pageOverflow: document.documentElement.scrollHeight - window.innerHeight,
      main: (() => {
        const el = document.querySelector('main')!;
        return el.scrollHeight - el.clientHeight;
      })(),
    }));
    expect(m.pageOverflow).toBeLessThanOrEqual(0);
    expect(m.main).toBeLessThanOrEqual(0);
  });
}

test('right panel has no form illustration', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'panel is hidden below lg');
  await page.goto('/signup');
  await expect(page.locator('aside')).not.toContainText('Submit');
  await expect(page.locator('aside input')).toHaveCount(0);
});
