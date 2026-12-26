import { html } from 'lit';
import { money, PEOPLE, type Person, statusTone } from './people';
import type { TableColumn } from '@jsekulowicz/ds-components/table';
const OFFICES = ['Remote', 'Berlin', 'New York', 'Tokyo'];
const MANAGERS = ['G. Hopper', 'A. Turing', 'B. Liskov'];

const COLUMNS_TO_SCROLL_UNDER_PINS: readonly TableColumn<Person>[] = [
  { name: 'name', field: 'name', label: 'Name', width: '12rem' },
  { name: 'role', field: 'role', label: 'Role', width: '11rem' },
  {
    name: 'status',
    field: 'status',
    label: 'Status',
    width: '9rem',
    render: (row) => html`<ds-badge tone=${statusTone[row.status]}>${row.status}</ds-badge>`,
  },
  {
    name: 'email',
    field: 'name',
    label: 'Email',
    width: '17rem',
    render: (row) => `${(row.name.split(' ')[0] ?? row.name).toLowerCase()}@example.com`,
  },
  { name: 'joined', field: 'joined', label: 'Joined', width: '10rem' },
  {
    name: 'salary',
    field: 'salary',
    label: 'Salary',
    align: 'right',
    width: '10rem',
    render: (row) => money.format(row.salary),
  },
  { name: 'level', field: 'id', label: 'Level', width: '8rem', render: (row) => `L${3 + (row.id % 5)}` },
  {
    name: 'tenure',
    field: 'joined',
    label: 'Tenure',
    width: '10rem',
    render: (row) => `${2026 - Number(row.joined.slice(0, 4))} yrs`,
  },
  {
    name: 'office',
    field: 'id',
    label: 'Office',
    width: '12rem',
    render: (row) => OFFICES[row.id % OFFICES.length] ?? '',
  },
  {
    name: 'manager',
    field: 'id',
    label: 'Manager',
    width: '14rem',
    render: (row) => MANAGERS[row.id % MANAGERS.length] ?? '',
  },
  {
    name: 'reviewDue',
    field: 'joined',
    label: 'Review due',
    width: '12rem',
    render: (row) => `2026-Q${1 + (row.id % 4)}`,
  },
];

export function renderPinnedColumns() {
  return html`
    <style>
      .pin-demo ds-table::part(table) {
        min-width: 125rem;
      }
    </style>
    <div class="pin-demo">
      <ds-table
        responsive="scroll"
        .rows=${PEOPLE}
        .columns=${COLUMNS_TO_SCROLL_UNDER_PINS}
        .pinnedColumns=${['name', 'status']}
      >
        <span slot="caption">Scroll sideways - Name and Status stay pinned</span>
      </ds-table>
    </div>
  `;
}

export function renderPinnedScrollBody() {
  return html`
    <style>
      .pin-demo-sb ds-table::part(table) {
        min-width: 125rem;
      }
    </style>
    <div class="pin-demo-sb" style="height: 16rem; display: flex; flex-direction: column;">
      <ds-table
        scroll-body
        responsive="scroll"
        style="flex: 1; min-height: 0;"
        .rows=${PEOPLE}
        .columns=${COLUMNS_TO_SCROLL_UNDER_PINS}
        .pinnedColumns=${['name']}
      ></ds-table>
    </div>
  `;
}
