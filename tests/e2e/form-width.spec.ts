import { test, expect } from '@playwright/test';

test('a form in a flex row is as wide as its fields need', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-form--account-details&viewMode=story');
  await page.locator('ds-form').first().waitFor();
  await page.evaluate(() => {
    document.querySelector('#storybook-root')!.innerHTML =
      '<div style="display: flex"><ds-form><div style="width: 200px">Field</div></ds-form></div>';
  });

  await expect.poll(async () => (await page.locator('ds-form').boundingBox())!.width).toBeGreaterThan(200);
});
