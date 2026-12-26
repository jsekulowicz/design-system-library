import { html, svg, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { DsElement, FormControlMixin, hasInteractiveSlottedOrigin } from '@jsekulowicz/ds-core';
import { DEFAULT_SLOT, SlotPresenceController } from '../../shared/slot-presence.js';
import { formFieldStyles, renderHighestPriorityMessageRow } from '../../shared/form-field.js';
import { toggleControlStyles } from '../../shared/toggle-control.styles.js';
import { checkboxStyles } from './checkbox.styles.js';
import type { CheckedChangeDetail } from '../../events.js';

const MINUS_16_SOLID_PATH = svg`<path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />`;
const CHECK_16_SOLID_PATH = svg`<path fill-rule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clip-rule="evenodd" />`;

/**
 * @tag ds-checkbox
 * @summary Binary (or indeterminate) input that works in native forms.
 * @slot default - The visible label.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<CheckedChangeDetail>} ds-change - Fires when the checked state changes.
 * @csspart label - The wrapper around the slotted label.
 * @csspart box - The check box itself.
 */
export class DsCheckbox extends FormControlMixin(DsElement) {
  static override styles = [...DsElement.styles, toggleControlStyles, formFieldStyles, checkboxStyles];

  readonly #slots = new SlotPresenceController(this, [DEFAULT_SLOT]);

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ attribute: 'checkbox-value' }) checkboxValue = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  @property() error = '';
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  @state() private _innerRequired = false;

  #defaultChecked: boolean | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    this.#defaultChecked ??= this.checked;
  }

  override willUpdate(changed: PropertyValues): void {
    if (['checked', 'indeterminate', 'checkboxValue', 'required', 'disabled'].some((name) => changed.has(name))) {
      this.#submitValueWhileChecked();
      this.syncValidity();
    }
    if (changed.has('checked') || changed.has('disabled')) {
      this.closest<HTMLElement & { syncValidity?: () => void }>('ds-checkbox-group')?.syncValidity?.();
      this.#findGroupMates().forEach((mate) => mate.syncValidity());
    }
  }

  override firstUpdated(): void {
    this.syncValidity();
  }

  override restoreDefaultValue(): void {
    this.checked = this.#defaultChecked ?? false;
    this.indeterminate = false;
    this.#submitValueWhileChecked();
  }

  #changeChecked(next: boolean): void {
    this.markInteracted();
    this.checked = next;
    this.indeterminate = false;
    this.#submitValueWhileChecked();
    this.syncValidity();
    this.#findGroupMates().forEach((mate) => mate.syncValidity());
    this.emit<CheckedChangeDetail>('ds-change', { detail: { checked: this.checked } });
  }

  #submitValueWhileChecked(): void {
    this.value = this.checked ? this.checkboxValue || 'on' : null;
  }

  #findGroupMates(): DsCheckbox[] {
    const group = this.closest('ds-checkbox-group');
    if (!group) {
      return [];
    }
    return Array.from(group.querySelectorAll<DsCheckbox>('ds-checkbox')).filter((box) => box !== this);
  }

  #isAnyGroupMateSendingItsValue(): boolean {
    return this.#findGroupMates().some((mate) => mate.checked && !mate.disabled);
  }

  override syncValidity(): void {
    const missing = this.required && !this.checked && !this.#isAnyGroupMateSendingItsValue();
    this._innerRequired = this.closest('ds-checkbox-group') ? missing : this.required;
    const input = this.renderRoot.querySelector<HTMLInputElement>('input') ?? undefined;
    this.setValidity(missing ? { valueMissing: true } : {}, missing ? 'Please check this box.' : '', input);
    const next = this.resolveInvalid(this.invalid, missing);
    if (next !== null) {
      this.invalid = next;
    }
  }

  #onInput = (event: Event): void => {
    if (this.disabled) {
      return;
    }
    this.#changeChecked((event.target as HTMLInputElement).checked);
  };

  #onKey = (event: KeyboardEvent): void => {
    if (event.key !== ' ' && event.key !== 'Enter') {
      return;
    }
    if (hasInteractiveSlottedOrigin(event, this)) {
      return;
    }
    event.preventDefault();
    if (this.disabled) {
      return;
    }
    this.#changeChecked(!this.checked);
  };

  #blockClickWhenDisabled = (event: MouseEvent): void => {
    if (this.disabled) {
      event.preventDefault();
    }
  };

  override render(): TemplateResult {
    const mark = this.indeterminate ? MINUS_16_SOLID_PATH : CHECK_16_SOLID_PATH;
    return html`<div class="stack">
      <label
        class=${this.#slots.has(DEFAULT_SLOT) ? 'has-label' : ''}
        @click=${this.#blockClickWhenDisabled}
        @keydown=${this.#onKey}
      >
        <input
          class="visually-hidden"
          type="checkbox"
          name=${this.name || ''}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?required=${this._innerRequired}
          aria-disabled=${this.disabled ? 'true' : 'false'}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          @change=${this.#onInput}
        />
        <span class="control" part="box" aria-hidden="true">
          <svg class="check" viewBox="0 0 16 16" fill="currentColor">${mark}</svg>
        </span>
        <span part="label"><slot @slotchange=${this.#slots.handleSlotChange}></slot></span>
      </label>
      ${renderHighestPriorityMessageRow(this)}
    </div>`;
  }
}
