import { test, expect } from '@playwright/test';

test('the overflowing carousel row keeps a visible outline when focused in forced colors mode', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/iframe.html?id=layout-carousel--playground&viewMode=story');
  const carousel = page.locator('ds-carousel').first();
  await carousel.waitFor();

  await carousel.locator('[part="track"]').focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');

  const outline = await carousel.evaluate((element) => {
    const track = element.shadowRoot!.querySelector('[part="track"]')!;
    const style = getComputedStyle(track);
    return { focused: track.matches(':focus-visible'), style: style.outlineStyle, width: style.outlineWidth };
  });
  expect(outline).toEqual({ focused: true, style: 'solid', width: '2px' });
});
