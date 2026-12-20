import { test, expect } from '@playwright/test';
import { FORM_CONTROL_CASES } from './form-control-cases.js';
import {
  isFocusOnFirstInvalidControl,
  mountInForm,
  readVisibleErrors,
  readFormControlStates,
  resetForm,
  setFieldsetDisabled,
  submitAndRead,
  waitForControlsToSettle,
  type FormContainer,
} from './form-scope.js';
import { readVisibleState } from './visible-state.js';

const CONTAINERS: FormContainer[] = ['form', 'ds-form'];

for (const container of CONTAINERS) {
  for (const control of FORM_CONTROL_CASES) {
    test.describe(`${control.title} inside a ${container}`, () => {
      test('submits the starting value from its markup', async ({ page }) => {
        await mountInForm(page, container, control.filled);

        expect(await submitAndRead(page)).toEqual({ blocked: false, entries: control.filledEntries });
      });

      test('submits and shows a value changed from code', async ({ page }) => {
        await mountInForm(page, container, control.filled);
        const startingState = await readVisibleState(page);

        await page.evaluate(control.changeValue);
        await waitForControlsToSettle(page);

        expect(await submitAndRead(page)).toEqual({ blocked: false, entries: control.changedEntries });
        expect(await readVisibleState(page)).not.toEqual(startingState);
      });

      test('goes back to its starting value and look when the form resets', async ({ page }) => {
        await mountInForm(page, container, control.filled);
        const startingState = await readVisibleState(page);
        await page.evaluate(control.changeValue);
        await waitForControlsToSettle(page);

        await resetForm(page);

        expect(await readVisibleState(page)).toEqual(startingState);
        expect(await submitAndRead(page)).toEqual({ blocked: false, entries: control.filledEntries });
      });

      test('is left out of the data while its fieldset is disabled and comes back once it is enabled', async ({
        page,
      }) => {
        await mountInForm(page, container, `<fieldset>${control.filled}</fieldset>`);

        await setFieldsetDisabled(page, true);
        expect(await readFormControlStates(page)).not.toContainEqual(expect.objectContaining({ disabled: false }));
        expect(await submitAndRead(page)).toEqual({ blocked: false, entries: [] });

        await setFieldsetDisabled(page, false);
        expect(await readFormControlStates(page)).not.toContainEqual(expect.objectContaining({ disabled: true }));
        expect(await readFormControlStates(page)).not.toContainEqual(
          expect.objectContaining({ disabledAttribute: true }),
        );
        expect(await submitAndRead(page)).toEqual({ blocked: false, entries: control.filledEntries });
      });

      const emptyRequired = control.emptyRequired;
      if (emptyRequired === null) {
        return;
      }

      test('blocks the submit while it is required and empty, and lets it through once it has a value', async ({
        page,
      }) => {
        await mountInForm(page, container, emptyRequired);

        expect(await submitAndRead(page)).toEqual({ blocked: true, entries: [] });

        await page.evaluate(control.changeValue);
        await waitForControlsToSettle(page);
        expect((await submitAndRead(page)).blocked).toBe(false);
      });

      test('hides the error a failed submit showed when the form resets', async ({ page }) => {
        await mountInForm(page, container, emptyRequired);
        const startingState = await readVisibleState(page);
        await submitAndRead(page);

        await resetForm(page);

        expect(await readVisibleErrors(page)).toEqual([]);
        expect(await readVisibleState(page)).toEqual(startingState);
      });

      if (control.hasNoErrorState) {
        return;
      }

      test('moves focus onto its first invalid control when a required submit fails', async ({ page }) => {
        await mountInForm(page, container, emptyRequired);

        await submitAndRead(page);

        expect(await isFocusOnFirstInvalidControl(page)).toBe(true);
      });

      test('shows its error message when a required submit fails', async ({ page }) => {
        await mountInForm(page, container, emptyRequired);

        await submitAndRead(page);

        expect(await readVisibleErrors(page)).toContain('Fill this in.');
      });
    });
  }
}
