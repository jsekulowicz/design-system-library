import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSidenav } from './sidenav.js';
import './define.js';
import '../nav-item/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function waitForSlotChange(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

async function mountWithFooter(footer: string): Promise<DsSidenav> {
  const el = await mount<DsSidenav>(
    `<ds-sidenav label="Main"><ds-nav-item href="/">Home</ds-nav-item>${footer}</ds-sidenav>`,
  );
  await waitForSlotChange();
  await el.updateComplete;
  return el;
}

function findFooterItem(el: DsSidenav): Element {
  return el.querySelector('[slot="footer"]')!;
}

describe('<ds-sidenav> footer', () => {
  it('keeps nav items as list items when the footer holds only nav items', async () => {
    const el = await mountWithFooter('<ds-nav-item slot="footer" href="/help">Help</ds-nav-item>');

    expect(el.shadowRoot!.querySelector('.footer')!.getAttribute('role')).toBe('list');
    expect(findFooterItem(el).getAttribute('role')).toBe('listitem');
  });

  it('takes the list item role off a nav item that shares the footer with a button, since that footer is no list', async () => {
    const el = await mountWithFooter(
      '<ds-nav-item slot="footer" href="/help">Help</ds-nav-item><button slot="footer">Sign out</button>',
    );

    expect(el.shadowRoot!.querySelector('.footer')!.hasAttribute('role')).toBe(false);
    expect(findFooterItem(el).getAttribute('role')).toBe('none');
  });

  it('gives a nav item its list item role back once it moves from a mixed footer to the main list', async () => {
    const el = await mountWithFooter(
      '<ds-nav-item slot="footer" href="/help">Help</ds-nav-item><button slot="footer">Sign out</button>',
    );
    const item = findFooterItem(el);

    item.removeAttribute('slot');
    await waitForSlotChange();

    expect(item.getAttribute('role')).toBe('listitem');
  });
});
