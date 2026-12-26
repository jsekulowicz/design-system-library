import { html, type TemplateResult } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/icon/define';
import '@jsekulowicz/ds-components/link/define';
import '@jsekulowicz/ds-components/icon/squares-2x2';
import '@jsekulowicz/ds-components/icon/paint-brush';
import '@jsekulowicz/ds-components/icon/wrench';
import '@jsekulowicz/ds-components/icon/cube';
import '@jsekulowicz/ds-components/icon/cog-6-tooth';

const options = [
  { label: 'Design', value: 'design', icon: { name: 'paint-brush', color: '#db2777' } },
  { label: 'Engineering', value: 'engineering', icon: { name: 'wrench', color: '#2563eb' } },
  { label: 'Product', value: 'product', icon: { name: 'cube', color: '#7c3aed' } },
  { label: 'Operations', value: 'ops', disabled: true, icon: { name: 'cog-6-tooth', color: '#0891b2' } },
];

const OPTIONS_CODE_PANEL_SOURCE = `import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/icon/define';
import '@jsekulowicz/ds-components/icon/squares-2x2';
import '@jsekulowicz/ds-components/icon/paint-brush';
import '@jsekulowicz/ds-components/icon/wrench';
import '@jsekulowicz/ds-components/icon/cube';
import '@jsekulowicz/ds-components/icon/cog-6-tooth';

const options = [
  { label: 'Design', value: 'design', icon: { name: 'paint-brush', color: '#db2777' } },
  { label: 'Engineering', value: 'engineering', icon: { name: 'wrench', color: '#2563eb' } },
  { label: 'Product', value: 'product', icon: { name: 'cube', color: '#7c3aed' } },
  { label: 'Operations', value: 'ops', disabled: true, icon: { name: 'cog-6-tooth', color: '#0891b2' } },
];`;

function buildSource(markup: string, alsoImport?: string): string {
  const imports = alsoImport ? `${alsoImport}\n${OPTIONS_CODE_PANEL_SOURCE}` : OPTIONS_CODE_PANEL_SOURCE;
  return `${imports}\n\nhtml\`\n${markup}\n\`;`;
}

const PLACEHOLDER_LEADING_ICON = `  <ds-icon slot="leading" name="squares-2x2"></ds-icon>`;

const meta: Meta = {
  title: 'Forms/Select',
  component: 'ds-select',
  decorators: [(story) => html`<div style="padding: 4px 6px;">${story()}</div>`],
  parameters: {
    docs: {
      story: { height: '260px' },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    clearable: { control: 'boolean' },
    messageSpace: { control: 'boolean' },
    options: { control: false },
  },
  args: {
    label: 'Discipline',
    placeholder: 'Pick a discipline',
    description: '',
    hint: '',
    error: 'Please select a discipline.',
    size: 'md',
    invalid: false,
    disabled: false,
    required: false,
    clearable: false,
    messageSpace: false,
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select label="Discipline" placeholder="Pick a discipline" .options=\${options}>
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: (args) => html`
    <ds-select
      label=${args['label']}
      placeholder=${args['placeholder']}
      description=${args['description'] || ''}
      hint=${args['hint'] || ''}
      error=${args['error'] || ''}
      size=${args['size']}
      ?invalid=${args['invalid']}
      ?disabled=${args['disabled']}
      ?required=${args['required']}
      ?clearable=${args['clearable']}
      ?message-space=${args['messageSpace']}
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const Preselected: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select label="Discipline" .options=\${options} .value=\${'engineering'}>
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select label="Discipline" .options=${options} .value=${'engineering'}>
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const WithDescription: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    description="Choose the team you primarily work with."
    .options=\${options}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      description="Choose the team you primarily work with."
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const WithHint: Story = {
  name: 'With dropdown hint',
  parameters: {
    docs: {
      description: {
        story:
          'A `hint` renders a sticky note at the top of the open dropdown - use it to explain, for the whole menu, why a choice is unavailable (here, why "Operations" is disabled). It is visible the moment the dropdown opens, for mouse and keyboard users alike, rather than only on hovering the disabled option. Pair it with a per-option `disabledReason` for the screen-reader description on that option. Open the select to see it.',
      },
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    hint="Operations is managed by an admin and can't be picked here."
    .options=\${options}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      hint="Operations is managed by an admin and can't be picked here."
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const Sizes: Story = {
  parameters: {
    docs: {
      story: { height: '120px' },
      source: {
        code: buildSource(
          `  \${['sm', 'md', 'lg'].map(
    (size) => html\`
      <ds-select size=\${size} input-label="Category" placeholder=\${size} .options=\${options}>
${PLACEHOLDER_LEADING_ICON}
      </ds-select>
    \`,
  )}`,
        ),
      },
    },
  },
  render: () => html`
    <div style="display:flex;gap:var(--ds-space-3);align-items:flex-start">
      <ds-select size="sm" input-label="Category" placeholder="Small" .options=${options}>
        <ds-icon slot="leading" name="squares-2x2"></ds-icon>
      </ds-select>
      <ds-select size="md" input-label="Category" placeholder="Medium" .options=${options}>
        <ds-icon slot="leading" name="squares-2x2"></ds-icon>
      </ds-select>
      <ds-select size="lg" input-label="Category" placeholder="Large" .options=${options}>
        <ds-icon slot="leading" name="squares-2x2"></ds-icon>
      </ds-select>
    </div>
  `,
};

