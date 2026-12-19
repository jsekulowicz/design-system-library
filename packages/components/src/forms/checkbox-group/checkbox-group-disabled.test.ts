import { beforeEach, describe, expect, it } from 'vitest';
import type { DsCheckboxGroup } from './checkbox-group.js';
import type { DsCheckbox } from '../checkbox/checkbox.js';
import './define.js';
import '../checkbox/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

async function toggleGroupDisabled(group: DsCheckboxGroup): Promise<void> {
  group.disabled = true;
  await group.updateComplete;
  group.disabled = false;
  await group.updateComplete;
}

describe('<ds-checkbox-group> enabled again after being disabled', () => {
  it('keeps a checkbox disabled that was disabled on its own', async () => {
    const group = await mount<DsCheckboxGroup>(`
      <ds-checkbox-group label="Channels" name="channel">
        <ds-checkbox checkbox-value="email" disabled>Email</ds-checkbox>
        <ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
      </ds-checkbox-group>
    `);

    await toggleGroupDisabled(group);

    const [email, sms] = Array.from(group.querySelectorAll<DsCheckbox>('ds-checkbox'));
    expect(email?.hasAttribute('disabled')).toBe(true);
    expect(sms?.hasAttribute('disabled')).toBe(false);
  });
});
