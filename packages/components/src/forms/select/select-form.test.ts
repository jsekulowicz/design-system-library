import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSelect } from './select.js';
import type { DsSearchableSelect } from '../searchable-select/searchable-select.js';
import './define.js';
import '../searchable-select/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"red","label":"Red"},{"value":"green","label":"Green"},{"value":"blue","label":"Blue"}]'`;

beforeEach(() => {
  resetTestDom();
});

function readSubmittedEntries(el: DsSelect | DsSearchableSelect): FormDataEntryValue[] {
  const submitted = el.submittedValue;
  return submitted instanceof FormData ? submitted.getAll('colors') : [];
}

describe.each(['ds-select', 'ds-searchable-select'])('<%s> with multiple in a form', (tag) => {
  async function mountMultiple(attributes: string): Promise<DsSelect | DsSearchableSelect> {
    return mount(`<${tag} label="Colors" name="colors" multiple ${OPTIONS} ${attributes}></${tag}>`);
  }

  it('submits every value preselected in its markup', async () => {
    const el = await mountMultiple(`values='["red","green","blue"]'`);

    expect(readSubmittedEntries(el)).toEqual(['red', 'green', 'blue']);
  });

  it('submits a value that holds a comma as one entry', async () => {
    const el = await mountMultiple(`values='["red, dark","blue"]'`);

    expect(readSubmittedEntries(el)).toEqual(['red, dark', 'blue']);
  });

  it('submits nothing while nothing is selected', async () => {
    const el = await mountMultiple('');

    expect(el.value).toBe('');
    expect(el.submittedValue).toBeNull();
  });

  it('goes back to the values in its markup when the form resets', async () => {
    const el = await mountMultiple(`values='["red"]'`);
    el.values = ['blue'];
    await el.updateComplete;

    el.formResetCallback();
    await el.updateComplete;

    expect(el.values).toEqual(['red']);
    expect(readSubmittedEntries(el)).toEqual(['red']);
  });
});

describe.each(['ds-select', 'ds-searchable-select'])('<%s> with one value in a form', (tag) => {
  it('starts from its value attribute and goes back to it when the form resets', async () => {
    const el = await mount<DsSelect | DsSearchableSelect>(
      `<${tag} label="Color" name="color" ${OPTIONS} value="green"></${tag}>`,
    );
    expect(el.submittedValue).toBe('green');
    el.value = 'blue';

    el.formResetCallback();

    expect(el.value).toBe('green');
  });
});
