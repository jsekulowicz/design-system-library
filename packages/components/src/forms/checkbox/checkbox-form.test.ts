import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DsCheckbox } from './checkbox.js';
import './define.js';
import '../checkbox-group/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function findCheckbox(value: string): DsCheckbox {
  return document.querySelector<DsCheckbox>(`ds-checkbox[checkbox-value="${value}"]`)!;
}

describe('<ds-checkbox> in a form', () => {
  it('goes back to its checked state from the markup, and submits it again, when the form resets', async () => {
    const el = await mount<DsCheckbox>('<ds-checkbox name="terms" checkbox-value="yes" checked></ds-checkbox>');
    el.checked = false;
    await el.updateComplete;

    el.formResetCallback();
    await el.updateComplete;

    expect(el.checked).toBe(true);
    expect(el.submittedValue).toBe('yes');
  });

  it('goes back to unchecked when the form resets if it started unchecked', async () => {
    const el = await mount<DsCheckbox>('<ds-checkbox name="terms" checkbox-value="yes"></ds-checkbox>');
    el.checked = true;
    await el.updateComplete;

    el.formResetCallback();

    expect(el.checked).toBe(false);
    expect(el.submittedValue).toBeNull();
  });

  it('is missing a value while it is required and unchecked on its own', async () => {
    const el = await mount<DsCheckbox>('<ds-checkbox name="terms" required></ds-checkbox>');
    const setValidity = vi.spyOn(el, 'setValidity');

    el.syncValidity();

    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
  });

  it('counts as filled in a required group once any checkbox of the group is checked', async () => {
    await mount(`
      <ds-checkbox-group label="Channels" name="channel" required>
        <ds-checkbox checkbox-value="email"></ds-checkbox>
        <ds-checkbox checkbox-value="sms"></ds-checkbox>
      </ds-checkbox-group>
    `);
    const email = findCheckbox('email');
    const setValidity = vi.spyOn(email, 'setValidity');

    findCheckbox('sms').checked = true;
    await findCheckbox('sms').updateComplete;

    expect(setValidity.mock.lastCall?.[0]).toEqual({});
  });
});
