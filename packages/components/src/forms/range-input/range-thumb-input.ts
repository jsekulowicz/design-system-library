import { html, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import type { RangeScale } from './range-scale.js';
import type { RangeThumbs } from './range-thumbs.js';

export type ThumbBehavior = Pick<RangeThumbs, 'startThumb' | 'onThumbEvent' | 'blockKeysWhileDisabled'>;

export interface RangeThumbInputField extends RangeScale {
  range: boolean;
  label: string;
  inputLabel: string;
  startLabel: string;
  endLabel: string;
  required: boolean;
  disabled: boolean;
  invalid: boolean;
  formatValue: (value: number) => string;
}

function findThumbName(field: RangeThumbInputField, thumbs: ThumbBehavior, index: number): string | undefined {
  if (!field.range) {
    return field.label ? undefined : field.inputLabel || undefined;
  }
  return index === thumbs.startThumb ? field.startLabel : field.endLabel;
}

export function renderThumbInput(
  field: RangeThumbInputField,
  thumbs: ThumbBehavior,
  value: number,
  index: number,
): TemplateResult {
  return html`<input
    id="thumb-${index}"
    part="thumb"
    type="range"
    class="thumb"
    data-thumb=${index}
    min=${field.min}
    max=${field.max}
    step=${field.step}
    .value=${live(String(value))}
    aria-label=${ifDefined(findThumbName(field, thumbs, index))}
    aria-valuetext=${field.formatValue(value)}
    ?required=${field.required && !field.range}
    aria-disabled=${field.disabled ? 'true' : 'false'}
    aria-invalid=${field.invalid ? 'true' : 'false'}
    @keydown=${thumbs.blockKeysWhileDisabled}
    @input=${thumbs.onThumbEvent}
    @change=${thumbs.onThumbEvent}
  />`;
}
