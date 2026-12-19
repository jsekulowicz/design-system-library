import { describe, expect, it } from 'vitest';
import type { DsPageShell } from './page-shell.test-helpers.js';
import { mount } from './page-shell.test-helpers.js';

function getMainScroller(el: DsPageShell): HTMLElement {
  return el.shadowRoot!.querySelector<HTMLElement>('[part="main-scroller"]')!;
}

async function mountShell(): Promise<DsPageShell> {
  return mount<DsPageShell>(`<ds-page-shell brand="Brand"><section>Content</section></ds-page-shell>`);
}

async function makeMainOverflow(el: DsPageShell): Promise<void> {
  Object.defineProperty(getMainScroller(el), 'scrollHeight', { configurable: true, value: 1200 });
  Object.defineProperty(getMainScroller(el), 'clientHeight', { configurable: true, value: 400 });
  el.requestUpdate();
  await el.updateComplete;
}

describe('the main scroller of <ds-page-shell>', () => {
  it('stays out of the tab order while the content fits', async () => {
    const el = await mountShell();

    expect(getMainScroller(el).hasAttribute('tabindex')).toBe(false);
  });

  it('joins the tab order once the content overflows, so a keyboard can scroll it', async () => {
    const el = await mountShell();

    await makeMainOverflow(el);

    expect(getMainScroller(el).getAttribute('tabindex')).toBe('0');
  });

  it('shows the shared focus ring, which keeps an outline in forced colors mode', async () => {
    const el = await mountShell();

    expect(getMainScroller(el).classList.contains('ds-focus-ring')).toBe(true);
  });
});
