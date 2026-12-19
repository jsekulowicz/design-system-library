import { beforeEach, describe, expect, it } from 'vitest';
import type { DsTextField } from './text-field.js';
import type { DsTextArea } from '../text-area/text-area.js';
import './define.js';
import '../text-area/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

type TextControl = DsTextField | DsTextArea;

function readInner(el: TextControl): HTMLElement {
  return el.shadowRoot!.querySelector<HTMLElement>('input, textarea')!;
}

function failSubmitAndFocus(el: TextControl): void {
  el.dispatchEvent(new Event('invalid', { cancelable: true }));
  readInner(el).dispatchEvent(new Event('focus'));
}

function waitForNextTask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

describe.each(['ds-text-field', 'ds-text-area'])('<%s> after a failed submit', (tag) => {
  async function mountRequired(): Promise<TextControl> {
    return mount<TextControl>(`<${tag} label="Name" name="name" required></${tag}>`);
  }

  it('keeps its error when the browser focuses it for the failed submit', async () => {
    const el = await mountRequired();

    failSubmitAndFocus(el);
    await el.updateComplete;

    expect(el.invalid).toBe(true);
  });

  it('decides again once the user types', async () => {
    const el = await mountRequired();
    failSubmitAndFocus(el);
    const inner = readInner(el) as HTMLInputElement;

    inner.value = 'Ada';
    inner.dispatchEvent(new Event('input'));
    await el.updateComplete;

    expect(el.invalid).toBe(false);
  });

  it('returns to a clean state when the user moves into it later', async () => {
    const el = await mountRequired();
    failSubmitAndFocus(el);
    readInner(el).dispatchEvent(new Event('blur'));
    await waitForNextTask();

    readInner(el).dispatchEvent(new Event('focus'));
    await el.updateComplete;

    expect(el.invalid).toBe(false);
  });
});
