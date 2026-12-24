import { expect, test, type Locator } from '@playwright/test';
import { openInForcedColors } from './forced-colors.js';

function readColor(locator: Locator, property: string, pseudo?: string): Promise<string> {
  return locator.evaluate(
    (element, [name, pseudoElement]) => getComputedStyle(element, pseudoElement).getPropertyValue(name!),
    [property, pseudo],
  );
}

test('a checked checkbox draws its check mark in forced colors mode, where the box loses its accent background', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-checkbox--states');
  const checkbox = page.locator('ds-checkbox[checked]').first();
  const textColor = await readColor(checkbox.locator('[part="label"]'), 'color');
  expect(await readColor(checkbox.locator('.check'), 'color')).toBe(textColor);
});

test('a checked radio draws its dot in forced colors mode, where author backgrounds are replaced', async ({ page }) => {
  await openInForcedColors(page, 'forms-radio--group');
  const control = page.locator('ds-radio').first().locator('.control');
  await page.locator('ds-radio').first().click();
  const circleBackground = await readColor(control, 'background-color');
  expect(await readColor(control, 'background-color', '::after')).not.toBe(circleBackground);
});

test('color picker swatches keep their own colors in forced colors mode, since the color is the content', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-colorpicker--playground');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  const swatches = page.locator('ds-color-picker-swatch');
  await swatches.first().waitFor();
  const backgrounds = await swatches.evaluateAll((elements) => {
    return elements.map((element) => getComputedStyle(element).backgroundColor);
  });
  expect(new Set(backgrounds).size).toBe(backgrounds.length);
  await swatches.first().click();
  expect(await readColor(page.locator('ds-color-picker .preview'), 'background-color')).toBe(backgrounds[0]);
});

test('a compact color picker keeps the chosen color on its trigger in forced colors mode', async ({ page }) => {
  await openInForcedColors(page, 'forms-colorpicker--compact-in-text-field');
  const picker = page.locator('ds-color-picker').first();
  await picker.evaluate((element) => Object.assign(element, { value: '#ff0000' }));
  const trigger = picker.locator('.trigger button');
  await expect.poll(() => readColor(trigger, 'background-color')).toBe('rgb(255, 0, 0)');
});

test('a slider draws its track, its filled part and its ticks in forced colors mode, where author backgrounds are replaced', async ({
  page,
}) => {
  await openInForcedColors(page, 'forms-rangeinput--steps');
  const slider = page.locator('ds-range-input').first();
  await slider.evaluate((element) => element.setAttribute('ticks', ''));
  await slider.locator('.tick').first().waitFor();
  const pageBackground = await readColor(slider.locator('.track'), 'background-color');
  expect(await readColor(slider.locator('.track'), 'outline-style')).toBe('solid');
  expect(await readColor(slider.locator('.fill'), 'background-color')).not.toBe(pageBackground);
  expect(await readColor(slider.locator('.tick').last(), 'background-color')).not.toBe(pageBackground);
});

test('the filled part of an invalid slider stays visible in forced colors mode', async ({ page }) => {
  await openInForcedColors(page, 'forms-rangeinput--invalid');
  const slider = page.locator('ds-range-input[invalid]').first();
  const pageBackground = await readColor(slider.locator('.track'), 'background-color');
  expect(await readColor(slider.locator('.fill'), 'background-color')).not.toBe(pageBackground);
});
