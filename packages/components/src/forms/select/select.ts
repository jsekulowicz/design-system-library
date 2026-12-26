import { html, nothing, LitElement, type PropertyValues, type TemplateResult } from 'lit';
import { property, query } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsElement, hasValidityInputChanged, FormControlMixin } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderFieldLabel, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { clearButtonStyles, renderClearButton } from '../../shared/clear-button.js';
import { fieldControlStyles } from '../../shared/field-control.styles.js';
import {
  renderChevronDownIcon,
  getMinLinesStyle,
  renderOptionIcon,
  renderOverflowTile,
  renderSelectedTiles,
  activateBeforeTriggerTakesKey,
} from './select.shared.js';
import { DropdownController } from './dropdown-controller.js';
import { readDefaultValues, syncValueWithValues, carrySelectionAcrossModes } from './multiple-values.js';
import { buildKnownSubmission, findKnownValues } from './known-values.js';
import { dropdownKeydown } from './dropdown-keydown.js';
import { selectCommonStyles } from './select.common-styles.js';
import { selectStyles } from './select.styles.js';
import type { OverflowClickDetail, SelectionChangeDetail } from '../../events.js';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: { name: string; color?: string };
  disabledReason?: string;
  tileColor?: string;
}

/**
 * @tag ds-select
 * @summary Custom dropdown selector with label, description and validation feedback.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<SelectionChangeDetail>} ds-change - Fires when selection changes. Detail: `{ value }` or `{ values }` when multiple.
 * @event ds-scroll-end - Fires once each time the option list is scrolled near its bottom (re-arms after scrolling away). No detail; hook for loading more options.
 * @event {CustomEvent<OverflowClickDetail>} ds-overflow-click - Fires when the "+n" tile is activated. Detail: `{ count: number }`. Keyboard tile navigation cannot reach a tile `max-lines` clipped, so this is the only way to offer the full selection.
 * @csspart label - The field's own label element.
 * @csspart trigger - The trigger button element.
 * @csspart listbox - The dropdown listbox container.
 * @csspart hint - The optional note shown above the options inside the listbox.
 * @csspart option - Each individual option item.
 * @csspart tile - Each selected option's tile when `multiple`, to match tiles whose slotted content brings its own look.
 * @cssprop [--ds-select-tile-height=28px] - Height of each selected tile when `multiple`, for tiles whose slotted content is taller than text. The trigger, the `max-lines` limit and the overflow count all follow it.
 * @slot leading - Icon or other content before the value in the trigger.
 * @slot option:{value} - Replaces an option's label in the listbox.
 * @slot selected:{value} - Replaces the selected option's label in the trigger.
 * @slot tile:{value} - Replaces a selected tile's label when `multiple`.
 * @slot overflow-tip - Content for the tooltip the "+n" tile shows on hover and holds open once tapped. Left empty, the tile shows no tooltip.
 */