export const Invalid: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    description="Choose the team you primarily work with."
    error="Please select a discipline."
    invalid
    required
    .options=\${options}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      description="Choose the team you primarily work with."
      error="Please select a discipline."
      ?invalid=${true}
      ?required=${true}
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const Disabled: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    description="This field cannot be changed right now."
    disabled
    .options=\${options}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      description="This field cannot be changed right now."
      ?disabled=${true}
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const Required: Story = {
  parameters: {
    docs: {
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    description="This field is required."
    required
    .options=\${options}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      description="This field is required."
      ?required=${true}
      .options=${options}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const MessageWithALink: Story = {
  name: 'A link in the message row',
  parameters: {
    docs: {
      description: {
        story:
          'The `description`, `warning` and `error` text each render through a slot of that name, so a message can carry a link without losing the icon, the color or the row the attribute reserves. The attribute still decides which row shows and remains the fallback for anyone who slots nothing.',
      },
      source: {
        code: buildSource(
          `  <ds-select
    label="Discipline"
    placeholder="Pick a discipline"
    warning="Engineering is being reviewed."
    .options=\${options}
  >
    <span slot="warning">
      Engineering is <ds-link href="#review">being reviewed</ds-link>.
    </span>
  </ds-select>`,
          `import '@jsekulowicz/ds-components/link/define';`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Discipline"
      placeholder="Pick a discipline"
      warning="Engineering is being reviewed."
      .options=${options}
    >
      <span slot="warning"> Engineering is <ds-link href="#review">being reviewed</ds-link>. </span>
    </ds-select>
  `,
};

export const Multiple: Story = {
  name: 'Multiple selection',
  parameters: {
    docs: {
      story: { height: '320px' },
      source: {
        code: buildSource(
          `  <ds-select label="Disciplines" placeholder="Pick disciplines" multiple .options=\${options}>
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select label="Disciplines" placeholder="Pick disciplines" ?multiple=${true} .options=${options}>
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const MultipleWithIcons: Story = {
  name: 'Multiple - icons on tiles',
  parameters: {
    docs: {
      story: { height: '200px' },
      source: {
        code: buildSource(
          `  <ds-select
    label="Disciplines"
    placeholder="Pick disciplines"
    multiple
    .options=\${options}
    .values=\${['design', 'engineering', 'product']}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Disciplines"
      placeholder="Pick disciplines"
      ?multiple=${true}
      .options=${options}
      .values=${['design', 'engineering', 'product']}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

export const MultiplePreselected: Story = {
  name: 'Multiple - preselected + maxLines',
  parameters: {
    docs: {
      story: { height: '320px' },
      source: {
        code: buildSource(
          `  <ds-select
    label="Disciplines"
    placeholder="Pick disciplines"
    multiple
    .maxLines=\${1}
    .options=\${options}
    .values=\${['design', 'engineering', 'product']}
  >
${PLACEHOLDER_LEADING_ICON}
  </ds-select>`,
        ),
      },
    },
  },
  render: () => html`
    <ds-select
      label="Disciplines"
      placeholder="Pick disciplines"
      ?multiple=${true}
      .maxLines=${1}
      .options=${options}
      .values=${['design', 'engineering', 'product']}
    >
      <ds-icon slot="leading" name="squares-2x2"></ds-icon>
    </ds-select>
  `,
};

const wrappingOptions = [
  {
    label: 'Billing history, payment methods, and downloadable account invoices',
    value: 'billing',
  },
  { label: 'Email, mobile, and in-product notification preferences', value: 'notifications' },
  { label: 'Language, time zone, date, and number formatting preferences', value: 'regional' },
];

const LONG_OPTIONS_SRC = `import '@jsekulowicz/ds-components/select/define';

const options = [
  {
    label: 'Billing history, payment methods, and downloadable account invoices',
    value: 'billing',
  },
  { label: 'Email, mobile, and in-product notification preferences', value: 'notifications' },
  { label: 'Language, time zone, date, and number formatting preferences', value: 'regional' },
];`;

export const LongOptionsWrap: Story = {
  name: 'Long options wrap',
  parameters: {
    docs: {
      story: { height: '240px' },
      description: {
        story:
          'Dropdown options wrap onto multiple lines instead of truncating with an ellipsis, so long labels can be read in full. Open the select to see the wrapped options; an option keeps its single-line height as a baseline and grows only when its text wraps, and the closed trigger still truncates the selected value to one line. `ds-searchable-select` shares the same option and wraps identically.',
      },
      source: {
        code: `${LONG_OPTIONS_SRC}\n\nhtml\`\n  <ds-select label="Settings section" placeholder="Choose a section" .options=\${options}></ds-select>\n\`;`,
      },
    },
  },
  render: () => html`
    <ds-select label="Settings section" placeholder="Choose a section" .options=${wrappingOptions}></ds-select>
  `,
};

const scaleOptions = [
  { label: 'Low', value: 'low' },
  { label: 'Normal', value: 'normal' },
  { label: 'High', value: 'high' },
];

function renderSquares(filled: number): TemplateResult {
  return html`
    <span style="display:inline-flex;gap:3px;align-items:center">
      ${[1, 2, 3].map(
        (i) =>
          html`<span
            style="width:11px;height:11px;border:2px solid currentColor;border-radius:2px;background:${
              i <= filled ? 'currentColor' : 'transparent'
            }"
          ></span>`,
      )}
    </span>
  `;
}

const PROJECTED_SRC = `<ds-select label="Priority" .options=\${options}>
  <span slot="option:low"><my-scale value="1"></my-scale> Low</span>
  <span slot="selected:low"><my-scale value="1"></my-scale> Low</span>
</ds-select>`;

export const ProjectedOptionContent: Story = {
  name: 'Projected option content',
  parameters: {
    docs: {
      story: { height: '240px' },
      description: {
        story:
          'An option renders content from your framework through the `option:{value}` slot, falling back to its `label` when the slot is empty. `selected:{value}` covers the trigger and `tile:{value}` the tiles of a `multiple` select - a node can only be projected once, so each surface takes its own. Projected content may wrap onto as many lines as it needs. `ds-searchable-select` has the same `option:` and `tile:` slots, but no `selected:`: its single-value trigger is a text input.',
      },
      source: { code: PROJECTED_SRC },
    },
  },
  render: () => html`
    <ds-select label="Priority" placeholder="Choose a priority" .options=${scaleOptions}>
      ${scaleOptions.map(
        (option, index) => html`
          <span slot="option:${option.value}" style="display:inline-flex;gap:8px;align-items:center">
            ${renderSquares(index + 1)} ${option.label}
          </span>
          <span slot="selected:${option.value}" style="display:inline-flex;gap:8px;align-items:center">
            ${renderSquares(index + 1)} ${option.label}
          </span>
        `,
      )}
    </ds-select>
  `,
};
