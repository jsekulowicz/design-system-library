import { html } from 'lit';
import type { TableColumn } from '@jsekulowicz/ds-components/table';
import '@jsekulowicz/ds-components/table/define';
import '@jsekulowicz/ds-components/badge/define';

export interface Person {
  [key: string]: unknown;
  id: number;
  name: string;
  role: string;
  status: 'active' | 'pending' | 'disabled';
  joined: string;
  salary: number;
}

export const PEOPLE: readonly Person[] = [
  { id: 1, name: 'Ada Lovelace', role: 'Engineer', status: 'active', joined: '2021-03-12', salary: 120000 },
  { id: 2, name: 'Alan Turing', role: 'Researcher', status: 'active', joined: '2019-07-01', salary: 135000 },
  { id: 3, name: 'Grace Hopper', role: 'Architect', status: 'pending', joined: '2023-11-15', salary: 140000 },
  { id: 4, name: 'Edsger Dijkstra', role: 'Engineer', status: 'disabled', joined: '2018-02-20', salary: 128000 },
  { id: 5, name: 'Barbara Liskov', role: 'Architect', status: 'active', joined: '2022-05-09', salary: 152000 },
  { id: 6, name: 'Ken Thompson', role: 'Engineer', status: 'active', joined: '2020-01-10', salary: 132000 },
  { id: 7, name: 'Margaret Hamilton', role: 'Researcher', status: 'active', joined: '2017-09-30', salary: 148000 },
  { id: 8, name: 'Donald Knuth', role: 'Architect', status: 'pending', joined: '2024-01-05', salary: 160000 },
];

export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const statusTone = { active: 'success', pending: 'warning', disabled: 'neutral' } as const;

export const BASIC_COLUMNS: readonly TableColumn<Person>[] = [
  { name: 'name', field: 'name', label: 'Name' },
  { name: 'role', field: 'role', label: 'Role' },
  { name: 'status', field: 'status', label: 'Status' },
  { name: 'joined', field: 'joined', label: 'Joined' },
];

export const RICH_COLUMNS: readonly TableColumn<Person>[] = [
  { name: 'name', field: 'name', label: 'Name', sortable: true },
  { name: 'role', field: 'role', label: 'Role' },
  {
    name: 'status',
    field: 'status',
    label: 'Status',
    render: (row) => html`<ds-badge tone=${statusTone[row.status]}>${row.status}</ds-badge>`,
  },
  { name: 'joined', field: 'joined', label: 'Joined', sortable: true },
  {
    name: 'salary',
    field: 'salary',
    label: 'Salary',
    align: 'right',
    sortable: true,
    render: (row) => money.format(row.salary),
  },
];
