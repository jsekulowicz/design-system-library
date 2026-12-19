import { beforeEach, describe, expect, it } from 'vitest';
import { mount, resetTestDom } from '../../test-utils/mount.js';
import type { DsScrollablePage } from './scrollable-page.js';
import './define.js';

beforeEach(() => {
  resetTestDom();
});

describe('<ds-scrollable-page>', () => {
  it('keeps the optional header outside the content scroller', async () => {
    const el = await mount<DsScrollablePage>(`
      <ds-scrollable-page>
        <div slot="header">Page heading</div>
        <section>Page content</section>
      </ds-scrollable-page>
    `);

    const header = el.shadowRoot!.querySelector<HTMLElement>('.header')!;
    const scroller = el.shadowRoot!.querySelector('.scroller')!;

    expect(header.hidden).toBe(false);
    expect(header.querySelector('slot[name="header"]')).not.toBeNull();
    expect(scroller.querySelector('slot:not([name])')).not.toBeNull();
    expect(scroller.contains(header)).toBe(false);
  });

  it('collapses the header region when the slot is empty', async () => {
    const el = await mount<DsScrollablePage>(`
      <ds-scrollable-page><section>Page content</section></ds-scrollable-page>
    `);

    expect(el.hasAttribute('header-empty')).toBe(true);
    expect(el.shadowRoot!.querySelector<HTMLElement>('.header')!.hidden).toBe(true);
  });
});

describe('the scroller of <ds-scrollable-page>', () => {
  async function mountOverflowingPage(): Promise<HTMLElement> {
    const el = await mount<DsScrollablePage>(
      `<ds-scrollable-page><section>Page content</section></ds-scrollable-page>`,
    );
    const scroller = el.shadowRoot!.querySelector<HTMLElement>('.scroller')!;
    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 900 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 300 });
    el.requestUpdate();
    await el.updateComplete;
    return scroller;
  }

  it('stays out of the tab order while the content fits', async () => {
    const el = await mount<DsScrollablePage>(
      `<ds-scrollable-page><section>Page content</section></ds-scrollable-page>`,
    );

    expect(el.shadowRoot!.querySelector('.scroller')!.hasAttribute('tabindex')).toBe(false);
  });

  it('joins the tab order once the content overflows, so a keyboard can scroll it', async () => {
    const scroller = await mountOverflowingPage();

    expect(scroller.getAttribute('tabindex')).toBe('0');
  });

  it('shows the shared focus ring, which keeps an outline in forced colors mode', async () => {
    const scroller = await mountOverflowingPage();

    expect(scroller.classList.contains('ds-focus-ring')).toBe(true);
  });
});
