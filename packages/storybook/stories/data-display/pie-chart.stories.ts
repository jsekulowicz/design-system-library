import { buildLitSource, buildRowsSource } from '../shared/lit-source';
import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { PieChartDatum } from '@jsekulowicz/ds-components/pie-chart';
import '@jsekulowicz/ds-components/pie-chart/define';

const TRAFFIC: readonly PieChartDatum[] = [
  { label: 'Organic search', value: 4820 },
  { label: 'Direct', value: 2410 },
  { label: 'Referral', value: 1290 },
  { label: 'Social', value: 860 },
  { label: 'Email', value: 430 },
];

const LONG_TAIL: readonly PieChartDatum[] = [
  ...TRAFFIC,
  { label: 'Paid search', value: 210 },
  { label: 'Affiliates', value: 140 },
  { label: 'Display', value: 95 },
  { label: 'Podcast', value: 60 },
  { label: 'Print', value: 25 },
];

const STORAGE: readonly PieChartDatum[] = [
  { label: 'Documents', value: 62 },
  { label: 'Media', value: 128 },
  { label: 'Backups', value: 46 },
];

const REVENUE: readonly PieChartDatum[] = [
  { label: 'Widgets', value: 148200 },
  { label: 'Gadgets', value: 71400 },
  { label: 'Services', value: 96300 },
];

const POLL: readonly PieChartDatum[] = [
  { label: 'Yes', value: 62, color: '#2b8a3e' },
  { label: 'No', value: 28, color: '#e2341d' },
  { label: 'Abstained', value: 10, color: '#7b7f86' },
];

const UPTIME: readonly PieChartDatum[] = [{ label: 'Available', value: 100 }];

function buildExample(data: readonly PieChartDatum[], markup: string, formatter?: string): Story['parameters'] {
  const declarations = [buildRowsSource('data', data)];
  if (formatter) {
    declarations.push(formatter);
  }
  const code = buildLitSource({ imports: ['pie-chart/define'], declarations, markup });
  return { docs: { source: { code } } };
}

const meta: Meta = {
  title: 'Data Display/PieChart',
  component: 'ds-pie-chart',
  parameters: { docs: { story: { inline: true } } },
  argTypes: {
    data: { control: 'object' },
    title: { control: 'text' },
    donut: { control: 'boolean' },
    innerRadius: { control: { type: 'number', min: 0, max: 0.9, step: 0.05 } },
    size: { control: { type: 'number', min: 160, step: 10 } },
    showLegend: { control: 'boolean' },
    showPercentages: { control: 'boolean' },
    maxSlices: { control: { type: 'number', min: 0, step: 1 } },
    otherThreshold: { control: { type: 'number', min: 0, step: 1 } },
    otherLabel: { control: 'text' },
    loading: { control: 'boolean' },
    loadingLabel: { control: 'text' },
    formatValue: { control: false },
    formatPercent: { control: false },
  },
  args: {
    data: TRAFFIC,
    title: 'Sessions by channel',
    donut: false,
    innerRadius: 0.6,
    size: 320,
    showLegend: true,
    showPercentages: true,
    maxSlices: 0,
    otherThreshold: 0,
    otherLabel: 'Other',
    loading: false,
    loadingLabel: 'Loading...',
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: buildExample(TRAFFIC, `  <ds-pie-chart title="Sessions by channel" .data=\${data}></ds-pie-chart>`),
  render: function render(args) {
    return html`
      <ds-pie-chart
        .title=${args['title']}
        .data=${args['data']}
        ?donut=${args['donut']}
        .innerRadius=${args['innerRadius']}
        .size=${args['size']}
        .showLegend=${args['showLegend']}
        .showPercentages=${args['showPercentages']}
        .maxSlices=${args['maxSlices']}
        .otherThreshold=${args['otherThreshold']}
        .otherLabel=${args['otherLabel']}
        .loading=${args['loading']}
        .loadingLabel=${args['loadingLabel']}
        .formatValue=${args['formatValue']}
        .formatPercent=${args['formatPercent']}
      ></ds-pie-chart>
    `;
  },
};

export const Donut: Story = {
  parameters: buildExample(
    TRAFFIC,
    `  <ds-pie-chart
    donut
    title="Sessions by channel"
    .data=\${data}
    .formatValue=\${(value: number) => value.toLocaleString('en-US')}
  ></ds-pie-chart>`,
  ),
  render: () => html`
    <ds-pie-chart
      donut
      title="Sessions by channel"
      .data=${TRAFFIC}
      .formatValue=${(value: number) => value.toLocaleString('en-US')}
    ></ds-pie-chart>
  `,
};

export const DonutWithSlottedCenter: Story = {
  parameters: buildExample(
    STORAGE,
    `  <ds-pie-chart
    donut
    title="Storage used"
    .data=\${data}
    .formatValue=\${(value: number) => \`\${value} GB\`}
  >
    <div slot="center">
      <strong style="font-size: 1.5rem">236 GB</strong>
      <div style="color: var(--ds-color-fg-muted)">of 500 GB</div>
    </div>
  </ds-pie-chart>`,
  ),
  render: () => html`
    <ds-pie-chart donut title="Storage used" .data=${STORAGE} .formatValue=${(value: number) => `${value} GB`}>
      <div slot="center">
        <strong style="font-size: 1.5rem">236 GB</strong>
        <div style="color: var(--ds-color-fg-muted)">of 500 GB</div>
      </div>
    </ds-pie-chart>
  `,
};

export const WithFormatters: Story = {
  parameters: buildExample(
    REVENUE,
    `  <ds-pie-chart
    donut
    title="Revenue by product line"
    .data=\${data}
    .formatValue=\${(value: number) => money.format(value)}
    .formatPercent=\${(percent: number) => \`\${percent.toFixed(1)}%\`}
  ></ds-pie-chart>`,
    `const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });`,
  ),
  render: () => {
    const money = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });
    return html`
      <ds-pie-chart
        donut
        title="Revenue by product line"
        .data=${REVENUE}
        .formatValue=${(value: number) => money.format(value)}
        .formatPercent=${(percent: number) => `${percent.toFixed(1)}%`}
      ></ds-pie-chart>
    `;
  },
};

