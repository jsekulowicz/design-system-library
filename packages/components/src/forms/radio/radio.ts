import { html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { DsElement, FormControlMixin, hasInteractiveSlottedOrigin } from '@jsekulowicz/ds-core';
import { DEFAULT_SLOT, SlotPresenceController } from '../../shared/slot-presence.js';
import { toggleControlStyles } from '../../shared/toggle-control.styles.js';
import { radioStyles } from './radio.styles.js';
import { findRadioGroupMembers } from './radio-group-members.js';
import type { ValueChangeDetail } from '../../events.js';

/**
 * @tag ds-radio
 * @summary Single option in a radio group; coordinates via `name` within the same form/root.
 * @slot default - The visible label.
 * @event {CustomEvent<ValueChangeDetail>} ds-change - Fires when this radio becomes checked.
 * @csspart label - The wrapper around the slotted label.
 * @csspart dot - The circular control; the filled dot is drawn inside it.
 */
export class DsRadio extends FormControlMixin(DsElement) {
  static override styles = [...DsElement.styles, toggleControlStyles, radioStyles];

  readonly #slots = new SlotPresenceController(this, [DEFAULT_SLOT]);

  #checked = false;
  #lastMembers: DsRadio[] = [];

  @property({ type: Boolean, reflect: true })
  get checked(): boolean {
    return this.#checked;
  }

  set checked(next: boolean) {
    const old = this.#checked;
    this.#checked = next;
    this.#submitValueWhileChecked();
    this.requestUpdate('checked', old);
  }
  @property({ attribute: 'radio-value' }) radioValue = '';
  /** On by default so a standalone radio is reachable; `ds-radio-group` keeps it on for one radio only. */
  @property({ type: Boolean, attribute: 'tab-stop' }) tabStop = true;

  override focus(options?: FocusOptions): void {
    this.renderRoot.querySelector<HTMLInputElement>('input')?.focus(options);
  }

  #defaultChecked: boolean | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    this.#defaultChecked ??= this.checked;
  }

  override willUpdate(changed: PropertyValues): void {
    if (changed.has('checked') || changed.has('radioValue')) {
      this.#submitValueWhileChecked();
    }
    if (this.checked && (changed.has('checked') || changed.has('name'))) {
      this.#uncheckSiblings();
    }
    if (['checked', 'required', 'name'].some((name) => changed.has(name))) {
      findRadioGroupMembers(this).forEach((radio) => radio.syncValidity());
    }
    this.#syncGroupItLeft(changed);
  }

  #syncGroupItLeft(changed: PropertyValues): void {
    const previousName = changed.get('name');
    if (typeof previousName === 'string' && previousName !== '') {
      findRadioGroupMembers(this, previousName).forEach((radio) => radio.syncValidity());
    }
  }

  override restoreDefaultValue(): void {
    this.checked = this.#defaultChecked ?? false;
    this.#submitValueWhileChecked();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#lastMembers.filter((member) => member !== this).forEach((member) => member.syncValidity());
  }

  override syncValidity(): void {
    const members = findRadioGroupMembers(this);
    this.#lastMembers = members;
    const missing = members.some((radio) => radio.required) && !members.some((radio) => radio.checked);
    const input = this.renderRoot.querySelector<HTMLInputElement>('input') ?? undefined;
    this.setValidity(
      missing ? { valueMissing: true } : {},
      missing ? 'Please select one of these options.' : '',
      input,
    );
  }

  #submitValueWhileChecked(): void {
    this.value = this.checked ? this.radioValue || 'on' : null;
  }

  #uncheckSiblings(): void {
    findRadioGroupMembers(this).forEach((sibling) => {
      if (sibling !== this) {
        sibling.checked = false;
      }
    });
  }

  #onInputClick = (event: Event): void => {
    if (this.disabled) {
      event.preventDefault();
    }
  };

  #select = (): void => {
    if (this.disabled || this.checked) {
      return;
    }
    this.checked = true;
    this.#uncheckSiblings();
    findRadioGroupMembers(this).forEach((radio) => radio.syncValidity());
    this.emit<ValueChangeDetail>('ds-change', { detail: { value: this.radioValue } });
  };

  #onLabelClick = (event: MouseEvent): void => {
    if (hasInteractiveSlottedOrigin(event, this)) {
      return;
    }
    this.#select();
  };

  #onKey = (event: KeyboardEvent): void => {
    if (event.key !== ' ' && event.key !== 'Enter') {
      return;
    }
    if (hasInteractiveSlottedOrigin(event, this)) {
      return;
    }
    event.preventDefault();
    this.#select();
  };

  override render(): TemplateResult {
    return html`<label
      class=${this.#slots.has(DEFAULT_SLOT) ? 'has-label' : ''}
      @click=${this.#onLabelClick}
      @keydown=${this.#onKey}
    >
      <input
        class="visually-hidden"
        type="radio"
        name=${this.name || ''}
        .checked=${this.checked}
        value=${this.radioValue}
        tabindex=${this.tabStop ? '0' : '-1'}
        ?required=${this.required}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @click=${this.#onInputClick}
      />
      <span class="control" part="dot" aria-hidden="true"></span>
      <span part="label"><slot @slotchange=${this.#slots.handleSlotChange}></slot></span>
    </label>`;
  }
}
