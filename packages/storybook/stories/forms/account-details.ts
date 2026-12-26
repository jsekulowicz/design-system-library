import { html } from 'lit';
import type { FormSubmitDetail } from '@jsekulowicz/ds-components/form';
import '@jsekulowicz/ds-components/form/define';
import '@jsekulowicz/ds-components/text-field/define';
import '@jsekulowicz/ds-components/checkbox/define';
import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/button/define';

const disciplines = [
  { label: 'Design', value: 'design' },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Product', value: 'product' },
];

function onSubmit(event: CustomEvent<FormSubmitDetail>): void {
  const form = (event.currentTarget as HTMLElement).closest('form');
  const output = form?.querySelector('output');
  if (output) {
    output.value = `Submitted for ${event.detail.data.get('name')}.`;
  }
}

export function renderAccountDetails() {
  return html`
    <form style="max-width:520px">
      <ds-form title="Account details" @ds-submit=${onSubmit}>
        <ds-text-field label="Display name" description="Shown on invoices." name="name" required></ds-text-field>
        <ds-text-field label="Email" type="email" name="email" required></ds-text-field>
        <ds-select label="Discipline" name="discipline" .options=${disciplines}></ds-select>
        <ds-checkbox name="newsletter"> Send me a weekly change log digest </ds-checkbox>
        <ds-button slot="actions" variant="ghost" type="reset">Cancel</ds-button>
        <ds-button slot="actions" variant="primary" type="submit">Save</ds-button>
      </ds-form>
      <output></output>
    </form>
  `;
}
