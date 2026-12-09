import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { DsSelect } from './select.js';
import './define.js';
import { mountWithProps, resetTestDom } from '../../test-utils/mount.js';
import { stubListboxGeometry } from '../../test-utils/listbox-geometry.js';

const OPTIONS = [
  { value: '', label: 'None' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular', disabled: true },
];
const MANY_OPTIONS = Array.from({ length: 12 }, (_, index) => ({
  value: `v${index}`,
  label: `Option ${index}`,
}));

beforeAll(() => {
  const proto = DsSelect.prototype as unknown as Record<string, () => void>;
  proto.setAriaLabel = () => {};
  proto.setAriaDescription = () => {};
});

beforeEach(() => {
  resetTestDom();
});

function fakeListboxLayout(element: HTMLElement, sizes: { scrollHeight: number; clientHeight: number }): void {
  Object.defineProperty(element, 'scrollHeight', { configurable: true, value: sizes.scrollHeight });
  Object.defineProperty(element, 'clientHeight', { configurable: true, value: sizes.clientHeight });
}

async function mountSelect(props: Partial<DsSelect> = {}): Promise<DsSelect> {
  return mountWithProps<DsSelect>(
    '<ds-select label="Framework"></ds-select>',
    {
      options: OPTIONS,
      ...props,
    },
    'ds-select',
  );
}

const ICON_OPTIONS = [
  { value: 'design', label: 'Design', icon: { name: 'paint-brush', color: '#db2777' } },
  { value: 'engineering', label: 'Engineering', icon: { name: 'wrench' } },
];

describe('<ds-select> label, size and icons', () => {
  it('omits the label element when label is empty', async () => {
    const el = await mountWithProps<DsSelect>(
      '<ds-select></ds-select>',
      {
        options: OPTIONS,
      },
      'ds-select',
    );
    expect(el.shadowRoot!.querySelector('.label')).toBeNull();
  });

  it('renders the label element when label is set', async () => {
    const el = await mountSelect({ label: 'Framework' });
    expect(el.shadowRoot!.querySelector('.label')).not.toBeNull();
  });

  it('reflects the size attribute and drives trigger height via --ds-select-size', async () => {
    const el = await mountSelect({ size: 'sm' });
    expect(el.getAttribute('size')).toBe('sm');
    const css = (DsSelect as unknown as { styles: { cssText: string }[] }).styles
      .map((style) => style.cssText)
      .join('\n');
    expect(css).toMatch(/--ds-select-size/);
    expect(css).toMatch(/:host\(\[size='sm'\]\)\s*{[^}]*--ds-select-size:\s*var\(--ds-size-sm\)/s);
    expect(css).toMatch(/\.trigger\s*{[^}]*height:\s*var\(--ds-select-size\)/s);
  });

  it('renders option icons into the leading slot', async () => {
    const el = await mountSelect({ options: ICON_OPTIONS });
    el.shadowRoot!.querySelector<HTMLElement>('.trigger')!.click();
    await el.updateComplete;
    const icon = el.shadowRoot!.querySelector('ds-select-option ds-icon[slot="leading"]');
    expect(icon).not.toBeNull();
    expect(icon!.getAttribute('name')).toBe('paint-brush');
    expect(icon!.getAttribute('style')).toContain('color:#db2777');
  });

  it('renders the selected option icon in the trigger and overrides the leading slot', async () => {
    const el = await mountWithProps<DsSelect>(
      '<ds-select label="Discipline"><span slot="leading">L</span></ds-select>',
      { options: ICON_OPTIONS, value: 'design' },
      'ds-select',
    );
    const leadingIcon = el.shadowRoot!.querySelector('.leading ds-icon');
    expect(leadingIcon).not.toBeNull();
    expect(leadingIcon!.getAttribute('name')).toBe('paint-brush');
    const slot = el.shadowRoot!.querySelector('.leading slot[name="leading"]') as HTMLElement;
    expect(slot.hasAttribute('hidden')).toBe(true);
  });

  it('colors a multiple-select tile with its option tileColor and leaves the other tiles plain', async () => {
    const options = [
      { value: 'red', label: 'Red', tileColor: 'rgb(200, 0, 0)' },
      { value: 'plain', label: 'Plain' },
    ];
    const el = await mountSelect({ options, multiple: true, values: ['red', 'plain'] });
    const colored = el.shadowRoot!.querySelector<HTMLElement>('.tile[data-value="red"]')!;
    const plain = el.shadowRoot!.querySelector<HTMLElement>('.tile[data-value="plain"]')!;

    expect(colored.classList.contains('tile-colored')).toBe(true);
    expect(colored.style.getPropertyValue('--ds-select-tile-color')).toBe('rgb(200, 0, 0)');
    expect(plain.classList.contains('tile-colored')).toBe(false);
    expect(plain.style.getPropertyValue('--ds-select-tile-color')).toBe('');
  });

  it('exposes each tile as the tile part, so a page can make the tiles match its own option look', async () => {
    const el = await mountSelect({ options: [{ value: 'one', label: 'One' }], multiple: true, values: ['one'] });

    expect(el.shadowRoot!.querySelector('.tile[data-value="one"]')!.getAttribute('part')).toBe('tile');
  });

  it('renders option icons and a ds-icon x-mark remove button on multiple-select tiles', async () => {
    const el = await mountSelect({ options: ICON_OPTIONS, multiple: true, values: ['design'] });
    const tile = el.shadowRoot!.querySelector('.tile[data-value="design"]')!;
    const tileIcon = tile.querySelector('ds-icon:not([name="x-mark"])');
    expect(tileIcon!.getAttribute('name')).toBe('paint-brush');
    expect(tileIcon!.getAttribute('size')).toBe('md');
    const removeIcon = tile.querySelector('.tile-remove ds-icon');
    expect(removeIcon!.getAttribute('name')).toBe('x-mark');
    expect(removeIcon!.getAttribute('size')).toBe('xl');
  });
  it('emits ds-scroll-end when the listbox reaches its bottom, and again only after scrolling away', async () => {
    const el = await mountSelect({ options: MANY_OPTIONS });
    let fired = 0;
    el.addEventListener('ds-scroll-end', () => {
      fired += 1;
    });

    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement;
    trigger.click();
    await el.updateComplete;
    const listbox = el.shadowRoot!.querySelector('.listbox') as HTMLElement;
    fakeListboxLayout(listbox, { scrollHeight: 432, clientHeight: 240 });

    listbox.scrollTop = 40;
    listbox.dispatchEvent(new Event('scroll'));
    expect(fired).toBe(0);

    listbox.scrollTop = 150;
    listbox.dispatchEvent(new Event('scroll'));
    expect(fired).toBe(1);

    listbox.scrollTop = 180;
    listbox.dispatchEvent(new Event('scroll'));
    expect(fired).toBe(1);

    listbox.scrollTop = 20;
    listbox.dispatchEvent(new Event('scroll'));
    listbox.scrollTop = 170;
    listbox.dispatchEvent(new Event('scroll'));
    expect(fired).toBe(2);
  });

  it('renders every option however long the list is, so each keeps its own height', async () => {
    const many = Array.from({ length: 200 }, (_, index) => ({ value: `v${index}`, label: `Option ${index}` }));
    const el = await mountSelect({ options: many });

    (el.shadowRoot!.querySelector('.trigger') as HTMLElement).click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelectorAll('ds-select-option')).toHaveLength(200);
  });

  it('opens scrolled to the chosen option, with the two options before it still in view', async () => {
    const many = Array.from({ length: 30 }, (_, index) => ({ value: `v${index}`, label: `Option ${index}` }));
    const el = await mountSelect({ options: many, value: 'v20' });
    (el.shadowRoot!.querySelector('.trigger') as HTMLElement).click();
    await el.updateComplete;
    const listbox = el.shadowRoot!.querySelector('.listbox') as HTMLElement;

    stubListboxGeometry(listbox, 36, 240);
    el.requestUpdate();
    await el.updateComplete;
    await Promise.resolve();

    expect(listbox.scrollTop).toBe(18 * 36);
  });
});
