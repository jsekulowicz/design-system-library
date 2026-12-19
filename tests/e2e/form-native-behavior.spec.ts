import { test, expect, type Page } from '@playwright/test';
import { waitForControlsToSettle } from './form-controls/form-scope.js';

const STORY_URL = '/iframe.html?id=forms-textfield--playground&viewMode=story';

async function mountMarkup(page: Page, markup: string): Promise<void> {
  await page.goto(STORY_URL);
  await page.locator('ds-text-field').first().waitFor();
  await page.evaluate((html) => {
    document.querySelector('#storybook-root')!.innerHTML = html;
  }, markup);
  await waitForControlsToSettle(page);
}

function recordSubmittedEntries(page: Page, formIndex = 0): Promise<void> {
  return page.evaluate((index) => {
    const store = window as unknown as { submitted: string[][] | null };
    store.submitted = null;
    document.querySelectorAll('ds-form')[index]!.addEventListener('ds-submit', (event) => {
      const data = (event as CustomEvent<{ data: FormData }>).detail.data;
      store.submitted = Array.from(data.entries(), ([key, value]) => [key, String(value)]);
    });
  }, formIndex);
}

function readSubmittedEntries(page: Page): Promise<string[][] | null> {
  return page.evaluate(() => (window as unknown as { submitted: string[][] | null }).submitted);
}

function submitForm(page: Page, formIndex = 0): Promise<void> {
  return page.evaluate((index) => document.querySelectorAll('form')[index]!.requestSubmit(), formIndex);
}

test.describe('ds-form inside a native form', () => {
  test('resets a native input the user edited', async ({ page }) => {
    await mountMarkup(page, '<form><ds-form><input name="city" value="Oslo" /></ds-form></form>');
    await page.locator('input[name="city"]').fill('Bergen');

    await page.evaluate(() => document.querySelector('form')!.reset());

    await expect(page.locator('input[name="city"]')).toHaveValue('Oslo');
  });

  test('leaves a disabled selected option out of the submitted data', async ({ page }) => {
    await mountMarkup(
      page,
      '<form><ds-form><select name="size"><option value="s" selected disabled>S</option></select></ds-form></form>',
    );
    await recordSubmittedEntries(page);

    await submitForm(page);

    expect(await readSubmittedEntries(page)).toEqual([]);
  });

  test('submits when the user presses Enter in a text field', async ({ page }) => {
    await mountMarkup(page, '<form><ds-form><ds-text-field label="City" name="city"></ds-text-field></ds-form></form>');
    await recordSubmittedEntries(page);
    await page.locator('ds-text-field input').fill('Oslo');

    await page.keyboard.press('Enter');

    await expect.poll(() => readSubmittedEntries(page)).toEqual([['city', 'Oslo']]);
  });

  test('shows no error on a required field that is disabled when a submit fails', async ({ page }) => {
    await mountMarkup(
      page,
      `<form><ds-form>
        <ds-text-field label="Name" name="name" required></ds-text-field>
        <ds-text-field label="Code" name="code" required disabled></ds-text-field>
      </ds-form></form>`,
    );

    await submitForm(page);
    await waitForControlsToSettle(page);

    await expect(page.locator('ds-text-field[name="name"]')).toHaveAttribute('invalid');
    await expect(page.locator('ds-text-field[name="code"]')).not.toHaveAttribute('invalid');
  });

  test('submits without showing errors when the form has novalidate', async ({ page }) => {
    await mountMarkup(
      page,
      '<form novalidate><ds-form><ds-text-field label="Name" name="name" required></ds-text-field></ds-form></form>',
    );
    await recordSubmittedEntries(page);

    await submitForm(page);
    await waitForControlsToSettle(page);

    expect(await readSubmittedEntries(page)).toEqual([['name', '']]);
    await expect(page.locator('ds-text-field')).not.toHaveAttribute('invalid');
  });

  test('keeps the keys of a custom control that submits several entries', async ({ page }) => {
    await mountMarkup(page, '');
    await page.evaluate(() => {
      class FullNameControl extends HTMLElement {
        static formAssociated = true;
        connectedCallback(): void {
          const data = new FormData();
          data.append('first', 'Ada');
          data.append('last', 'Lovelace');
          this.attachInternals().setFormValue(data);
        }
      }
      customElements.define('test-full-name', FullNameControl);
      document.querySelector('#storybook-root')!.innerHTML =
        '<form><ds-form><test-full-name name="person"></test-full-name></ds-form></form>';
    });
    await recordSubmittedEntries(page);

    await submitForm(page);

    expect(await readSubmittedEntries(page)).toEqual([
      ['first', 'Ada'],
      ['last', 'Lovelace'],
    ]);
  });

  test('keeps the radios of two forms apart when they share a name', async ({ page }) => {
    const group = `<ds-radio-group name="color" label="Color" required>
      <ds-radio radio-value="red">Red</ds-radio><ds-radio radio-value="blue">Blue</ds-radio>
    </ds-radio-group>`;
    await mountMarkup(page, `<form><ds-form>${group}</ds-form></form><form><ds-form>${group}</ds-form></form>`);
    await recordSubmittedEntries(page, 0);

    await page.locator('form').nth(0).locator('ds-radio[radio-value="red"] label').click();
    await page.locator('form').nth(1).locator('ds-radio[radio-value="blue"] label').click();
    await submitForm(page, 0);

    expect(await readSubmittedEntries(page)).toEqual([['color', 'red']]);
  });
});
