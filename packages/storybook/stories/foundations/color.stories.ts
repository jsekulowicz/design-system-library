import { html, type TemplateResult } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { GROUP_LABEL, joinStyles } from '../shared/styles';

const meta: Meta = {
  title: 'Foundations/Color',
  parameters: { docs: { story: { inline: true } } },
};

const SWATCH_META = joinStyles(
  'margin:0',
  'font-size:var(--ds-font-size-body-md)',
  'color:var(--ds-color-fg-subtle)',
  'margin-top:var(--ds-space-1)',
);

const LEGEND_BAR = joinStyles(
  'padding:var(--ds-space-2) var(--ds-space-4)',
  'background:var(--ds-color-bg-subtle)',
  'display:flex;align-items:center;gap:var(--ds-space-4);flex-wrap:wrap',
  'border-top:1px solid var(--ds-color-border)',
);

const PALETTE_LAYOUT = joinStyles(
  'display:grid;gap:var(--ds-space-8)',
  'font-family:var(--ds-font-body)',
  'font-size:var(--ds-font-size-body-lg)',
  'color:var(--ds-color-fg)',
);

const PAIRINGS_LAYOUT = PALETTE_LAYOUT.replace('var(--ds-space-8)', 'var(--ds-space-4)');

export default meta;
type Story = StoryObj;

interface Swatch {
  token: string;
  label: string;
  desc: string;
}

interface Group {
  name: string;
  swatches: Swatch[];
}

const GROUPS: Group[] = [
  {
    name: 'Background',
    swatches: [
      { token: '--ds-color-bg', label: 'Background', desc: 'Page canvas. Base layer for all content.' },
      {
        token: '--ds-color-bg-subtle',
        label: 'Background subtle',
        desc: 'Cards, sidebars, input fills, zebra stripes.',
      },
      {
        token: '--ds-color-bg-muted',
        label: 'Background muted',
        desc: 'Dividers, table row separators, skeleton loaders.',
      },
      {
        token: '--ds-color-bg-inverse',
        label: 'Background inverse',
        desc: 'Reversed background for tooltips and dark panels.',
      },
      {
        token: '--ds-color-backdrop',
        label: 'Backdrop',
        desc: 'Dims the page behind dialogs and drawers.',
      },
    ],
  },
  {
    name: 'Text',
    swatches: [
      { token: '--ds-color-fg', label: 'Foreground', desc: 'Primary text and icons. Always passes APCA on bg.' },
      {
        token: '--ds-color-fg-muted',
        label: 'Foreground muted',
        desc: 'Secondary text, descriptions, placeholder copy.',
      },
      { token: '--ds-color-fg-subtle', label: 'Foreground subtle', desc: 'Disabled state, less important details.' },
      { token: '--ds-color-fg-inverse', label: 'Foreground inverse', desc: 'Text/icons on the inverse background.' },
    ],
  },
  {
    name: 'Accent',
    swatches: [
      { token: '--ds-color-accent', label: 'Accent', desc: 'Brand color for primary buttons and selected controls.' },
      { token: '--ds-color-accent-hover', label: 'Accent hover', desc: 'One step darker on pointer hover.' },
      { token: '--ds-color-accent-active', label: 'Accent active', desc: 'Two steps darker on press / current state.' },
      {
        token: '--ds-color-accent-fg',
        label: 'Accent foreground',
        desc: 'Text and icons placed on solid accent backgrounds.',
      },
      {
        token: '--ds-color-accent-subtle',
        label: 'Accent subtle',
        desc: 'Tinted fill: selected rows, active nav items, badges.',
      },
      {
        token: '--ds-color-accent-text',
        label: 'Accent text',
        desc: 'Accent text on the page background or on the accent tint: links, current nav items.',
      },
    ],
  },
  {
    name: 'Border & Focus',
    swatches: [
      { token: '--ds-color-border', label: 'Border', desc: 'Default thin line. Card outlines, separators.' },
      {
        token: '--ds-color-border-strong',
        label: 'Border strong',
        desc: 'Heavier outlines for inputs, modals, drawers.',
      },
      {
        token: '--ds-color-border-subtle',
        label: 'Border subtle',
        desc: 'Very light structural lines. Row dividers in tables.',
      },
      {
        token: '--ds-color-focus',
        label: 'Focus ring',
        desc: 'Color for focus outlines. The focus shadow has its own token.',
      },
    ],
  },
  {
    name: 'Status',
    swatches: [
      { token: '--ds-color-success', label: 'Success', desc: 'Fill for positive outcomes and confirmations.' },
      { token: '--ds-color-success-text', label: 'Success text', desc: 'Success text on the page or the tint.' },
      { token: '--ds-color-success-fg', label: 'Success foreground', desc: 'Text on a solid success fill.' },
      {
        token: '--ds-color-success-subtle',
        label: 'Success subtle',
        desc: 'Tinted background for success banners and badges.',
      },
      { token: '--ds-color-warning', label: 'Warning', desc: 'Fill for caution and non-blocking issues.' },
      { token: '--ds-color-warning-text', label: 'Warning text', desc: 'Warning text on the page or the tint.' },
      { token: '--ds-color-warning-fg', label: 'Warning foreground', desc: 'Text on a solid warning fill.' },
      {
        token: '--ds-color-warning-subtle',
        label: 'Warning subtle',
        desc: 'Tinted background for warning banners and badges.',
      },
      { token: '--ds-color-danger', label: 'Danger', desc: 'Fill for errors and destructive actions.' },
      { token: '--ds-color-danger-text', label: 'Danger text', desc: 'Error text and the border of an invalid field.' },
      { token: '--ds-color-danger-fg', label: 'Danger foreground', desc: 'Text on a solid danger fill.' },
      {
        token: '--ds-color-danger-subtle',
        label: 'Danger subtle',
        desc: 'Tinted background for error banners and badges.',
      },
    ],
  },
  {
    name: 'Chart',
    swatches: [
      { token: '--ds-color-chart-1', label: 'Chart 1 - Cobalt', desc: 'First series.' },
      { token: '--ds-color-chart-2', label: 'Chart 2 - Teal', desc: 'Third series.' },
      { token: '--ds-color-chart-3', label: 'Chart 3 - Amber', desc: 'Second series.' },
      { token: '--ds-color-chart-4', label: 'Chart 4 - Plum', desc: 'Fourth series.' },
      { token: '--ds-color-chart-5', label: 'Chart 5 - Green', desc: 'Fifth series.' },
      { token: '--ds-color-chart-6', label: 'Chart 6 - Violet', desc: 'Sixth series.' },
      { token: '--ds-color-chart-7', label: 'Chart 7 - Slate', desc: 'Seventh series.' },
      { token: '--ds-color-chart-8', label: 'Chart 8 - Crimson', desc: 'Eighth series.' },
    ],
  },
];

