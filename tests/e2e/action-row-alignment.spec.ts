import { test, expect, type Page } from '@playwright/test';

type UpdatingElement = HTMLElement & { updateComplete: Promise<boolean> };

const CARD = '<ds-card><span slot="title">Title</span><button slot="actions">Open</button></ds-card>';
const FORM = '<ds-form><button slot="actions">Save</button></ds-form>';

async function findActionsAlignment(page: Page, storyId: string, markup: string): Promise<string[]> {
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  await page.locator('#storybook-root *').first().waitFor();
  return page.evaluate((html) => {
    const root = document.querySelector('#storybook-root')!;
    root.innerHTML = `<div style="width: 320px">${html}</div><div style="width: 1000px">${html}</div>`;
    return Promise.all(
      Array.from(root.querySelectorAll<UpdatingElement>('ds-card, ds-form'), async (element) => {
        await element.updateComplete;
        return getComputedStyle(element.shadowRoot!.querySelector('.actions')!).justifyContent;
      }),
    );
  }, markup);
}

for (const { name, storyId, markup } of [
  { name: 'card', storyId: 'data-display-card--playground', markup: CARD },
  { name: 'form', storyId: 'forms-form--account-details', markup: FORM },
]) {
  test(`a ${name} of any width starts its actions where its text starts`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    expect(await findActionsAlignment(page, storyId, markup)).toEqual(['flex-start', 'flex-start']);
  });

  test(`a ${name} on a phone puts its actions at the end of the row`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    expect(await findActionsAlignment(page, storyId, markup)).toEqual(['flex-end', 'flex-end']);
  });
}
