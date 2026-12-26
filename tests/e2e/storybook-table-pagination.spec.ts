import { expect, test } from '@playwright/test';
import { openStory } from './forced-colors.js';

test('the scrolling table keeps the page summary in sync with the rows after a page or size change', async ({
  page,
}) => {
  await openStory(page, 'data-display-table--scroll-body-with-pagination');
  const pagination = page.locator('ds-table-pagination');
  const summary = pagination.getByRole('status');
  const rows = page.locator('ds-table tbody tr');

  await pagination.getByRole('button', { name: 'Next page' }).click();
  await expect(summary).toHaveText('Showing 6-8 of 8');
  await expect(rows).toHaveCount(3);
  await expect(rows.first()).toContainText('Ken Thompson');

  await pagination.getByRole('combobox').selectOption('8');
  await expect(summary).toHaveText('Showing 1-8 of 8');
  await expect(rows).toHaveCount(8);
  await expect(rows.first()).toContainText('Ada Lovelace');
});
