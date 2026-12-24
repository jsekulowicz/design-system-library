import { expect, test, type Locator } from '@playwright/test';
import { openInForcedColors, readColor } from './forced-colors.js';

function readColors(locator: Locator, property: string): Promise<string[]> {
  return locator.evaluateAll((elements, name) => {
    return elements.map((element) => getComputedStyle(element).getPropertyValue(name));
  }, property);
}

for (const { part, story, swatch, count } of [
  { part: 'bar chart legend', story: 'data-display-barchart--grouped', swatch: '.legend-swatch', count: 3 },
  { part: 'pie chart legend', story: 'data-display-piechart--playground', swatch: '.legend-swatch', count: 5 },
  { part: 'heatmap legend', story: 'data-display-heatmapcalendar--activity', swatch: '.legend-cell', count: 5 },
  { part: 'share bar', story: 'data-display-sharebar--playground', swatch: '.segment', count: 5 },
  { part: 'share bar legend', story: 'data-display-sharebar--playground', swatch: '.swatch', count: 5 },
]) {
  test(`the ${part} keeps its own colors in forced colors mode, since the color tells the values apart`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    const swatches = page.locator(`#storybook-root ${swatch}`);
    await expect(swatches).toHaveCount(count);
    expect(new Set(await readColors(swatches, 'background-color')).size).toBe(count);
  });
}

test('the bar chart tooltip keeps the color of each series in forced colors mode', async ({ page }) => {
  await openInForcedColors(page, 'data-display-barchart--grouped');
  await page.locator('ds-bar-chart .bar').first().hover();
  const swatches = page.locator('.tooltip-swatch');
  await swatches.first().waitFor();
  const tooltipColors = await readColors(swatches, 'background-color');
  expect(new Set(tooltipColors).size).toBe(3);
  expect(tooltipColors).toEqual(await readColors(page.locator('ds-bar-chart .legend-swatch'), 'background-color'));
});

test('the icon tile of a share bar keeps the color of its segment in forced colors mode', async ({ page }) => {
  await openInForcedColors(page, 'data-display-sharebar--icon-on-a-leading-share');
  const shareBar = page.locator('ds-share-bar').first();
  const segmentColors = await readColors(shareBar.locator('.segment'), 'background-color');
  const tile = shareBar.locator('.segment-icon').first();
  expect(segmentColors).toContain(await readColor(tile, 'background-color'));
  expect(await readColor(tile, 'color')).not.toBe(await readColor(tile, 'background-color'));
  expect(new Set(segmentColors).size).toBe(segmentColors.length);
});

for (const [chart, story, text] of [
  ['bar chart', 'data-display-barchart--grouped', 'ds-bar-chart svg text'],
  ['heatmap', 'data-display-heatmapcalendar--activity', 'ds-heatmap-calendar svg text'],
] as const) {
  test(`the ${chart} writes its labels in the text color of forced colors mode, which SVG text does not get by itself`, async ({
    page,
  }) => {
    await openInForcedColors(page, story);
    const labels = page.locator(text);
    await labels.first().waitFor();
    const textColor = await readColor(page.locator('ds-bar-chart, ds-heatmap-calendar').locator('.legend'), 'color');
    expect(new Set(await readColors(labels, 'fill'))).toEqual(new Set([textColor]));
  });
}

test('a progress bar shows how full it is in forced colors mode, where author backgrounds are replaced', async ({
  page,
}) => {
  await openInForcedColors(page, 'feedback-progress-bar--with-a-leading-icon');
  const progressBar = page.locator('ds-progress-bar').first();
  const emptyColor = await readColor(progressBar.locator('.track'), 'background-color');
  expect(await readColor(progressBar.locator('.indicator'), 'background-color')).not.toBe(emptyColor);
  expect(await readColor(progressBar.locator('.leading'), 'background-color')).toBe(emptyColor);
});
