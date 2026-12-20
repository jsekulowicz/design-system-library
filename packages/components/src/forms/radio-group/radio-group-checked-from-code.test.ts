import { beforeEach, describe, expect, it } from 'vitest';
import type { DsRadioGroup } from './radio-group.js';
import type { DsRadio } from '../radio/radio.js';
import './define.js';
import '../radio/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function findRadio(group: DsRadioGroup, value: string): DsRadio {
  return group.querySelector<DsRadio>(`ds-radio[radio-value="${value}"]`)!;
}

function waitForObservers(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

describe('<ds-radio-group> whose radio is checked from code', () => {
  it('takes that radio value as its value and makes it the tab stop', async () => {
    const group = await mount<DsRadioGroup>(`
      <ds-radio-group label="Size" name="size" value="small">
        <ds-radio radio-value="small">Small</ds-radio>
        <ds-radio radio-value="large">Large</ds-radio>
      </ds-radio-group>
    `);

    findRadio(group, 'large').checked = true;
    await findRadio(group, 'large').updateComplete;
    await waitForObservers();
    await group.updateComplete;

    expect(group.value).toBe('large');
    expect(findRadio(group, 'large').tabStop).toBe(true);
    expect(findRadio(group, 'small').tabStop).toBe(false);
    expect(findRadio(group, 'small').checked).toBe(false);
  });
});
