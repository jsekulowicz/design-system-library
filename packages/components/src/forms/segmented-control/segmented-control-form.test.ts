import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DsSegmentedControl } from './segmented-control.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: 'light', label: 'Light' },
];

beforeEach(() => {
  resetTestDom();
});

afterEach(() => {
  vi.restoreAllMocks();
});

async function mountControl(attributes = ''): Promise<DsSegmentedControl> {
  const el = await mount<DsSegmentedControl>(
    `<ds-segmented-control label="Voice" ${attributes}></ds-segmented-control>`,
  );
  el.options = OPTIONS;
  await el.updateComplete;
  await settleSegments();
  return el;
}

function getSegmentButton(el: DsSegmentedControl, index: number): HTMLButtonElement {
  const segment = el.shadowRoot!.querySelectorAll<HTMLElement>('.segment')[index]!;
  return segment.shadowRoot!.querySelector<HTMLButtonElement>('button')!;
}

function settleSegments(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

function getGroup(el: DsSegmentedControl): HTMLElement {
  return el.shadowRoot!.querySelector<HTMLElement>('.group')!;
}

describe('the segmented control in a form', () => {
  it('takes its starting value from the value attribute', async () => {
    const el = await mountControl('value="light"');

    expect(el.value).toBe('light');
  });

  it('goes back to the value attribute when the form resets', async () => {
    const el = await mountControl('value="light"');
    el.value = 'off';

    el.formResetCallback();

    expect(el.value).toBe('light');
  });

  it('goes back to no selection on reset when it has no value attribute', async () => {
    const el = await mountControl();
    el.value = 'off';

    el.formResetCallback();

    expect(el.value).toBe('');
  });

  it('points a missing value at the native button of the tab-stop segment, so the browser can focus it', async () => {
    const setValidity = vi.spyOn(DsSegmentedControl.prototype, 'setValidity');
    const el = await mountControl('required');
    await settleSegments();

    const [flags, message, anchor] = setValidity.mock.lastCall!;
    expect(flags).toEqual({ valueMissing: true });
    expect(message).toBe('Please select an option.');
    expect(anchor).toBe(getSegmentButton(el, 0));
    expect(getGroup(el).getAttribute('aria-required')).toBe('true');
  });

  it('keeps a chosen option that is disabled marked as selected, as a native radio does, but does not send it', async () => {
    const setValidity = vi.spyOn(DsSegmentedControl.prototype, 'setValidity');
    const el = await mountControl('required value="off"');
    el.options = [
      { value: 'off', label: 'Off', disabled: true },
      { value: 'light', label: 'Light' },
    ];
    await el.updateComplete;
    await settleSegments();

    expect(el.submittedValue).toBeNull();
    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
    expect(setValidity.mock.lastCall?.[2]).toBe(getSegmentButton(el, 1));
    expect(getSegmentButton(el, 0).getAttribute('aria-checked')).toBe('true');
    expect(getSegmentButton(el, 1).getAttribute('aria-checked')).toBe('false');
    expect(getSegmentButton(el, 1).tabIndex).toBe(0);
  });

  it('is already valid when ds-change fires for a click on an option', async () => {
    const setValidity = vi.spyOn(DsSegmentedControl.prototype, 'setValidity');
    const el = await mountControl('required');
    let flagsDuringChange: ValidityStateFlags | undefined;
    el.addEventListener('ds-change', () => {
      flagsDuringChange = setValidity.mock.lastCall?.[0];
    });

    getSegmentButton(el, 0).click();

    expect(flagsDuringChange).toEqual({});
  });

  it('treats a value that no option has as no selection, so it sends nothing and a required control stays invalid', async () => {
    const setValidity = vi.spyOn(DsSegmentedControl.prototype, 'setValidity');
    const setSubmittedValue = vi.spyOn(DsSegmentedControl.prototype, 'setSubmittedValue');
    const el = await mountControl('required value="light"');

    el.options = [{ value: 'off', label: 'Off' }];
    await el.updateComplete;

    expect(setSubmittedValue).toHaveBeenLastCalledWith(null);
    expect(setValidity.mock.lastCall?.[0]).toEqual({ valueMissing: true });
  });

  it('sends nothing and hides the error again after a reset of a control that started empty', async () => {
    const setSubmittedValue = vi.spyOn(DsSegmentedControl.prototype, 'setSubmittedValue');
    const el = await mountControl('required');
    getSegmentButton(el, 0).click();
    el.value = '';
    await el.updateComplete;
    expect(el.invalid).toBe(true);

    el.formResetCallback();
    await el.updateComplete;

    expect(el.invalid).toBe(false);
    expect(setSubmittedValue).toHaveBeenLastCalledWith(null);
  });

  it('turns disabled with its fieldset and enabled again without keeping a disabled attribute', async () => {
    const el = await mountControl();

    el.formDisabledCallback(true);
    expect(el.disabled).toBe(true);
    el.formDisabledCallback(false);

    expect(el.disabled).toBe(false);
    expect(el.hasAttribute('disabled')).toBe(false);
  });
});
