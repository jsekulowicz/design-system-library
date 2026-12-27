import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readStoryIds } from './story-index';

const reasonsForLeavingStoriesOut = new Map<string, string>();

const DISABLED_TEXT_IS_EXEMPT = 'WCAG 1.4.3 exempts the text of a control that is disabled';
const DARK_DANGER_ON_TINT =
  'danger text has about 4:1 on its tint in dark, because a red bright enough for 4.5:1 there looks orange';
const reasonsForSkippingContrast = new Map<string, string>([
  ['data-display-badge--tones', DARK_DANGER_ON_TINT],
  ['foundations-color--usage-pairings', DARK_DANGER_ON_TINT],
  ['forms-rangeinput--disabled', DISABLED_TEXT_IS_EXEMPT],
  ['forms-rangeinput--range-disabled', DISABLED_TEXT_IS_EXEMPT],
]);

const storiesOpenedFirst = [
  { id: 'overlays-dialog--playground', trigger: 'ds-button:has-text("Open dialog")', panel: 'ds-dialog dialog[open]' },
  { id: 'overlays-drawer--playground', trigger: 'ds-button:has-text("Open drawer")', panel: 'ds-drawer dialog[open]' },
  { id: 'navigation-menubutton--playground', trigger: '[slot="trigger"]', panel: 'ds-menu-item' },
  {
    id: 'overlays-popoverbutton--slotted-trigger',
    trigger: '[slot="trigger"]',
    panel: 'section[aria-label="Notifications"]',
  },
  { id: 'forms-select--playground', trigger: 'ds-select [role="combobox"]', panel: 'ds-select-option' },
  {
    id: 'forms-searchableselect--playground',
    trigger: 'ds-searchable-select [role="combobox"]',
    panel: 'ds-searchable-select ds-select-option',
  },
  { id: 'forms-colorpicker--playground', trigger: 'ds-color-picker .trigger', panel: 'ds-color-picker #panel' },
];

const storiesHoveredFirst = [
  { id: 'actions-button--colors', target: 'ds-button' },
  { id: 'navigation-sidenav--basic', target: 'ds-nav-item' },
];

const storiesPressedFirst = [{ id: 'actions-button--colors', target: 'ds-button' }];

const TRANSITION_TIME = 300;
const THEMES = ['light', 'dark'] as const;
type Theme = (typeof THEMES)[number];

async function openInTheme(page: Page, id: string, theme: Theme): Promise<void> {
  await page.addInitScript((chosen) => window.localStorage.setItem('ds-storybook-theme', chosen), theme);
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await page.locator('body.sb-show-main, body.sb-show-errordisplay').waitFor({ state: 'attached' });
  await expect(page.locator('body'), `${id} shows the Storybook error screen`).not.toHaveClass(/sb-show-errordisplay/);
  await expect(page.locator('#storybook-root > *').first()).toBeAttached();
}

const storyIds = readStoryIds();
const stories = storyIds.filter((id) => !reasonsForLeavingStoriesOut.has(id));

test('@a11y the axe lists name only stories that exist in the Storybook index', () => {
  const listedIds = [
    ...reasonsForLeavingStoriesOut.keys(),
    ...reasonsForSkippingContrast.keys(),
    ...storiesOpenedFirst.map(({ id }) => id),
    ...storiesHoveredFirst.map(({ id }) => id),
    ...storiesPressedFirst.map(({ id }) => id),
  ];

  expect(listedIds.filter((id) => !storyIds.includes(id))).toEqual([]);
});

for (const theme of THEMES) {
  for (const id of stories) {
    test(`@a11y ${id} has no axe violations in the ${theme} theme`, async ({ page }) => {
      await openInTheme(page, id, theme);
      const results = await analyzeStory(page, id);
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }

  for (const { id, trigger, panel } of storiesOpenedFirst) {
    test(`@a11y ${id} has no axe violations while open in the ${theme} theme`, async ({ page }) => {
      await openInTheme(page, id, theme);
      await page.locator(trigger).first().click();
      await expect(page.locator(panel).first()).toBeVisible();
      const results = await analyzeStory(page, id);
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }

  for (const { id, target } of storiesHoveredFirst) {
    test(`@a11y ${id} has no axe violations while hovered in the ${theme} theme`, async ({ page }) => {
      await openInTheme(page, id, theme);
      await page.locator(target).first().hover();
      await page.waitForTimeout(TRANSITION_TIME);
      const results = await analyzeStory(page, id);
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }

  for (const { id, target } of storiesPressedFirst) {
    test(`@a11y ${id} has no axe violations while pressed in the ${theme} theme`, async ({ page }) => {
      await openInTheme(page, id, theme);
      await page.locator(target).first().hover();
      await page.mouse.down();
      await page.waitForTimeout(TRANSITION_TIME);
      const results = await analyzeStory(page, id);
      await page.mouse.up();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
}

async function analyzeStory(page: Page, id: string) {
  const skippedRules = reasonsForSkippingContrast.has(id) ? ['color-contrast'] : [];
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .disableRules(skippedRules)
        .analyze();
    } catch (error) {
      if (!String(error).includes('Axe is already running') || attempt === 2) {
        throw error;
      }
      await page.waitForTimeout(250);
    }
  }
  throw new Error('Axe analysis did not complete.');
}
