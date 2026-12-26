import { beforeEach, describe, expect, it } from 'vitest';
import type { DsSelect } from './select.js';
import type { DsSearchableSelect } from '../searchable-select/searchable-select.js';
import './define.js';
import '../searchable-select/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"red","label":"Red"},{"value":"green","label":"Green"}]'`;

beforeEach(() => {
  resetTestDom();
});

describe.each(['ds-select', 'ds-searchable-select'])('<%s> switched between one and many values', (tag) => {
  async function mountSelect(attributes: string): Promise<DsSelect | DsSearchableSelect> {
    return mount(`<${tag} label="Colors" name="colors" ${OPTIONS} ${attributes}></${tag}>`);
  }

  it('keeps only its first value once multiple is turned off, as a native select does', async () => {
    const el = await mountSelect(`multiple values='["red","green"]'`);

    el.multiple = false;
    await el.updateComplete;

    expect(el.value).toBe('red');
    expect(el.submittedValue).toBe('red');
  });

  it('keeps its first value when multiple is turned off before the options load', async () => {
    const el = await mount<DsSelect | DsSearchableSelect>(
      `<${tag} label="Colors" name="colors" multiple values='["red","green"]'></${tag}>`,
    );

    el.multiple = false;
    await el.updateComplete;
    el.options = [{ value: 'red', label: 'Red' }];
    await el.updateComplete;

    expect(el.value).toBe('red');
    expect(el.submittedValue).toBe('red');
  });

  it('keeps its one value as the first of many once multiple is turned on', async () => {
    const el = await mountSelect('value="green"');

    el.multiple = true;
    await el.updateComplete;

    expect(el.values).toEqual(['green']);
    const submitted = el.submittedValue;
    expect(submitted instanceof FormData ? submitted.getAll('colors') : submitted).toEqual(['green']);
  });
});
