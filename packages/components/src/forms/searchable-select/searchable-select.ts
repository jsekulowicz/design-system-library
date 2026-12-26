import { html, nothing, LitElement, type PropertyValues, type TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsElement, hasValidityInputChanged, FormControlMixin } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderFieldLabel, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { clearButtonStyles, renderClearButton } from '../../shared/clear-button.js';
import { fieldControlStyles } from '../../shared/field-control.styles.js';
import { spinnerStyles, renderSpinner } from '../../shared/spinner.js';
import {
  renderChevronDownIcon,
  getMinLinesStyle,
  renderOptionIcon,
  renderOverflowTile,
  renderSelectedTiles,
  activateBeforeTriggerTakesKey,
} from '../select/select.shared.js';
import { DropdownController } from '../select/dropdown-controller.js';
import {
  buildSubmittedEntries,
  carrySelectionAcrossModes,
  readDefaultValues,
  syncValueWithValues,
} from '../select/multiple-values.js';
import { dropdownKeydown } from '../select/dropdown-keydown.js';
import { selectCommonStyles } from '../select/select.common-styles.js';
import { searchableSelectStyles } from './searchable-select.styles.js';
import { highlightMatch } from './highlight-match.js';
import type { SelectOption, SelectSize } from '../select/select.js';
import type { OverflowClickDetail, SearchDetail, SelectionChangeDetail } from '../../events.js';

function rememberOrForget<TValue>(memory: Map<string, TValue>, key: string, value: TValue | undefined): void {
  if (value === undefined) {
    memory.delete(key);
    return;
  }
  memory.set(key, value);
}

/**
 * @tag ds-searchable-select
 * @summary Combobox with a text search input. Emits ds-search so the consumer can filter options.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<SearchDetail>} ds-search - Fires on every keystroke. Detail: `{ query: string }`.
 * @event {CustomEvent<SelectionChangeDetail>} ds-change - Fires when selection changes. Detail: `{ value }` or `{ values }` when multiple.
 * @event ds-scroll-end - Fires once each time the option list is scrolled near its bottom (re-arms after scrolling away). No detail; hook for loading more options.
 * @event {CustomEvent<OverflowClickDetail>} ds-overflow-click - Fires when the "+n" tile is activated. Detail: `{ count: number }`. Keyboard tile navigation cannot reach a tile `max-lines` clipped, so this is the only way to offer the full selection.
 * @csspart label - The field's own label element.
 * @csspart trigger - The trigger container element.
 * @csspart listbox - The dropdown listbox container.
 * @csspart hint - The optional note shown above the options inside the listbox.
 * @csspart option - Each individual option item.
 * @csspart tile - Each selected option's tile when `multiple`, to match tiles whose slotted content brings its own look.
 * @cssprop [--ds-select-tile-height=28px] - Height of each selected tile when `multiple`, for tiles whose slotted content is taller than text. The trigger, the `max-lines` limit and the overflow count all follow it.
 * @csspart spinner - The loading spinner SVG shown in place of the chevron.
 * @slot leading - Icon or other content before the value in the trigger.
 * @slot option:{value} - Replaces an option's label in the listbox, in place of the search highlight.
 * @slot tile:{value} - Replaces a selected tile's label when `multiple`. There is no `selected:` slot: the single-value trigger is a text input.
 * @slot overflow-tip - Content for the tooltip the "+n" tile shows on hover and holds open once tapped. Left empty, the tile shows no tooltip.
 */
