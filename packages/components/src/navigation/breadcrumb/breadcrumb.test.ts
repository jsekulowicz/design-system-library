import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { DsBreadcrumb } from './breadcrumb.js';
import { DsBreadcrumbItem } from './breadcrumb-item.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeAll(() => {
  if (!customElements.get('ds-breadcrumb')) {
    customElements.define('ds-breadcrumb', DsBreadcrumb);
  }
  if (!customElements.get('ds-breadcrumb-item')) {
    customElements.define('ds-breadcrumb-item', DsBreadcrumbItem);
  }
});

beforeEach(() => {
  resetTestDom();
});

async function mountBreadcrumb(inner: string): Promise<DsBreadcrumb> {
  const el = await mount<DsBreadcrumb>(`<ds-breadcrumb>${inner}</ds-breadcrumb>`);
  await Promise.all(
    Array.from(el.querySelectorAll('ds-breadcrumb-item')).map((child) => (child as DsBreadcrumbItem).updateComplete),
  );
  return el;
}

function getItems(el: DsBreadcrumb): DsBreadcrumbItem[] {
  return Array.from(el.querySelectorAll('ds-breadcrumb-item')) as DsBreadcrumbItem[];
}

describe('<ds-breadcrumb>', () => {
  it('renders a <nav> with aria-label="Breadcrumb" by default', async () => {
    const el = await mountBreadcrumb('<ds-breadcrumb-item>Home</ds-breadcrumb-item>');
    const nav = el.shadowRoot!.querySelector('nav')!;
    expect(nav.getAttribute('aria-label')).toBe('Breadcrumb');
  });

  it('honors the label attribute', async () => {
    const el = await mount<DsBreadcrumb>(
      '<ds-breadcrumb label="Section"><ds-breadcrumb-item>Home</ds-breadcrumb-item></ds-breadcrumb>',
    );
    expect(el.shadowRoot!.querySelector('nav')!.getAttribute('aria-label')).toBe('Section');
  });

  it('marks only the last item as last + current', async () => {
    const el = await mountBreadcrumb(`
      <ds-breadcrumb-item href="/">Home</ds-breadcrumb-item>
      <ds-breadcrumb-item href="/p">Products</ds-breadcrumb-item>
      <ds-breadcrumb-item>Widget</ds-breadcrumb-item>
    `);
    const [first, second, third] = getItems(el) as [DsBreadcrumbItem, DsBreadcrumbItem, DsBreadcrumbItem];
    expect(first.hasAttribute('last')).toBe(false);
    expect(first.hasAttribute('current')).toBe(false);
    expect(second.hasAttribute('last')).toBe(false);
    expect(second.hasAttribute('current')).toBe(false);
    expect(third.hasAttribute('last')).toBe(true);
    expect(third.hasAttribute('current')).toBe(true);
  });

  it('re-syncs when items are added', async () => {
    const el = await mountBreadcrumb(`
      <ds-breadcrumb-item href="/">Home</ds-breadcrumb-item>
      <ds-breadcrumb-item>Page</ds-breadcrumb-item>
    `);
    const [first, second] = getItems(el) as [DsBreadcrumbItem, DsBreadcrumbItem];
    expect(second.hasAttribute('last')).toBe(true);

    const newItem = document.createElement('ds-breadcrumb-item') as DsBreadcrumbItem;
    newItem.textContent = 'Deeper';
    el.appendChild(newItem);
    await el.updateComplete;
    await newItem.updateComplete;

    expect(first.hasAttribute('last')).toBe(false);
    expect(second.hasAttribute('last')).toBe(false);
    expect(newItem.hasAttribute('last')).toBe(true);
    expect(newItem.hasAttribute('current')).toBe(true);
  });

  it('renders an <ol> with role="list"', async () => {
    const el = await mountBreadcrumb('<ds-breadcrumb-item>Home</ds-breadcrumb-item>');
    const list = el.shadowRoot!.querySelector('ol')!;
    expect(list.getAttribute('role')).toBe('list');
  });

  it('seats trailing content in the navigation row, right after the list', async () => {
    const el = await mountBreadcrumb(`
      <ds-breadcrumb-item href="/">Home</ds-breadcrumb-item>
      <ds-breadcrumb-item>Page</ds-breadcrumb-item>
      <button slot="trailing">About</button>
    `);
    const wrapper = el.shadowRoot!.querySelector('[part="trailing"]')!;

    expect(wrapper.parentElement!.tagName).toBe('NAV');
    expect((wrapper.querySelector('slot') as HTMLSlotElement).assignedElements()).toHaveLength(1);
  });

  it('keeps trailing content out of the list, where only list items are allowed', async () => {
    const el = await mountBreadcrumb(`
      <ds-breadcrumb-item>Page</ds-breadcrumb-item>
      <button slot="trailing">About</button>
    `);

    expect(el.shadowRoot!.querySelector('ol')!.querySelector('[part="trailing"]')).toBeNull();
  });

  it('leaves trailing content out of the crumb sync', async () => {
    const el = await mountBreadcrumb(`
      <ds-breadcrumb-item href="/">Home</ds-breadcrumb-item>
      <ds-breadcrumb-item>Page</ds-breadcrumb-item>
      <button slot="trailing">About</button>
    `);
    const [first, second] = getItems(el) as [DsBreadcrumbItem, DsBreadcrumbItem];

    expect(first.hasAttribute('last')).toBe(false);
    expect(second.hasAttribute('last')).toBe(true);
    expect(el.querySelector('button')!.hasAttribute('current')).toBe(false);
  });
});
