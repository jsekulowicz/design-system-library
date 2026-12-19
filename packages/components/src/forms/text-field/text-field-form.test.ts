import { beforeEach, describe, expect, it } from 'vitest';
import type { DsTextField } from './text-field.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function readInput(el: DsTextField): HTMLInputElement {
  return el.shadowRoot!.querySelector('input')!;
}

describe('<ds-text-field> in a form', () => {
  it('shows and submits the value from its value attribute', async () => {
    const el = await mount<DsTextField>('<ds-text-field label="City" name="city" value="Oslo"></ds-text-field>');

    expect(readInput(el).value).toBe('Oslo');
    expect(el.submittedValue).toBe('Oslo');
  });

  it('shows the value from its value attribute again when the form resets', async () => {
    const el = await mount<DsTextField>('<ds-text-field label="City" name="city" value="Oslo"></ds-text-field>');
    el.value = 'Bergen';
    await el.updateComplete;

    el.formResetCallback();
    await el.updateComplete;

    expect(readInput(el).value).toBe('Oslo');
  });
});
