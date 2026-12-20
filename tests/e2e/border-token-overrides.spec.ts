import { test, expect, type Page } from '@playwright/test';

const THICK_BORDERS = '--ds-border-hairline: 4px';

async function mountStory(page: Page, storyId: string, markup: string): Promise<void> {
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  await page.locator('#storybook-root *').first().waitFor();
  await page.evaluate((html) => {
    document.querySelector('#storybook-root')!.innerHTML = html;
  }, markup);
  await page.evaluate(() =>
    Promise.all(
      Array.from(
        document.querySelectorAll<HTMLElement & { updateComplete?: Promise<unknown> }>('*'),
        (element) => element.updateComplete,
      ),
    ),
  );
}

test('a multiple select with one row of tiles is as tall as a single select when a theme thickens borders', async ({
  page,
}) => {
  const options = JSON.stringify([{ value: 'red', label: 'Red' }]);
  await mountStory(
    page,
    'forms-select--playground',
    `<div style="${THICK_BORDERS}">
      <ds-select id="one" label="One" options='${options}' value="red"></ds-select>
      <ds-select id="many" label="Many" multiple options='${options}' values='["red"]'></ds-select>
    </div>`,
  );

  const heights = await page.evaluate(() =>
    ['one', 'many'].map(
      (id) => document.getElementById(id)!.shadowRoot!.querySelector('.trigger')!.getBoundingClientRect().height,
    ),
  );

  expect(heights[1]).toBe(heights[0]);
});

test('the table header height variable matches a header with a sort button when a theme thickens borders', async ({
  page,
}) => {
  await mountStory(
    page,
    'data-display-table--sortable',
    `<div style="${THICK_BORDERS}">
      <ds-table><ds-table-sort-button slot="header-name" column="Name">Name</ds-table-sort-button></ds-table>
    </div>`,
  );
  await page.evaluate(() => {
    Object.assign(document.querySelector('ds-table')!, {
      columns: [{ name: 'name', field: 'name', label: 'Name' }],
      rows: [{ name: 'Ada' }],
    });
  });
  await page.waitForTimeout(100);

  const { variable, header } = await page.evaluate(() => {
    const root = document.querySelector('ds-table')!.shadowRoot!;
    const probe = document.createElement('div');
    probe.style.height = 'var(--ds-table-header-height)';
    root.querySelector('table')!.before(probe);
    const measured = {
      variable: probe.getBoundingClientRect().height,
      header: root.querySelector('thead th')!.getBoundingClientRect().height,
    };
    probe.remove();
    return measured;
  });

  expect(variable).toBe(header);
});
