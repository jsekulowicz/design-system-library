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
  ['overlays-dialog', '@ds-click='],
  ['overlays-drawer', '@ds-click='],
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

test('the empty table example leaves out the elements and shared data that its preview does not show', async ({
  page,
}) => {
  const examples = await readExamples(page, 'data-display-table');
  const emptyTable = examples.find((code) => code.includes('No people yet.'));
  expect(emptyTable).toContain('BASIC_COLUMNS');
  expect(emptyTable).toContain('button/define');
  expect(emptyTable).not.toMatch(/text-field|badge|PEOPLE|RICH_COLUMNS|money/);
});

test('the color picker examples include the preset palette when the picker offers swatches', async ({ page }) => {
  for (const code of await readExamples(page, 'forms-colorpicker')) {
    if (!code.includes('label="Custom color"')) {
      expect(code).toContain('.colors=');
      expect(code).toContain('value:');
    }
  }
});

test('the toast examples include the actions that create and dismiss messages', async ({ page }) => {
  const examples = await readExamples(page, 'feedback-toast');
  for (const code of examples) {
    expect(code).toContain("from 'lit'");
    expect(code).not.toContain('ds-story-persistent');
  }
  const interactive = examples.filter((code) => code.includes('@ds-click='));
  expect(interactive).toHaveLength(5);
  expect(interactive.join('\n')).toContain('controller.dismiss()');
});

test('the inline Undo action replaces the deletion message with a confirmation', async ({ page }) => {
  await page.goto('/iframe.html?id=feedback-toast--with-action&viewMode=story');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('ds-toast')).toHaveJSProperty('heading', 'Item restored');
  await expect(page.locator('ds-toast')).toContainText('The item is back in its original folder.');
});
