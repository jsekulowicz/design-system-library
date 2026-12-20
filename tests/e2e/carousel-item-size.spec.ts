import { test, expect } from '@playwright/test';

const CAROUSEL = `<div style="width: 400px">
  <ds-carousel label="Items" style="--ds-carousel-item-width: 100px">
    <div>One</div><div>Two</div><div>Three</div>
  </ds-carousel>
</div>`;

test('ds-carousel offers keyboard scrolling once wider items make its content overflow', async ({ page }) => {
  await page.goto('/iframe.html?id=layout-carousel--playground&viewMode=story');
  await page.locator('ds-carousel').first().waitFor();
  await page.evaluate((markup) => {
    document.querySelector('#storybook-root')!.innerHTML = markup;
  }, CAROUSEL);
  const track = page.locator('ds-carousel').locator('.track');
  await expect(track).not.toHaveAttribute('tabindex', '0');

  await page.evaluate(() => {
    document.querySelector<HTMLElement>('ds-carousel')!.style.setProperty('--ds-carousel-item-width', '250px');
  });

  await expect(track).toHaveAttribute('tabindex', '0');
  await expect(page.locator('ds-carousel').locator('.scroll-button--next')).toBeVisible();
});
