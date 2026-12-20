import type { LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { hasInteractiveSlottedOrigin } from './utils/interactive-origin.js';
import { submitImplicitly } from './utils/implicit-submit.js';

const WHAT_VALIDITY_READS = [
  'value',
  'values',
  'checked',
  'required',
  'disabled',
  'readonly',
  'type',
  'pattern',
  'minLength',
  'maxLength',
  'min',
  'max',
  'step',
];

export function hasValidityInputChanged(changed: PropertyValues): boolean {
  return WHAT_VALIDITY_READS.some((name) => changed.has(name));
}

export type SubmittedFormValue = FormDataEntryValue | FormData | null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Constructor<T = object> = new (...args: any[]) => T;

export interface FormControlHost {
  value: FormDataEntryValue | null;
  readonly submittedValue: SubmittedFormValue;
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
  setSubmittedValue(value: SubmittedFormValue, state?: FormDataEntryValue): void;
  buildSubmittedValue(): SubmittedFormValue;
  restoreDefaultValue(): void;
  setAriaLabel(label: string | null): void;
  setAriaDescription(description: string | null): void;
  formResetCallback(): void;
  formDisabledCallback(disabled: boolean): void;
  formStateRestoreCallback(state: FormDataEntryValue | null): void;
}

type LitCtor = Constructor<LitElement> & { formAssociated?: boolean };

interface BuiltInValidity {
  flags: ValidityStateFlags;
  message: string;
  anchor: HTMLElement | undefined;
}

export function FormControlMixin<TBase extends LitCtor>(
  Base: TBase,
): TBase & Constructor<FormControlHost & InstanceType<TBase>> {
  class FormControl extends Base implements FormControlHost {
    static override readonly formAssociated = true;
    static readonly emptyValue: FormDataEntryValue | null = null;

    readonly #internals: ElementInternals;
    #value: FormDataEntryValue | null = null;
    #submittedValue: SubmittedFormValue = null;
    #interacted = false;
    #autoInvalid = false;
    #ownDisabled = false;
    #disabledByForm = false;
    #submitErrorJustShown = false;
    #customError = '';
    #builtInValidity: BuiltInValidity = { flags: {}, message: '', anchor: undefined };

    @property({ reflect: true }) name = '';
    @property({ type: Boolean, reflect: true }) required = false;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- a TypeScript mixin constructor must take any[]
    constructor(...args: any[]) {
      super(...args);
      this.#internals = (this as unknown as HTMLElement).attachInternals();
      this.#value = this.#findEmptyValue();
      this.setSubmittedValue(this.#value);
    }

    #findEmptyValue(): FormDataEntryValue | null {
      return (this.constructor as { emptyValue?: FormDataEntryValue | null }).emptyValue ?? null;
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
      submitImplicitly(form);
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
      this.setSubmittedValue(this.buildSubmittedValue());
      this.requestUpdate('value', old);
    }

    get submittedValue(): SubmittedFormValue {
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
      this.#customError = message;
      this.#applyValidity();
      this.syncValidity();
    }

    setValidity(flags: ValidityStateFlags, message = '', anchor?: HTMLElement): void {
      this.#builtInValidity = { flags, message, anchor };
      this.#applyValidity();
    }

    #applyValidity(): void {
      if (typeof this.#internals.setValidity !== 'function') {
        return;
      }
      const { flags, message, anchor } = this.#builtInValidity;
      if (this.#customError) {
        this.#internals.setValidity({ ...flags, customError: true }, this.#customError, anchor);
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
      const shown = fromValidity || this.#customError !== '';
      this.#autoInvalid = shown;
      return shown;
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
      return this.#submitErrorJustShown ? null : this.clearAutoInvalid(current);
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
      this.setSubmittedValue(value, state);
    }

    setSubmittedValue(value: SubmittedFormValue, state?: FormDataEntryValue): void {
      this.#submittedValue = value;
      if (typeof this.#internals.setFormValue !== 'function') {
        return;
      }
      this.#internals.setFormValue(value, state);
    }

    /** The entry the form gets for the current `value`. Controls that send
     *  only some values, or send them in another form, override this. */
    buildSubmittedValue(): SubmittedFormValue {
      return this.#value;
    }

    setAriaLabel(label: string | null): void {
      this.#internals.ariaLabel = label;
    }

    setAriaDescription(description: string | null): void {
      this.#internals.ariaDescription = description;
    }

    restoreDefaultValue(): void {
      this.value = (this as unknown as HTMLElement).getAttribute('value') ?? this.#findEmptyValue();
    }

    formResetCallback(): void {
      this.restoreDefaultValue();
      this.#hideAutoInvalid();
    }

    #hideAutoInvalid(): void {
      const host = this as unknown as { invalid?: unknown };
      if (typeof host.invalid === 'boolean') {
        host.invalid = this.clearAutoInvalid(host.invalid) ?? host.invalid;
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
