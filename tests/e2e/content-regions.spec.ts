import { test, expect, type Page } from '@playwright/test';

async function mountMarkup(page: Page, storyId: string, tag: string, markup: string): Promise<void> {
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  await page.locator(tag).first().waitFor();
  await page.evaluate((html) => {
    document.querySelector('#storybook-root')!.innerHTML = html;
  }, markup);
  await page.locator(tag).first().waitFor();
}

test('ds-list-item keeps its trailing content at the end of the row when it has no leading content', async ({
  page,
}) => {
  await mountMarkup(
    page,
    'data-display-list--playground',
    'ds-list-item',
    `<ds-list style="width: 400px"><ds-list-item>Name<span slot="trailing">4</span></ds-list-item></ds-list>`,
  );

  const gapAfterTrailing = await page.locator('ds-list-item').evaluate((item) => {
    const row = item.shadowRoot!.querySelector('[part="item"]')!;
    const rowEnd = row.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(row).paddingRight);
    return rowEnd - item.querySelector('[slot="trailing"]')!.getBoundingClientRect().right;
  });
  expect(gapAfterTrailing).toBeCloseTo(0, 0);
});
