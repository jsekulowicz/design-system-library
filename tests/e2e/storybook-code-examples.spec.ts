import { expect, test, type Page } from '@playwright/test';

async function readExamples(page: Page, id: string): Promise<string[]> {
  await page.goto(`/iframe.html?id=${id}--docs&viewMode=docs`);
  await page.getByRole('tab', { name: 'Examples', exact: true }).click();
  const switches = page.getByRole('switch', { name: 'Show code' });
  await expect(switches.first()).toBeVisible();
  const count = await switches.count();
  for (let index = 0; index < count; index++) {
    await switches.first().click();
  }
  const examples = page.locator('.sbdocs-preview:visible pre:visible');
  await expect(examples).toHaveCount(count);
  return examples.allInnerTexts();
}

for (const [id, binding] of [
  ['data-display-sharebar', '.data='],
  ['data-display-barchart', '.series='],
  ['data-display-piechart', '.data='],
  ['forms-searchableselect', '@ds-search='],
  ['forms-segmentedcontrol', '.options='],
  ['forms-select', '.options='],
] as const) {
  test(`the ${id} examples keep their Lit imports and bindings when copied`, async ({ page }) => {
    for (const code of await readExamples(page, id)) {
      if (code.trimStart().startsWith('<ds-pie-chart loading') || code.includes('Loading options...')) {
        continue;
      }
      expect(code).toContain("from 'lit'");
      expect(code).toContain(binding);
    }
  });
}

test('the table examples include the data and events needed to reproduce the preview', async ({ page }) => {
  for (const code of await readExamples(page, 'data-display-table')) {
    if (code.includes('skeleton-rows=')) {
      continue;
    }
    expect(code).not.toContain("from './people'");
    expect(code).toContain("from 'lit'");
    if (code.includes('<ds-table-pagination')) {
      expect(code).toContain('@ds-page-change=');
    }
    if (!code.includes('<ds-table-pagination') || code.includes('</ds-table>')) {
      expect(code).toContain('.rows=');
      expect(code).toContain('.columns=');
    }
  }
});
