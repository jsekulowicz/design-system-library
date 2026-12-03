import { html, nothing, LitElement, type TemplateResult, type PropertyValues } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, queryAll } from 'lit/decorators.js';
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

export interface RangeEndsDetail {
  start: number;
  end: number;
}

export type RangeInputChangeDetail = ValueChangeDetail<number> | RangeEndsDetail;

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

const FLOAT_TOLERANCE = 1e-9;

function countDecimals(value: number): number {
  const [mantissa = '', exponent = '0'] = String(value).split('e');
  const [, fraction = ''] = mantissa.split('.');
  return Math.max(0, fraction.length - Number(exponent));
}

const NUMERIC_PROPERTIES = ['min', 'max', 'step', 'start', 'end'] as const;

/**
 * @tag ds-range-input
 * @summary Slider for picking a value, or with `range` a lower and an upper value, with native form participation via ElementInternals.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<RangeInputChangeDetail>} ds-input - Fired continuously while a thumb moves: `{ value }`, or `{ start, end }` with `range`.
 * @event {CustomEvent<RangeInputChangeDetail>} ds-change - Fired when a thumb is released or a key moves it: `{ value }`, or `{ start, end }` with `range`.
 * @csspart label - The field's own label element.
 * @csspart field-header - The row holding the label and the current value, when `show-value` is set.
 * @csspart value - The current value, or both ends with `range`, shown when `show-value` is set.
 * @csspart wrap - The area holding the track and the thumbs; a press on it moves the nearer thumb there.
 * @csspart track - The full length of the track.
 * @csspart fill - The filled part of the track: up to the thumb, or between the two thumbs with `range`.
 * @csspart tick - One mark on the track for each step, when `ticks` is set.
 * @csspart thumb - Each native range input carrying a draggable thumb.
 * @csspart captions - The row under the track holding `min-caption` and `max-caption`.
 * @cssprop --ds-range-track-height - Thickness of the track, overriding the one the `size` sets.
 * @cssprop --ds-range-thumb-size - Diameter of the thumbs, overriding the one the `size` sets.
 */
