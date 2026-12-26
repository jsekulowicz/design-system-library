import { buildLitSource, buildRowsSource } from '../shared/lit-source';
import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { ShareBarDatum } from '@jsekulowicz/ds-components/share-bar';
import '@jsekulowicz/ds-components/share-bar/define';
import '@jsekulowicz/ds-components/icon/star-solid';

const PLANS: readonly ShareBarDatum[] = [
  { label: 'Free', value: 412 },
  { label: 'Starter', value: 388 },
  { label: 'Team', value: 264 },
  { label: 'Business', value: 121 },
  { label: 'Enterprise', value: 44 },
];

const TWO_WAY: readonly ShareBarDatum[] = [
  { label: 'Enabled', value: 738 },
  { label: 'Disabled', value: 262 },
];

const LONG_TAIL: readonly ShareBarDatum[] = [
  ...PLANS,
  { label: 'Education', value: 38 },
  { label: 'Nonprofit', value: 31 },
  { label: 'Partner', value: 22 },
  { label: 'Trial', value: 14 },
  { label: 'Legacy', value: 9 },
  { label: 'Internal', value: 6 },
  { label: 'Archived', value: 3 },
];

const OUTCOMES: readonly ShareBarDatum[] = [
  { label: 'Accepted', value: 4820 },
  { label: 'Rejected', value: 60 },
  { label: 'Duplicate', value: 4 },
];

const RATINGS: readonly ShareBarDatum[] = [
  { label: 'Five stars', value: 62, icon: 'star-solid' },
  { label: 'Four stars', value: 21 },
  { label: 'Three stars or fewer', value: 17 },
];

const EMPTY_REVIEWS: readonly ShareBarDatum[] = [{ label: 'Approved', value: 0 }];

function buildExample(data: readonly ShareBarDatum[], markup: string, icons: string[] = []): Story['parameters'] {
  const declarations = [buildRowsSource('data', data)];

  const code = buildLitSource({ imports: ['share-bar/define', ...icons], declarations, markup });
  return { docs: { source: { code } } };
}

const meta: Meta = {
  title: 'Data Display/ShareBar',
  component: 'ds-share-bar',
  argTypes: {
    data: { control: 'object' },
    title: { control: 'text' },
    showLegend: { control: 'boolean' },
    maxSegments: { control: { type: 'number', min: 0, step: 1 } },
    otherLabel: { control: 'text' },
    emptyLabel: { control: 'text' },
    segmentSpacing: { control: 'text' },
    formatPercent: { control: false },
  },
  args: {
    data: PLANS,
    title: 'Accounts by plan',
    showLegend: true,
    maxSegments: 8,
    otherLabel: 'Other',
    emptyLabel: 'No data',
    segmentSpacing: '',
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: buildExample(PLANS, `  <ds-share-bar title="Accounts by plan" .data=\${data}></ds-share-bar>`),
  render: function render(args) {
    return html`
      <ds-share-bar
        .title=${args['title']}
        .data=${args['data']}
        .showLegend=${args['showLegend']}
        .maxSegments=${args['maxSegments']}
        .otherLabel=${args['otherLabel']}
        .emptyLabel=${args['emptyLabel']}
        .segmentSpacing=${args['segmentSpacing']}
        .formatPercent=${args['formatPercent']}
      ></ds-share-bar>
    `;
  },
};

export const TwoCategories: Story = {
  parameters: buildExample(TWO_WAY, `  <ds-share-bar title="Email notifications" .data=\${data}></ds-share-bar>`),
  render: () => html`<ds-share-bar title="Email notifications" .data=${TWO_WAY}></ds-share-bar>`,
};

export const EightCategories: Story = {
  parameters: buildExample(
    LONG_TAIL.slice(0, 8),
    `  <ds-share-bar title="Every palette entry" .data=\${data} .maxSegments=\${0}></ds-share-bar>`,
  ),
  render: () => html`
    <ds-share-bar title="Every palette entry" .data=${LONG_TAIL.slice(0, 8)} .maxSegments=${0}></ds-share-bar>
  `,
};

export const LongTailRolledIntoOther: Story = {
  parameters: buildExample(
    LONG_TAIL,
    `  <ds-share-bar
    title="Accounts by plan"
    .data=\${data}
    .maxSegments=\${6}
    other-label="Other plans"
  ></ds-share-bar>`,
  ),
  render: () => html`
    <ds-share-bar
      title="Accounts by plan"
      .data=${LONG_TAIL}
      .maxSegments=${6}
      other-label="Other plans"
    ></ds-share-bar>
  `,
};

export const SmallSharesStayVisible: Story = {
  parameters: buildExample(
    OUTCOMES,
    `  <ds-share-bar
    title="Reports by outcome"
    .data=\${data}
  ></ds-share-bar>`,
  ),
  render: () => html` <ds-share-bar title="Reports by outcome" .data=${OUTCOMES}></ds-share-bar> `,
};

export const WithoutLegend: Story = {
  parameters: buildExample(
    PLANS,
    `  <ds-share-bar title="Sessions" .data=\${data} .showLegend=\${false}></ds-share-bar>`,
  ),
  render: () => html`<ds-share-bar title="Sessions" .data=${PLANS} .showLegend=${false}></ds-share-bar>`,
};

export const ThinWithSegmentSpacing: Story = {
  parameters: buildExample(
    PLANS,
    `  <ds-share-bar
    title="Accounts by plan"
    .data=\${data}
    .showLegend=\${false}
    segment-spacing="2px"
    style="--ds-share-bar-height: var(--ds-space-2)"
  ></ds-share-bar>`,
  ),
  render: () => html`
    <ds-share-bar
      title="Accounts by plan"
      .data=${PLANS}
      .showLegend=${false}
      segment-spacing="2px"
      style="--ds-share-bar-height: var(--ds-space-2)"
    ></ds-share-bar>
  `,
};

export const IconOnALeadingShare: Story = {
  parameters: buildExample(
    RATINGS,
    `  <ds-share-bar
    title="Reviews by rating"
    .data=\${data}
    .showLegend=\${false}
    segment-spacing="2px"
    style="--ds-share-bar-height: var(--ds-space-2)"
  ></ds-share-bar>`,
    ['icon/star-solid'],
  ),
  render: () => html`
    <ds-share-bar
      title="Reviews by rating"
      .data=${RATINGS}
      .showLegend=${false}
      segment-spacing="2px"
      style="--ds-share-bar-height: var(--ds-space-2)"
    ></ds-share-bar>
  `,
};

export const Empty: Story = {
  parameters: buildExample(
    EMPTY_REVIEWS,
    `  <ds-share-bar
    title="Document reviews"
    .data=\${data}
    empty-label="Nothing recorded yet"
  ></ds-share-bar>`,
  ),
  render: () => html`
    <ds-share-bar title="Document reviews" .data=${EMPTY_REVIEWS} empty-label="Nothing recorded yet"></ds-share-bar>
  `,
};

export const WithFormattedPercent: Story = {
  parameters: buildExample(
    PLANS,
    `  <ds-share-bar
    title="Accounts by plan"
    .data=\${data}
    .formatPercent=\${(percent: number) => \`\${percent.toFixed(1)}%\`}
  ></ds-share-bar>`,
  ),
  render: () => html`
    <ds-share-bar
      title="Accounts by plan"
      .data=${PLANS}
      .formatPercent=${(percent: number) => `${percent.toFixed(1)}%`}
    ></ds-share-bar>
  `,
};
