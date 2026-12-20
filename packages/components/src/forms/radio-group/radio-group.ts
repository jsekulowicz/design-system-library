import { html, nothing, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, queryAssignedElements } from 'lit/decorators.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { formFieldStyles, renderHighestPriorityMessageRow, findFieldMessageId } from '../../shared/form-field.js';
import { fieldGroupStyles } from '../../shared/field-group.styles.js';
import { GroupDisabledTracker } from '../../shared/group-disabled.js';
import { OwnInvalidTracker } from '../../shared/own-invalid.js';
import type { ValueChangeDetail } from '../../events.js';
import { findCheckedRadio, findRadioForKey, getRadioValue, wireRadios, type RadioEl } from './radio-wiring.js';

/**
 * @tag ds-radio-group
 * @summary Groups ds-radio buttons with a shared label, name, and validation state.
 * @slot default - One or more ds-radio elements.
 * @slot description - Replaces the description text, for a message that carries a link.
 * @slot warning - Replaces the warning text, for a message that carries a link.
 * @slot error - Replaces the error text, for a message that carries a link.
 * @event {CustomEvent<ValueChangeDetail>} ds-change - Fires when the selected radio changes. Detail: `{ value: string }`.
 * @csspart fieldset - The native `<fieldset>` element.
 * @csspart legend - The legend that names the group.
 * @csspart label - The legend, under the name every other field's label carries.
 */
export class DsRadioGroup extends DsElement {
  static override styles = [...DsElement.styles, formFieldStyles, fieldGroupStyles];
  static readonly formAssociated = true;

  @property() label = '';
  @property() name = '';
  @property() description = '';
  /** A caution about the current value; outranks `description` and leaves the field valid. */
  @property() warning = '';
  @property() error = '';
  @property() value = '';
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, attribute: 'message-space', reflect: true }) messageSpace = false;

  @queryAssignedElements({ selector: 'ds-radio' }) private _radios!: RadioEl[];

  #radiosObserver: MutationObserver | undefined;
  #defaultValue: string | null = null;
  #checkedNeedsResync = false;
  readonly #ownInvalid = new OwnInvalidTracker(this);

  constructor() {
    super();
    this.attachInternals();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#defaultValue ??= this.value;
    if (!this.label) {
      console.warn('<ds-radio-group>: the `label` property is required for accessibility.');
    }
    this.addEventListener('ds-change', this.#onRadioChange);
    this.addEventListener('invalid', this.#showValidityOnInvalid, true);
    this.#radiosObserver = new MutationObserver(this.#onRadioMutations);
    this.#radiosObserver.observe(this, { attributes: true, attributeFilter: ['disabled', 'checked'], subtree: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('ds-change', this.#onRadioChange);
    this.removeEventListener('invalid', this.#showValidityOnInvalid, true);
    this.#radiosObserver?.disconnect();
  }

  override updated(changed: Map<string, unknown>): void {
    const resync = changed.has('value') || this.#checkedNeedsResync;
    this.#checkedNeedsResync = false;
    this.#wireRadios(resync);
    if (changed.has('value') && this.value !== '') {
      this.#ownInvalid.hideOwn();
    }
  }

  #isDisabledByAnyone(): boolean {
    return this.disabled || this.matches(':disabled');
  }

  formResetCallback(): void {
    this.value = this.#defaultValue ?? '';
    this.#checkedNeedsResync = this.value !== '';
    this.requestUpdate();
    this.#ownInvalid.hideOwn();
  }

  showValidity(): void {
    if (this.required && !this._radios.some((radio) => radio.checked === true)) {
      this.#ownInvalid.show();
    }
  }

  #showValidityOnInvalid = (event: Event): void => {
    if (event.target !== this) {
      this.showValidity();
    }
  };

  #onRadioMutations = (mutations: MutationRecord[]): void => {
    const radioMutations = mutations.filter(
      ({ target }) => target instanceof HTMLElement && target.localName === 'ds-radio',
    );
    if (radioMutations.length === 0) {
      return;
    }
    const newlyChecked = radioMutations.find(
      ({ attributeName, target }) => attributeName === 'checked' && (target as RadioEl).hasAttribute('checked'),
    );
    if (newlyChecked) {
      this.value = getRadioValue(newlyChecked.target as RadioEl);
    }
    this.#wireRadios(false);
  };

  #onSlotChange = (): void => {
    this.#adoptValueOfCheckedRadio(this._radios);
    this.#wireRadios(this.value !== '');
  };

  override willUpdate(): void {
    if (!this.hasUpdated) {
      const children = Array.from(this.children).filter((child) => child.localName === 'ds-radio');
      this.#adoptValueOfCheckedRadio(children as RadioEl[]);
    }
  }

  #adoptValueOfCheckedRadio(radios: RadioEl[]): void {
    if (this.value !== '') {
      return;
    }
    const checked = findCheckedRadio(radios);
    if (!checked) {
      return;
    }
    this.value = getRadioValue(checked);
    if (!this.#defaultValue) {
      this.#defaultValue = this.value;
    }
  }

  readonly #disabledTracker = new GroupDisabledTracker();

  #wireRadios(syncChecked: boolean): void {
    wireRadios(this._radios, this, this.#disabledTracker, syncChecked);
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (this.#isDisabledByAnyone()) {
      return;
    }
    const radio = findRadioForKey(event.key, this._radios, this.value);
    if (!radio) {
      return;
    }
    event.preventDefault();
    const value = getRadioValue(radio);
    if (value !== this.value) {
      this.value = value;
      this.#wireRadios(true);
      this._radios.forEach((member) => member.syncValidity?.());
      this.#selectAndAnnounce(value);
    }
    void this.updateComplete.then(() => radio.focus());
  };

  #onRadioChange = (event: Event): void => {
    if (event.target === this) {
      return;
    }
    event.stopImmediatePropagation();
    this.#selectAndAnnounce((event as CustomEvent<ValueChangeDetail>).detail.value);
  };

  #selectAndAnnounce(value: string): void {
    this.value = value;
    this.#ownInvalid.hide();
    this.dispatchEvent(
      new CustomEvent<ValueChangeDetail>('ds-change', { bubbles: true, composed: true, detail: { value } }),
    );
  }

  override render(): TemplateResult {
    return html`
      <fieldset
        class="fieldset"
        part="fieldset"
        aria-describedby=${ifDefined(findFieldMessageId(this))}
        @keydown=${this.#onKeydown}
      >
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
