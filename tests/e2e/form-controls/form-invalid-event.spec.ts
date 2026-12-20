import { test, expect, type Page } from '@playwright/test';
import { mountInForm } from './form-scope.js';

const TWO_REQUIRED_FIELDS = `<ds-text-field label="First" name="first" required></ds-text-field>
  <ds-text-field label="Second" name="second" required></ds-text-field>
  <button type="submit" slot="actions">Send</button>`;

async function countInvalidEvents(page: Page): Promise<() => Promise<number>> {
  await page.evaluate(() => {
    const store = window as unknown as { invalidCount: number };
    store.invalidCount = 0;
    document.querySelector('ds-form')!.addEventListener('ds-invalid', () => {
      store.invalidCount += 1;
    });
  });
  return () => page.evaluate(() => (window as unknown as { invalidCount: number }).invalidCount);
}

test.describe('ds-form with two invalid fields', () => {
  test('emits ds-invalid once when a native submit button is clicked', async ({ page }) => {
    await mountInForm(page, 'ds-form', TWO_REQUIRED_FIELDS);
    const readCount = await countInvalidEvents(page);

    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(50);

    expect(await readCount()).toBe(1);
  });

  test('emits ds-invalid once when code checks the form, as the native invalid event fires then too', async ({
    page,
  }) => {
    await mountInForm(page, 'ds-form', TWO_REQUIRED_FIELDS);
    const readCount = await countInvalidEvents(page);

    await page.evaluate(() => (document.getElementById('scope') as HTMLFormElement).checkValidity());
    await page.waitForTimeout(50);

    expect(await readCount()).toBe(1);
  });
});
