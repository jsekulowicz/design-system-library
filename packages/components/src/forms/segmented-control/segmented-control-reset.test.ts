import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSegmentedControl } from './segmented-control.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"off","label":"Off"},{"value":"light","label":"Light"}]'`;

beforeEach(() => {
  resetTestDom();
});

async function mountControl(attributes: string): Promise<DsSegmentedControl> {
  return mount<DsSegmentedControl>(
    `<ds-segmented-control label="Voice" name="voice" ${OPTIONS} ${attributes}></ds-segmented-control>`,
  );
}

async function resetTwice(el: DsSegmentedControl): Promise<void> {
  for (const _round of [1, 2]) {
    el.formResetCallback();
    await el.updateComplete;
  }
}

describe('<ds-segmented-control> reset by its form', () => {
  it('keeps sending nothing when its value attribute matches no option', async () => {
    const el = await mountControl('value="gone"');
    expect(el.submittedValue).toBeNull();

    el.formResetCallback();
    expect(el.submittedValue).toBeNull();
    await resetTwice(el);

    expect(el.submittedValue).toBeNull();
  });

  it('keeps sending nothing after two resets when it started with no value', async () => {
    const el = await mountControl('');

    await resetTwice(el);

    expect(el.submittedValue).toBeNull();
  });

  it('sends the value of its value attribute again right after the reset', async () => {
    const el = await mountControl('value="light"');
    el.value = 'off';
    await el.updateComplete;

    el.formResetCallback();

    expect(el.submittedValue).toBe('light');
  });
});
