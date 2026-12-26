import { expect, test } from '@playwright/test';

test('story loading is themed before the story module resolves', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('ds-storybook-theme', 'dark'));
  await page.route(/\/assets\/tooltip\.stories-[^/]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  const navigation = page.goto('/iframe.html?id=overlays-tooltip--playground&viewMode=story');
  const loader = page.locator('.sb-preparing-story .sb-loader');
  await expect(loader).toBeVisible();
  await expect(page.locator('.sb-preparing-story')).toHaveAttribute('role', 'status');
  await expect(page.locator('.sb-preparing-story')).toHaveAttribute('aria-label', 'Loading story...');
  await expect(page.locator('html')).toHaveAttribute('data-ds-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(34, 36, 37)');
  await expect(loader).toHaveCSS('width', '40px');
  await expect(loader).toHaveCSS('height', '40px');
  await expect(loader).toHaveCSS('position', 'absolute');
  await expect(loader).toHaveCSS('border-top-width', '3px');
  await expect(loader).toHaveCSS('animation-duration', '0.7s');
  await navigation;
});

test('docs use a stable loading gate until content and fonts are ready', async ({ page }) => {
  await page.route(/\/assets\/spacing(?:\.mdx)?-[^/]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  const navigation = page.goto('/iframe.html?id=foundations-spacing--docs&viewMode=docs');
  const loader = page.locator('.sb-preparing-docs');
  await expect(loader).toBeVisible();
  await expect(loader).toHaveAttribute('role', 'status');
  await expect(loader).toHaveAttribute('aria-label', 'Loading documentation...');
  await expect(loader).toHaveCSS('display', 'flex');
  await expect(loader).toHaveCSS('align-items', 'center');
  await expect(loader).toHaveCSS('justify-content', 'center');
  await expect
    .poll(() => loader.evaluate((element) => getComputedStyle(element, '::after').content))
    .toContain('Loading documentation...');
  await navigation;
  await expect(page.locator('html')).toHaveAttribute('data-ds-docs-ready', 'true');
  await expect(loader).toBeHidden();
  await expect(page.locator('.sbdocs-content')).toBeVisible();
});

test('docs remain hidden while asynchronous code blocks render', async ({ page }) => {
  let releaseHighlighter: (() => void) | undefined;
  let signalHighlighter: (() => void) | undefined;
  const highlighterRequested = new Promise<void>((resolve) => {
    signalHighlighter = resolve;
  });
  const highlighterReleased = new Promise<void>((resolve) => {
    releaseHighlighter = resolve;
  });
  await page.route(/\/assets\/syntaxhighlighter-[^/]+\.js$/, async (route) => {
    signalHighlighter?.();
    await highlighterReleased;
    await route.continue();
  });

  const navigation = page.goto('/iframe.html?id=data-display-heatmapcalendar--docs&viewMode=docs');
  await highlighterRequested;
  await expect(page.locator('.sbdocs-content pre > div:only-child:empty')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('data-ds-docs-ready', 'false');
  await expect(page.locator('.sb-preparing-docs')).toBeVisible();
  await expect(page.locator('#storybook-docs')).toHaveCSS('visibility', 'hidden');

  releaseHighlighter?.();
  await navigation;
  await expect(page.locator('.sbdocs-content > pre .docblock-source')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-ds-docs-ready', 'true');
});

test('docs remain hidden until the initial layout stops changing', async ({ page }) => {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const content = document.querySelector('.sbdocs-content');
      if (!content) {
        return;
      }
      observer.disconnect();
      window.setTimeout(() => {
        const block = document.createElement('div');
        block.style.height = '100px';
        content.append(block);
        const docs = document.querySelector('#storybook-docs')!;
        block.dataset['readyAtChange'] = document.documentElement.getAttribute('data-ds-docs-ready') ?? '';
        block.dataset['visibilityAtChange'] = getComputedStyle(docs).visibility;
      }, 100);
    });
    observer.observe(document, { childList: true, subtree: true });
  });
  await page.goto('/iframe.html?id=actions-button--docs&viewMode=docs');
  const block = page.locator('[data-ready-at-change]');
  await expect(block).toHaveAttribute('data-ready-at-change', 'false');
  await expect(block).toHaveAttribute('data-visibility-at-change', 'hidden');
  await expect(page.locator('html')).toHaveAttribute('data-ds-docs-ready', 'true');
  const heightAtReveal = await page
    .locator('.sbdocs-content')
    .evaluate((element) => element.getBoundingClientRect().height);
  await page.waitForTimeout(400);
  const settledHeight = await page
    .locator('.sbdocs-content')
    .evaluate((element) => element.getBoundingClientRect().height);
  expect(settledHeight).toBe(heightAtReveal);
});

