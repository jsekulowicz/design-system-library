import { test, expect, type Page } from '@playwright/test';

async function findActionsAlignment(page: Page, storyId: string, markup: string): Promise<string[]> {
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  await page.locator('#storybook-root *').first().waitFor();
  await page.evaluate((html) => {
    document.querySelector('#storybook-root')!.innerHTML = html;
  }, markup);
  await page.waitForTimeout(100);
  return page.evaluate(() =>
    Array.from(document.querySelectorAll('#storybook-root ds-card, #storybook-root ds-form'), (element) => {
      return getComputedStyle(element.shadowRoot!.querySelector('.actions')!).justifyContent;
    }),
  );
}

test.use({ viewport: { width: 1280, height: 800 } });

test('a card in a narrow column puts its actions at the end, even in a wide window', async ({ page }) => {
  const card = '<ds-card><span slot="title">Title</span><button slot="actions">Open</button></ds-card>';
  const alignments = await findActionsAlignment(
    page,
    'data-display-card--playground',
    `<div style="width: 320px">${card}</div><div style="width: 1000px">${card}</div>`,
  );

  expect(alignments).toEqual(['flex-end', 'flex-start']);
});

test('a form in a narrow column puts its actions at the end, even in a wide window', async ({ page }) => {
  const form = '<ds-form><button slot="actions">Save</button></ds-form>';
  const alignments = await findActionsAlignment(
    page,
    'forms-form--account-details',
    `<div style="width: 320px">${form}</div><div style="width: 1000px">${form}</div>`,
  );

  expect(alignments).toEqual(['flex-end', 'flex-start']);
});
