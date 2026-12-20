import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSelect } from './select.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"red","label":"Red"},{"value":"green","label":"Green"}]'`;

beforeEach(() => {
  resetTestDom();
});

async function resetTwice(el: DsSelect): Promise<void> {
  for (const _round of [1, 2]) {
    el.formResetCallback();
    await el.updateComplete;
  }
}

describe('<ds-select> reset by its form', () => {
  it('keeps sending nothing when its value attribute matches no option', async () => {
    const el = await mount<DsSelect>(`<ds-select label="Color" name="color" value="gone" ${OPTIONS}></ds-select>`);
    expect(el.submittedValue).toBeNull();

    el.formResetCallback();
    expect(el.submittedValue).toBeNull();
    await resetTwice(el);

    expect(el.submittedValue).toBeNull();
  });

  it('sends the value of its value attribute again when that value matches an option', async () => {
    const el = await mount<DsSelect>(`<ds-select label="Color" name="color" value="red" ${OPTIONS}></ds-select>`);
    el.value = 'green';
    await el.updateComplete;

    el.formResetCallback();

    expect(el.submittedValue).toBe('red');
  });
});
