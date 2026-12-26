import { buildLitSource, buildRowsSource } from '../shared/lit-source';
import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@jsekulowicz/ds-components/segmented-control/define';
import '@jsekulowicz/ds-components/icon/speaker-x-mark';
import '@jsekulowicz/ds-components/icon/speaker-wave';
import '@jsekulowicz/ds-components/icon/sparkles';
import '@jsekulowicz/ds-components/icon/bars-3-bottom-left';
import '@jsekulowicz/ds-components/icon/bars-3';
import '@jsekulowicz/ds-components/icon/bars-3-bottom-right';

const meta: Meta = {
  title: 'Forms/SegmentedControl',
  component: 'ds-segmented-control',
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    value: { control: 'text' },
    name: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    small: { control: 'boolean' },
    messageSpace: { control: 'boolean' },
  },
  args: {
    label: 'Audio guidance',
    description: 'Choose how much spoken guidance is provided.',
    value: 'brief',
    name: '',
    error: '',
    required: false,
    invalid: false,
    disabled: false,
    small: false,
    messageSpace: false,
  },
};

export default meta;
type Story = StoryObj;

const OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: 'brief', label: 'Brief' },
  { value: 'full', label: 'Full' },
];

const ICON_OPTIONS = [
  { value: 'off', label: 'Off', icon: 'speaker-x-mark' },
  { value: 'brief', label: 'Brief', icon: 'speaker-wave' },
  { value: 'full', label: 'Full', icon: 'sparkles' },
];

function buildSegmentSource(options: { icon?: string; label: string }[], attributes: string): Story['parameters'] {
  const icons = options.flatMap((option) => (option.icon ? [`icon/${option.icon}`] : []));
  const code = buildLitSource({
    imports: ['segmented-control/define', ...icons],
    declarations: [buildRowsSource('options', options)],
    markup: `  <ds-segmented-control ${attributes} .options=\${options}></ds-segmented-control>`,
  });
  return { docs: { source: { code } } };
}

export const Playground: Story = {
  parameters: buildSegmentSource(
    OPTIONS,
    'label="Audio guidance" description="Choose how much spoken guidance is provided." value="brief"',
  ),
  render: (args) => html`
    <ds-segmented-control
      label=${args['label']}
      description=${args['description']}
      name=${args['name']}
      error=${args['error']}
      ?required=${args['required']}
      ?invalid=${args['invalid']}
      value=${args['value']}
      .options=${OPTIONS}
      ?disabled=${args['disabled']}
      ?small=${args['small']}
      ?message-space=${args['messageSpace']}
    ></ds-segmented-control>
  `,
};

export const WithIcons: Story = {
  parameters: buildSegmentSource(ICON_OPTIONS, 'label="Audio guidance" value="full"'),
  render: () => html`
    <ds-segmented-control label="Audio guidance" value="full" .options=${ICON_OPTIONS}></ds-segmented-control>
  `,
};

export const Disabled: Story = {
  parameters: buildSegmentSource(ICON_OPTIONS, 'label="Audio guidance" value="brief" disabled'),
  render: () => html`
    <ds-segmented-control label="Audio guidance" value="brief" .options=${ICON_OPTIONS} disabled></ds-segmented-control>
  `,
};

const ALIGNMENT_OPTIONS = [
  { value: 'auto', label: 'Auto' },
  { value: 'left', label: 'Left', icon: 'bars-3-bottom-left', labelHidden: true },
  { value: 'center', label: 'Center', icon: 'bars-3', labelHidden: true },
  { value: 'right', label: 'Right', icon: 'bars-3-bottom-right', labelHidden: true },
];

export const IconOnlyOptions: Story = {
  parameters: buildSegmentSource(ALIGNMENT_OPTIONS, 'label="Text alignment" value="left" icon-size="2xl"'),
  render: () => html`
    <ds-segmented-control
      label="Text alignment"
      value="left"
      icon-size="2xl"
      .options=${ALIGNMENT_OPTIONS}
    ></ds-segmented-control>
  `,
};
