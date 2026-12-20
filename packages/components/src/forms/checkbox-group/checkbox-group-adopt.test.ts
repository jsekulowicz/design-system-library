import { beforeEach, describe, expect, it } from 'vitest';
import type { DsCheckboxGroup } from './checkbox-group.js';
import type { DsCheckbox } from '../checkbox/checkbox.js';
import './define.js';
import '../checkbox/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

const markupWithCheckedBox = `
  <ds-checkbox-group label="Channels" name="channel">
    <ds-checkbox checkbox-value="email" checked>Email</ds-checkbox>
    <ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
  </ds-checkbox-group>
`;

function findBoxes(group: DsCheckboxGroup): DsCheckbox[] {
  return Array.from(group.querySelectorAll<DsCheckbox>('ds-checkbox'));
}

describe('<ds-checkbox-group> with boxes checked in markup', () => {
  it('keeps those boxes checked and takes their values as its value', async () => {
    const group = await mount<DsCheckboxGroup>(markupWithCheckedBox);
    const [email, sms] = findBoxes(group);
    expect(email?.checked).toBe(true);
    expect(sms?.checked).toBe(false);
    expect(group.value).toEqual(['email']);
  });

  it('checks the boxes from markup again when the form resets', async () => {
    const group = await mount<DsCheckboxGroup>(markupWithCheckedBox);
    group.value = ['sms'];
    await group.updateComplete;

    group.formResetCallback();
    findBoxes(group).forEach((box) => box.formResetCallback());
    await group.updateComplete;

    const [email, sms] = findBoxes(group);
    expect(group.value).toEqual(['email']);
    expect(email?.checked).toBe(true);
    expect(sms?.checked).toBe(false);
  });

  it('lets its own value attribute win over boxes checked in markup', async () => {
    const group = await mount<DsCheckboxGroup>(`
      <ds-checkbox-group label="Channels" name="channel" value='["sms"]'>
        <ds-checkbox checkbox-value="email" checked>Email</ds-checkbox>
        <ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
      </ds-checkbox-group>
    `);
    const [email, sms] = findBoxes(group);
    expect(email?.checked).toBe(false);
    expect(sms?.checked).toBe(true);
  });
});
