import { test, expect, type Locator, type Page } from '@playwright/test';

async function findContentInset(page: Page, storyId: string, width: number): Promise<number> {
  await page.setViewportSize({ width, height: 700 });
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  await page.locator('ds-page-shell > :not([slot])').first().waitFor();
  return page.evaluate(() => {
    const shell = document.querySelector('ds-page-shell')!;
    const main = shell.shadowRoot!.querySelector('main')!.getBoundingClientRect();
    const content = shell.querySelector(':scope > ds-breadcrumb, :scope > article')!.getBoundingClientRect();
    return Math.round(content.left - main.left);
  });
}

async function findVerticalCenter(target: Locator): Promise<number> {
  const box = (await target.boundingBox())!;
  return box.y + box.height / 2;
}

for (const width of [768, 1000, 1280]) {
  test(`the page content keeps 24px from an aside with a toggle in a ${width}px window`, async ({ page }) => {
    expect(await findContentInset(page, 'patterns-settingspage--page-with-sidenav', width)).toBe(24);
  });

  test(`a breadcrumb at the top is level with the aside toggle in a ${width}px window`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/iframe.html?id=patterns-settingspage--page-with-sidenav&viewMode=story');
    const toggle = page.locator('ds-page-shell [part~="aside-toggle"]');
    await toggle.waitFor();

    expect(await findVerticalCenter(page.locator('ds-breadcrumb'))).toBe(await findVerticalCenter(toggle));
  });
}

test('the page content keeps the phone spacing where the toggle is not shown', async ({ page }) => {
  expect(await findContentInset(page, 'patterns-settingspage--page-with-sidenav', 375)).toBe(16);
});

test('the page content keeps its spacing beside an aside without a toggle', async ({ page }) => {
  expect(await findContentInset(page, 'layout-pageshell--with-sidenav', 1280)).toBe(20);
});

test('the page content starts in line with a page header that does not scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto('/iframe.html?id=layout-pageshell--non-scrolling-page-header&viewMode=story');
  const heading = (await page.locator('ds-page-shell > header h1').boundingBox())!;
  const content = (await page.locator('ds-page-shell > section').first().boundingBox())!;

  expect(content.x).toBe(heading.x);
});
