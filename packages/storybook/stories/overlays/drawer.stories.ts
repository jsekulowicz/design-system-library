import { buildRendererSource } from '../shared/renderer-source';
import source from './drawer-examples.ts?raw';
import { renderDrawer, renderWithFormFields, renderCustomHeight, renderScrollingBody } from './drawer-examples';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Overlays/Drawer',
  component: 'ds-drawer',
  argTypes: {
    size: { control: { type: 'inline-radio' }, options: ['sm', 'md', 'lg'] },
    side: { control: { type: 'inline-radio' }, options: ['start', 'end'] },
    dismissible: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { size: 'sm', side: 'end', dismissible: true, label: '' },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderDrawer') } } },
  render: renderDrawer,
};

export const WithFormFields: Story = {
  name: 'With form fields (filter panel)',
  parameters: {
    docs: {
      source: { code: buildRendererSource(source, 'renderWithFormFields') },
      description: {
        story:
          'A typical filter panel: title + close pinned at the top, scrollable form body, footer with Reset / Apply. Tab through the selects - focus rings paint fully on all sides, same as the dialog body.',
      },
    },
  },
  render: renderWithFormFields,
};

export const CustomHeight: Story = {
  name: 'Custom height',
  parameters: {
    docs: {
      source: { code: buildRendererSource(source, 'renderCustomHeight') },
      description: {
        story:
          'A drawer that stops short of the full viewport - under a fixed app bar, say - sets `--ds-drawer-height`. The panel and its card share the property, so the card can never outgrow the panel box.',
      },
    },
  },
  render: renderCustomHeight,
};

export const ScrollingBody: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderScrollingBody') } } },
  render: renderScrollingBody,
};
