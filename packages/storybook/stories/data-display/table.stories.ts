import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { BASIC_COLUMNS, PEOPLE } from './table/people';
import { buildTableSource } from './table/source';
import { renderFormattedCells, renderSlottedCells } from './table/cells';
import cellsSource from './table/cells.ts?raw';
import { renderPinnedColumns, renderPinnedScrollBody } from './table/pinned-columns';
import pinnedColumnsSource from './table/pinned-columns.ts?raw';
import { renderResponsiveStack, renderResponsiveScroll } from './table/narrow';
import narrowSource from './table/narrow.ts?raw';
import { renderResponsiveLongContent } from './table/long-content';
import longContentSource from './table/long-content.ts?raw';
import { renderSortable } from './table/sorting';
import sortingSource from './table/sorting.ts?raw';
import { renderClickableRows } from './table/row-actions';
import rowActionsSource from './table/row-actions.ts?raw';
import { renderEmptyState, renderWithCaptionAndToolbar } from './table/empty-and-toolbar';
import emptyAndToolbarSource from './table/empty-and-toolbar.ts?raw';
import { renderLoading, renderInitialLoading } from './table/loading';
import loadingSource from './table/loading.ts?raw';
import {
  renderScrollBodyWithPagination,
  renderPaginated,
  renderPaginatedCompact,
  renderStandalonePagination,
} from './table/pagination';
import paginationSource from './table/pagination.ts?raw';