test('docs navigation reapplies the loading gate before revealing the next page', async ({ page }) => {
  let releaseHighlighter: (() => void) | undefined;
  let signalHighlighter: (() => void) | undefined;
  const highlighterRequested = new Promise<void>((resolve) => {
    signalHighlighter = resolve;
  });
  const highlighterReleased = new Promise<void>((resolve) => {
    releaseHighlighter = resolve;
  });
  await page.route(/\/assets\/syntaxhighlighter-[^/]+\.js$/, async (route) => {
    signalHighlighter?.();
    await highlighterReleased;
    await route.continue();
  });

  await page.goto('/?path=/docs/actions-button--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await expect(preview.locator('html')).toHaveAttribute('data-ds-docs-ready', 'true');

  const link = page.locator('a[href*="/docs/data-display-heatmapcalendar--docs"]').first();
  await link.click();
  await highlighterRequested;
  await expect(preview.locator('html')).toHaveAttribute('data-ds-docs-ready', 'false');
  await expect(preview.locator('#storybook-docs')).toHaveCSS('visibility', 'hidden');
  await expect(preview.locator('.sb-preparing-docs')).toBeVisible();
  releaseHighlighter?.();
  await expect(preview.locator('html')).toHaveAttribute('data-ds-docs-ready', 'true');
  await expect(preview.locator('.sbdocs-content > pre .docblock-source')).toBeVisible();

  const heightAtReveal = await preview
    .locator('.sbdocs-content')
    .evaluate((element) => element.getBoundingClientRect().height);
  await page.waitForTimeout(400);
  const settledHeight = await preview
    .locator('.sbdocs-content')
    .evaluate((element) => element.getBoundingClientRect().height);
  expect(settledHeight).toBe(heightAtReveal);
});

test('cached docs navigation skips the stability overlay', async ({ page }) => {
  await page.goto('/?path=/docs/actions-button--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await expect(preview.getByRole('heading', { name: 'Button', level: 1 })).toBeVisible();

  await page.locator('a[href*="/docs/data-display-heatmapcalendar--docs"]').first().click();
  await expect(preview.getByRole('heading', { name: 'HeatmapCalendar', level: 1 })).toBeVisible();
  await page.locator('a[href*="/docs/actions-button--docs"]').first().click();
  await expect(preview.getByRole('heading', { name: 'Button', level: 1 })).toBeVisible();

  await preview.locator('html').evaluate((root) => {
    root.setAttribute('data-ready-history', root.getAttribute('data-ds-docs-ready') ?? '');
    const observer = new MutationObserver(() => {
      const history = root.getAttribute('data-ready-history') ?? '';
      const ready = root.getAttribute('data-ds-docs-ready') ?? '';
      root.setAttribute('data-ready-history', `${history},${ready}`);
    });
    observer.observe(root, { attributeFilter: ['data-ds-docs-ready'], attributes: true });
  });

  await page.locator('a[href*="/docs/data-display-heatmapcalendar--docs"]').first().click();
  await expect(preview.getByRole('heading', { name: 'HeatmapCalendar', level: 1 })).toBeVisible();
  await page.waitForTimeout(400);
  const readyHistory = await preview
    .locator('html')
    .evaluate((root) => (root.getAttribute('data-ready-history') ?? '').split(','));
  expect(readyHistory).not.toContain('false');
  await expect(preview.locator('.sb-preparing-docs')).toBeHidden();
});
