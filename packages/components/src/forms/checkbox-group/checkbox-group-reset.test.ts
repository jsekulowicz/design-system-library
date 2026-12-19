import { beforeEach, describe, expect, it } from 'vitest';
import type { DsCheckboxGroup } from './checkbox-group.js';
import type { DsCheckbox } from '../checkbox/checkbox.js';
import './define.js';
import '../checkbox/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function resetInTreeOrder(group: DsCheckboxGroup): void {
  group.formResetCallback();
  group.querySelectorAll<DsCheckbox>('ds-checkbox').forEach((checkbox) => checkbox.formResetCallback());
}

describe('<ds-checkbox-group> in a form', () => {
  it('checks the boxes of its starting value again after the form resets its boxes', async () => {
    const group = await mount<DsCheckboxGroup>(`
      <ds-checkbox-group label="Channels" name="channel" value='["email"]'>
        <ds-checkbox checkbox-value="email">Email</ds-checkbox>
        <ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
      </ds-checkbox-group>
    `);
    group.value = ['sms'];
    await group.updateComplete;

    resetInTreeOrder(group);
    await group.updateComplete;

    const [email, sms] = Array.from(group.querySelectorAll<DsCheckbox>('ds-checkbox'));
    expect(group.value).toEqual(['email']);
    expect(email?.checked).toBe(true);
    expect(sms?.checked).toBe(false);
  });

  it('is form-associated, so the form resets it', () => {
    const constructor = customElements.get('ds-checkbox-group') as unknown as { formAssociated: boolean };
    expect(constructor.formAssociated).toBe(true);
  });
});
