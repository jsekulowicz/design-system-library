import { html, nothing, css, type TemplateResult, type CSSResult } from 'lit';

export const formFieldStyles: CSSResult = css`
  .label {
    display: inline-flex;
    align-items: baseline;
    gap: var(--ds-space-2);
    font-size: var(--ds-font-size-body-md);
    font-weight: var(--ds-font-weight-medium);
    color: var(--ds-color-fg);
    line-height: var(--ds-line-height-normal);
    cursor: default;
  }
  .required {
    color: var(--ds-color-danger-text);
  }
  .optional {
    font-size: var(--ds-font-size-body-sm);
    color: var(--ds-color-fg-muted);
    letter-spacing: var(--ds-letter-spacing-wide);
    text-transform: uppercase;
    font-weight: var(--ds-font-weight-regular);
  }
  .description {
    margin: 0;
    color: var(--ds-color-fg-muted);
  }
  .error,
  .warning {
    margin: 0;
    display: flex;
    align-items: flex-start;
    gap: var(--ds-space-1);
    color: var(--ds-color-fg-muted);
  }
  .error-icon,
  .warning-icon {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
    margin-block-start: calc((1lh - 1em) / 2);
  }
  .error-icon {
    color: var(--ds-color-danger-text);
  }
  .warning-icon {
    color: var(--ds-color-warning-text);
  }
  .description,
  .error,
  .warning,
  .subtext-spacer {
    font-size: var(--ds-font-size-body-sm);
    line-height: var(--ds-line-height-none);
    min-block-size: 1lh;
  }
  .subtext-spacer {
    margin: 0;
  }
  .field-footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--ds-space-2);
  }
  .field-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--ds-space-2);
  }
  .field-footer .description,
  .field-footer .error,
  .field-footer .warning {
    flex: 1;
  }
  .char-count {
    margin: 0;
    margin-inline-start: auto;
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-body-sm);
    line-height: var(--ds-line-height-normal);
    white-space: nowrap;
  }
`;

const INTERACTIVE_INSIDE_A_FIELD = 'a[href], button, input, select, textarea, [tabindex]';

export function clickBelongsToTheControl(event: Event): boolean {
  const clicked = event.composedPath()[0];
  return !(clicked instanceof Element) || clicked.closest(INTERACTIVE_INSIDE_A_FIELD) === null;
}

function keepControlFocusedDuringLabelPress(event: PointerEvent): void {
  event.preventDefault();
}

export function renderFieldLabel(
  label: string,
  required: boolean,
  forId: string,
  optional = false,
  activateControl?: (event: Event) => void,
): TemplateResult {
  return html`
    <label
      class="label"
      part="label"
      for=${forId}
      @pointerdown=${activateControl ? keepControlFocusedDuringLabelPress : undefined}
      @click=${activateControl}
    >
      <span> ${label} ${required ? html`<span class="required" aria-hidden="true"> *</span>` : nothing} </span>
      ${optional ? html`<span class="optional" aria-hidden="true">optional</span>` : nothing}
    </label>
  `;
}

export interface FieldMessages {
  description?: string;
  error?: string;
  invalid?: boolean;
  warning?: string;
  messageSpace?: boolean;
  descriptionLines?: number;
}

const FIELD_MESSAGE_ID = 'field-message';

export function findFieldMessageId(field: FieldMessages): string | undefined {
  const { description = '', error = '', invalid = false, warning = '' } = field;
  const showsMessage = (invalid && error !== '') || warning !== '' || description !== '';
  return showsMessage ? FIELD_MESSAGE_ID : undefined;
}

function buildMinHeightOfRenderedRows(lines: number): string {
  return lines > 0 ? `min-height:calc(${lines} * 1lh)` : '';
}

const EXCLAMATION_CIRCLE_16_SOLID_PATH =
  'M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z';
const EXCLAMATION_TRIANGLE_16_SOLID_PATH =
  'M6.701 2.25c.577-1 2.02-1 2.598 0l5.196 9a1.5 1.5 0 0 1-1.299 2.25H2.804a1.5 1.5 0 0 1-1.3-2.25l5.197-9ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z';

const MESSAGE_ROWS = {
  error: { role: 'alert', path: EXCLAMATION_CIRCLE_16_SOLID_PATH },
  warning: { role: 'status', path: EXCLAMATION_TRIANGLE_16_SOLID_PATH },
} as const;

function renderMessageRow(kind: keyof typeof MESSAGE_ROWS, text: string, reserveRows: string): TemplateResult {
  const { role, path } = MESSAGE_ROWS[kind];
  return html`
    <p id=${FIELD_MESSAGE_ID} class=${kind} role=${role} style=${reserveRows}>
      <svg class="${kind}-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d=${path} />
      </svg>
      <slot name=${kind}>${text}</slot>
    </p>
  `;
}

export function renderHighestPriorityMessageRow(field: FieldMessages): TemplateResult | typeof nothing {
  const {
    description = '',
    error = '',
    invalid = false,
    warning = '',
    messageSpace = false,
    descriptionLines = 0,
  } = field;
  const reserveRows = buildMinHeightOfRenderedRows(descriptionLines);
  if (invalid && error) {
    return renderMessageRow('error', error, reserveRows);
  }
  if (warning) {
    return renderMessageRow('warning', warning, reserveRows);
  }
  if (description) {
    return html`<p id=${FIELD_MESSAGE_ID} class="description" style=${reserveRows}>
      <slot name="description">${description}</slot>
    </p>`;
  }
  if (descriptionLines > 0) {
    return html`<p class="description" style=${reserveRows} aria-hidden="true"></p>`;
  }
  return messageSpace ? html`<p class="subtext-spacer" aria-hidden="true"></p>` : nothing;
}

export function renderFieldFooter(field: FieldMessages): TemplateResult | typeof nothing {
  const subtext = renderHighestPriorityMessageRow(field);
  return subtext === nothing ? nothing : html`<div class="field-footer">${subtext}</div>`;
}

export function renderFieldHeader(
  label: string,
  required: boolean,
  forId: string,
  optional = false,
  currentLength = 0,
  maxLength?: number,
  charCount = false,
): TemplateResult | typeof nothing {
  const counter = renderCharCountOutsideLabel(currentLength, maxLength, charCount);
  if (counter === nothing) {
    return label ? renderFieldLabel(label, required, forId, optional) : nothing;
  }
  const labelEl = label ? renderFieldLabel(label, required, forId, optional) : nothing;
  return html` <div class="field-header" part="field-header">${labelEl}${counter}</div> `;
}

function renderCharCountOutsideLabel(
  currentLength: number,
  maxLength?: number,
  charCount = false,
): TemplateResult | typeof nothing {
  if (!charCount || maxLength === undefined) {
    return nothing;
  }
  return html`<p class="char-count" aria-live="polite">${currentLength}/${maxLength}</p>`;
}
