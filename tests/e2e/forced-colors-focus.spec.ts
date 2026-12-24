import { expect, test, type Page } from '@playwright/test';
import { drawnOutlineCases } from './drawn-outline-cases.js';
import { openInForcedColors } from './forced-colors.js';
import { focusCases } from './forced-colors-focus-cases.js';
import { findEdgesDrawnByFocus } from './outline-edges.js';

async function pressKeys(page: Page, keys: string[]): Promise<void> {
  for (const key of keys) {
    await page.keyboard.press(key);
  }
}

function countVisiblyOutlined(page: Page, selector: string): Promise<number> {
  return page.locator(selector).evaluateAll((elements) => {
    return elements.filter((element) => {
      const { outlineColor, outlineStyle, outlineWidth } = getComputedStyle(element);
      return outlineStyle === 'solid' && outlineWidth === '2px' && outlineColor !== 'rgba(0, 0, 0, 0)';
    }).length;
  });
}

for (const { part, story, keys, outlined } of focusCases) {
  test(`${part} is outlined on keyboard focus in forced colors mode, where box-shadow is not drawn`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    expect(await countVisiblyOutlined(page, outlined)).toBe(0);
    await pressKeys(page, keys);
    await expect.poll(() => countVisiblyOutlined(page, outlined)).toBe(1);
  });
}

for (const { part, story, keys, region, edges, outset } of drawnOutlineCases) {
  test(`${part} shows its outline on screen in forced colors mode, not hidden by a mask, a clip or sticky cells`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    await pressKeys(page, keys);
    const drawnEdges = await findEdgesDrawnByFocus(page, page.locator(region), outset);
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
  await expect.poll(() => countVisiblyOutlined(page, 'ds-toast .notice')).toBe(1);
});

test('the active tile of a searchable select shows its whole outline when max-lines clips the tile list', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-searchableselect--multiple-countries');
  await page.locator('ds-searchable-select').evaluate((select) => {
    const field = select as HTMLElement & { options: { value: string }[]; values: string[]; maxLines: number };
    field.maxLines = 1;
    field.values = [field.options[0]!.value];
  });
  const tile = page.locator('ds-searchable-select .tile[data-value]');
  await tile.evaluate((element: HTMLElement) => {
    element.style.width = '136px';
  });
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowLeft');
  await expect(tile).toHaveClass(/tile-focused/);
  expect(await findEdgesDrawnByFocus(page, tile)).toEqual(['top', 'right', 'bottom', 'left']);
});

for (const [tag, story] of [
  ['ds-select', 'forms-select--multiple-preselected'],
  ['ds-searchable-select', 'forms-searchableselect--multiple-holding-two-rows'],
] as const) {
  test(`${tag} stops marking a tile once focus moves to another control`, async ({ page }) => {
    await openInForcedColors(page, story);
    const field = page.locator(tag).first();
    await field.evaluate((select) => {
      const { options } = select as HTMLElement & { options: { value: string }[] };
      Object.assign(select, { values: [options[0]!.value] });
    });
    await field.locator('.tile[data-value]').first().waitFor();
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowLeft');
    await expect(field.locator('.tile-focused')).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(field.locator('.tile-focused')).toHaveCount(0);
  });
}
