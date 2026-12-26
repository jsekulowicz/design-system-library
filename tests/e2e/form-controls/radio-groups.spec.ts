import { test, expect } from '@playwright/test';
import { mountInForm, mountPage, submitAndRead, waitForControlsToSettle } from './form-scope.js';

const RADIO_OUTSIDE_AND_INSIDE = `<ds-radio name="field" radio-value="outside" form="scope">Outside</ds-radio>
  <form id="scope"><ds-radio name="field" radio-value="inside" required>Inside</ds-radio></form>`;

test.describe('ds-radio groups that follow the form a radio belongs to', () => {
  test('lets the submit through once a radio linked from outside the form is checked', async ({ page }) => {
    await mountPage(page, RADIO_OUTSIDE_AND_INSIDE);
    await page.locator('ds-radio[radio-value="outside"] label').click();
    await waitForControlsToSettle(page);

    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['outside'] });
  });

  test('keeps only the incoming checked radio when it joins a group with a selection', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      `
      <ds-radio name="other" radio-value="alpha" checked>Alpha</ds-radio>
      <ds-radio name="field" radio-value="beta" checked>Beta</ds-radio>
    `,
    );

    await page
      .locator('ds-radio')
      .first()
      .evaluate((radio) => radio.setAttribute('name', 'field'));
    await waitForControlsToSettle(page);

    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['alpha'] });
  });

  test('blocks the submit again once the checked radio of a required group gets another name', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      `<ds-radio name="field" radio-value="alpha" required checked>Alpha</ds-radio>
      <ds-radio name="field" radio-value="beta" required>Beta</ds-radio>`,
    );
    await page.evaluate(() => {
      document.querySelector<HTMLElement & { name: string }>('ds-radio[radio-value="alpha"]')!.name = 'other';
    });
    await waitForControlsToSettle(page);

    expect(await submitAndRead(page)).toEqual({ blocked: true, entries: [] });
  });
});
