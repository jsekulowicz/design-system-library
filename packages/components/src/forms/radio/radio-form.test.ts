import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DsRadio } from './radio.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function findRadio(value: string): DsRadio {
  return document.querySelector<DsRadio>(`ds-radio[radio-value="${value}"]`)!;
}

async function mountPair(firstAttributes: string, secondAttributes: string): Promise<void> {
  await mount(`<div>
    <ds-radio name="size" radio-value="small" ${firstAttributes}></ds-radio>
    <ds-radio name="size" radio-value="large" ${secondAttributes}></ds-radio>
  </div>`);
  await Promise.all([findRadio('small').updateComplete, findRadio('large').updateComplete]);
}

describe('<ds-radio> in a form', () => {
  it('is missing a value while its group is required and nothing in it is checked', async () => {
    await mountPair('required', '');
    const setValidity = vi.spyOn(findRadio('large'), 'setValidity');

    findRadio('large').syncValidity();

    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
  });

  it('makes every radio of a required group valid once one of them is checked', async () => {
    await mountPair('required', '');
    const setValidity = vi.spyOn(findRadio('small'), 'setValidity');

    findRadio('large').checked = true;
    await findRadio('large').updateComplete;

    expect(setValidity.mock.lastCall?.[0]).toEqual({});
  });

  it('unchecks the other radios of its name when it is checked from code', async () => {
    await mountPair('checked', '');

    findRadio('large').checked = true;
    await findRadio('large').updateComplete;

    expect(findRadio('small').checked).toBe(false);
  });

  it('goes back to its checked state from the markup, and submits it again, when the form resets', async () => {
    await mountPair('', 'checked');
    findRadio('small').checked = true;
    await findRadio('small').updateComplete;

    findRadio('small').formResetCallback();
    findRadio('large').formResetCallback();

    expect(findRadio('small').submittedValue).toBeNull();
    expect(findRadio('large').checked).toBe(true);
    expect(findRadio('large').submittedValue).toBe('large');
  });
});