export class DsRangeInput extends FormControlMixin(DsElement) {
  static override styles = [...DsElement.styles, formFieldStyles, rangeInputStyles];
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: false };

  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ type: Boolean, reflect: true }) range = false;
  @property({ type: Number }) start?: number;
  @property({ type: Number }) end?: number;
  @property({ reflect: true }) size: RangeInputSize = 'md';
  @property() label = '';
  @property({ attribute: 'input-label' }) inputLabel = '';
  @property({ attribute: 'start-label' }) startLabel = 'Minimum';
  @property({ attribute: 'end-label' }) endLabel = 'Maximum';
  @property({ attribute: 'min-caption' }) minCaption = '';
  @property({ attribute: 'max-caption' }) maxCaption = '';
  @property() description = '';
  @property() warning = '';
  @property() error = '';
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, attribute: 'show-value' }) showValue = false;
  @property({ type: Boolean }) ticks = false;
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;
  @property({ attribute: false }) formatValue: (value: number) => string = String;

  @queryAll('input') private _inputs!: NodeListOf<HTMLInputElement>;

  #thumbValues: number[] = [0];

  get valueAsNumber(): number {
    const parsed = typeof this.value === 'string' ? Number(this.value) : NaN;
    return this.#snapToStep(Number.isFinite(parsed) ? parsed : this.min);
  }

  #snapToStep(value: number): number {
    const steps = this.step > 0 ? Math.round((value - this.min) / this.step) : 0;
    return Math.min(this.max, Math.max(this.min, this.#roundToTheScale(this.min + steps * this.step)));
  }

  #roundToTheScale(value: number): number {
    return Number(value.toFixed(Math.max(countDecimals(this.min), countDecimals(this.step))));
  }

  #toFraction(value: number): number {
    const span = this.max - this.min;
    return span > 0 ? (value - this.min) / span : 0;
  }

  #readEnds(): RangeEndsDetail {
    const [first = this.min, second = first] = this.#thumbValues;
    if (!this.range) {
      return { start: this.min, end: first };
    }
    return { start: Math.min(first, second), end: Math.max(first, second) };
  }

  #findStartThumb(): number {
    const [first = 0, second = first] = this.#thumbValues;
    return first <= second ? 0 : 1;
  }

  #findThumbNearest(value: number): number {
    const distances = this.#thumbValues.map((thumb) => Math.abs(value - thumb));
    return distances.indexOf(Math.min(...distances));
  }

  #parseNumbersSetAsText(changed: PropertyValues): void {
    for (const name of NUMERIC_PROPERTIES) {
      const current: unknown = this[name];
      if (changed.has(name) && typeof current === 'string') {
        this[name] = Number(current);
      }
    }
  }

  override willUpdate(changed: PropertyValues): void {
    this.#parseNumbersSetAsText(changed);
    if (this.range) {
      this.#updateTheEnds(changed);
    } else {
      this.#updateTheValue(changed);
    }
  }

  #updateTheValue(changed: PropertyValues): void {
    if (this.value === null || changed.get('range') === true) {
      this.value = this.getAttribute('value') ?? String(this.min);
    }
    if (['range', 'value', 'min', 'max', 'step'].some((name) => changed.has(name))) {
      this.#thumbValues = [this.valueAsNumber];
    }
  }

  #updateTheEnds(changed: PropertyValues): void {
    const resetByTheForm = this.value === null && this.hasUpdated;
    if (resetByTheForm) {
      this.start = this.#readNumberAttribute('start');
      this.end = this.#readNumberAttribute('end');
    }
    if (this.value === null || ['range', 'start', 'end', 'min', 'max', 'step'].some((name) => changed.has(name))) {
      this.#placeThumbsOnTheEnds();
    }
  }

  #readNumberAttribute(name: 'start' | 'end'): number | undefined {
    const text = this.getAttribute(name);
    return text === null ? undefined : Number(text);
  }

  #placeThumbsOnTheEnds(): void {
    const first = this.#snapToStep(this.start ?? this.min);
    const second = this.#snapToStep(this.end ?? this.max);
    const { start, end } = this.#readEnds();
    if (this.#thumbValues.length !== 2 || Math.min(first, second) !== start || Math.max(first, second) !== end) {
      this.#thumbValues = [first, second];
    }
    this.value = `${Math.min(first, second)},${Math.max(first, second)}`;
  }

  #moveThumb(index: number, next: number, eventName: 'ds-input' | 'ds-change'): void {
    this.#thumbValues[index] = next;
    this.requestUpdate();
    if (!this.range) {
      this.value = String(next);
      this.emit<RangeInputChangeDetail>(eventName, { detail: { value: next } });
      return;
    }
    const ends = this.#readEnds();
    this.start = ends.start;
    this.end = ends.end;
    this.emit<RangeInputChangeDetail>(eventName, { detail: ends });
  }

  #onThumbEvent = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    const index = Number(input.dataset['thumb']);
    if (this.disabled) {
      input.value = String(this.#thumbValues[index]);
      return;
    }
    this.#moveThumb(index, Number(input.value), event.type === 'change' ? 'ds-change' : 'ds-input');
  };

  #blockThumbKeysWhileDisabled = (event: KeyboardEvent): void => {
    if (this.disabled && KEYS_THAT_MOVE_A_THUMB.has(event.key)) {
      event.preventDefault();
    }
  };

  #onTrackPress = (event: PointerEvent): void => {
    if (this.disabled) {
      event.preventDefault();
      return;
    }
    if (event.target instanceof HTMLInputElement) {
      return;
    }
    event.preventDefault();
    const pressed = this.#findValueAt(event);
    const index = this.#findThumbNearest(pressed);
    this.#moveThumb(index, pressed, 'ds-change');
    this._inputs[index]?.focus();
  };

  #findValueAt(event: PointerEvent): number {
    const wrap = event.currentTarget as HTMLElement;
    const box = wrap.getBoundingClientRect();
    const thumbSize = this._inputs[0]?.offsetHeight ?? 0;
    const travel = Math.max(1, box.width - thumbSize);
    const fromStart = (event.clientX - box.left - thumbSize / 2) / travel;
    const fraction = wrap.matches(':dir(rtl)') ? 1 - fromStart : fromStart;
    return this.#snapToStep(this.min + fraction * (this.max - this.min));
  }

  #focusTheThumbOnWrapClick = (event: Event): void => {
    const thumbFocused = this.shadowRoot?.activeElement instanceof HTMLInputElement;
    if (!this.disabled && !thumbFocused && clickBelongsToTheControl(event)) {
      this.focus();
    }
  };

  override focus(options?: FocusOptions): void {
    this._inputs[this.#findStartThumb()]?.focus(options);
  }

  override syncValidity(): void {
    const input = this._inputs?.[0];
    if (!input) {
      return;
    }
    if (this.range) {
      this.setValidity({});
      return;
    }
    this.setValidity(input.validity, input.validationMessage, input);
  }

  override updated(changed: PropertyValues): void {
    if (hasValidityInputChanged(changed) || changed.has('range')) {
      this.syncValidity();
    }
  }

  override firstUpdated(): void {
    this.syncValidity();
  }

  override render(): TemplateResult {
    const { start, end } = this.#readEnds();
    return html`
      ${this.#renderHeader()}
      <div
        class="wrap"
        part="wrap"
        role=${ifDefined(this.range ? 'group' : undefined)}
        aria-label=${ifDefined(this.range ? this.label || this.inputLabel || undefined : undefined)}
        @pointerdown=${this.#onTrackPress}
        @click=${this.#focusTheThumbOnWrapClick}
      >
        <div class="track" part="track">
          <div
            class="fill"
            part="fill"
            style="--ds-range-start: ${this.#toFraction(start)}; --ds-range-end: ${this.#toFraction(end)}"
          ></div>
          ${this.ticks ? this.#renderTicks() : nothing}
        </div>
        ${this.#thumbValues.map((value, index) => this.#renderThumb(value, index))}
      </div>
      ${this.#renderCaptions()} ${renderHighestPriorityMessageRow(this)}
    `;
  }

  #renderHeader(): TemplateResult | typeof nothing {
    const label = this.label ? renderFieldLabel(this.label, this.required, `thumb-${this.#findStartThumb()}`) : nothing;
    if (!this.showValue) {
      return label;
    }
    return html`<div class="field-header" part="field-header">
      ${label}<output part="value" for=${this.range ? 'thumb-0 thumb-1' : 'thumb-0'}>${this.#formatShownValue()}</output>
    </div>`;
  }

  #formatShownValue(): string {
    const { start, end } = this.#readEnds();
    if (!this.range || start === end) {
      return this.formatValue(end);
    }
    return `${this.formatValue(start)} - ${this.formatValue(end)}`;
  }

  #renderCaptions(): TemplateResult | typeof nothing {
    if (!this.minCaption && !this.maxCaption) {
      return nothing;
    }
    return html`<div class="captions" part="captions">
      <span>${this.minCaption}</span><span>${this.maxCaption}</span>
    </div>`;
  }

  #renderTicks(): TemplateResult[] {
    const { start, end } = this.#readEnds();
    const stepsAcross = Math.floor((this.max - this.min) / this.step + FLOAT_TOLERANCE);
    const count = this.step > 0 && this.max > this.min ? stepsAcross + 1 : 0;
    return Array.from({ length: count }, (_unused, index) => {
      const tick = this.#roundToTheScale(this.min + index * this.step);
      return html`<span
        class="tick ${tick >= start && tick <= end ? 'tick--within' : ''}"
        part="tick"
        style="--ds-range-tick: ${this.#toFraction(tick)}"
      ></span>`;
    });
  }

  #findThumbName(index: number): string | undefined {
    if (!this.range) {
      return this.label ? undefined : this.inputLabel || undefined;
    }
    return index === this.#findStartThumb() ? this.startLabel : this.endLabel;
  }

  #renderThumb(value: number, index: number): TemplateResult {
    return html`<input
      id="thumb-${index}"
      part="thumb"
      type="range"
      class="thumb"
      data-thumb=${index}
      .value=${live(String(value))}
      min=${this.min}
      max=${this.max}
      step=${this.step}
      aria-label=${ifDefined(this.#findThumbName(index))}
      aria-valuetext=${this.formatValue(value)}
      ?required=${this.required && !this.range}
      aria-disabled=${this.disabled ? 'true' : 'false'}
      aria-invalid=${this.invalid ? 'true' : 'false'}
      @keydown=${this.#blockThumbKeysWhileDisabled}
      @input=${this.#onThumbEvent}
      @change=${this.#onThumbEvent}
    />`;
  }
}
