import { html } from 'lit';
import '@jsekulowicz/ds-components/table/define';
import type { TableColumn } from '@jsekulowicz/ds-components/table';
interface LongContentRow {
  [key: string]: unknown;
  id: number;
  metricName: string;
  owner: string;
  lastUpdate: string;
}

const LONG_CONTENT_ROWS: readonly LongContentRow[] = [
  {
    id: 1,
    metricName: 'north-america-enterprise-account-renewal-risk-score-with-exception-review',
    owner: 'Data Platform Reliability and Governance',
    lastUpdate: 'Awaiting final approval from regional compliance and operations leadership',
  },
  {
    id: 2,
    metricName: 'Customer onboarding path with a very long readable description',
    owner: 'Customer Experience',
    lastUpdate: 'Backlog grooming completed; implementation can start after design review',
  },
];

const LONG_CONTENT_COLUMNS: readonly TableColumn<LongContentRow>[] = [
  { name: 'metricName', field: 'metricName', label: 'Long metric or record name' },
  { name: 'owner', field: 'owner', label: 'Responsible team or business capability' },
  { name: 'lastUpdate', field: 'lastUpdate', label: 'Latest status update' },
];

export function renderResponsiveLongContent() {
  return html`
    <div style="max-width: 24rem;">
      <ds-table .rows=${LONG_CONTENT_ROWS} .columns=${LONG_CONTENT_COLUMNS}>
        <span slot="caption">Long labels and values wrap in stacked rows</span>
      </ds-table>
    </div>
  `;
}