const meta: Meta = {
  title: 'Data Display/Table',
  component: 'ds-table',
  argTypes: {
    rows: { control: 'object' },
    columns: { control: 'object' },
    pinnedColumns: { control: 'object' },
    sortState: { control: 'object' },
    rowActionLabel: { control: false },
    clickableRows: { control: 'boolean' },
    loading: { control: 'boolean' },
    skeletonRows: { control: { type: 'number', min: 1 } },
    skeletonColumns: { control: { type: 'number', min: 1 } },
    rowKey: { control: 'text' },
    responsive: {
      control: { type: 'inline-radio' },
      options: ['stack', 'scroll'],
    },
    scrollBody: { control: 'boolean' },
  },
  args: {
    rows: PEOPLE.slice(0, 4),
    columns: BASIC_COLUMNS,
    pinnedColumns: [],
    sortState: { name: '', direction: null },
    clickableRows: false,
    loading: false,
    skeletonRows: 5,
    skeletonColumns: 4,
    rowKey: '',
    responsive: 'stack',
    scrollBody: false,
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  parameters: {
    docs: {
      source: {
        language: 'ts',
        code: `\
import { html } from 'lit';
import type { TableColumn } from '@jsekulowicz/ds-components/table';
import '@jsekulowicz/ds-components/table/define';

type Person = {
  name: string;
  role: string;
  status: 'active' | 'pending' | 'disabled';
  joined: string;
  salary: number;
};

const people: Person[] = [
  { name: 'Ada Lovelace', role: 'Engineer', status: 'active', joined: '2021-03-12', salary: 120000 },
  { name: 'Grace Hopper', role: 'Architect', status: 'pending', joined: '2023-11-15', salary: 140000 },
];

const columns: TableColumn<Person>[] = [
  { name: 'name',   field: 'name',   label: 'Name' },
  { name: 'role',   field: 'role',   label: 'Role' },
  { name: 'status', field: 'status', label: 'Status' },
  { name: 'joined', field: 'joined', label: 'Joined' },
];

html\`<ds-table .rows=\${people} .columns=\${columns}></ds-table>\`;`,
      },
    },
  },
  render: (args) => html`
    <ds-table
      .rows=${args['rows']}
      .columns=${args['columns']}
      .pinnedColumns=${args['pinnedColumns']}
      .sortState=${args['sortState']}
      .rowActionLabel=${args['rowActionLabel']}
      .clickableRows=${args['clickableRows']}
      .loading=${args['loading']}
      .skeletonRows=${args['skeletonRows']}
      .skeletonColumns=${args['skeletonColumns']}
      .rowKey=${args['rowKey']}
      .responsive=${args['responsive']}
      .scrollBody=${args['scrollBody']}
    ></ds-table>
  `,
};

export const WithRenderFunctions: Story = {
  parameters: { docs: { source: { code: buildTableSource(cellsSource, 'renderFormattedCells') } } },
  render: renderFormattedCells,
};

export const SlottedCells: Story = {
  name: 'Per-cell slots',
  parameters: {
    docs: {
      source: { code: buildTableSource(cellsSource, 'renderSlottedCells') },
      description: {
        story:
          'With `row-key` set, project host/framework content into an individual cell via the `cell:{column}:{rowKey}` slot. Cells with nothing projected fall back to the column `render`/`field`.',
      },
    },
  },
  render: renderSlottedCells,
};

export const ScrollBodyWithPagination: Story = {
  parameters: {
    docs: {
      source: { code: buildTableSource(paginationSource, 'renderScrollBodyWithPagination') },
      description: {
        story:
          'With the `scroll-body` attribute, only the body scrolls - the header row and the ' +
          'pagination footer stay pinned. The scrollbar is hidden and overflow is shown by ' +
          'top/bottom fades (the top fade is offset below the header). The host needs a bounded ' +
          'height; here the table fills a 13rem flex column.',
      },
    },
  },
  render: renderScrollBodyWithPagination,
};

export const PinnedColumns: Story = {
  name: 'Pinned columns',
  parameters: {
    docs: {
      source: { code: buildTableSource(pinnedColumnsSource, 'renderPinnedColumns') },
      description: {
        story:
          'Pass `pinnedColumns` (an array of column `name`s) to freeze columns into a contiguous ' +
          'left region while the rest scrolls horizontally. Any column is eligible - here `status` ' +
          '(the 3rd column) is pinned alongside `name` without pinning `role` in between; the pinned ' +
          'columns keep their original relative order. A separator marks the edge and a shadow fades ' +
          'in once the body is scrolled sideways.',
      },
    },
  },
  render: renderPinnedColumns,
};

export const PinnedScrollBody: Story = {
  name: 'Pinned columns (scroll-body)',
  parameters: {
    docs: {
      source: { code: buildTableSource(pinnedColumnsSource, 'renderPinnedScrollBody') },
      description: {
        story:
          'Pinning combines with `scroll-body`: the header pins vertically while the pinned columns ' +
          'pin horizontally, so the pinned header corner stays fixed on both axes.',
      },
    },
  },
  render: renderPinnedScrollBody,
};

export const ResponsiveStack: Story = {
  parameters: { docs: { source: { code: buildTableSource(narrowSource, 'renderResponsiveStack') } } },
  render: renderResponsiveStack,
};

export const ResponsiveScroll: Story = {
  parameters: { docs: { source: { code: buildTableSource(narrowSource, 'renderResponsiveScroll') } } },
  render: renderResponsiveScroll,
};

export const ResponsiveLongContent: Story = {
  parameters: { docs: { source: { code: buildTableSource(longContentSource, 'renderResponsiveLongContent') } } },
  render: renderResponsiveLongContent,
};

export const Sortable: Story = {
  parameters: { docs: { source: { code: buildTableSource(sortingSource, 'renderSortable') } } },
  render: renderSortable,
};

export const ClickableRows: Story = {
  parameters: { docs: { source: { code: buildTableSource(rowActionsSource, 'renderClickableRows') } } },
  render: renderClickableRows,
};

export const EmptyState: Story = {
  parameters: { docs: { source: { code: buildTableSource(emptyAndToolbarSource, 'renderEmptyState') } } },
  render: renderEmptyState,
};

export const WithCaptionAndToolbar: Story = {
  parameters: { docs: { source: { code: buildTableSource(emptyAndToolbarSource, 'renderWithCaptionAndToolbar') } } },
  render: renderWithCaptionAndToolbar,
};

export const Loading: Story = {
  parameters: { docs: { source: { code: buildTableSource(loadingSource, 'renderLoading') } } },
  render: renderLoading,
};

export const InitialLoading: Story = {
  parameters: { docs: { source: { code: buildTableSource(loadingSource, 'renderInitialLoading') } } },
  render: renderInitialLoading,
};

export const UninitializedSkeleton: Story = {
  render: () => html` <ds-table skeleton-rows="5" skeleton-columns="4"></ds-table> `,
};

export const ResponsiveSkeleton: Story = {
  render: () => html`
    <div style="max-width: 24rem;">
      <ds-table skeleton-rows="4" skeleton-columns="4"></ds-table>
    </div>
  `,
};

export const Paginated: Story = {
  parameters: { docs: { source: { code: buildTableSource(paginationSource, 'renderPaginated') } } },
  render: renderPaginated,
};

export const PaginatedCompact: Story = {
  parameters: { docs: { source: { code: buildTableSource(paginationSource, 'renderPaginatedCompact') } } },
  render: renderPaginatedCompact,
};

export const StandalonePagination: Story = {
  parameters: { docs: { source: { code: buildTableSource(paginationSource, 'renderStandalonePagination') } } },
  render: renderStandalonePagination,
};
