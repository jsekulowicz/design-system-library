import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { DsSidenav } from './sidenav.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeAll(() => {
  if (!customElements.get('ds-sidenav')) {
    customElements.define('ds-sidenav', DsSidenav);
  }
});

beforeEach(() => {
  resetTestDom();
});

describe('<ds-sidenav>', () => {
  it('renders a <nav> with default aria-label "Secondary"', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav>
        <strong slot="header">Forma</strong>
        <a href="/">Home</a>
        <span slot="footer">Help</span>
      </ds-sidenav>
    `);
    const nav = el.shadowRoot!.querySelector('nav')!;
    expect(nav.getAttribute('aria-label')).toBe('Secondary');
  });

  it('exposes header, default, and footer slots', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav>
        <strong slot="header">Forma</strong>
        <a href="/">Home</a>
        <span slot="footer">Help</span>
      </ds-sidenav>
    `);
    expect(el.shadowRoot!.querySelector('slot[name="header"]')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('slot[name="footer"]')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('slot:not([name])')).not.toBeNull();
  });

  it('reflects the collapsed attribute on the host', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav collapsed>
        <strong slot="header">Forma</strong>
        <a href="/">Home</a>
        <span slot="footer">Help</span>
      </ds-sidenav>
    `);
    expect(el.collapsed).toBe(true);
    expect(el.hasAttribute('collapsed')).toBe(true);
  });

  it('removes collapsed when the property is set false', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav collapsed>
        <strong slot="header">Forma</strong>
        <a href="/">Home</a>
        <span slot="footer">Help</span>
      </ds-sidenav>
    `);
    el.collapsed = false;
    await el.updateComplete;
    expect(el.hasAttribute('collapsed')).toBe(false);
  });

  it('honors a custom label', async () => {
    const el = await mount<DsSidenav>('<ds-sidenav label="Workspace"></ds-sidenav>');
    expect(el.shadowRoot!.querySelector('nav')!.getAttribute('aria-label')).toBe('Workspace');
  });

  it('uses page-shell aligned padding while keeping collapsed rail horizontally compact', () => {
    const css = (DsSidenav as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(css).toMatch(/nav\s*{[^}]*padding:\s*var\(--ds-space-4\)/);
    expect(css).toMatch(/:host\(\[collapsed\]\)\s*{[^}]*nav\s*{[^}]*padding:\s*var\(--ds-space-3\)/);
    expect(css).toMatch(
      /:host-context\(ds-page-shell\[mobile-layout\]\)\s*nav\s*{[^}]*padding-block:\s*var\(--ds-space-2\)/,
    );
  });

  it('aligns header content with nav item contents and leaves footer unindented', () => {
    const css = (DsSidenav as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(css).toMatch(/\.header\s*{[^}]*padding:\s*0\s+var\(--ds-space-3\)/);
    expect(css).not.toMatch(/\.footer\s*{[^}]*padding-inline/);
  });

  it('hides the native scrollbar and applies the shared scroll fade', async () => {
    const el = await mount<DsSidenav>('<ds-sidenav><a href="/">Home</a></ds-sidenav>');
    const nav = el.shadowRoot!.querySelector('nav')!;
    const css = (DsSidenav as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(nav.classList.contains('scroll-fade')).toBe(true);
    expect(css).toMatch(/nav\s*{[^}]*scrollbar-width:\s*none/);
    expect(css).toMatch(/nav\s*{[^}]*mask-image:\s*var\(--ds-scroll-fade-mask\)/);
    expect(css).toMatch(/nav::-webkit-scrollbar\s*{[^}]*display:\s*none/);
  });

  it('propagates collapsed -> compact to ds-nav-item and ds-nav-group children', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav>
        <ds-nav-item href="/">Home</ds-nav-item>
        <ds-nav-group label="Workspace">
          <ds-nav-item href="/projects">Projects</ds-nav-item>
        </ds-nav-group>
      </ds-sidenav>
    `);
    const item = el.querySelector('ds-nav-item')!;
    const group = el.querySelector('ds-nav-group')!;
    expect(item.hasAttribute('compact')).toBe(false);
    expect(group.hasAttribute('compact')).toBe(false);

    el.collapsed = true;
    await el.updateComplete;
    expect(item.hasAttribute('compact')).toBe(true);
    expect(group.hasAttribute('compact')).toBe(true);

    el.collapsed = false;
    await el.updateComplete;
    expect(item.hasAttribute('compact')).toBe(false);
    expect(group.hasAttribute('compact')).toBe(false);
  });

  it('exposes a footer of nav items as a list, which those list items need as their parent', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav>
        <ds-nav-item href="/">Home</ds-nav-item>
        <ds-nav-item slot="footer" href="/help">Help</ds-nav-item>
      </ds-sidenav>
    `);

    expect(el.shadowRoot!.querySelector('[part="footer"]')!.getAttribute('role')).toBe('list');
  });

  it('leaves a footer with other content as a plain region', async () => {
    const el = await mount<DsSidenav>(`
      <ds-sidenav>
        <ds-nav-item href="/">Home</ds-nav-item>
        <ds-nav-item slot="footer" href="/help">Help</ds-nav-item>
        <button slot="footer">Sign out</button>
      </ds-sidenav>
    `);

    expect(el.shadowRoot!.querySelector('[part="footer"]')!.hasAttribute('role')).toBe(false);
  });
});
