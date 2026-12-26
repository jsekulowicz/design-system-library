import { test, expect } from '@playwright/test';
import { mountInForm, submitAndRead, waitForControlsToSettle } from './form-scope.js';

const REQUIRED_GROUP = `<ds-checkbox-group label="Field" error="Choose one." name="field" required>
  <ds-checkbox checkbox-value="alpha" checked>Alpha</ds-checkbox><ds-checkbox checkbox-value="beta">Beta</ds-checkbox>
</ds-checkbox-group>`;

test.describe('a required checkbox group whose only checked box goes away', () => {
  test('blocks the submit once that box is removed', async ({ page }) => {
    await mountInForm(page, 'form', REQUIRED_GROUP);
    await page.evaluate(() => document.querySelector('#scope ds-checkbox[checkbox-value="alpha"]')!.remove());
    await waitForControlsToSettle(page);

    expect(await submitAndRead(page)).toEqual({ blocked: true, entries: [] });
  });

  test('blocks the submit once that box is disabled', async ({ page }) => {
    await mountInForm(page, 'form', REQUIRED_GROUP);
    await page.evaluate(() => {
      document.querySelector<HTMLElement & { disabled: boolean }>(
        '#scope ds-checkbox[checkbox-value="alpha"]',
      )!.disabled = true;
    });
    await waitForControlsToSettle(page);

    expect(await submitAndRead(page)).toEqual({ blocked: true, entries: [] });
    await expect(page.getByText('Choose one.')).toBeVisible();

    await page
      .locator('ds-checkbox')
      .first()
      .evaluate((box) => box.removeAttribute('disabled'));
    await expect(page.getByText('Choose one.')).toHaveCount(0);
    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['alpha'] });
  });
});
