import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DsSelect } from './select.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

const OPTIONS = `options='[{"value":"red","label":"Red"},{"value":"blue","label":"Blue","disabled":true},{"value":"green","label":"Green"}]'`;

beforeEach(() => {
  resetTestDom();
});

afterEach(() => {
  vi.restoreAllMocks();
});

function readTileValues(el: DsSelect): string[] {
  return Array.from(el.shadowRoot!.querySelectorAll<HTMLElement>('.tile[data-value]'), (tile) =>
    tile.getAttribute('data-value')!,
  );
}

function pressKey(el: DsSelect, key: string): void {
  el.shadowRoot!.querySelector('.trigger')!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}

function stubEachTileOnItsOwnRow(): void {
  vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (this: HTMLElement) {
    return Array.from(this.parentElement?.querySelectorAll('.tile[data-value]') ?? []).indexOf(this) * 100;
  });
}

function readEntries(el: DsSelect): FormDataEntryValue[] {
  const submitted = el.submittedValue;
  return submitted instanceof FormData ? submitted.getAll('colors') : [];
}

describe('<ds-select> with a disabled option chosen in its markup', () => {
  it('neither shows nor sends that option when it is the one value, as a native select sends nothing', async () => {
    const el = await mount<DsSelect>(
      `<ds-select label="Color" name="color" placeholder="Pick one" value="blue" ${OPTIONS}></ds-select>`,
    );

    expect(el.submittedValue).toBeNull();
    expect(el.shadowRoot!.querySelector('.trigger-label')?.textContent?.trim()).toBe('Pick one');
  });

  it('shows a tile and sends an entry only for the enabled options of a multiple selection', async () => {
    const el = await mount<DsSelect>(
      `<ds-select label="Colors" name="colors" multiple values='["red","blue"]' ${OPTIONS}></ds-select>`,
    );

    expect(readEntries(el)).toEqual(['red']);
    expect(readTileValues(el)).toEqual(['red']);
  });
});

describe('<ds-select> with multiple whose chosen option is removed', () => {
  it('drops the tile of that option, as it drops its entry', async () => {
    const el = await mount<DsSelect>(
      `<ds-select label="Colors" name="colors" multiple values='["red","green"]' ${OPTIONS}></ds-select>`,
    );

    el.options = [{ value: 'red', label: 'Red' }];
    await el.updateComplete;

    expect(readEntries(el)).toEqual(['red']);
    expect(readTileValues(el)).toEqual(['red']);
  });
});

describe('<ds-select> with multiple and a chosen value it does not show', () => {
  it('removes the tile the reader moved to with the arrow keys, not the one at that place in `values`', async () => {
    const el = await mount<DsSelect>(
      `<ds-select label="Colors" multiple values='["red","green","blue"]' ${OPTIONS}></ds-select>`,
    );

    pressKey(el, 'ArrowLeft');
    pressKey(el, 'Backspace');
    await el.updateComplete;

    expect(readTileValues(el)).toEqual(['red']);
  });
});

describe('<ds-select> with multiple and `max-lines` whose options arrive after its values', () => {
  it('counts the tiles that do not fit once the options make them appear', async () => {
    stubEachTileOnItsOwnRow();
    const el = await mount<DsSelect>(
      `<ds-select label="Colors" multiple max-lines="1" values='["red","green"]'></ds-select>`,
    );

    el.options = [
      { value: 'red', label: 'Red' },
      { value: 'green', label: 'Green' },
    ];
    await el.updateComplete;
    await el.updateComplete;

    expect(el._overflowCount).toBe(1);
  });
});
