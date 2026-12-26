import { html, nothing, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, queryAssignedElements } from 'lit/decorators.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderHighestPriorityMessageRow, findFieldMessageId } from '../../shared/form-field.js';
import { fieldGroupStyles } from '../../shared/field-group.styles.js';
import { GroupMemberTracker } from '../../shared/group-members.js';
import { OwnInvalidTracker } from '../../shared/own-invalid.js';
import type { ValuesChangeDetail } from '../../events.js';
import { findCheckedValues, getCheckboxValue, wireCheckboxes, type CheckboxEl } from './checkbox-wiring.js';

/**
 * @tag ds-checkbox-group
 * @summary Groups ds-checkbox elements with a shared label, name, and validation state.
 * @slot default - One or more ds-checkbox elements.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<ValuesChangeDetail>} ds-change - Fires when any checkbox changes. Detail: `{ values: string[] }`.
 * @csspart fieldset - The native `<fieldset>` element.
 * @csspart legend - The legend that names the group.
 * @csspart label - The legend, under the name every other field's label carries.
 */
export class DsCheckboxGroup extends DsElement {
  static override styles = [...DsElement.styles, formFieldStyles, fieldGroupStyles];
  static readonly formAssociated = true;

  @property() label = '';
  @property() name = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  @property() error = '';
  @property({ type: Array }) value: string[] = [];
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  @queryAssignedElements({ selector: 'ds-checkbox' }) private _checkboxes!: CheckboxEl[];

  readonly #memberTracker = new GroupMemberTracker();
  #defaultValue: string[] | null = null;
  #checkedNeedsResync = false;
  readonly #ownInvalid = new OwnInvalidTracker(this);

  constructor() {
    super();
    this.attachInternals();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#defaultValue ??= [...this.value];
    if (!this.label) {
      console.warn('<ds-checkbox-group>: the `label` property is required for accessibility.');
    }
    this.addEventListener('ds-change', this.#onCheckboxChange);
    this.addEventListener('invalid', this.#showValidityOnInvalid, true);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('ds-change', this.#onCheckboxChange);
    this.removeEventListener('invalid', this.#showValidityOnInvalid, true);
  }

  override updated(changed: Map<string, unknown>): void {
    const resync = changed.has('value') || this.#checkedNeedsResync;
    this.#checkedNeedsResync = false;
    this.#wireCheckboxes(resync);
    this.syncValidity();
  }

  syncValidity(): void {
    if (this.#hasEnabledSelection() || !this.required) {
      this.#ownInvalid.hideOwn();
    }
  }

  formResetCallback(): void {
    this.value = [...(this.#defaultValue ?? [])];
    this.#checkedNeedsResync = this.value.length > 0;
    this.requestUpdate();
    this.#ownInvalid.hideOwn();
  }

  #hasEnabledSelection(): boolean {
    return this._checkboxes.some((box) => box.checked && !box.disabled);
  }

  showValidity(): void {
    if (this.required && !this.#hasEnabledSelection()) {
      this.#ownInvalid.show();
    }
  }

  #showValidityOnInvalid = (event: Event): void => {
    if (event.target !== this) {
      this.showValidity();
    }
  };

  #onSlotChange = (): void => {
    this.#adoptValuesOfCheckedBoxes(this._checkboxes);
    this.#wireCheckboxes(this.value.length > 0);
    this._checkboxes.forEach((box) => box.syncValidity?.());
  };

  override willUpdate(): void {
    if (!this.hasUpdated) {
      const children = Array.from(this.children).filter((child) => child.localName === 'ds-checkbox');
      this.#adoptValuesOfCheckedBoxes(children as CheckboxEl[]);
    }
  }

  #adoptValuesOfCheckedBoxes(boxes: CheckboxEl[]): void {
    if (this.value.length > 0) {
      return;
    }
    const checkedValues = findCheckedValues(boxes);
    if (checkedValues.length === 0) {
      return;
    }
    this.value = checkedValues;
    if (!this.#defaultValue || this.#defaultValue.length === 0) {
      this.#defaultValue = [...this.value];
    }
  }

  #wireCheckboxes(syncChecked: boolean): void {
    wireCheckboxes(this._checkboxes, this, this.#memberTracker, syncChecked);
  }

  #onCheckboxChange = (event: Event): void => {
    if (event.target === this) {
      return;
    }
    event.stopImmediatePropagation();
    const values = this._checkboxes
      .filter((el) => el.checked === true)
      .map(getCheckboxValue)
      .filter(Boolean);
    this.value = values;
    this.#ownInvalid.hide();
    this.dispatchEvent(
      new CustomEvent<ValuesChangeDetail>('ds-change', { bubbles: true, composed: true, detail: { values } }),
    );
  };

  override render(): TemplateResult {
    return html`
      <fieldset class="fieldset" part="fieldset" aria-describedby=${ifDefined(findFieldMessageId(this))}>
        <legend class="label" part="legend label">
          ${this.label} ${this.required ? html`<span class="required" aria-hidden="true"> *</span>` : nothing}
        </legend>
        <div class="items">
          <slot @slotchange=${this.#onSlotChange}></slot>
        </div>
      </fieldset>
      ${renderHighestPriorityMessageRow(this)}
    `;
  }
}
