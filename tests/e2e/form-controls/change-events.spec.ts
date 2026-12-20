import { test, expect, type Page } from '@playwright/test';
import { mountInForm } from './form-scope.js';

const OPTIONS = JSON.stringify([
  { value: 'alpha', label: 'Alpha' },
  { value: 'beta', label: 'Beta' },
]);

function recordDataOnChange(page: Page, selector: string): Promise<void> {
  return page.evaluate((target) => {
    const store = window as unknown as { dataOnChange: string[] | null };
    store.dataOnChange = null;
    const form = document.getElementById('scope') as HTMLFormElement;
    form.querySelector(target)!.addEventListener('ds-change', () => {
      store.dataOnChange = new FormData(form).getAll('field').map(String);
    });
  }, selector);
}

function readDataOnChange(page: Page): Promise<string[] | null> {
  return page.evaluate(() => (window as unknown as { dataOnChange: string[] | null }).dataOnChange);
}

test.describe('the form data read inside ds-change', () => {
  test('holds every option picked so far in a multiple select', async ({ page }) => {
    await mountInForm(page, 'form', `<ds-select label="Field" name="field" multiple options='${OPTIONS}'></ds-select>`);
    await recordDataOnChange(page, 'ds-select');

    await page.locator('#scope ds-select .trigger').click();
    await page.locator('#scope ds-select ds-select-option', { hasText: 'Alpha' }).click();
    await page.locator('#scope ds-select ds-select-option', { hasText: 'Beta' }).click();

    expect(await readDataOnChange(page)).toEqual(['alpha', 'beta']);
  });

  test('holds every option picked so far in a multiple searchable select', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      `<ds-searchable-select label="Field" name="field" multiple options='${OPTIONS}'></ds-searchable-select>`,
    );
    await recordDataOnChange(page, 'ds-searchable-select');

    await page.locator('#scope ds-searchable-select input').click();
    await page.locator('#scope ds-searchable-select ds-select-option', { hasText: 'Alpha' }).click();
    await page.locator('#scope ds-searchable-select ds-select-option', { hasText: 'Beta' }).click();

    expect(await readDataOnChange(page)).toEqual(['alpha', 'beta']);
  });

  test('holds the value of a checkbox the user just checked', async ({ page }) => {
    await mountInForm(page, 'form', '<ds-checkbox name="field" checkbox-value="yes">Agree</ds-checkbox>');
    await recordDataOnChange(page, 'ds-checkbox');

    await page.locator('#scope ds-checkbox label').click();

    expect(await readDataOnChange(page)).toEqual(['yes']);
  });

  test('holds only the radio the user just picked', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      `<ds-radio-group label="Field" name="field">
        <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta">Beta</ds-radio>
      </ds-radio-group>`,
    );
    await page.locator('#scope ds-radio[radio-value="alpha"] label').click();
    await recordDataOnChange(page, 'ds-radio-group');

    await page.locator('#scope ds-radio[radio-value="beta"] label').click();

    expect(await readDataOnChange(page)).toEqual(['beta']);
  });

  test('holds the radio the user moved to with an arrow key', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      `<ds-radio-group label="Field" name="field" value="alpha">
        <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta">Beta</ds-radio>
      </ds-radio-group>`,
    );
    await recordDataOnChange(page, 'ds-radio-group');

    await page.locator('#scope ds-radio[radio-value="alpha"] input').focus();
    await page.keyboard.press('ArrowRight');

    expect(await readDataOnChange(page)).toEqual(['beta']);
  });
});
