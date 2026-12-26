import { expect, test } from '@playwright/test';

for (const [id, tab] of [
  ['data-display-icon', 'Guidelines'],
  ['data-display-table', 'API'],
  ['data-display-table', 'Guidelines'],
  ['feedback-progress-bar', 'API'],
  ['forms-rangeinput', 'Guidelines'],
] as const) {
  test(`the ${tab} tab of ${id} keeps long code and tab names inside a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/iframe.html?id=${id}--docs&viewMode=docs`);
    const section = page.getByRole('tab', { name: tab, exact: true });
    await section.click();
    await expect(section).toHaveAttribute('aria-selected', 'true');
    await page.evaluate(() => document.fonts.ready);

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
}

test('long import paths wrap so readers can see the full module name on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/iframe.html?id=data-display-icon--docs&viewMode=docs');
  await page.getByRole('tab', { name: 'Guidelines' }).click();
  const imports = page.locator('ds-tab-panel:visible pre').filter({ hasText: 'import ' });
  await expect(imports.first()).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  for (const block of await imports.all()) {
    expect(await block.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  }
});
