import { html, nothing, type TemplateResult } from 'lit';
import { renderFieldLabel } from '../../shared/form-field.js';
import type { RangeEndsDetail } from './range-scale.js';

export interface RangeLabelsField {
  range: boolean;
  label: string;
  required: boolean;
  showValue: boolean;
  minCaption: string;
  maxCaption: string;
  formatValue: (value: number) => string;
}

function formatShownValue(field: RangeLabelsField, { start, end }: RangeEndsDetail): string {
  if (!field.range || start === end) {
    return field.formatValue(end);
  }
  return `${field.formatValue(start)} - ${field.formatValue(end)}`;
}

export function renderFieldHeader(
  field: RangeLabelsField,
  ends: RangeEndsDetail,
  startThumb: number,
): TemplateResult | typeof nothing {
  const label = field.label ? renderFieldLabel(field.label, field.required, `thumb-${startThumb}`) : nothing;
  if (!field.showValue) {
    return label;
  }
  return html`<div class="field-header" part="field-header">
    ${label}
    <output part="value" for=${field.range ? 'thumb-0 thumb-1' : 'thumb-0'}>${formatShownValue(field, ends)}</output>
  </div>`;
}

export function renderCaptions(field: RangeLabelsField): TemplateResult | typeof nothing {
  if (!field.minCaption && !field.maxCaption) {
    return nothing;
  }
  return html`<div class="captions" part="captions">
    <span>${field.minCaption}</span><span>${field.maxCaption}</span>
  </div>`;
}
