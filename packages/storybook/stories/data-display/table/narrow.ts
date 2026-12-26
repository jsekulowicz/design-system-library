import { html } from 'lit';
import { PEOPLE, RICH_COLUMNS } from './people';

export function renderResponsiveStack() {
  return html`
    <div style="max-width: 24rem;">
      <ds-table .rows=${PEOPLE.slice(0, 3)} .columns=${RICH_COLUMNS}>
        <span slot="caption">Narrow container using the default stacked layout</span>
      </ds-table>
    </div>
  `;
}

export function renderResponsiveScroll() {
  return html`
    <div style="max-width: 24rem;">
      <ds-table responsive="scroll" .rows=${PEOPLE.slice(0, 3)} .columns=${RICH_COLUMNS}>
        <span slot="caption">Narrow container preserving horizontal scroll</span>
      </ds-table>
    </div>
  `;
}
