import type { Locator, Page } from '@playwright/test';

export async function openStory(page: Page, story: string): Promise<void> {
  await page.goto(`/iframe.html?id=${story}&viewMode=story`);
  await page.locator('#storybook-root [data-ds]').first().waitFor();
}

export async function openInForcedColors(page: Page, story: string): Promise<void> {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await openStory(page, story);
}

export function readColor(locator: Locator, property: string, pseudo?: string): Promise<string> {
  return locator.evaluate(
    (element, [name, pseudoElement]) => getComputedStyle(element, pseudoElement).getPropertyValue(name!),
    [property, pseudo],
  );
}
