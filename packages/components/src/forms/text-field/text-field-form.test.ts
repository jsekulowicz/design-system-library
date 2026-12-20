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

describe('<ds-text-field> with a value its native input cleans up', () => {
  it('submits nothing typed for a number field whose value is not a number, as its input shows', async () => {
    const el = await mount<DsTextField>(
      '<ds-text-field label="Amount" name="amount" type="number" value="hello"></ds-text-field>',
    );

    expect(readInput(el).value).toBe('');
    expect(el.submittedValue).toBe('');
  });

  it('submits an email address without the spaces around it, as its input shows', async () => {
    const el = await mount<DsTextField>(
      '<ds-text-field label="Email" name="email" type="email" value="  ada@example.com "></ds-text-field>',
    );

    expect(readInput(el).value).toBe('ada@example.com');
    expect(el.submittedValue).toBe('ada@example.com');
  });

  it('cleans up the value again when its type changes', async () => {
    const el = await mount<DsTextField>('<ds-text-field label="Amount" name="amount" value="hello"></ds-text-field>');

    el.type = 'number';
    await el.updateComplete;

    expect(el.submittedValue).toBe('');
  });
});
