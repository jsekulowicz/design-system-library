import { test, expect, type Page } from '@playwright/test';
import {
  mountInForm,
  readVisibleErrors,
  setFieldsetDisabled,
  submitAndRead,
  waitForControlsToSettle,
} from './form-scope.js';

const RADIO_GROUP = `<ds-radio-group label="Field" name="field" error="Fill this in." required>
  <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta">Beta</ds-radio>
</ds-radio-group>`;

async function changeFromCode(page: Page, change: () => void): Promise<void> {
  await page.evaluate(change);
  await waitForControlsToSettle(page);
}

test.describe('a form control changed after it is on the page', () => {
  test('keeps blocking the submit with a custom error until the error is cleared', async ({ page }) => {
    await mountInForm(page, 'ds-form', '<ds-text-field label="Field" name="field" value="ada"></ds-text-field>');
    await changeFromCode(page, () => {
      document
        .querySelector<HTMLElement & { setCustomValidity(message: string): void }>('#scope ds-text-field')!
        .setCustomValidity('This name is taken.');
    });

    expect((await submitAndRead(page)).blocked).toBe(true);
    expect((await submitAndRead(page)).blocked).toBe(true);
    await changeFromCode(page, () => {
      document
        .querySelector<HTMLElement & { setCustomValidity(message: string): void }>('#scope ds-text-field')!
        .setCustomValidity('');
    });
    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['ada'] });
  });

  test('blocks the submit once an unchecked checkbox becomes required', async ({ page }) => {
    await mountInForm(page, 'form', '<ds-checkbox name="field">Agree</ds-checkbox>');

    await changeFromCode(page, () => {
      document.querySelector<HTMLElement & { required: boolean }>('#scope ds-checkbox')!.required = true;
    });

    expect((await submitAndRead(page)).blocked).toBe(true);
  });

  test('blocks the submit once the checked radio of a required group is removed', async ({ page }) => {
    await mountInForm(page, 'form', RADIO_GROUP.replace('required>', 'required value="alpha">'));

    await changeFromCode(page, () => document.querySelector('#scope ds-radio[radio-value="alpha"]')!.remove());

    expect((await submitAndRead(page)).blocked).toBe(true);
  });

  test('submits the new value of a checked radio', async ({ page }) => {
    await mountInForm(page, 'form', RADIO_GROUP.replace('required>', 'required value="alpha">'));

    await changeFromCode(page, () => {
      document.querySelector<HTMLElement & { radioValue: string }>('#scope ds-radio[radio-value="alpha"]')!.radioValue =
        'gamma';
    });

    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['gamma'] });
  });

  test('hides the group error once a value is set from code after a failed submit', async ({ page }) => {
    await mountInForm(page, 'form', RADIO_GROUP);
    await submitAndRead(page);

    await changeFromCode(page, () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-radio-group')!.value = 'beta';
    });

    expect(await readVisibleErrors(page)).toEqual([]);
  });

  test('ignores arrow keys in a radio group while its fieldset is disabled', async ({ page }) => {
    await mountInForm(page, 'form', `<fieldset>${RADIO_GROUP.replace('required>', 'value="alpha">')}</fieldset>`);
    await setFieldsetDisabled(page, true);

    await page.locator('#scope ds-radio[radio-value="alpha"] input').dispatchEvent('keydown', { key: 'ArrowRight' });
    await setFieldsetDisabled(page, false);

    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['alpha'] });
  });

  test('blocks the submit of a required, empty text area once its disabled fieldset is enabled', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      '<fieldset disabled><ds-text-area label="Field" name="field" required></ds-text-area></fieldset>',
    );
    await setFieldsetDisabled(page, false);

    expect((await submitAndRead(page)).blocked).toBe(true);
  });

  test('blocks the submit of a text field whose value stops matching a pattern set later', async ({ page }) => {
    await mountInForm(page, 'form', '<ds-text-field label="Field" name="field" value="abc"></ds-text-field>');
    await changeFromCode(page, () => {
      document.querySelector<HTMLElement & { pattern: string }>('#scope ds-text-field')!.pattern = '[0-9]+';
    });

    expect((await submitAndRead(page)).blocked).toBe(true);
  });

  test('submits the value a range input shows when its markup value is above the maximum', async ({ page }) => {
    await mountInForm(
      page,
      'form',
      '<ds-range-input label="Field" name="field" max="100" value="128"></ds-range-input>',
    );

    expect(await submitAndRead(page)).toEqual({ blocked: false, entries: ['100'] });
  });

  test('submits the same value as a native range input when max does not fall on a step', async ({ page }) => {
    await mountInForm(page, 'form', '<input type="range" name="field" max="10" step="3" value="18">');
    const native = await submitAndRead(page);
    await mountInForm(
      page,
      'form',
      '<ds-range-input label="Field" name="field" max="10" step="3" value="18"></ds-range-input>',
    );

    expect(await submitAndRead(page)).toEqual(native);
    expect(native).toEqual({ blocked: false, entries: ['9'] });
  });

  test('blocks the submit of a required select whose value is not one of its options', async ({ page }) => {
    const options = JSON.stringify([{ value: 'alpha', label: 'Alpha' }]);
    await mountInForm(
      page,
      'form',
      `<ds-select label="Field" name="field" required value="zeta" options='${options}'></ds-select>`,
    );

    expect(await submitAndRead(page)).toEqual({ blocked: true, entries: [] });
  });
});
