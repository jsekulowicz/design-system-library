import { beforeEach, describe, expect, it } from 'vitest';
import type { DsTable } from './table.js';
import './define.js';
import type { TableColumn } from './types.js';
import { mountWithProps, resetTestDom } from '../../test-utils/mount.js';

const COLUMNS: readonly TableColumn[] = [{ name: 'name', field: 'name', label: 'Name' }];

async function mountTable(): Promise<DsTable> {
  return mountWithProps<DsTable>('<ds-table></ds-table>', {
    rows: [{ id: 1, name: 'Oslo' }],
    columns: COLUMNS,
  });
}

function getScroll(el: DsTable): HTMLElement {
  return el.shadowRoot!.querySelector<HTMLElement>('[part="scroll"]')!;
}

async function makeTableOverflow(el: DsTable): Promise<void> {
  Object.defineProperty(getScroll(el), 'scrollWidth', { configurable: true, value: 900 });
  Object.defineProperty(getScroll(el), 'clientWidth', { configurable: true, value: 300 });
  el.requestUpdate();
  await el.updateComplete;
}

beforeEach(() => {
  resetTestDom();
});

describe('the scroll region of <ds-table>', () => {
  it('stays out of the tab order while every column fits', async () => {
    const el = await mountTable();

    expect(getScroll(el).hasAttribute('tabindex')).toBe(false);
  });

  it('joins the tab order once the columns overflow, so a keyboard can scroll them', async () => {
    const el = await mountTable();

    await makeTableOverflow(el);

    expect(getScroll(el).getAttribute('tabindex')).toBe('0');
  });

  it('shows the shared focus ring, which keeps an outline in forced colors mode', async () => {
    const el = await mountTable();

    expect(getScroll(el).classList.contains('ds-focus-ring')).toBe(true);
  });
});
