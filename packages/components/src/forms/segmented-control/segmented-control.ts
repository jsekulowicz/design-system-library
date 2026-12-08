import { html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderFieldLabel, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { resolveRovingTarget } from '../../shared/roving-focus.js';
import { segmentedControlStyles } from './segmented-control.styles.js';
import type { ValueChangeDetail } from '../../events.js';
import type { IconSize } from '../../data-display/icon/icon.js';

interface SegmentedControlOptionBase {
  value: string;
  label: string;
  disabled?: boolean;
}

interface LabeledOption extends SegmentedControlOptionBase {
  /** Optional leading icon glyph name (the glyph must be imported by the host). */
  icon?: string;
  labelHidden?: false;
}

interface IconOnlyOption extends SegmentedControlOptionBase {
  icon: string;
  labelHidden: true;
}

export type SegmentedControlOption = LabeledOption | IconOnlyOption;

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
export class DsSegmentedControl extends DsElement {
  static override styles = [...DsElement.styles, formFieldStyles, segmentedControlStyles];

  @property() label = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  /** Rows of subtext to hold; set it to the tallest description this control switches between. */
  @property({ type: Number, attribute: 'description-lines' }) descriptionLines = 0;
  @property() value = '';
  @property({ type: Array }) options: SegmentedControlOption[] = [];
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) small = false;
  @property({ attribute: 'icon-size' }) iconSize: IconSize = 'lg';
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.label) {
      console.warn('<ds-segmented-control>: the `label` property is required for accessibility.');
    }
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
    this.value = option.value;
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
    const selected = option.value === this.value;
    const iconOnly = option.labelHidden === true && option.icon !== undefined;
    return html`
      <ds-button
        class="segment"
        part="segment"
        size=${this.small ? 'sm' : 'md'}
        variant=${selected ? 'primary' : 'ghost'}
        full-width
        label=${ifDefined(iconOnly ? option.label : undefined)}
        .roleAttr=${'radio'}
        .ariaCheckedAttr=${selected ? 'true' : 'false'}
        .tabIndexAttr=${index === this.#tabStopIndex ? 0 : -1}
        ?disabled=${this.disabled || option.disabled}
        @ds-click=${() => this.#select(option)}
      >
        ${option.icon ? html`<ds-icon slot="leading" name=${option.icon} size=${this.iconSize}></ds-icon>` : nothing}
        ${iconOnly ? nothing : option.label}
      </ds-button>
    `;
  }

  override render(): TemplateResult {
    return html`
      ${this.label ? renderFieldLabel(this.label, false, 'group') : nothing}
      <div class="group" id="group" role="radiogroup" aria-label=${this.label} part="group" @keydown=${this.#onKeydown}>
        ${this.options.map((option, index) => this.#renderSegment(option, index))}
      </div>
      ${renderHighestPriorityMessageRow(this)}
    `;
  }
}
