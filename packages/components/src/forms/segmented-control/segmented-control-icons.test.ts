import { beforeEach, describe, expect, it } from 'vitest';
import './define.js';
import type { DsSegmentedControl, SegmentedControlOption } from './segmented-control.js';
import { mountWithProps, resetTestDom } from '../../test-utils/mount.js';

const ICON_ONLY: SegmentedControlOption = {
  value: 'left',
  label: 'Left',
  icon: 'bars-3-bottom-left',
  labelHidden: true,
};
const TEXT: SegmentedControlOption = { value: 'auto', label: 'Auto' };

beforeEach(resetTestDom);

async function mountSegment(
  option: SegmentedControlOption,
  props: Partial<DsSegmentedControl> = {},
): Promise<HTMLElement> {
  const el = await mountWithProps<DsSegmentedControl>(
    '<ds-segmented-control label="Alignment"></ds-segmented-control>',
    { options: [TEXT, option], value: 'auto', ...props },
  );
  return el.shadowRoot!.querySelectorAll<HTMLElement>('.segment')[1]!;
}

function getInnerButton(segment: HTMLElement): HTMLButtonElement {
  return segment.shadowRoot!.querySelector<HTMLButtonElement>('button')!;
}

describe('an option with a hidden label', () => {
  it('shows only its icon', async () => {
    const segment = await mountSegment(ICON_ONLY);

    expect(segment.textContent?.trim()).toBe('');
    expect(segment.querySelector('ds-icon')?.getAttribute('name')).toBe('bars-3-bottom-left');
  });

  it('is still named by its label for screen readers', async () => {
    const segment = await mountSegment(ICON_ONLY);

    expect(getInnerButton(segment).getAttribute('aria-label')).toBe('Left');
    expect(getInnerButton(segment).getAttribute('role')).toBe('radio');
  });

  it('keeps its label in view when an untyped caller hides it without an icon to show instead', async () => {
    const withoutIcon = { value: 'left', label: 'Left', labelHidden: true } as unknown as SegmentedControlOption;
    const segment = await mountSegment(withoutIcon);

    expect(segment.textContent?.trim()).toBe('Left');
    expect(getInnerButton(segment).hasAttribute('aria-label')).toBe(false);
  });
});

describe('an option with a visible label', () => {
  it('is named by its text alone, with no extra name on top', async () => {
    const segment = await mountSegment({ value: 'right', label: 'Right', icon: 'bars-3-bottom-right' });

    expect(segment.textContent?.trim()).toBe('Right');
    expect(getInnerButton(segment).hasAttribute('aria-label')).toBe(false);
  });
});

describe('the icons of the options', () => {
  it('render at the large icon size by default', async () => {
    const segment = await mountSegment(ICON_ONLY);

    expect(segment.querySelector('ds-icon')?.getAttribute('size')).toBe('lg');
  });

  it('take the icon size of the control, so icons standing alone can be bigger', async () => {
    const segment = await mountSegment(ICON_ONLY, { iconSize: '2xl' });

    expect(segment.querySelector('ds-icon')?.getAttribute('size')).toBe('2xl');
  });
});
