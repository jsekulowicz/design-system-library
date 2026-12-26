import { test, expect, type Page } from '@playwright/test';

type UpdatingElement = HTMLElement & { updateComplete: Promise<boolean> };

async function openTiles(page: Page): Promise<void> {
  await page.goto('/iframe.html?id=data-display-card--compact-tiles&viewMode=story');
  await page.locator('ds-card ds-icon svg').last().waitFor();
}

test('cards in a flex row are wide enough to keep their content inside', async ({ page }) => {
  await openTiles(page);
  const tiles = page.locator('ds-card');
  await expect(tiles).toHaveCount(3);

  for (const tile of await tiles.all()) {
    const frame = (await tile.boundingBox())!;
    const icon = (await tile.locator('ds-icon').boundingBox())!;
    expect(icon.x).toBeGreaterThan(frame.x);
    expect(icon.x + icon.width).toBeLessThan(frame.x + frame.width);
  }
});

test('a horizontal card still stacks its content when the card gets narrow', async ({ page }) => {
  await openTiles(page);
  const directions = await page.evaluate(() => {
    const row = document.querySelector('ds-card')!.parentElement!;
    row.style.display = 'block';
    row.innerHTML = [300, 600]
      .map((width) => `<ds-card orientation="horizontal" style="width: ${width}px">Text</ds-card>`)
      .join('');
    return Promise.all(
      Array.from(row.querySelectorAll<UpdatingElement>('ds-card'), async (card) => {
        await card.updateComplete;
        return getComputedStyle(card.shadowRoot!.querySelector('.card')!).flexDirection;
      }),
    );
  });

  expect(directions).toEqual(['column', 'row']);
});
