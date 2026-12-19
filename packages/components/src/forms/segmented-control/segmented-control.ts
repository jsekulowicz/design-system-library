import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsElement, FormControlMixin, hasValidityInputChanged } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderFieldLabel, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { resolveRovingTarget } from '../../shared/roving-focus.js';
import { segmentedControlStyles } from './segmented-control.styles.js';
import type { ValueChangeDetail } from '../../events.js';
import type { IconSize } from '../../data-display/icon/icon.js';
import type { SegmentedControlOption } from './segmented-control-option.js';
import { findSegmentButton, renderSegment, waitForSegments } from './segment-elements.js';

export type { SegmentedControlOption } from './segmented-control-option.js';

/**
 * @tag ds-segmented-control
 * @summary Connected row of mutually exclusive options; an inline alternative to a dropdown.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<ValueChangeDetail>} ds-change - Fires when the selection changes. Detail: `{ value: string }`.
 * @csspart label - The field's own label element.
 * @csspart group - The container that holds the segments.
 * @csspart segment - Each option button.
 */
export class DsSegmentedControl extends FormControlMixin(DsElement) {
  static override styles = [...DsElement.styles, formFieldStyles, segmentedControlStyles];

  @property() label = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  /** Rows of subtext to hold; set it to the tallest description this control switches between. */
  @property({ type: Number, attribute: 'description-lines' }) descriptionLines = 0;
  @property() error = '';
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Array }) options: SegmentedControlOption[] = [];
  @property({ type: Boolean, reflect: true }) small = false;
  @property({ attribute: 'icon-size' }) iconSize: IconSize = 'lg';
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  @property()
  override get value(): string {
    return (super.value as string | null) ?? '';
  }

  override set value(next: FormDataEntryValue | null) {
    super.value = next ?? this.getAttribute('value') ?? '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.label) {
      console.warn('<ds-segmented-control>: the `label` property is required for accessibility.');
    }
  }

  override firstUpdated(): void {
    this.syncValidity();
  }

  override updated(changed: PropertyValues): void {
    if (hasValidityInputChanged(changed) || changed.has('options')) {
      this.syncValidity();
      void waitForSegments(this.renderRoot).then(() => this.syncValidity());
    }
  }

  override formResetCallback(): void {
    super.formResetCallback();
    const next = this.clearAutoInvalid(this.invalid);
    if (next !== null) {
      this.invalid = next;
    }
  }

  override syncValidity(): void {
    const selected = this.#findSelectedOption();
    this.setSubmittedValue(selected ? selected.value : null);
    const missing = this.required && !selected;
    this.setValidity(
      missing ? { valueMissing: true } : {},
      missing ? 'Please select an option.' : '',
      findSegmentButton(this.renderRoot, this.#tabStopIndex),
    );
    const next = this.resolveInvalid(this.invalid, missing);
    if (next !== null) {
      this.invalid = next;
    }
  }

  #findSelectedOption(): SegmentedControlOption | undefined {
    return this.options.find((option) => option.value === this.value);
  }

  get #tabStopIndex(): number {
    const selected = this.options.findIndex((option) => option.value === this.value);
    if (selected >= 0) {
      return selected;
    }
    return this.options.findIndex((option) => !option.disabled);
  }

  #select(option: SegmentedControlOption): void {
    if (this.disabled || option.disabled || option.value === this.value) {
      return;
    }
    this.markInteracted();
    this.value = option.value;
    this.syncValidity();
    this.emit<ValueChangeDetail>('ds-change', { detail: { value: option.value } });
  }

  #focusSegment(index: number): void {
    const segments = this.renderRoot.querySelectorAll<HTMLElement>('.segment');
    segments[index]?.focus();
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) {
      return;
    }
    const target = resolveRovingTarget({
      key: event.key,
      currentIndex: this.#tabStopIndex,
      count: this.options.length,
      isDisabled: (index) => this.options[index]?.disabled === true,
    });
    if (target === null) {
      return;
    }
    const option = this.options[target];
    if (!option) {
      return;
    }
    event.preventDefault();
    this.#select(option);
    void this.updateComplete.then(() => this.#focusSegment(target));
  };

  #renderSegment(option: SegmentedControlOption, index: number): TemplateResult {
    return renderSegment(option, {
      selected: option.value === this.value,
      tabStop: index === this.#tabStopIndex,
      disabled: this.disabled || option.disabled === true,
      small: this.small,
      iconSize: this.iconSize,
      onSelect: () => this.#select(option),
    });
  }

  override render(): TemplateResult {
    return html`
      ${this.label ? renderFieldLabel(this.label, this.required, 'group') : nothing}
      <div
        class="group"
        id="group"
        role="radiogroup"
        aria-label=${this.label}
        aria-required=${ifDefined(this.required ? 'true' : undefined)}
        aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
        part="group"
        @keydown=${this.#onKeydown}
      >
        ${this.options.map((option, index) => this.#renderSegment(option, index))}
      </div>
      ${renderHighestPriorityMessageRow(this)}
    `;
  }
}
