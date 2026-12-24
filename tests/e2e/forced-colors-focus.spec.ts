import { expect, test, type Page } from '@playwright/test';
import { drawnOutlineCases } from './drawn-outline-cases.js';
import { focusCases } from './forced-colors-focus-cases.js';
import { findEdgesDrawnByFocus } from './outline-edges.js';

async function openInForcedColors(page: Page, story: string): Promise<void> {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.goto(`/iframe.html?id=${story}&viewMode=story`);
  await page.locator('#storybook-root [data-ds]').first().waitFor();
}

async function pressKeys(page: Page, keys: string[]): Promise<void> {
  for (const key of keys) {
    await page.keyboard.press(key);
  }
}

function countOutlined(page: Page, selector: string): Promise<number> {
  return page.locator(selector).evaluateAll((elements) => {
    return elements.filter((element) => {
      const { outlineStyle, outlineWidth } = getComputedStyle(element);
      return outlineStyle === 'solid' && outlineWidth === '2px';
    }).length;
  });
}

for (const { part, story, keys, outlined } of focusCases) {
  test(`${part} is outlined on keyboard focus in forced colors mode, where box-shadow is not drawn`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    expect(await countOutlined(page, outlined)).toBe(0);
    await pressKeys(page, keys);
    await expect.poll(() => countOutlined(page, outlined)).toBe(1);
  });
}

for (const { part, story, keys, region, edges } of drawnOutlineCases) {
  test(`${part} shows its outline on screen in forced colors mode, not hidden by a mask, a clip or sticky cells`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    await pressKeys(page, keys);
    const drawnEdges = await findEdgesDrawnByFocus(page, page.locator(region));
    expect(drawnEdges).toEqual(expect.arrayContaining(edges));
  });
}

test('the row of a hidden row action shows its whole outline over pinned cells in forced colors mode', async ({
  page,
}) => {
  await page.setViewportSize({ width: 2100, height: 720 });
  await openInForcedColors(page, 'data-display-table--pinned-columns');
  await page.locator('ds-table').evaluate((table) => table.setAttribute('clickable-rows', ''));
  const row = page.locator('ds-table tr.clickable').first();
  await row.locator('.row-action').waitFor({ state: 'attached' });
  await page.keyboard.press('Tab');
  await expect(row.locator('.row-action')).toBeFocused();
  expect(await findEdgesDrawnByFocus(page, row)).toEqual(['top', 'right', 'bottom', 'left']);
});

test('a slider thumb looks different on keyboard focus in forced colors mode, where box-shadow is not drawn', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-rangeinput--range');
  const slider = page.locator('ds-range-input .wrap');
  const unfocused = await slider.screenshot();
  await page.keyboard.press('Tab');
  await expect(slider.locator('input').first()).toBeFocused();
  expect((await slider.screenshot()).equals(unfocused)).toBe(false);
});

test('the surface of a toast that takes focus is outlined in forced colors mode, where box-shadow is not drawn', async ({
  page,
}) => {
  await openInForcedColors(page, 'feedback-toast--playground');
  const toast = page.locator('ds-toast').first();
  await toast.waitFor();
  await page.keyboard.press('Tab');
  await toast.evaluate((element: HTMLElement) => element.focus());
  await expect.poll(() => countOutlined(page, 'ds-toast .notice')).toBe(1);
});
