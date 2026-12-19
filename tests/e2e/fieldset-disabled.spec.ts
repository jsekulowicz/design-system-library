import { test, expect } from '@playwright/test';

test('a text field disabled only by its fieldset looks disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-textfield--playground&viewMode=story');
  const field = page.locator('ds-text-field').first();
  await field.waitFor();
  await field.evaluate((element) => {
    const fieldset = document.createElement('fieldset');
    element.replaceWith(fieldset);
    fieldset.append(element);
    fieldset.disabled = true;
  });

  const opacity = await field.evaluate(
    (element) => getComputedStyle(element.shadowRoot!.querySelector('.field-control')!).opacity,
  );
  expect(opacity).toBe('0.5');
  await expect(field.locator('input')).toBeDisabled();
});
