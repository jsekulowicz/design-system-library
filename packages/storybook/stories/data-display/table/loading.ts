import { html } from 'lit';
import { PEOPLE, RICH_COLUMNS } from './people';

export function renderLoading() {
  return html`
    <ds-table .loading=${true} .rows=${PEOPLE.slice(0, 5)} .columns=${RICH_COLUMNS}>
      <span slot="caption">Refreshing team roster</span>
      <span slot="loading">Refreshing...</span>
    </ds-table>
  `;
}

export function renderInitialLoading() {
  return html` <ds-table .loading=${true} .rows=${[]} .columns=${RICH_COLUMNS}></ds-table> `;
}
