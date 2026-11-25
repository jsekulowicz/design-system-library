import { html, nothing, LitElement, type TemplateResult, type PropertyValues } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { DsElement, hasValidityInputChanged, FormControlMixin } from '@jsekulowicz/ds-core';
import {
  clickBelongsToTheControl,
  formFieldStyles,
  renderFieldLabel,
  renderHighestPriorityMessageRow,
} from '../../shared/form-field.js';
import { rangeInputStyles } from './range-input.styles.js';
import type { ValueChangeDetail } from '../../events.js';

export type RangeInputSize = 'sm' | 'md' | 'lg';

const KEYS_THAT_MOVE_A_THUMB = new Set([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
]);

/**
 * @tag ds-range-input
 * @summary Slider for picking a numeric value within a range, with native form participation via ElementInternals.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<ValueChangeDetail<number>>} ds-input - Fired continuously while dragging with the current numeric value.
 * @event {CustomEvent<ValueChangeDetail<number>>} ds-change - Fired when the value is committed.
 * @csspart label - The field's own label element.
 * @csspart wrap - The row holding the slider and its value.
 * @csspart thumb - The native range input carrying the track and the draggable thumb.
 * @csspart value - The current-value output shown when `show-value` is set.
 * @cssprop --ds-range-track-height - Thickness of the track, overriding the one the `size` sets.
 * @cssprop --ds-range-thumb-size - Diameter of the thumb, overriding the one the `size` sets.
 */
export class DsRangeInput extends FormControlMixin(DsElement) {
  static override styles = [...DsElement.styles, formFieldStyles, rangeInputStyles];
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: false,
  };

  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ reflect: true }) size: RangeInputSize = 'md';
  @property() label = '';
  @property({ attribute: 'input-label' }) inputLabel = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  @property() error = '';
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, attribute: 'show-value' }) showValue = false;
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  @query('input') private _input!: HTMLInputElement;

  #initialized = false;

  get valueAsNumber(): number {
    return this.#numericValue();
  }

  #numericValue(): number {
    const parsed = typeof this.value === 'string' ? Number(this.value) : NaN;
    const base = Number.isFinite(parsed) ? parsed : this.min;
    return Math.min(this.max, Math.max(this.min, base));
  }

  #fillPercent(): number {
    const span = this.max - this.min;
    if (span <= 0) {
      return 0;
    }
    return ((this.#numericValue() - this.min) / span) * 100;
  }

  #onInput = (event: Event): void => {
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.syncValidity();
    this.emit<ValueChangeDetail<number>>('ds-input', { detail: { value: Number(target.value) } });
  };

  #onChange = (event: Event): void => {
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.syncValidity();
    this.emit<ValueChangeDetail<number>>('ds-change', { detail: { value: Number(target.value) } });
  };

  #blockThumbKeysWhileDisabled = (event: KeyboardEvent): void => {
    if (this.disabled && KEYS_THAT_MOVE_A_THUMB.has(event.key)) {
      event.preventDefault();
    }
  };

  #blockPressWhileDisabled = (event: Event): void => {
    if (this.disabled) {
      event.preventDefault();
    }
  };

  override syncValidity(): void {
    if (!this._input) {
      return;
    }
    this.setValidity(this._input.validity, this._input.validationMessage, this._input);
  }

  override willUpdate(): void {
    if (!this.#initialized) {
      this.#initialized = true;
      if (this.value === null) {
        const initial = this.getAttribute('value');
        this.value = initial ?? String(this.#numericValue());
      }
    }
  }

  override focus(options?: FocusOptions): void {
    this._input?.focus(options);
  }

  #focusTheInput = (event: Event): void => {
    if (!this.disabled && clickBelongsToTheControl(event)) {
      this.focus();
    }
  };

  override updated(changed: PropertyValues): void {
    if (hasValidityInputChanged(changed)) {
      this.syncValidity();
    }
  }

  override firstUpdated(): void {
    this.syncValidity();
  }

  override render(): TemplateResult {
    const current = this.#numericValue();
    return html`
      ${this.label ? renderFieldLabel(this.label, this.required, 'input') : nothing}
      <div class="wrap" part="wrap" @click=${this.#focusTheInput}>
        <input
          id="input"
          part="thumb"
          type="range"
          class="range"
          style="--ds-range-fill: ${this.#fillPercent()}%"
          .value=${live(String(current))}
          min=${this.min}
          max=${this.max}
          step=${this.step}
          name=${ifDefined(this.name || undefined)}
          aria-label=${ifDefined(this.label ? undefined : this.inputLabel || undefined)}
          ?required=${this.required}
          aria-disabled=${this.disabled ? 'true' : 'false'}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          @keydown=${this.#blockThumbKeysWhileDisabled}
          @pointerdown=${this.#blockPressWhileDisabled}
          @input=${this.#onInput}
          @change=${this.#onChange}
        />
        ${this.showValue ? html`<output part="value" for="input">${current}</output>` : nothing}
      </div>
      ${renderHighestPriorityMessageRow(this)}
    `;
  }
}
