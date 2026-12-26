import { buildRendererSource } from '../shared/renderer-source';
import source from './dialog-examples.ts?raw';
import {
  renderDialog,
  renderScrollingBody,
  renderWithFormFields,
  renderTrailingCheckbox,
  renderCustomMaxHeight,
  renderNotDismissible,
} from './dialog-examples';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Overlays/Dialog',
  component: 'ds-dialog',
  argTypes: {
    size: { control: { type: 'inline-radio' }, options: ['sm', 'md', 'lg'] },
    dismissible: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { size: 'md', dismissible: true, label: '' },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderDialog') } } },
  render: renderDialog,
};

export const ScrollingBody: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderScrollingBody') } } },
  render: renderScrollingBody,
};

export const WithFormFields: Story = {
  name: 'With form fields',
  parameters: {
    docs: {
      source: { code: buildRendererSource(source, 'renderWithFormFields') },
      description: {
        story:
          'Selects and text fields fill the width of the dialog body. Tab through them: the focus ring shows fully on every side.',
      },
    },
  },
  render: renderWithFormFields,
};

export const TrailingCheckbox: Story = {
  name: 'With a checkbox at the end',
  parameters: {
    docs: {
      source: { code: buildRendererSource(source, 'renderTrailingCheckbox') },
      description: {
        story:
          'The body ends with a `ds-checkbox` and all of it fits, so it does not scroll and no fade covers the checkbox.',
      },
    },
  },
  render: renderTrailingCheckbox,
};

export const CustomMaxHeight: Story = {
  name: 'Custom max height',
  parameters: {
    docs: {
      source: { code: buildRendererSource(source, 'renderCustomMaxHeight') },
      description: {
        story:
          'Apps that need a lower limit than the default `min(90vh, 720px)` - to stay clear of phone toolbars, say - set `--ds-dialog-max-height`. The dialog and its card share the property, so the card can never outgrow the dialog box.',
      },
    },
  },
  render: renderCustomMaxHeight,
};

export const NotDismissible: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderNotDismissible') } } },
  render: renderNotDismissible,
};
