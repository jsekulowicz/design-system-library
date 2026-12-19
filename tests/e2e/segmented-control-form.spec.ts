import { test, expect, type Locator, type Page } from '@playwright/test';

const storyUrl = '/iframe.html?id=forms-segmentedcontrol--with-icons&viewMode=story';

async function mountInsideForm(page: Page): Promise<Locator> {
  await page.goto(storyUrl);
  const control = page.locator('ds-segmented-control').first();
  await control.waitFor();
  await control.evaluate((element) => {
    const form = document.createElement('form');
    element.setAttribute('name', 'guidance');
    element.replaceWith(form);
    form.append(element);
  });
  return control;
}

function readFormValue(control: Locator): Promise<FormDataEntryValue | null> {
  return control.evaluate((element) => new FormData(element.closest('form')!).get('guidance'));
}

test.describe('a segmented control inside a form', () => {
  test('sends the selected value under its name', async ({ page }) => {
    const control = await mountInsideForm(page);

    await control.getByRole('radio', { name: 'Off' }).click();

    await expect.poll(() => readFormValue(control)).toBe('off');
  });

  test('goes back to its value attribute when the form resets', async ({ page }) => {
    const control = await mountInsideForm(page);
    await control.getByRole('radio', { name: 'Off' }).click();

    await control.evaluate((element) => element.closest('form')!.reset());

    await expect(control.getByRole('radio', { name: 'Full' })).toHaveAttribute('aria-checked', 'true');
    await expect.poll(() => readFormValue(control)).toBe('full');
  });

  test('blocks the form while it is required and nothing is selected', async ({ page }) => {
    const control = await mountInsideForm(page);

    const valid = await control.evaluate(async (element) => {
      const field = element as HTMLElement & { value: string; required: boolean; updateComplete: Promise<unknown> };
      field.required = true;
      field.value = '';
      await field.updateComplete;
      return field.closest('form')!.checkValidity();
    });

    expect(valid).toBe(false);
  });

  test('focuses its selected-or-first segment and shows its error when a required submit fails', async ({ page }) => {
    const control = await mountInsideForm(page);
    await control.evaluate(async (element) => {
      const field = element as HTMLElement & { value: string; required: boolean; updateComplete: Promise<unknown> };
      field.required = true;
      field.value = '';
      await field.updateComplete;
      field.closest('form')!.requestSubmit();
    });

    await expect(control).toHaveAttribute('invalid', '');
    await expect(control.getByRole('radio', { name: 'Off' })).toBeFocused();
  });

  test('is enabled again when its fieldset is enabled again', async ({ page }) => {
    const control = await mountInsideForm(page);
    await control.evaluate((element) => {
      const fieldset = document.createElement('fieldset');
      element.replaceWith(fieldset);
      fieldset.append(element);
      fieldset.disabled = true;
    });
    await expect(control.getByRole('radio', { name: 'Off' })).toBeDisabled();

    await control.evaluate((element) => {
      element.closest('fieldset')!.disabled = false;
    });

    await expect(control.getByRole('radio', { name: 'Off' })).toBeEnabled();
    await expect(control).not.toHaveAttribute('disabled');
  });
});
