import { html } from 'lit';
import { PEOPLE, RICH_COLUMNS } from './people';
import type { DsTable, DsTablePagination, TablePageChangeDetail } from '@jsekulowicz/ds-components/table';

function onPageChange(event: CustomEvent<TablePageChangeDetail>): void {
  const pagination = event.currentTarget as DsTablePagination;
  const { page, pageSize } = event.detail;
  pagination.page = page;
  pagination.pageSize = pageSize;
  const table = pagination.closest<DsTable>('ds-table');
  if (table) {
    const start = (page - 1) * pageSize;
    table.rows = PEOPLE.slice(start, start + pageSize);
  }
}

export function renderScrollBodyWithPagination() {
  return html`
    <div style="height: 13rem; display: flex; flex-direction: column;">
      <ds-table scroll-body style="flex: 1; min-height: 0;" .rows=${PEOPLE.slice(0, 5)} .columns=${RICH_COLUMNS}>
        <ds-table-pagination
          slot="footer"
          page="1"
          page-size="5"
          total=${PEOPLE.length}
          .pageSizeOptions=${[5, 8]}
          @ds-page-change=${onPageChange}
          @ds-page-size-change=${onPageChange}
        ></ds-table-pagination>
      </ds-table>
    </div>
  `;
}

export function renderPaginated() {
  return html`
    <ds-table .rows=${PEOPLE.slice(0, 3)} .columns=${RICH_COLUMNS}>
      <ds-table-pagination
        slot="footer"
        page="1"
        page-size="3"
        total=${PEOPLE.length}
        .pageSizeOptions=${[3, 5, 8]}
        @ds-page-change=${onPageChange}
        @ds-page-size-change=${onPageChange}
      ></ds-table-pagination>
    </ds-table>
  `;
}

export function renderPaginatedCompact() {
  return html`
    <ds-table-pagination
      hide-page-numbers
      page="2"
      page-size="10"
      total="42"
      @ds-page-change=${onPageChange}
    ></ds-table-pagination>
  `;
}

export function renderStandalonePagination() {
  return html`
    <ds-table-pagination
      page="4"
      page-size="10"
      total="126"
      .pageSizeOptions=${[10, 25, 50]}
      @ds-page-change=${onPageChange}
      @ds-page-size-change=${onPageChange}
    ></ds-table-pagination>
  `;
}
