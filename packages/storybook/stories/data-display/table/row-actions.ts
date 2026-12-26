import { html } from 'lit';
import { PEOPLE, type Person, RICH_COLUMNS } from './people';
import '@jsekulowicz/ds-components/button/define';

export function renderClickableRows() {
  return html`
    <div>
      <p
        id="clickLog"
        style="margin: 0 0 var(--ds-space-3); color: var(--ds-color-fg-muted); font-family: var(--ds-font-body);"
      >
        Click a row, or tab to its row action and press Enter.
      </p>
      <ds-table
        clickable-rows
        .rows=${PEOPLE.slice(0, 5)}
        .rowActionLabel=${(row: Person) => `Open ${row.name}`}
        .columns=${[
          ...RICH_COLUMNS,
          {
            name: 'action',
            field: 'id',
            label: '',
            render: (row: Person) =>
              html`<ds-button size="sm" variant="ghost">Edit ${row.name.split(' ')[0]}</ds-button>`,
          },
        ]}
        @ds-row-click=${(event: CustomEvent<{ row: Person }>) => {
          const log = document.getElementById('clickLog');
          if (log) {
            log.textContent = `Clicked row: ${event.detail.row.name}`;
          }
        }}
      ></ds-table>
    </div>
  `;
}
