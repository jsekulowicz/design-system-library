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

function readEntries(el: DsSelect | DsSearchableSelect): FormDataEntryValue[] {
  const submitted = el.submittedValue;
  if (submitted instanceof FormData) {
    return submitted.getAll('colors');
  }
  return submitted === null ? [] : [submitted];
}

describe.each(['ds-select', 'ds-searchable-select'])('<%s> with multiple, cleared by its clear button', (tag) => {
  it('sends no entries already while ds-change fires', async () => {
    const el = await mount<DsSelect | DsSearchableSelect>(
      `<${tag} label="Colors" name="colors" multiple clearable values='["red","green"]' ${OPTIONS}></${tag}>`,
    );
    let entriesDuringChange: FormDataEntryValue[] | null = null;
    el.addEventListener('ds-change', () => {
      entriesDuringChange = readEntries(el);
    });

    el.shadowRoot!.querySelector<HTMLElement>('.clear-btn')!.click();
    await el.updateComplete;

    expect(entriesDuringChange).toEqual([]);
    expect(readEntries(el)).toEqual([]);
  });
});
