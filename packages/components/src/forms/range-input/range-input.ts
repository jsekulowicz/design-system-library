import { html, LitElement, type TemplateResult, type PropertyValues } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, query } from 'lit/decorators.js';
import { DsElement, hasValidityInputChanged, FormControlMixin } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { rangeInputStyles } from './range-input.styles.js';
import { rangeInputForcedColorsStyles } from './range-input-forced-colors.styles.js';
import { renderCaptions, renderFieldHeader } from './range-labels.js';
import { snapToStep, type RangeEndsDetail } from './range-scale.js';
import { renderThumbInput } from './range-thumb-input.js';
import { RangeThumbs, type ThumbEventName } from './range-thumbs.js';
import { renderTrack } from './range-track.js';
import type { ValueChangeDetail } from '../../events.js';

export type { RangeEndsDetail } from './range-scale.js';

export type RangeInputSize = 'sm' | 'md' | 'lg';

export type RangeInputChangeDetail = ValueChangeDetail<number> | RangeEndsDetail;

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
  static override styles = [...DsElement.styles, formFieldStyles, rangeInputStyles, rangeInputForcedColorsStyles];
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

  @query('input') private _firstInput?: HTMLInputElement;

  readonly #thumbs = new RangeThumbs(this, (eventName) => this.#commitThumbs(eventName));

  get valueAsNumber(): number {
    const parsed = typeof this.value === 'string' ? Number(this.value) : NaN;
    return snapToStep(this, Number.isFinite(parsed) ? parsed : this.min);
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
      this.value = String(this.valueAsNumber);
      this.#thumbs.placeOnValue(this.valueAsNumber);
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
    const first = snapToStep(this, this.start ?? this.min);
    const second = snapToStep(this, this.end ?? this.max);
    this.#thumbs.placeOnEnds(first, second);
    this.value = `${Math.min(first, second)},${Math.max(first, second)}`;
  }

  #commitThumbs(eventName: ThumbEventName): void {
    const ends = this.#thumbs.getEnds();
    if (!this.range) {
      this.value = String(ends.end);
      this.emit<RangeInputChangeDetail>(eventName, { detail: { value: ends.end } });
      return;
    }
    this.start = ends.start;
    this.end = ends.end;
    this.value = `${ends.start},${ends.end}`;
    this.emit<RangeInputChangeDetail>(eventName, { detail: ends });
  }

  override focus(options?: FocusOptions): void {
    this.#thumbs.focusStart(options);
  }

  override syncValidity(): void {
    const input = this._firstInput;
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
    const ends = this.#thumbs.getEnds();
    return html`
      ${renderFieldHeader(this, ends, this.#thumbs.startThumb)}
      <div
        class="wrap"
        part="wrap"
        role=${ifDefined(this.range ? 'group' : undefined)}
        aria-label=${ifDefined(this.range ? this.label || this.inputLabel || undefined : undefined)}
        @pointerdown=${this.#thumbs.onTrackPress}
        @click=${this.#thumbs.focusOnWrapClick}
      >
        ${renderTrack(this, ends)}
        ${this.#thumbs.values.map((value, index) => renderThumbInput(this, this.#thumbs, value, index))}
      </div>
      ${renderCaptions(this)} ${renderHighestPriorityMessageRow(this)}
    `;
  }
}
