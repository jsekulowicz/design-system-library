import { html, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { renderMarker, renderStepText, type StepButtonOptions } from './step-button.js';
import { getAriaCurrent, getAriaDisabled } from './step-state.js';
import type { StepListStep, StepStatus } from './types.js';

export function renderCompactCurrentStep(step: StepListStep, index: number): TemplateResult {
  return html`<div class="compact-current">${renderMarker('current', index)}${renderStepText(step)}</div>`;
}

export function renderSegmentButton(
  step: StepListStep,
  status: StepStatus,
  { describedBy, nativelyDisabled, onActivate }: StepButtonOptions,
): TemplateResult {
  const current = getAriaCurrent(step, status);
  return html`<button
    type="button"
    part="segment"
    class="segment ds-focus-ring"
    data-status=${status}
    tabindex=${ifDefined(current ? '-1' : undefined)}
    ?disabled=${nativelyDisabled}
    aria-disabled=${ifDefined(getAriaDisabled(step))}
    aria-current=${ifDefined(current)}
    aria-label=${step.label}
    aria-describedby=${ifDefined(describedBy)}
    @click=${onActivate}
  ></button>`;
}
