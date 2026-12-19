import { beforeEach, describe, expect, it } from 'vitest';
import type { DsRadioGroup } from './radio-group.js';
import type { DsRadio } from '../radio/radio.js';
import './define.js';
import '../radio/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function resetInTreeOrder(group: DsRadioGroup): void {
  group.formResetCallback();
  group.querySelectorAll<DsRadio>('ds-radio').forEach((radio) => radio.formResetCallback());
}

describe('<ds-radio-group> in a form', () => {
  it('checks the radio of its starting value again after the form resets its radios', async () => {
    const group = await mount<DsRadioGroup>(`
      <ds-radio-group label="Size" name="size" value="large">
        <ds-radio radio-value="small">Small</ds-radio>
        <ds-radio radio-value="large">Large</ds-radio>
      </ds-radio-group>
    `);
    group.value = 'small';
    await group.updateComplete;

    resetInTreeOrder(group);
    await group.updateComplete;

    const [small, large] = Array.from(group.querySelectorAll<DsRadio>('ds-radio'));
    expect(group.value).toBe('large');
    expect(small?.checked).toBe(false);
    expect(large?.checked).toBe(true);
  });

  it('is form-associated, so the form resets it', () => {
    expect((customElements.get('ds-radio-group') as unknown as { formAssociated: boolean }).formAssociated).toBe(true);
  });
});