export class DsSearchableSelect extends FormControlMixin(DsElement) {
  static override styles = [
    ...DsElement.styles,
    formFieldStyles,
    fieldControlStyles,
    clearButtonStyles,
    selectCommonStyles,
    spinnerStyles,
    searchableSelectStyles,
  ];
  static override shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: false,
  };

  @property({ type: Array }) options: SelectOption[] = [];
  @property({ reflect: true }) size: SelectSize = 'md';
  @property() placeholder = '';
  @property({ attribute: 'search-placeholder' }) searchPlaceholder = 'Search...';
  @property() label = '';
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
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ type: Array }) values: string[] = [];
  @property({ type: Number, attribute: 'max-lines' }) maxLines?: number;
  /** Rows the `multiple` field holds from the start, counting the search row, so it does not grow as values are picked. */
  @property({ type: Number, attribute: 'min-lines' }) minLines?: number;

  @state() private _search = '';

  private _labelMap = new Map<string, string>();
  private _iconMap = new Map<string, SelectOption['icon']>();
  private _tileColorMap = new Map<string, string>();

  @query('.listbox') private _listboxEl?: HTMLElement;
  @query('.tiles') private _tilesEl?: HTMLElement;
  @query('.search-input') private _inputEl?: HTMLInputElement;

  #dropdown = new DropdownController(this, {
    getOptions: () => this.options,
    getCurrentValue: () => (typeof this.value === 'string' ? this.value : ''),
    getValues: () => this.values,
    getMultiple: () => this.multiple,
    getMaxLines: () => this.maxLines,
    getTilesEl: () => this._tilesEl,
    getListboxEl: () => this._listboxEl,
    getElementKeepingDropdownOpen: () => this._inputEl,
    applyValues: (next) => {
      this.values = next;
      syncValueWithValues(this);
      this.markInteracted();
      this.syncValidity();
      this.emit<SelectionChangeDetail>('ds-change', { detail: { values: next } });
    },
    canOpen: () => !this.loading,
    onOpen: () => {
      this._search = '';
    },
    onClose: () => {
      this._search = '';
      this.emit<SearchDetail>('ds-search', { detail: { query: '' } });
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
    if (changed.has('options')) {
      for (const option of this.options) {
        this._labelMap.set(option.value, option.label);
        rememberOrForget(this._iconMap, option.value, option.icon);
        rememberOrForget(this._tileColorMap, option.value, option.tileColor);
      }
    }
    if (this.multiple && ['values', 'multiple', 'name'].some((name) => changed.has(name))) {
      syncValueWithValues(this);
    }
    if (['multiple', 'name'].some((name) => changed.has(name))) {
      this.setSubmittedValue(this.buildSubmittedValue());
    }
  }

  override buildSubmittedValue(): FormData | FormDataEntryValue | null {
    return this.multiple ? buildSubmittedEntries(this.name, this.values) : this.value;
  }

  override restoreDefaultValue(): void {
    this._search = '';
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
    if (changed.has('label')) {
      this.setAriaLabel(this.label || null);
    }
    if (changed.has('description')) {
      this.setAriaDescription(this.description || null);
    }
    if ((changed.has('values') || changed.has('maxLines') || changed.has('multiple')) && this.multiple) {
      this.#dropdown.queueOverflowCheck();
    }

    this.#showListboxInTopLayer();
    this.#dropdown.queueFocusReveal();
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
    if (!this.label) {
      console.warn('<ds-searchable-select>: the `label` property is required for accessibility.');
    }
    this.syncValidity();
  }

  override syncValidity(): void {
    const empty = this.multiple ? this.values.length === 0 : !this.value;
    const missing = this.required && empty;
    this.setValidity(
      missing ? { valueMissing: true } : {},
      missing ? 'Please select an option.' : '',
      this.#searchInput() ?? undefined,
    );
    const next = this.resolveInvalid(this.invalid, missing);
    if (next !== null) {
      this.invalid = next;
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#dropdown.close();
  }

  override focus(options?: FocusOptions): void {
    this.#searchInput()?.focus(options);
  }

  #searchInput(): HTMLInputElement | null {
    return this.shadowRoot?.querySelector<HTMLInputElement>('#search-input') ?? null;
  }

  #focusAndOpen = (): void => {
    if (this.disabled) {
      return;
    }
    this.focus();
    this.#dropdown.openDropdown();
  };

  #onSearchInput = (event: Event): void => {
    if (this.disabled) {
      return;
    }
    this.#dropdown.openDropdown();
    this._search = (event.target as HTMLInputElement).value;
    this.#dropdown.focusedIndex = 0;
    this.emit<SearchDetail>('ds-search', { detail: { query: this._search } });
  };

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
      this._search = '';
      this.markInteracted();
      this.syncValidity();
      this.emit<SearchDetail>('ds-search', { detail: { query: '' } });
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
      this._search = '';
      this.markInteracted();
      this.syncValidity();
      this.emit<SearchDetail>('ds-search', { detail: { query: '' } });
      this.emit<SelectionChangeDetail>('ds-change', { detail: { value: '' } });
    }
  };

  #onClearKeydown = (event: KeyboardEvent): void => activateBeforeTriggerTakesKey(event, this.#clear);

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) {
      return;
    }
    if (
      dropdownKeydown(event, {
        controller: this.#dropdown,
        multiple: this.multiple,
        options: this.options,
        values: this.values,
        selectOption: this.#selectOption,
        tileArrowLeftGate: () => this._inputEl?.selectionStart === 0,
      }) === 'handled'
    ) {
      return;
    }
    if (this.#dropdown.open || this.loading) {
      return;
    }
    if (event.key === 'ArrowDown') {
      this.#dropdown.openDropdown();
      return;
    }
    if (this.#isTypingThatReentersSearch(event)) {
      this.#beginSearchFromClosed(event);
    }
  };

  #isTypingThatReentersSearch(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return false;
    }
    return event.key === 'Backspace' || event.key.length === 1;
  }

  #beginSearchFromClosed(event: KeyboardEvent): void {
    this.#clearInputForTypedKey();
    this.#dropdown.openDropdown();
    if (event.key === ' ') {
      event.preventDefault();
    }
  }

  #clearInputForTypedKey(): void {
    if (this._inputEl) {
      this._inputEl.value = '';
    }
  }

  #renderTiles = (): TemplateResult =>
    renderSelectedTiles({
      removeLabel: this.removeLabel,
      values: this.values,
      focusedTileIndex: this.#dropdown.focusedTileIndex,
      overflowCount: this.#dropdown.overflowCount,
      maxLines: this.maxLines,
      labelFor: (value) => this._labelMap.get(value) ?? value,
      iconFor: (value) => this._iconMap.get(value),
      tileColorFor: (value) => this._tileColorMap.get(value),
      onRemove: this.#dropdown.removeTile,
    });

  #renderOption = (option: SelectOption, index: number, current: string): TemplateResult => {
    const isSelected = this.multiple ? this.values.includes(option.value) : option.value === current;
    return html`<ds-select-option
      id="option-${index}"
      part="option"
      .value=${option.value}
      ?selected=${isSelected}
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
        >${highlightMatch(option.label, this._search)}</slot
      ></ds-select-option
    >`;
  };

  override render(): TemplateResult {
    const current = typeof this.value === 'string' ? this.value : '';
    const open = this.#dropdown.open;
    const hasTiles = this.multiple && this.values.length > 0;
    const hasClearBtn = this.clearable && (this.multiple ? this.values.length > 0 : current !== '');
    const displayValue = open ? this._search : !this.multiple ? (this._labelMap.get(current) ?? '') : '';
    const activeDesc = open && this.#dropdown.focusedIndex >= 0 ? `option-${this.#dropdown.focusedIndex}` : undefined;
    const selectedIcon = !open && !this.multiple && current ? this._iconMap.get(current) : undefined;
    return html` ${
        this.label ? renderFieldLabel(this.label, this.required, 'search-input', false, this.#focusAndOpen) : nothing
      }
      <div class="control-wrap">
        <div
          class="trigger field-control${this.multiple ? ' trigger-multiple' : ''} ${open ? 'open' : ''}"
          part="trigger"
          style=${ifDefined(getMinLinesStyle(this.minLines))}
          @click=${this.#focusAndOpen}
        >
          <span class="leading" ?hidden=${!selectedIcon && !this.#dropdown.hasLeading}>
            ${selectedIcon ? renderOptionIcon(selectedIcon) : nothing}
            <slot name="leading" ?hidden=${Boolean(selectedIcon)} @slotchange=${this.#dropdown.onLeadingChange}></slot>
          </span>
          ${hasTiles ? this.#renderTiles() : nothing}
          ${
            hasTiles
              ? renderOverflowTile(this.#dropdown.overflowCount, this.overflowLabel, () =>
                  this.emit<OverflowClickDetail>('ds-overflow-click', {
                    detail: { count: this.#dropdown.overflowCount },
                  }),
                )
              : nothing
          }
          <input
            id="search-input"
            class="search-input"
            type="text"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded=${open ? 'true' : 'false'}
            aria-controls="listbox"
            aria-autocomplete="list"
            aria-activedescendant=${ifDefined(activeDesc)}
            aria-disabled=${this.disabled ? 'true' : 'false'}
            .value=${live(displayValue)}
            placeholder=${open || hasTiles ? this.searchPlaceholder : this.placeholder}
            ?readonly=${this.disabled}
            @input=${this.#onSearchInput}
            @keydown=${this.#onKeydown}
          />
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
          ${this.loading ? renderSpinner() : renderChevronDownIcon()}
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
                ${
                  this.options.length === 0
                    ? html`<p class="empty">No results found.</p>`
                    : this.options.map((option, index) => this.#renderOption(option, index, current))
                }
              </div>`
            : nothing
        }
      </div>
      ${renderHighestPriorityMessageRow(this)}`;
  }
}
