import { html, nothing, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../../data-display/icon/icons/check-circle-solid.js';
import { getAriaCurrent, getAriaDisabled } from './step-state.js';
import type { StepListStep, StepStatus } from './types.js';

export interface StepButtonOptions {
  describedBy: string | undefined;
  nativelyDisabled: boolean;
  onActivate: () => void;
}

export function renderMarker(status: StepStatus, index: number): TemplateResult {
  if (status === 'done') {
    return html`<ds-icon part="marker" class="marker marker-check" name="check-circle-solid"></ds-icon>`;
  }
  return html`<span part="marker" class="marker marker-number" aria-hidden="true">${index + 1}</span>`;
}

export function renderStepText(step: StepListStep): TemplateResult {
  return html`
    <span class="text">
      <span class="step-label">${step.label}</span>
      ${step.description ? html`<span class="step-description">${step.description}</span>` : nothing}
    </span>
  `;
}

export function renderStepButton(
  step: StepListStep,
  index: number,
  status: StepStatus,
  { describedBy, nativelyDisabled, onActivate }: StepButtonOptions,
): TemplateResult {
  const current = getAriaCurrent(step, status);
  return html`<button
    type="button"
    class="step-control ds-focus-ring"
    tabindex=${ifDefined(current ? '-1' : undefined)}
    ?disabled=${nativelyDisabled}
    aria-disabled=${ifDefined(getAriaDisabled(step))}
    aria-current=${ifDefined(current)}
    aria-describedby=${ifDefined(describedBy)}
    @click=${onActivate}
  >
    ${renderMarker(step.disabled ? 'upcoming' : status, index)}${renderStepText(step)}
  </button>`;
}
