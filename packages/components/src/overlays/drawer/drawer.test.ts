import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { DsDrawer } from './drawer.js';
import { drawerStyles } from './drawer.styles.js';
import './define.js';
import '../../actions/button/define.js';
import { shimModalDialogMethods } from '../../test-utils/jsdom-gaps.js';
import { mount, mountWithProps, resetTestDom } from '../../test-utils/mount.js';

beforeAll(() => {
  shimModalDialogMethods();
});

beforeEach(() => {
  resetTestDom();
});

const TEMPLATE = `
  <ds-drawer side="end">
    <span slot="title">Filters</span>
    <p>Tune the list to your taste.</p>
    <ds-button slot="footer" variant="ghost">Reset</ds-button>
  </ds-drawer>
`;

function getDialogEl(host: DsDrawer): HTMLDialogElement {
  return host.shadowRoot!.querySelector('dialog')!;
}

function pressBackdrop(dialog: HTMLDialogElement): void {
  for (const type of ['pointerdown', 'pointerup', 'click']) {
    dialog.dispatchEvent(new MouseEvent(type, { bubbles: true, composed: true }));
  }
}

describe('<ds-drawer>', () => {
  it('renders title, default and footer slots inside ds-card', async () => {
    const el = await mount<DsDrawer>(TEMPLATE);
    const card = el.shadowRoot!.querySelector('ds-card')!;
    expect(card).not.toBeNull();
    const titleSlot = el.shadowRoot!.querySelector('slot[name="title"]') as HTMLSlotElement;
    const defaultSlot = el.shadowRoot!.querySelector('slot:not([name])') as HTMLSlotElement;
    const footerSlot = el.shadowRoot!.querySelector('slot[name="footer"]') as HTMLSlotElement;
    expect(titleSlot.assignedElements()[0]?.textContent).toBe('Filters');
    expect(defaultSlot.assignedElements()[0]?.tagName.toLowerCase()).toBe('p');
    expect(footerSlot.assignedElements()).toHaveLength(1);
  });

  it('defaults to side=start and size=sm', async () => {
    const el = await mount<DsDrawer>(`<ds-drawer><span slot="title">x</span></ds-drawer>`);
    expect(el.side).toBe('start');
    expect(el.size).toBe('sm');
    expect(el.getAttribute('side')).toBe('start');
    expect(el.getAttribute('size')).toBe('sm');
  });

  it('opens via show() and closes via close()', async () => {
    const el = await mount<DsDrawer>(TEMPLATE);
    const events: string[] = [];
    el.addEventListener('ds-open', () => events.push('open'));
    el.addEventListener('ds-close', () => events.push('close'));

    el.show();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(getDialogEl(el).open).toBe(true);
    expect(events).toEqual(['open']);

    el.close();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(getDialogEl(el).open).toBe(false);
    expect(events).toEqual(['open', 'close']);
  });

  it('emits ds-close with returnValue when close(value) is called', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const closes: CustomEvent<{ returnValue: string }>[] = [];
    el.addEventListener('ds-close', (event) => closes.push(event as CustomEvent<{ returnValue: string }>));

    el.close('applied');
    await el.updateComplete;
    expect(closes).toHaveLength(1);
    expect(closes[0]?.detail.returnValue).toBe('applied');
  });

  it('reflects open as an attribute', async () => {
    const el = await mount<DsDrawer>(TEMPLATE);
    expect(el.hasAttribute('open')).toBe(false);
    el.show();
    await el.updateComplete;
    expect(el.hasAttribute('open')).toBe(true);
  });

  it('closes when the header close button is clicked', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const button = el.shadowRoot!.querySelector('ds-button.close-btn') as HTMLElement;
    button.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('closes when a press starts and ends on the backdrop and it is dismissible', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const dialog = getDialogEl(el);
    pressBackdrop(dialog);
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('stays open when a press that started inside it ends on the backdrop, as when a slider thumb is dragged past its edge', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const dialog = getDialogEl(el);
    dialog.querySelector('ds-card')!.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true }));
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true, detail: 1 }));
    await el.updateComplete;
    expect(el.open).toBe(true);
  });

  it('stays open when a press that started on the backdrop ends inside it', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const dialog = getDialogEl(el);
    dialog.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true }));
    dialog.querySelector('ds-card')!.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, composed: true }));
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true, detail: 1 }));
    await el.updateComplete;
    expect(el.open).toBe(true);
  });

  it('ignores backdrop click when not dismissible', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true, dismissible: false });
    const dialog = getDialogEl(el);
    pressBackdrop(dialog);
    await el.updateComplete;
    expect(el.open).toBe(true);
  });

  it('emits ds-cancel and closes on native cancel event when dismissible', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const events: string[] = [];
    el.addEventListener('ds-cancel', () => events.push('cancel'));
    el.addEventListener('ds-close', () => events.push('close'));

    const dialog = getDialogEl(el);
    const cancelEvent = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancelEvent);
    if (!cancelEvent.defaultPrevented) {
      dialog.close();
    }
    await el.updateComplete;
    expect(events).toEqual(['cancel', 'close']);
    expect(el.open).toBe(false);
  });

  it('prevents native cancel when not dismissible', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true, dismissible: false });
    const dialog = getDialogEl(el);
    const cancelEvent = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancelEvent);
    expect(cancelEvent.defaultPrevented).toBe(true);
  });

  it('uses aria-labelledby pointing at the slotted title by default', async () => {
    const el = await mount<DsDrawer>(TEMPLATE);
    const dialog = getDialogEl(el);
    const labeledBy = dialog.getAttribute('aria-labelledby');
    expect(labeledBy).toBeTruthy();
    const heading = el.shadowRoot!.getElementById(labeledBy!);
    expect(heading?.tagName.toLowerCase()).toBe('h2');
    expect(dialog.getAttribute('aria-label')).toBeNull();
  });

  it('falls back to aria-label when label prop is set', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { label: 'Filter panel' });
    const dialog = getDialogEl(el);
    expect(dialog.getAttribute('aria-label')).toBe('Filter panel');
    expect(dialog.getAttribute('aria-labelledby')).toBeNull();
  });

  it('exports the ds-card surface and body parts so consumers can override them', async () => {
    const el = await mount<DsDrawer>(TEMPLATE);
    const card = el.shadowRoot!.querySelector('ds-card')!;
    expect(card.getAttribute('exportparts')).toBe('card,body');
    expect(card.hasAttribute('part')).toBe(false);
    expect(card.shadowRoot!.querySelector('[part="card"]')).not.toBeNull();
    expect(card.shadowRoot!.querySelector('[part="body"]')).not.toBeNull();
  });

  it('sizes the drawer and its card with the same --ds-drawer-height', async () => {
    const css = drawerStyles.cssText;
    expect(css).toMatch(/dialog\s*{[^}]*height: var\(--ds-drawer-height, 100dvh\)/s);
    expect(css).toMatch(/ds-card::part\(card\)\s*{[^}]*height: var\(--ds-drawer-height, 100dvh\)/s);
    expect(css).toMatch(/ds-card::part\(card\)\s*{[^}]*max-height: var\(--ds-drawer-height, 100dvh\)/s);
  });

  it('closes the dialog on disconnect if it was open', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const dialog = getDialogEl(el);
    expect(dialog.open).toBe(true);
    el.remove();
    expect(dialog.open).toBe(false);
  });

  it('closes a nested open dialog in its slotted content when it closes, since hiding an ancestor leaves it blocking the page from the top layer', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const nested = document.createElement('dialog');
    el.append(nested);
    nested.showModal();
    expect(nested.open).toBe(true);

    el.open = false;
    await el.updateComplete;

    expect(nested.open).toBe(false);
    expect(getDialogEl(el).open).toBe(false);
  });

  it('closes a nested open dialog on disconnect', async () => {
    const el = await mountWithProps<DsDrawer>(TEMPLATE, { open: true });
    const nested = document.createElement('dialog');
    el.append(nested);
    nested.showModal();

    el.remove();

    expect(nested.open).toBe(false);
  });
});
