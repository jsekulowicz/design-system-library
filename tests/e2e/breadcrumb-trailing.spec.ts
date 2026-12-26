import { test, expect, type Page } from '@playwright/test';

const STORY_URL = '/iframe.html?id=navigation-breadcrumb--with-trailing-control&viewMode=story';
const WIDTHS = Array.from({ length: 65 }, (_, index) => 160 + index * 4.1);

async function findWidthsWithControlApart(page: Page): Promise<number[]> {
  return page.evaluate((widths) => {
    const breadcrumb = document.querySelector<HTMLElement>('ds-breadcrumb')!;
    return widths.filter((width) => {
      breadcrumb.style.width = `${width}px`;
      const frame = breadcrumb.getBoundingClientRect();
      const item = breadcrumb.querySelector('[current]')!.getBoundingClientRect();
      const control = breadcrumb.querySelector('[slot="trailing"]')!.getBoundingClientRect();
      const sharesLine = control.top < item.bottom && control.bottom > item.top;
      const followsItem = control.left >= item.right && control.left - item.right < 10;
      return !sharesLine || !followsItem || control.right > frame.right + 1;
    });
  }, WIDTHS);
}

test.beforeEach(async ({ page }) => {
  await page.goto(STORY_URL);
  await page.locator('ds-breadcrumb-item[current]').waitFor();
  await page.evaluate(() => document.fonts.ready.then(() => new Promise(requestAnimationFrame)));
});

test('the control after a breadcrumb stays beside the current item at every width', async ({ page }) => {
  expect(await findWidthsWithControlApart(page)).toEqual([]);
});

test('the control after a breadcrumb stays beside a current item that is wider than the row', async ({ page }) => {
  await page.locator('ds-breadcrumb-item[current]').evaluate((item) => {
    item.textContent = 'Roadmap for the second quarter with every team and every open question';
  });

  expect(await findWidthsWithControlApart(page)).toEqual([]);
});
