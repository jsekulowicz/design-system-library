import { test, expect } from '@playwright/test';

test('the tab row stays aligned when a theme changes the space and border tokens', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-tabs--playground&viewMode=story');
  const tabs = page.locator('ds-tabs').first();
  await tabs.waitFor();
  await tabs.evaluate((element) => {
    element.style.setProperty('--ds-space-1', '10px');
    element.style.setProperty('--ds-border-hairline', '4px');
  });

  const offsets = await tabs.evaluate((element) => {
    const tablist = element.shadowRoot!.querySelector('.tablist')!.getBoundingClientRect();
    const firstTab = element.querySelector('ds-tab')!.shadowRoot!.querySelector('.tab')!.getBoundingClientRect();
    return {
      start: firstTab.left - element.getBoundingClientRect().left,
      bottom: tablist.bottom - firstTab.bottom,
    };
  });

  expect(offsets).toEqual({ start: 0, bottom: 0 });
});
