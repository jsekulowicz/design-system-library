import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DsCheckbox } from './checkbox.js';
import type { DsCheckboxGroup } from '../checkbox-group/checkbox-group.js';
import './define.js';
import '../checkbox-group/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function findCheckbox(value: string): DsCheckbox {
  return document.querySelector<DsCheckbox>(`ds-checkbox[checkbox-value="${value}"]`)!;
}

async function mountGroupWithEmailChecked(): Promise<DsCheckboxGroup> {
  return mount<DsCheckboxGroup>(`
    <ds-checkbox-group label="Channels" name="channel" required>
      <ds-checkbox checkbox-value="email" checked></ds-checkbox>
      <ds-checkbox checkbox-value="sms"></ds-checkbox>
    </ds-checkbox-group>
  `);
}

function waitForSlotChange(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

describe('a required checkbox group whose only checked box goes away', () => {
  it('is missing a value again once that box is removed', async () => {
    const group = await mountGroupWithEmailChecked();
    const setValidity = vi.spyOn(findCheckbox('sms'), 'setValidity');

    findCheckbox('email').remove();
    await waitForSlotChange();
    await group.updateComplete;

    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
  });

  it('is missing a value again once that box is disabled, since a disabled box sends nothing', async () => {
    await mountGroupWithEmailChecked();
    const setValidity = vi.spyOn(findCheckbox('sms'), 'setValidity');

    findCheckbox('email').disabled = true;
    await findCheckbox('email').updateComplete;

    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
  });

  it('is filled again once that box is enabled again', async () => {
    await mountGroupWithEmailChecked();
    findCheckbox('email').disabled = true;
    await findCheckbox('email').updateComplete;
    const setValidity = vi.spyOn(findCheckbox('sms'), 'setValidity');

    findCheckbox('email').disabled = false;
    await findCheckbox('email').updateComplete;

    expect(setValidity.mock.lastCall?.[0]).toEqual({});
  });
});

describe('the inner checkboxes of a required group', () => {
  function readRequired(value: string): boolean {
    return findCheckbox(value).shadowRoot!.querySelector('input')!.required;
  }

  it('are all required while nothing is checked', async () => {
    await mount(`
      <ds-checkbox-group label="Channels" name="channel" required>
        <ds-checkbox checkbox-value="email"></ds-checkbox>
        <ds-checkbox checkbox-value="sms"></ds-checkbox>
      </ds-checkbox-group>
    `);

    expect([readRequired('email'), readRequired('sms')]).toEqual([true, true]);
  });

  it('stop being required once one box is checked, since the group is then filled', async () => {
    await mountGroupWithEmailChecked();
    await findCheckbox('sms').updateComplete;

    expect([readRequired('email'), readRequired('sms')]).toEqual([false, false]);
  });
});
