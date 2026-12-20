import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DsTextField } from './text-field.js';
import { DsTextArea } from '../text-area/text-area.js';
import './define.js';
import '../text-area/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

afterEach(() => {
  vi.restoreAllMocks();
});

type ValidityFlag = 'valueMissing' | 'patternMismatch';

function recordFlag(control: typeof DsTextField | typeof DsTextArea, flag: ValidityFlag): boolean[] {
  const seen: boolean[] = [];
  vi.spyOn(control.prototype, 'setValidity').mockImplementation((flags) => {
    seen.push(flags[flag] === true);
  });
  return seen;
}

describe('a text control changed after it is on the page', () => {
  it('reports a missing value once a required, empty field is enabled', async () => {
    const seen = recordFlag(DsTextField, 'valueMissing');
    const field = await mount<DsTextField>(
      '<ds-text-field label="Name" name="name" required disabled></ds-text-field>',
    );
    expect(seen.at(-1)).toBe(false);

    field.disabled = false;
    await field.updateComplete;

    expect(seen.at(-1)).toBe(true);
  });

  it('reports a missing value once a required, empty field stops being read-only', async () => {
    const seen = recordFlag(DsTextArea, 'valueMissing');
    const area = await mount<DsTextArea>('<ds-text-area label="Notes" name="notes" required readonly></ds-text-area>');
    expect(seen.at(-1)).toBe(false);

    area.readonly = false;
    await area.updateComplete;

    expect(seen.at(-1)).toBe(true);
  });

  it('checks its value against a pattern set later', async () => {
    const seen = recordFlag(DsTextField, 'patternMismatch');
    const field = await mount<DsTextField>('<ds-text-field label="Code" name="code" value="abc"></ds-text-field>');

    field.pattern = '[0-9]+';
    await field.updateComplete;

    expect(seen.at(-1)).toBe(true);
  });
});
