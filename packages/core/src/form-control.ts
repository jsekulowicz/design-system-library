import type { LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { hasInteractiveSlottedOrigin } from './utils/interactive-origin.js';

const WHAT_VALIDITY_READS = ['value', 'values', 'checked', 'required'];

export function hasValidityInputChanged(changed: PropertyValues): boolean {
  return WHAT_VALIDITY_READS.some((name) => changed.has(name));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Constructor<T = object> = new (...args: any[]) => T;

export interface FormControlHost {
  value: FormDataEntryValue | null;
  readonly submittedValue: FormDataEntryValue | null;
  name: string;
  disabled: boolean;
  required: boolean;
  validity: ValidityState;
  validationMessage: string;
  willValidate: boolean;
  form: HTMLFormElement | null;
  labels: NodeListOf<HTMLLabelElement> | null;
  checkValidity(): boolean;
  reportValidity(): boolean;
  setCustomValidity(message: string): void;
  setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement): void;
  markInteracted(): void;
  resolveInvalid(current: boolean, fromValidity: boolean): boolean | null;
  clearAutoInvalid(current: boolean): boolean | null;
  clearAutoInvalidOnFocus(current: boolean): boolean | null;
  syncValidity(): void;
  showValidity(): void;
  setFormValue(value: FormDataEntryValue | null, state?: FormDataEntryValue): void;
  setSubmittedValue(value: FormDataEntryValue | null): void;
  restoreDefaultValue(): void;
  setAriaLabel(label: string | null): void;
  setAriaDescription(description: string | null): void;
  formResetCallback(): void;
  formDisabledCallback(disabled: boolean): void;
  formStateRestoreCallback(state: FormDataEntryValue | null): void;
}

type LitCtor = Constructor<LitElement> & { formAssociated?: boolean };

export function FormControlMixin<TBase extends LitCtor>(
  Base: TBase,
): TBase & Constructor<FormControlHost & InstanceType<TBase>> {
  class FormControl extends Base implements FormControlHost {
    static override readonly formAssociated = true;

    readonly #internals: ElementInternals;
    #value: FormDataEntryValue | null = null;
    #submittedValue: FormDataEntryValue | null = null;
    #interacted = false;
    #autoInvalid = false;
    #ownDisabled = false;
    #disabledByForm = false;
    #submitErrorJustShown = false;

    @property({ reflect: true }) name = '';
    @property({ type: Boolean, reflect: true }) required = false;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- a TypeScript mixin constructor must take any[]
    constructor(...args: any[]) {
      super(...args);
      this.#internals = (this as unknown as HTMLElement).attachInternals();
    }

    override connectedCallback(): void {
      super.connectedCallback();
      (this as unknown as HTMLElement).addEventListener('keydown', this.#handleImplicitSubmit);
      (this as unknown as HTMLElement).addEventListener('invalid', this.#showValidityOnInvalid);
    }

    override disconnectedCallback(): void {
      (this as unknown as HTMLElement).removeEventListener('keydown', this.#handleImplicitSubmit);
      (this as unknown as HTMLElement).removeEventListener('invalid', this.#showValidityOnInvalid);
      super.disconnectedCallback();
    }

    #showValidityOnInvalid = (): void => {
      this.showValidity();
      this.#submitErrorJustShown = true;
      setTimeout(() => {
        this.#submitErrorJustShown = false;
      });
    };

    #handleImplicitSubmit = (event: KeyboardEvent): void => {
      if (event.key !== 'Enter' || event.defaultPrevented || event.isComposing) {
        return;
      }
      if (hasInteractiveSlottedOrigin(event, this as unknown as Element)) {
        return;
      }
      if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      if (this.disabled) {
        return;
      }
      const type = (this as unknown as { type?: string }).type;
      if (type === 'textarea') {
        return;
      }
      const form = this.#internals.form ?? (this as unknown as HTMLElement).closest('form');
      if (!form) {
        return;
      }
      event.preventDefault();
      if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
      } else {
        form.submit();
      }
    };

    @property({ type: Boolean })
    get disabled(): boolean {
      return this.#ownDisabled || this.#disabledByForm;
    }

    set disabled(next: boolean) {
      this.#ownDisabled = next;
      if ((this as unknown as HTMLElement).hasAttribute('disabled') !== next) {
        (this as unknown as HTMLElement).toggleAttribute('disabled', next);
      }
    }

    @property()
    get value(): FormDataEntryValue | null {
      return this.#value;
    }

    set value(next: FormDataEntryValue | null) {
      const old = this.#value;
      this.#value = next;
      this.setSubmittedValue(next);
      this.requestUpdate('value', old);
    }

    get submittedValue(): FormDataEntryValue | null {
      return this.#submittedValue;
    }

    get form(): HTMLFormElement | null {
      return this.#internals.form;
    }

    get labels(): NodeListOf<HTMLLabelElement> | null {
      return this.#internals.labels as NodeListOf<HTMLLabelElement>;
    }

    get validity(): ValidityState {
      return this.#internals.validity;
    }

    get validationMessage(): string {
      return this.#internals.validationMessage;
    }

    get willValidate(): boolean {
      return this.#internals.willValidate;
    }

    checkValidity(): boolean {
      return this.#internals.checkValidity();
    }

    reportValidity(): boolean {
      return this.#internals.reportValidity();
    }

    setCustomValidity(message: string): void {
      this.#internals.setValidity(message ? { customError: true } : {}, message);
    }

    setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement): void {
      if (typeof this.#internals.setValidity !== 'function') {
        return;
      }
      this.#internals.setValidity(flags, message, anchor);
    }

    markInteracted(): void {
      this.#interacted = true;
    }

    /** The new `invalid`, or null to leave it: an untouched control shows
     *  nothing, and a consumer-assigned `invalid` outranks native validity
     *  until the consumer clears it again. */
    resolveInvalid(current: boolean, fromValidity: boolean): boolean | null {
      if (!this.#interacted || current !== this.#autoInvalid) {
        return null;
      }
      this.#autoInvalid = fromValidity;
      return fromValidity;
    }

    clearAutoInvalid(current: boolean): boolean | null {
      if (!this.#interacted || current !== this.#autoInvalid) {
        return null;
      }
      this.#interacted = false;
      this.#autoInvalid = false;
      return false;
    }

    clearAutoInvalidOnFocus(current: boolean): boolean | null {
      if (this.#submitErrorJustShown) {
        return null;
      }
      return this.clearAutoInvalid(current);
    }

    /** Refreshes `invalid` from the control's own validity; controls
     *  backed by a native input override this. */
    syncValidity(): void {}

    /** Reveals validation state without waiting for the user - what a
     *  rejected submit needs, since the field that blocked it is exactly
     *  the one nobody has visited. */
    showValidity(): void {
      this.markInteracted();
      this.syncValidity();
    }

    setFormValue(value: FormDataEntryValue | null, state?: FormDataEntryValue): void {
      this.#value = value;
      this.#submittedValue = value;
      if (typeof this.#internals.setFormValue !== 'function') {
        return;
      }
      this.#internals.setFormValue(value, state);
    }

    setSubmittedValue(value: FormDataEntryValue | null): void {
      this.#submittedValue = value;
      if (typeof this.#internals.setFormValue !== 'function') {
        return;
      }
      this.#internals.setFormValue(value);
    }

    setAriaLabel(label: string | null): void {
      this.#internals.ariaLabel = label;
    }

    setAriaDescription(description: string | null): void {
      this.#internals.ariaDescription = description;
    }

    restoreDefaultValue(): void {
      this.value = (this as unknown as HTMLElement).getAttribute('value');
    }

    formResetCallback(): void {
      this.restoreDefaultValue();
      this.#hideAutoInvalid();
    }

    #hideAutoInvalid(): void {
      const host = this as unknown as { invalid?: unknown };
      if (typeof host.invalid !== 'boolean') {
        return;
      }
      const next = this.clearAutoInvalid(host.invalid);
      if (next !== null) {
        host.invalid = next;
      }
    }

    formDisabledCallback(disabled: boolean): void {
      const old = this.disabled;
      this.#disabledByForm = disabled;
      this.requestUpdate('disabled', old);
    }

    formStateRestoreCallback(state: FormDataEntryValue | null): void {
      this.#value = state;
    }
  }
  return FormControl as unknown as TBase & Constructor<FormControlHost & InstanceType<TBase>>;
}
