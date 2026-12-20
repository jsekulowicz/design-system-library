import { beforeEach, describe, expect, it } from 'vitest';
import type { DsTextField } from './text-field.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

async function mountWithCustomError(): Promise<DsTextField> {
  const el = await mount<DsTextField>(
    '<ds-text-field label="Name" name="name" value="ada" error="This name is taken."></ds-text-field>',
  );
  el.setCustomValidity('This name is taken.');
  return el;
}

describe('<ds-text-field> with a custom error', () => {
  it('shows its error once a submit fails, although its own input is valid', async () => {
    const el = await mountWithCustomError();

    el.dispatchEvent(new Event('invalid', { cancelable: true }));
    await el.updateComplete;

    expect(el.invalid).toBe(true);
  });

  it('hides its error again once the custom error is cleared', async () => {
    const el = await mountWithCustomError();
    el.dispatchEvent(new Event('invalid', { cancelable: true }));
    await el.updateComplete;

    el.setCustomValidity('');
    await el.updateComplete;

    expect(el.invalid).toBe(false);
  });
});
