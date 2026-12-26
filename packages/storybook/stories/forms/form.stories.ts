import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { renderAccountDetails } from './account-details';
import code from './account-details.ts?raw';

const meta: Meta = {
  title: 'Forms/Form',
  component: 'ds-form',
};

export default meta;
type Story = StoryObj;

export const AccountDetails: Story = {
  parameters: { docs: { source: { code } } },
  render: renderAccountDetails,
};