export const OtherGrouping: Story = {
  parameters: buildExample(
    LONG_TAIL,
    `  <ds-pie-chart
    title="Sessions by channel"
    .data=\${data}
    .maxSlices=\${6}
    .formatValue=\${(value: number) => value.toLocaleString('en-US')}
  ></ds-pie-chart>`,
  ),
  render: () => html`
    <ds-pie-chart
      title="Sessions by channel"
      .data=${LONG_TAIL}
      .maxSlices=${6}
      .formatValue=${(value: number) => value.toLocaleString('en-US')}
    ></ds-pie-chart>
  `,
};

export const CustomColors: Story = {
  parameters: buildExample(
    POLL,
    `  <ds-pie-chart
    title="Poll results"
    .data=\${data}
  ></ds-pie-chart>`,
  ),
  render: () => html` <ds-pie-chart title="Poll results" .data=${POLL}></ds-pie-chart> `,
};

export const SingleSlice: Story = {
  parameters: buildExample(
    UPTIME,
    `  <ds-pie-chart
    title="Uptime"
    .data=\${data}
    .formatValue=\${(value: number) => \`\${value}%\`}
  ></ds-pie-chart>`,
  ),
  render: () => html`
    <ds-pie-chart title="Uptime" .data=${UPTIME} .formatValue=${(value: number) => `${value}%`}></ds-pie-chart>
  `,
};

export const Loading: Story = {
  parameters: buildExample(
    TRAFFIC,
    `  <ds-pie-chart loading title="Sessions by channel" .data=\${data}></ds-pie-chart>`,
  ),
  render: () => html` <ds-pie-chart loading title="Sessions by channel" .data=${TRAFFIC}></ds-pie-chart> `,
};

export const InitialLoading: Story = {
  render: () => html` <ds-pie-chart loading title="Sessions by channel"></ds-pie-chart> `,
};

export const Compact: Story = {
  parameters: buildExample(
    TRAFFIC,
    `  <div style="max-width: 240px;">
    <ds-pie-chart donut size="200" .showPercentages=\${false} title="Sessions" .data=\${data}></ds-pie-chart>
  </div>`,
  ),
  render: () => html`
    <div style="max-width: 240px;">
      <ds-pie-chart donut size="200" .showPercentages=${false} title="Sessions" .data=${TRAFFIC}></ds-pie-chart>
    </div>
  `,
};
