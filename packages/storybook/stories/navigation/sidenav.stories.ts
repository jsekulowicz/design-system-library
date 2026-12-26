import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@jsekulowicz/ds-components/sidenav/define';
import '@jsekulowicz/ds-components/nav-item/define';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/icon/define';
import '@jsekulowicz/ds-components/icon/home';
import '@jsekulowicz/ds-components/icon/cog-6-tooth';
import '@jsekulowicz/ds-components/icon/clock';
import '@jsekulowicz/ds-components/icon/chevron-left';
import '@jsekulowicz/ds-components/icon/chevron-right';
import code from './collapse-toggle.ts?raw';
import { renderCollapseToggle } from './collapse-toggle';

const meta: Meta = {
  title: 'Navigation/Sidenav',
  component: 'ds-sidenav',
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => html`
    <div style="height:480px;display:flex">
      <ds-sidenav>
        <strong slot="header">Brand</strong>
        <ds-nav-item href="/" current>
          <ds-icon slot="icon" name="home" size="lg"></ds-icon>
          Overview
        </ds-nav-item>
        <ds-nav-item href="/activity">
          <ds-icon slot="icon" name="clock" size="lg"></ds-icon>
          Activity
        </ds-nav-item>
        <ds-nav-item href="/settings">
          <ds-icon slot="icon" name="cog-6-tooth" size="lg"></ds-icon>
          Settings
        </ds-nav-item>
        <ds-nav-item slot="footer" href="/help">
          <ds-icon slot="icon" name="cog-6-tooth" size="lg"></ds-icon>
          Help
        </ds-nav-item>
      </ds-sidenav>
    </div>
  `,
};

export const WithGroups: Story = {
  render: () => html`
    <div style="height:520px;display:flex">
      <ds-sidenav>
        <strong slot="header">Brand</strong>
        <ds-nav-item href="/" current>
          <ds-icon slot="icon" name="home" size="lg"></ds-icon>
          Overview
        </ds-nav-item>
        <ds-nav-group label="Workspace" expanded>
          <ds-nav-item href="/projects">Projects</ds-nav-item>
          <ds-nav-item href="/team">Team</ds-nav-item>
          <ds-nav-item href="/integrations">Integrations</ds-nav-item>
        </ds-nav-group>
        <ds-nav-group label="Account">
          <ds-nav-item href="/settings">Settings</ds-nav-item>
          <ds-nav-item href="/billing">Billing</ds-nav-item>
        </ds-nav-group>
      </ds-sidenav>
    </div>
  `,
};

export const Collapsed: Story = {
  render: () => html`
    <div style="height:480px;display:flex">
      <ds-sidenav collapsed>
        <ds-nav-item href="/" current>
          <ds-icon slot="icon" name="home" size="lg"></ds-icon>
          Overview
        </ds-nav-item>
        <ds-nav-item href="/activity">
          <ds-icon slot="icon" name="clock" size="lg"></ds-icon>
          Activity
        </ds-nav-item>
        <ds-nav-item href="/settings">
          <ds-icon slot="icon" name="cog-6-tooth" size="lg"></ds-icon>
          Settings
        </ds-nav-item>
      </ds-sidenav>
    </div>
  `,
};

export const CollapseToggle: Story = {
  parameters: { docs: { source: { code } } },
  render: renderCollapseToggle,
};
