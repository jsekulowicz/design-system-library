import { beforeEach, describe, expect, it } from 'vitest';
import './define.js';
import '../checkbox-group/define.js';
import '../radio-group/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function readDescription(group: HTMLElement): string | null {
  const fieldset = group.shadowRoot!.querySelector('fieldset')!;
  const id = fieldset.getAttribute('aria-describedby');
  return id === null ? null : (group.shadowRoot!.getElementById(id)?.textContent?.trim() ?? '');
}

describe.each(['ds-fieldset', 'ds-checkbox-group', 'ds-radio-group'])('<%s> messages', (tag) => {
  it('describes its fieldset with its description', async () => {
    const group = await mount<HTMLElement>(`<${tag} label="Contact" description="Pick any."></${tag}>`);

    expect(readDescription(group)).toBe('Pick any.');
  });

  it('describes its fieldset with its error while it is invalid', async () => {
    const group = await mount<HTMLElement>(
      `<${tag} label="Contact" description="Pick any." error="Pick one." invalid></${tag}>`,
    );

    expect(readDescription(group)).toBe('Pick one.');
  });

  it('leaves its fieldset without a description when it has no message', async () => {
    const group = await mount<HTMLElement>(`<${tag} label="Contact"></${tag}>`);

    expect(readDescription(group)).toBeNull();
  });
});
