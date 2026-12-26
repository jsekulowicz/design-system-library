import { html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { formStyles } from './form.styles.js';

export interface FormSubmitDetail {
  data: FormData;
}

/**
 * @tag ds-form
 * @summary Layout and events for the native `<form>` that wraps it.
 * @slot default - The form fields.
 * @slot actions - Submit / cancel button row.
 * @csspart title - The heading, when one is set.
 * @csspart section - The wrapper around the slotted fields.
 * @csspart actions - The button row below the fields.
 * @event {CustomEvent<FormSubmitDetail>} ds-submit - Fires instead of the native submit, with the form's data.
 * @event ds-invalid - Fires once each time the form finds invalid fields: when the browser blocks a submit, and when code calls `checkValidity()` or `reportValidity()` on the form, as the native `invalid` event does.
 */
export class DsForm extends DsElement {
  static override styles = [...DsElement.styles, formStyles];

  // eslint-disable-next-line lit/attribute-names -- deliberately surfaced as title.
  @property({ attribute: 'title' }) header = '';

  #form: HTMLFormElement | null = null;
  readonly #invalidFields = new Set<EventTarget>();

  override connectedCallback(): void {
    super.connectedCallback();
    this.#form = this.closest('form');
    this.#form?.addEventListener('submit', this.#onSubmit);
    this.#form?.addEventListener('invalid', this.#onInvalid, true);
  }

  override disconnectedCallback(): void {
    this.#form?.removeEventListener('submit', this.#onSubmit);
    this.#form?.removeEventListener('invalid', this.#onInvalid, true);
    this.#form = null;
    super.disconnectedCallback();
  }

  #onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement, event.submitter);
    this.emit<FormSubmitDetail>('ds-submit', { detail: { data } });
  };

  #onInvalid = (event: Event): void => {
    const field = event.target;
    if (!field) {
      return;
    }
    if (this.#invalidFields.has(field)) {
      this.#invalidFields.clear();
    }
    this.#invalidFields.add(field);
    if (this.#invalidFields.size === 1) {
      setTimeout(() => this.#invalidFields.clear());
      this.emit('ds-invalid', { detail: null });
    }
  };

  override render(): TemplateResult {
    return html`
      ${this.header ? html`<h2 class="title" part="title">${this.header}</h2>` : nothing}
      <div class="section" part="section"><slot></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    `;
  }
}
