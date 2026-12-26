import { html, type TemplateResult } from 'lit';
import '@jsekulowicz/ds-components/select/define';

const scaleOptions = [
  { label: 'Low', value: 'low' },
  { label: 'Normal', value: 'normal' },
  { label: 'High', value: 'high' },
];

function renderSquares(filled: number): TemplateResult {
  return html`
    <span style="display:inline-flex;gap:3px;align-items:center">
      ${[1, 2, 3].map(
        (i) =>
          html`<span
            style="width:11px;height:11px;border:2px solid currentColor;border-radius:2px;background:${
              i <= filled ? 'currentColor' : 'transparent'
            }"
          ></span>`,
      )}
    </span>
  `;
}

export function renderPrioritySelect(): TemplateResult {
  return html`
    <ds-select label="Priority" placeholder="Choose a priority" .options=${scaleOptions}>
      ${scaleOptions.map(
        (option, index) => html`
          <span slot="option:${option.value}" style="display:inline-flex;gap:8px;align-items:center">
            ${renderSquares(index + 1)} ${option.label}
          </span>
          <span slot="selected:${option.value}" style="display:inline-flex;gap:8px;align-items:center">
            ${renderSquares(index + 1)} ${option.label}
          </span>
        `,
      )}
    </ds-select>
  `;
}
