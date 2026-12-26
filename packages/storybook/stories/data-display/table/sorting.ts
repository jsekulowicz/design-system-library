import { html } from 'lit';
import { PEOPLE, type Person, RICH_COLUMNS } from './people';
import type { TableSortDirection, TableSortState } from '@jsekulowicz/ds-components/table';
type SortableStoryTable = HTMLElement & {
  rows: readonly Person[];
  sortState: TableSortState;
};

function sortBy<T extends Record<string, unknown>>(
  rows: readonly T[],
  field: string,
  direction: TableSortDirection,
): T[] {
  if (!direction) {
    return [...rows];
  }
  const sorted = [...rows].sort((left, right) => {
    const leftValue = left[field];
    const rightValue = right[field];
    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return leftValue - rightValue;
    }
    return String(leftValue ?? '').localeCompare(String(rightValue ?? ''));
  });
  return direction === 'asc' ? sorted : sorted.reverse();
}

export function renderSortable() {
  let state: TableSortState = { name: 'name', direction: null };
  function buildSortHandler(field: string): (event: CustomEvent<{ direction: TableSortDirection }>) => void {
    return (event) => {
      const button = event.target as HTMLElement & { direction: TableSortDirection };
      const table = button.closest('ds-table') as unknown as SortableStoryTable;
      state = { name: field, direction: event.detail.direction };
      button.direction = event.detail.direction;
      table.rows = sortBy(PEOPLE, field, event.detail.direction);
      table.sortState = state;
    };
  }
  return html`
    <ds-table .rows=${PEOPLE} .columns=${RICH_COLUMNS} .sortState=${state}>
      <ds-table-sort-button slot="header-name" column="Name" @ds-sort=${buildSortHandler('name')}
        >Name</ds-table-sort-button
      >
      <ds-table-sort-button slot="header-joined" column="Joined" @ds-sort=${buildSortHandler('joined')}
        >Joined</ds-table-sort-button
      >
      <ds-table-sort-button slot="header-salary" column="Salary" @ds-sort=${buildSortHandler('salary')}
        >Salary</ds-table-sort-button
      >
    </ds-table>
  `;
}
