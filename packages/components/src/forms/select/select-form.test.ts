import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSelect } from './select.js';
import type { DsSearchableSelect } from '../searchable-select/searchable-select.js';
import './define.js';
import '../searchable-select/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"red","label":"Red"},{"value":"red, dark","label":"Dark red"},{"value":"green","label":"Green"},{"value":"blue","label":"Blue"}]'`;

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
    expect(readSubmittedEntries(el)).toEqual(['red']);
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

describe('<ds-select> with a value that is not one of its options', () => {
  it('submits nothing', async () => {
    const el = await mount<DsSelect>(`<ds-select label="Color" name="color" value="purple" ${OPTIONS}></ds-select>`);

    expect(el.submittedValue).toBeNull();
  });

  it('submits the value once an option with that value is added', async () => {
    const el = await mount<DsSelect>('<ds-select label="Color" name="color" value="purple"></ds-select>');
    el.options = [{ value: 'purple', label: 'Purple' }];
    await el.updateComplete;

    expect(el.submittedValue).toBe('purple');
  });

  it('leaves out of a multiple selection the values that are not options', async () => {
    const el = await mount<DsSelect>(
      `<ds-select label="Colors" name="colors" multiple values='["red","purple"]' ${OPTIONS}></ds-select>`,
    );

    expect(readSubmittedEntries(el)).toEqual(['red']);
  });
});
