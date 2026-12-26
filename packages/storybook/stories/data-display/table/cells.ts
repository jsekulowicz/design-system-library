import { html } from 'lit';
import { BASIC_COLUMNS, PEOPLE, RICH_COLUMNS, statusTone } from './people';

export function renderFormattedCells() {
  return html` <ds-table .rows=${PEOPLE} .columns=${RICH_COLUMNS}></ds-table> `;
}

export function renderSlottedCells() {
  return html`
    <ds-table .rows=${PEOPLE} .columns=${BASIC_COLUMNS} row-key="id">
      ${PEOPLE.map(
        (person) =>
          html`<ds-badge slot="cell:status:${person.id}" tone=${statusTone[person.status]}>${person.status}</ds-badge>`,
      )}
    </ds-table>
  `;
}
