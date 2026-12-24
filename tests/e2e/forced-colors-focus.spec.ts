import { expect, test, type Page } from '@playwright/test';
import { openInForcedColors } from './forced-colors.js';
import { findEdgesDrawnByFocus } from './outline-edges.js';

const focusCases = [
  { part: 'a link', story: 'actions-link--playground', keys: ['Tab'], outlined: 'ds-link a' },
  { part: 'a tab', story: 'navigation-tabs--playground', keys: ['Tab'], outlined: 'ds-tab' },
  { part: 'the box of a checkbox', story: 'forms-checkbox--playground', keys: ['Tab'], outlined: '.control' },
  { part: 'the frame of a text field', story: 'forms-textfield--playground', keys: ['Tab'], outlined: '.wrap' },
  {
    part: 'the frame of a searchable select',
    story: 'forms-searchableselect--playground',
    keys: ['Tab'],
    outlined: '.trigger',
  },
  {
    part: 'the active option of a select',
    story: 'forms-select--playground',
    keys: ['Tab', 'ArrowDown', 'ArrowDown'],
    outlined: 'ds-select-option[active]',
  },
  {
    part: 'a color swatch',
    story: 'forms-colorpicker--playground',
    keys: ['Tab', 'Enter', 'Tab'],
    outlined: 'ds-color-picker-swatch',
  },
  {
    part: 'the custom color input',
    story: 'forms-colorpicker--playground',
    keys: ['Tab', 'Enter', 'Tab', 'Tab'],
    outlined: 'input[type="color"]',
  },
];

const scrollRegions = [
  {
    part: 'a dialog body',
    story: 'overlays-dialog--scrolling-body',
    keys: ['Tab', 'Enter', 'Tab'],
    region: 'ds-dialog [part="body"]',
  },
  { part: 'a scrollable page', story: 'layout-scrollablepage--without-header', keys: ['Tab'], region: '.scroller' },
  {
    part: 'the main region of a page shell',
    story: 'layout-pageshell--overflowing-main',
    keys: ['Tab', 'Tab', 'Tab', 'Tab'],
    region: '.main-scroller',
  },
];

async function pressKeys(page: Page, keys: string[]): Promise<void> {
  for (const key of keys) {
    await page.keyboard.press(key);
  }
}

function countVisiblyOutlined(page: Page, selector: string): Promise<number> {
  return page.locator(selector).evaluateAll((elements) => {
    return elements.filter((element) => {
      const { outlineColor, outlineStyle } = getComputedStyle(element);
      return outlineStyle === 'solid' && outlineColor !== 'rgba(0, 0, 0, 0)';
    }).length;
  });
}

for (const { part, story, keys, outlined } of focusCases) {
  test(`${part} is outlined on keyboard focus in forced colors mode, where box-shadow is not drawn`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    await pressKeys(page, keys);
    await expect.poll(() => countVisiblyOutlined(page, outlined)).toBe(1);
  });
}

for (const { part, story, keys, region } of scrollRegions) {
  test(`${part} draws its focus outline inside its box, because everything around it is clipped`, async ({ page }) => {
    await openInForcedColors(page, story);
    await pressKeys(page, keys);
    const drawnEdges = await findEdgesDrawnByFocus(page, page.locator(region));
    expect(drawnEdges).toEqual(expect.arrayContaining(['top', 'right', 'left']));
  });
}

test('a focused table body drops its fade mask in forced colors mode, because the mask would hide the outline', async ({
  page,
}) => {
  await openInForcedColors(page, 'data-display-table--scroll-body-with-pagination');
  await page.keyboard.press('Tab');
  await expect(page.locator('ds-table .scroll')).toBeFocused();
  await expect(page.locator('ds-table .scroll')).toHaveCSS('mask-image', 'none');
});

test('a clickable table row shows its whole focus outline in forced colors mode, also over pinned cells', async ({
  page,
}) => {
  await page.setViewportSize({ width: 2100, height: 720 });
  await openInForcedColors(page, 'data-display-table--pinned-columns');
  await page.locator('ds-table').evaluate((table) => table.setAttribute('clickable-rows', ''));
  const row = page.locator('ds-table tr.clickable').first();
  await row.locator('.row-action').waitFor({ state: 'attached' });
  await page.keyboard.press('Tab');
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

test('a toast that takes focus is outlined in forced colors mode, where box-shadow is not drawn', async ({ page }) => {
  await openInForcedColors(page, 'feedback-toast--playground');
  const toast = page.locator('ds-toast').first();
  await toast.waitFor();
  await page.keyboard.press('Tab');
  await toast.evaluate((element: HTMLElement) => element.focus());
  await expect.poll(() => countVisiblyOutlined(page, 'ds-toast .notice')).toBe(1);
});

test('the active tile of a select shows its whole outline and loses it once focus leaves the field', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-select--multiple-preselected');
  await pressKeys(page, ['Tab', 'ArrowLeft']);
  const activeTile = page.locator('ds-select .tile-focused');
  await expect(activeTile).toHaveCSS('outline-offset', '-2px');
  await expect.poll(() => countVisiblyOutlined(page, '.tile-focused')).toBe(1);
  await page.keyboard.press('Tab');
  await expect(activeTile).toHaveCount(0);
});
