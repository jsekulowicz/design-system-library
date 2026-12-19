import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@jsekulowicz/ds-components/form/define';
import '@jsekulowicz/ds-components/text-field/define';
import '@jsekulowicz/ds-components/checkbox/define';
import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/button/define';

const meta: Meta = {
  title: 'Forms/Form',
  component: 'ds-form',
};

export default meta;
type Story = StoryObj;

const disciplines = [
  { label: 'Design', value: 'design' },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Product', value: 'product' },
];

export const AccountDetails: Story = {
  render: () => html`
    <div style="max-width:520px">
      <form>
        <ds-form
          title="Account details"
          @ds-submit=${(event: CustomEvent<{ data: FormData }>) => {
            console.log('submit', Object.fromEntries(event.detail.data.entries()));
          }}
          @ds-invalid=${() => console.warn('invalid')}
        >
          <ds-text-field label="Display name" description="Shown on invoices." name="name" required></ds-text-field>
          <ds-text-field label="Email" type="email" name="email" required></ds-text-field>
          <ds-select label="Discipline" name="discipline" .options=${disciplines}></ds-select>
          <ds-checkbox name="newsletter"> Send me a weekly change log digest </ds-checkbox>
          <ds-button slot="actions" variant="ghost" type="reset">Cancel</ds-button>
          <ds-button slot="actions" variant="primary" type="submit">Save</ds-button>
        </ds-form>
      </form>
    </div>
  `,
};
