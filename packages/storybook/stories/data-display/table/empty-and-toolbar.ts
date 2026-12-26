import { html } from 'lit';
import { BASIC_COLUMNS, PEOPLE, RICH_COLUMNS } from './people';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/text-field/define';

export function renderEmptyState() {
  return html`
    <ds-table .rows=${[]} .columns=${BASIC_COLUMNS}>
      <div slot="empty">
        <p style="margin: 0 0 var(--ds-space-3);">No people yet.</p>
        <ds-button size="sm">Invite someone</ds-button>
      </div>
    </ds-table>
  `;
}

export function renderWithCaptionAndToolbar() {
  return html`
    <ds-table .rows=${PEOPLE.slice(0, 5)} .columns=${RICH_COLUMNS}>
      <span slot="caption">Team roster - Q2 snapshot</span>
      <div slot="toolbar" style="display: flex; gap: var(--ds-space-2); align-items: flex-end;">
        <ds-text-field label="Filter by name" size="sm"></ds-text-field>
        <ds-button variant="secondary" size="sm">Export CSV</ds-button>
      </div>
    </ds-table>
  `;
}
