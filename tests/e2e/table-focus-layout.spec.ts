import { expect, test, type Page } from '@playwright/test';
import { openStory } from './forced-colors.js';

async function measureOverlapWithHeader(page: Page): Promise<number> {
  return page.locator('ds-table').evaluate((table) => {
    const header = table.shadowRoot!.querySelector('thead th')!.getBoundingClientRect();
    const row = table.shadowRoot!.querySelector('tr:has(.row-action:focus)')!.getBoundingClientRect();
    return Math.round(header.bottom - row.top);
  });
}

test('absolutely placed toolbar content keeps the page as its frame, because the table host is not positioned', async ({
  page,
}) => {
  await openStory(page, 'data-display-table--with-caption-and-toolbar');
  const top = await page.locator('ds-table').evaluate((table: HTMLElement) => {
    table.style.marginTop = '50px';
    const badge = document.createElement('span');
    badge.slot = 'toolbar';
    badge.style.cssText = 'position:absolute;top:0;left:0';
    table.append(badge);
    return badge.getBoundingClientRect().top;
  });
  expect(top).toBe(0);
});

test('a row reached with Shift+Tab scrolls clear of the sticky header instead of staying under it', async ({
  page,
}) => {
  await openStory(page, 'data-display-table--scroll-body-with-pagination');
  const table = page.locator('ds-table');
  await table.evaluate((element) => element.setAttribute('clickable-rows', ''));
  const actions = table.locator('.row-action');
  await actions.first().waitFor({ state: 'attached' });
  const rowCount = await actions.count();
  await actions.last().focus();
  for (let row = rowCount - 2; row >= 0; row -= 1) {
    await page.keyboard.press('Shift+Tab');
    await expect(actions.nth(row)).toBeFocused();
    expect(await measureOverlapWithHeader(page)).toBeLessThanOrEqual(0);
  }
});
