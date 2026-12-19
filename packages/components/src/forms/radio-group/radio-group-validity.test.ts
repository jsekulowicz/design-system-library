import { beforeEach, describe, expect, it } from 'vitest';
import type { DsRadioGroup } from './radio-group.js';
import type { DsRadio } from '../radio/radio.js';
import './define.js';
import '../radio/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

async function mountRequiredGroup(attributes = ''): Promise<DsRadioGroup> {
  const group = await mount<DsRadioGroup>(`
    <ds-radio-group label="Size" name="size" error="Choose a size." required ${attributes}>
      <ds-radio radio-value="small">Small</ds-radio>
      <ds-radio radio-value="large">Large</ds-radio>
    </ds-radio-group>
  `);
  group.shadowRoot!.querySelector('slot:not([name])')!.dispatchEvent(new Event('slotchange'));
  await group.updateComplete;
  return group;
}

function failSubmitOnFirstRadio(group: DsRadioGroup): void {
  group.querySelector<DsRadio>('ds-radio')!.dispatchEvent(new Event('invalid', { cancelable: true }));
}

function readErrorText(group: DsRadioGroup): string | undefined {
  return group.shadowRoot!.querySelector('.error')?.textContent?.trim();
}

describe('<ds-radio-group> after a failed submit', () => {
  it('shows its error when a radio of the empty required group is reported invalid', async () => {
    const group = await mountRequiredGroup();

    failSubmitOnFirstRadio(group);
    await group.updateComplete;

    expect(group.invalid).toBe(true);
    expect(readErrorText(group)).toBe('Choose a size.');
  });

  it('shows its error when ds-form asks it to', async () => {
    const group = await mountRequiredGroup();

    group.showValidity();

    expect(group.invalid).toBe(true);
  });

  it('hides the error it showed itself when the form resets', async () => {
    const group = await mountRequiredGroup();
    failSubmitOnFirstRadio(group);

    group.formResetCallback();

    expect(group.invalid).toBe(false);
  });

  it('keeps an error its consumer set when the form resets', async () => {
    const group = await mountRequiredGroup('invalid');

    group.formResetCallback();

    expect(group.invalid).toBe(true);
  });

  it('shows nothing when a radio is already checked', async () => {
    const group = await mountRequiredGroup('value="small"');

    group.showValidity();

    expect(group.invalid).toBe(false);
  });
});