export class DsSelect extends FormControlMixin(DsElement) {
  static override styles = [
    ...DsElement.styles,
    formFieldStyles,
    fieldControlStyles,
    clearButtonStyles,
    selectCommonStyles,
    selectStyles,
  ];
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: false,
  };

  @property({ type: Array }) options: SelectOption[] = [];
  @property({ reflect: true }) size: SelectSize = 'md';
  @property() placeholder = '';
  @property() label = '';
  /** Accessible name used when no visible `label` is set (renders no stacked label). */
  @property({ attribute: 'input-label' }) inputLabel = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  @property() hint = '';
  @property() error = '';
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;
  @property({ type: Boolean, reflect: true }) multiple = false;
  @property({ attribute: 'remove-label' }) removeLabel = 'Remove {label}';
  @property({ attribute: 'overflow-label' }) overflowLabel = '{count} more selected';
  @property({ attribute: 'clear-label' }) clearLabel = 'Clear selection';
  @property({ type: Boolean, reflect: true }) clearable = false;
  @property({ type: Array }) values: string[] = [];
  @property({ type: Number, attribute: 'max-lines' }) maxLines?: number;
  /** Rows the `multiple` field holds from the start, counting the search row, so it does not grow as values are picked. */
  @property({ type: Number, attribute: 'min-lines' }) minLines?: number;

  @query('.listbox') private _listboxEl?: HTMLElement;
  @query('.tiles') private _tilesEl?: HTMLElement;
  @query('#trigger') private _triggerEl?: HTMLElement;

  #dropdown = new DropdownController(this, {
    getOptions: () => this.options,
    getCurrentValue: () => (typeof this.value === 'string' ? this.value : ''),
    getValues: () => (this.multiple ? findKnownValues(this) : this.values),
    getMultiple: () => this.multiple,
    getMaxLines: () => this.maxLines,
    getTilesEl: () => this._tilesEl,
    getListboxEl: () => this._listboxEl,
    getElementKeepingDropdownOpen: () => this._triggerEl,
    applyValues: (next) => {
      this.values = next;
      syncValueWithValues(this);
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { values: next } });
    },
  });

  get _open(): boolean {
    return this.#dropdown.open;
  }
  get _focusedIndex(): number {
    return this.#dropdown.focusedIndex;
  }
  set _focusedIndex(value: number) {
    this.#dropdown.focusedIndex = value;
  }
  get _focusedTileIndex(): number {
    return this.#dropdown.focusedTileIndex;
  }
  set _focusedTileIndex(value: number) {
    this.#dropdown.focusedTileIndex = value;
  }
  get _hasLeading(): boolean {
    return this.#dropdown.hasLeading;
  }
  get _overflowCount(): number {
    return this.#dropdown.overflowCount;
  }
  get _overflowCheckQueued(): boolean {
    return this.#dropdown.overflowCheckQueued;
  }
  set _overflowCheckQueued(value: boolean) {
    this.#dropdown.overflowCheckQueued = value;
  }

  override willUpdate(changed: PropertyValues): void {
    carrySelectionAcrossModes(this, changed);
    if (this.multiple && ['values', 'multiple', 'name'].some((name) => changed.has(name))) {
      syncValueWithValues(this);
    }
    if (['value', 'values', 'options', 'multiple', 'name'].some((name) => changed.has(name))) {
      this.setSubmittedValue(this.buildSubmittedValue());
      this.syncValidity();
    }
  }

  override buildSubmittedValue(): FormData | string | null {
    return buildKnownSubmission(this);
  }

  override restoreDefaultValue(): void {
    if (!this.multiple) {
      super.restoreDefaultValue();
      return;
    }
    this.values = readDefaultValues(this);
    syncValueWithValues(this);
  }

  override firstUpdated(): void {
    this.syncValidity();
  }

  override updated(changed: PropertyValues): void {
    if (hasValidityInputChanged(changed)) {
      this.syncValidity();
    }
    if (changed.has('label') || changed.has('inputLabel')) {
      this.setAriaLabel(this.label || this.inputLabel || null);
    }
    if (changed.has('description')) {
      this.setAriaDescription(this.description || null);
    }
    if (this.multiple && ['values', 'options', 'maxLines', 'multiple'].some((name) => changed.has(name))) {
      this.#dropdown.queueOverflowCheck();
    }
    this.#showListboxInTopLayer();
    this.#dropdown.queueFocusReveal();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#dropdown.close();
  }

  #showListboxInTopLayer(): void {
    const listbox = this._listboxEl;
    if (!listbox || !this.#dropdown.open) {
      return;
    }
    if (typeof listbox.showPopover !== 'function') {
      return;
    }
    if (!listbox.matches(':popover-open')) {
      listbox.showPopover();
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.label && !this.inputLabel) {
      console.warn('<ds-select>: a `label` or `input-label` is required for accessibility.');
    }
    this.syncValidity();
  }

  override syncValidity(): void {
    const missing = this.required && !findKnownValues(this).some((value) => value !== '');
    this.setValidity(
      missing ? { valueMissing: true } : {},
      missing ? 'Please select an option.' : '',
      this.#trigger() ?? undefined,
    );
    const next = this.resolveInvalid(this.invalid, missing);
    if (next !== null) {
      this.invalid = next;
    }
  }

  #selectOption = (option: SelectOption): void => {
    if (option.disabled) {
      return;
    }
    if (this.multiple) {
      const next = this.values.includes(option.value)
        ? this.values.filter((value) => value !== option.value)
        : [...this.values, option.value];
      this.values = next;
      syncValueWithValues(this);
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { values: next } });
    } else {
      this.value = option.value;
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { value: option.value } });
      this.#dropdown.close();
    }
  };

  #clear = (): void => {
    if (this.multiple) {
      this.values = [];
      this.value = '';
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { values: [] } });
    } else {
      this.value = '';
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { value: '' } });
    }
  };

  #onClearKeydown = (event: KeyboardEvent): void => activateBeforeTriggerTakesKey(event, this.#clear);

  #onTriggerKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) {
      return;
    }
    const keyFromNestedButton = event.target !== this._triggerEl;
    if (keyFromNestedButton) {
      return;
    }
    if (
      dropdownKeydown(event, {
        controller: this.#dropdown,
        multiple: this.multiple,
        options: this.options,
        values: findKnownValues(this),
        selectOption: this.#selectOption,
      }) === 'handled'
    ) {
      return;
    }
    if (!this.#dropdown.open && (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.#dropdown.openDropdown();
    }
  };

  #renderTiles = (): TemplateResult =>
    renderSelectedTiles({
      removeLabel: this.removeLabel,
      values: findKnownValues(this),
      focusedTileIndex: this.#dropdown.focusedTileIndex,
      overflowCount: this.#dropdown.overflowCount,
      maxLines: this.maxLines,
      labelFor: (value) => this.options.find((option) => option.value === value)?.label ?? value,
      iconFor: (value) => this.options.find((option) => option.value === value)?.icon,
      tileColorFor: (value) => this.options.find((option) => option.value === value)?.tileColor,
      onRemove: this.#dropdown.removeTile,
    });

  #renderOption = (option: SelectOption, index: number, current: string): TemplateResult => {
    const isSelected = this.multiple ? this.values.includes(option.value) : option.value === current;
    return html`<ds-select-option
      id="option-${index}"
      part="option"
      .value=${option.value}
      ?selected=${isSelected && !option.disabled}
      ?active=${this.#dropdown.focusedIndex === index}
      ?disabled=${option.disabled ?? false}
      title=${ifDefined(option.disabledReason)}
      aria-label=${option.label}
      aria-description=${ifDefined(option.disabledReason)}
      @pointerdown=${(event: PointerEvent) => event.preventDefault()}
      @click=${() => this.#selectOption(option)}
      @mouseenter=${() => {
        this.#dropdown.focusedIndex = index;
      }}
      >${renderOptionIcon(option.icon, { slot: 'leading' })}<slot name="option:${option.value}"
        >${option.label}</slot
      ></ds-select-option
    >`;
  };

  override render(): TemplateResult {
    const current = typeof this.value === 'string' ? this.value : '';
    const selectedOption = this.options.find((option) => option.value === current && option.disabled !== true);
    const selectedIcon = this.multiple ? undefined : selectedOption?.icon;
    const open = this.#dropdown.open;
    const activeDesc = open && this.#dropdown.focusedIndex >= 0 ? `option-${this.#dropdown.focusedIndex}` : undefined;
    const shownCount = findKnownValues(this).length;
    const hasTiles = this.multiple && shownCount > 0;
    const hasClearBtn = this.clearable && (this.multiple ? shownCount > 0 : selectedOption !== undefined);
    return html` ${this.label ? renderFieldLabel(this.label, this.required, 'trigger', false, this.#focusAndOpen) : nothing}
      <div class="control-wrap">
        <div
          id="trigger"
          class="trigger field-control${this.multiple ? ' trigger-multiple' : ''}"
          part="trigger"
          style=${ifDefined(getMinLinesStyle(this.minLines))}
          tabindex="0"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded=${open ? 'true' : 'false'}
          aria-controls="listbox"
          aria-label=${ifDefined(this.label || this.inputLabel || undefined)}
          aria-activedescendant=${ifDefined(activeDesc)}
          aria-disabled=${this.disabled ? 'true' : 'false'}
          @click=${this.#toggle}
          @keydown=${this.#onTriggerKeydown}
        >
          <span class="leading" ?hidden=${!selectedIcon && !this.#dropdown.hasLeading}>
            ${selectedIcon ? renderOptionIcon(selectedIcon) : nothing}
            <slot name="leading" ?hidden=${Boolean(selectedIcon)} @slotchange=${this.#dropdown.onLeadingChange}></slot>
          </span>
          ${
            hasTiles
              ? html`${this.#renderTiles()}${renderOverflowTile(this.#dropdown.overflowCount, this.overflowLabel, () =>
                  this.emit<OverflowClickDetail>('ds-overflow-click', {
                    detail: { count: this.#dropdown.overflowCount },
                  }),
                )}`
              : html`<span class=${selectedOption ? 'trigger-label' : 'trigger-label placeholder'}>
                  ${
                    selectedOption
                      ? html`<slot name="selected:${selectedOption.value}">${selectedOption.label}</slot>`
                      : this.placeholder
                  }
                </span>`
          }
          ${
            hasClearBtn
              ? renderClearButton(
                  this.clearLabel,
                  (event: Event) => {
                    event.stopPropagation();
                    this.#clear();
                  },
                  this.#onClearKeydown,
                )
              : nothing
          }
          ${renderChevronDownIcon()}
        </div>
        ${
          open
            ? html` <div
                id="listbox"
                class="listbox"
                part="listbox"
                role="listbox"
                popover="manual"
                aria-multiselectable=${this.multiple ? 'true' : 'false'}
                @scroll=${this.#dropdown.onScroll}
                @ds-activate=${(event: Event) => event.stopPropagation()}
              >
                ${this.hint ? html`<div class="listbox-hint" part="hint" role="note">${this.hint}</div>` : nothing}
                ${this.options.map((option, index) => this.#renderOption(option, index, current))}
              </div>`
            : nothing
        }
      </div>
      ${renderHighestPriorityMessageRow(this)}`;
  }

  override focus(options?: FocusOptions): void {
    this.#trigger()?.focus(options);
  }

  #trigger(): HTMLElement | null {
    return this.shadowRoot?.querySelector<HTMLElement>('#trigger') ?? null;
  }

  #focusAndOpen = (): void => {
    if (this.disabled) {
      return;
    }
    this.focus();
    this.#dropdown.openDropdown();
  };

  #toggle = (): void => {
    if (this.disabled) {
      return;
    }
    this.focus();
    this.#dropdown.toggle();
  };
}
