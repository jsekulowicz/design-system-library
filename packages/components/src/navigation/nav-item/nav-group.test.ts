import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { DsNavGroup } from './nav-group.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeAll(() => {
  if (!customElements.get('ds-nav-group')) {
    customElements.define('ds-nav-group', DsNavGroup);
  }
});

beforeEach(() => {
  resetTestDom();
});

describe('<ds-nav-group>', () => {
  it('exposes role="listitem" on the host, so its heading and nested list are valid list content', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');

    expect(el.getAttribute('role')).toBe('listitem');
  });

  it('exposes the heading label as a part, the way a nav item does', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');

    expect(el.shadowRoot!.querySelector('[part="label"]')?.textContent).toBe('Workspace');
  });

  it('exposes the chevron as the part it has always documented', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');
    expect(el.shadowRoot!.querySelector('[part="chevron"]')).not.toBeNull();

    el.collapsible = false;
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('[part="chevron"]')).toBeNull();
  });

  it('renders a <button> heading with the label', async () => {
    const el = await mount<DsNavGroup>(`
      <ds-nav-group label="Workspace">
        <ds-nav-item href="/projects">Projects</ds-nav-item>
      </ds-nav-group>
    `);
    const heading = el.shadowRoot!.querySelector('button[part="heading"]')!;
    expect(heading).not.toBeNull();
    expect(heading.textContent).toContain('Workspace');
  });

  it('starts collapsed by default and hides items', async () => {
    const el = await mount<DsNavGroup>(`
      <ds-nav-group label="Workspace">
        <ds-nav-item href="/projects">Projects</ds-nav-item>
      </ds-nav-group>
    `);
    expect(el.expanded).toBe(false);
    const items = el.shadowRoot!.querySelector('[part="items"]')!;
    expect(items.hasAttribute('hidden')).toBe(true);
  });

  it('shows items when expanded', async () => {
    const el = await mount<DsNavGroup>(`
      <ds-nav-group label="Workspace" expanded>
        <ds-nav-item href="/projects">Projects</ds-nav-item>
      </ds-nav-group>
    `);
    expect(el.expanded).toBe(true);
    const items = el.shadowRoot!.querySelector('[part="items"]')!;
    expect(items.hasAttribute('hidden')).toBe(false);
  });

  it('toggles expanded and emits ds-group-toggle on click', async () => {
    const el = await mount<DsNavGroup>(`
      <ds-nav-group label="Workspace">
        <ds-nav-item href="/projects">Projects</ds-nav-item>
      </ds-nav-group>
    `);
    let received: { expanded: boolean } | null = null;
    el.addEventListener('ds-group-toggle', (event) => {
      received = (event as CustomEvent<{ expanded: boolean }>).detail;
    });
    const heading = el.shadowRoot!.querySelector('button[part="heading"]') as HTMLButtonElement;
    heading.click();
    await el.updateComplete;
    expect(el.expanded).toBe(true);
    expect(received).toEqual({ expanded: true });

    heading.click();
    await el.updateComplete;
    expect(el.expanded).toBe(false);
  });

  it('reflects aria-expanded on the heading', async () => {
    const el = await mount<DsNavGroup>(`
      <ds-nav-group label="Workspace">
        <ds-nav-item href="/projects">Projects</ds-nav-item>
      </ds-nav-group>
    `);
    const heading = el.shadowRoot!.querySelector('button[part="heading"]')!;
    expect(heading.getAttribute('aria-expanded')).toBe('false');

    el.expanded = true;
    await el.updateComplete;
    expect(heading.getAttribute('aria-expanded')).toBe('true');
  });

  it('does not toggle when collapsible is false', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');
    el.collapsible = false;
    await el.updateComplete;
    const heading = el.shadowRoot!.querySelector('button[part="heading"]') as HTMLButtonElement;
    heading.click();
    await el.updateComplete;
    expect(el.expanded).toBe(false);
    const items = el.shadowRoot!.querySelector('[part="items"]')!;
    expect(items.hasAttribute('hidden')).toBe(false);
  });

  it('ignores heading click handler when collapsible is false', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');
    el.collapsible = false;
    await el.updateComplete;
    const events: CustomEvent[] = [];
    el.addEventListener('ds-group-toggle', (event) => events.push(event as CustomEvent));
    const heading = el.shadowRoot!.querySelector('button[part="heading"]') as HTMLButtonElement;
    heading.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(events).toHaveLength(0);
    expect(el.expanded).toBe(false);
  });

  it('reflects the compact attribute and sets aria-label on the heading', async () => {
    const el = await mount<DsNavGroup>(
      '<ds-nav-group label="Workspace" compact><span slot="icon">*</span></ds-nav-group>',
    );
    expect(el.compact).toBe(true);
    expect(el.hasAttribute('compact')).toBe(true);
    const heading = el.shadowRoot!.querySelector('button[part="heading"]')!;
    expect(heading.getAttribute('aria-label')).toBe('Workspace');
  });

  it('spaces nested nav items with item padding and a heading gap', () => {
    const css = (DsNavGroup as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(css).not.toContain('padding-left: var(--ds-space-2)');
    expect(css).toContain('margin-top: var(--ds-space-1)');
    expect(css).not.toContain('::slotted(ds-nav-item)');
  });

  it('does not render the icon wrapper when no icon is assigned', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');
    expect(el.shadowRoot!.querySelector('[part="icon"]')).toBeNull();
  });

  it('allows the compact tooltip to open on keyboard focus', async () => {
    const el = await mount<DsNavGroup>(
      '<ds-nav-group label="Workspace" compact><span slot="icon">*</span></ds-nav-group>',
    );
    const tooltip = el.shadowRoot!.querySelector('ds-tooltip');
    expect(tooltip).not.toBeNull();
    expect(tooltip!.hasAttribute('hover-only')).toBe(false);
    expect(tooltip!.getAttribute('delay')).toBe('1000');
  });

  it('configures the compact tooltip delay', async () => {
    const el = await mount<DsNavGroup>(
      '<ds-nav-group label="Workspace" compact compact-hover-tooltip-delay="250"><span slot="icon">*</span></ds-nav-group>',
    );
    const tooltip = el.shadowRoot!.querySelector('ds-tooltip');
    expect(el.compactHoverTooltipDelay).toBe(250);
    expect(tooltip!.getAttribute('delay')).toBe('250');
  });

  it('logs a console.error when compact is set without an icon', async () => {
    const errors: unknown[][] = [];
    const original = console.error;
    console.error = (...args: unknown[]) => {
      errors.push(args);
    };
    try {
      await mount<DsNavGroup>('<ds-nav-group label="Workspace" compact></ds-nav-group>');
      expect(errors.some((args) => String(args[0]).includes('compact mode requires'))).toBe(true);
    } finally {
      console.error = original;
    }
  });

  it('handles missing icon slot lookup safely', async () => {
    const el = await mount<DsNavGroup>('<ds-nav-group label="Workspace"></ds-nav-group>');
    const originalError = console.error;
    console.error = () => {};
    try {
      const root = el.shadowRoot as ShadowRoot & {
        querySelector: (selectors: string) => Element | null;
      };
      const original = root.querySelector.bind(root);
      root.querySelector = ((selectors: string) => {
        if (selectors === 'slot[name="icon"]') {
          return null;
        }
        return original(selectors);
      }) as typeof root.querySelector;

      el.compact = true;
      await el.updateComplete;
      expect(el.hasAttribute('compact')).toBe(true);
    } finally {
      console.error = originalError;
    }
  });

  it('has no style for being inside a nav group, because :host-context also matches the group itself', () => {
    const css = (DsNavGroup as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(css).not.toContain(':host-context(ds-nav-group)');
  });
});