function renderSwatchCard(swatch: Swatch): TemplateResult {
  return html` <figure
    style="margin:0;border:1px solid var(--ds-color-border);border-radius:var(--ds-radius-xs);overflow:hidden"
  >
    <div style="height:56px;background:var(${swatch.token})" aria-hidden="true"></div>
    <figcaption style="padding:var(--ds-space-3);display:grid;gap:2px;background:var(--ds-color-bg-subtle)">
      <strong style="font-size:var(--ds-font-size-body-md)">${swatch.label}</strong>
      <code style="font-family:var(--ds-font-mono);font-size:var(--ds-font-size-body-md);color:var(--ds-color-fg-muted)"
        >${swatch.token}</code
      >
      <p style=${SWATCH_META}>${swatch.desc}</p>
    </figcaption>
  </figure>`;
}

export const SemanticPalette: Story = {
  render: () =>
    html` <section style=${PALETTE_LAYOUT}>
      ${GROUPS.map(
        (group) =>
          html` <div style="display:grid;gap:var(--ds-space-3)">
            <h3 style=${GROUP_LABEL}>${group.name}</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:var(--ds-space-3)">
              ${group.swatches.map(renderSwatchCard)}
            </div>
          </div>`,
      )}
    </section>`,
};

const PAIRINGS = [
  {
    bg: '--ds-color-bg',
    fg: '--ds-color-fg',
    label: 'Primary on background',
    sample: 'Main body text, headings, icons.',
  },
  {
    bg: '--ds-color-bg',
    fg: '--ds-color-fg-muted',
    label: 'Muted on background',
    sample: 'Secondary text, descriptions, placeholder copy.',
  },
  {
    bg: '--ds-color-bg-subtle',
    fg: '--ds-color-fg',
    label: 'Primary on subtle',
    sample: 'Content inside cards, sidebars, and tinted panels.',
  },
  {
    bg: '--ds-color-accent',
    fg: '--ds-color-accent-fg',
    label: 'Accent foreground on accent',
    sample: 'Filled primary buttons, active badges, selected chips.',
  },
  {
    bg: '--ds-color-accent-subtle',
    fg: '--ds-color-accent-text',
    label: 'Accent text on its tint',
    sample: 'Current navigation items, accent badges.',
  },
  {
    bg: '--ds-color-bg-inverse',
    fg: '--ds-color-fg-inverse',
    label: 'Inverse on inverse background',
    sample: 'Tooltip text, dark overlay panels, reverse banners.',
  },
];

function formatStatus(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

const STATUS_PAIRINGS = (['success', 'warning', 'danger'] as const).flatMap((status) => [
  {
    bg: `--ds-color-${status}-subtle`,
    fg: `--ds-color-${status}-text`,
    label: `${formatStatus(status)} text on its tint`,
    sample: 'Alert banners and badges.',
  },
  {
    bg: `--ds-color-${status}`,
    fg: `--ds-color-${status}-fg`,
    label: `${formatStatus(status)} foreground on solid fill`,
    sample: 'Solid fills that hold text or an icon.',
  },
]);

export const UsagePairings: Story = {
  render: () =>
    html` <section style=${PAIRINGS_LAYOUT}>
      ${[...PAIRINGS, ...STATUS_PAIRINGS].map(
        (pairing) =>
          html` <div style="border:1px solid var(--ds-color-border);border-radius:var(--ds-radius-xs);overflow:hidden">
            <div style="padding:var(--ds-space-5);background:var(${pairing.bg});color:var(${pairing.fg})">
              <p style="margin:0;font-size:var(--ds-font-size-body-lg)">${pairing.sample}</p>
            </div>
            <div style=${LEGEND_BAR}>
              <span style="font-size:var(--ds-font-size-body-md);color:var(--ds-color-fg-muted);min-width:14rem"
                >${pairing.label}</span
              >
              <div style="display:flex;align-items:center;gap:var(--ds-space-2)">
                <code style="font-family:var(--ds-font-mono);font-size:var(--ds-font-size-body-md)">${pairing.bg}</code>
                <span style="color:var(--ds-color-fg-subtle);font-size:var(--ds-font-size-body-md)">+</span>
                <code style="font-family:var(--ds-font-mono);font-size:var(--ds-font-size-body-md)">${pairing.fg}</code>
              </div>
            </div>
          </div>`,
      )}
    </section>`,
};
