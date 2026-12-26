import { buildRendererSource } from '../shared/renderer-source';
import source from './color-picker-examples.ts?raw';
import {
  renderColorPicker,
  renderPresetPalette,
  renderCustomOnly,
  renderRequiredInvalid,
  renderDisabled,
  renderNarrowMobile,
  renderCompactInTextField,
  renderFormUsage,
} from './color-picker-examples';
import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Forms/ColorPicker',
  component: 'ds-color-picker',
  decorators: [(story) => html`<div style="max-width: 420px; padding: 4px 6px 280px;">${story()}</div>`],
  parameters: {
    docs: {
      story: { height: '420px' },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    clearable: { control: 'boolean' },
    compact: { control: 'boolean' },
    messageSpace: { control: 'boolean' },
    colors: { control: false },
  },
  args: {
    label: 'Accent color',
    placeholder: 'Select a color',
    description: '',
    error: 'Select a valid color.',
    invalid: false,
    disabled: false,
    required: false,
    clearable: true,
    compact: false,
    messageSpace: false,
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderColorPicker') } } },
  render: renderColorPicker,
};

export const PresetPalette: Story = {
  name: 'Preset palette',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderPresetPalette') } } },
  render: renderPresetPalette,
};

export const CustomOnly: Story = {
  name: 'Custom only',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderCustomOnly') } } },
  render: renderCustomOnly,
};

export const RequiredInvalid: Story = {
  name: 'Required / invalid',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderRequiredInvalid') } } },
  render: renderRequiredInvalid,
};

export const Disabled: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderDisabled') } } },
  render: renderDisabled,
};

export const NarrowMobile: Story = {
  name: 'Narrow mobile',
  parameters: {
    docs: { source: { code: buildRendererSource(source, 'renderNarrowMobile') } },
    viewport: { defaultViewport: 'mobile1' },
  },
  render: renderNarrowMobile,
};

export const CompactInTextField: Story = {
  name: 'Compact in text field',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderCompactInTextField') } } },
  render: renderCompactInTextField,
};

export const FormUsage: Story = {
  name: 'Form usage',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderFormUsage') } } },
  render: renderFormUsage,
};
