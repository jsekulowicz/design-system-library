import { buildRendererSource } from '../shared/renderer-source';
import source from './toast-examples.ts?raw';
import { renderToastButtons, renderPlacements, renderUndoAction, renderStacking } from './toast-examples';
import inlineSource from './inline-toasts.ts?raw';
import { renderPlayground, renderTones, renderWithAction, renderStickyDanger } from './inline-toasts';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { createPersistentStory } from '../shared/persistent-story';

const meta: Meta = {
  title: 'Feedback/Toast',
  component: 'ds-toast',
  argTypes: {
    tone: { control: { type: 'inline-radio' }, options: ['info', 'success', 'warning', 'danger'] },
    heading: { control: 'text' },
    duration: { control: { type: 'number', min: 0, step: 500 } },
    dismissible: { control: 'boolean' },
  },
  args: { tone: 'info', heading: 'Saved', duration: 0, dismissible: true },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  parameters: { docs: { source: { code: buildRendererSource(inlineSource, 'renderPlayground') } } },
  render: (args) => createPersistentStory(() => renderPlayground(args)),
};

export const Tones: Story = {
  parameters: { docs: { source: { code: buildRendererSource(inlineSource, 'renderTones') } } },
  render: () => createPersistentStory(renderTones),
};

export const WithAction: Story = {
  parameters: { docs: { source: { code: buildRendererSource(inlineSource, 'renderWithAction') } } },
  render: () => createPersistentStory(renderWithAction),
};

export const StickyDanger: Story = {
  parameters: { docs: { source: { code: buildRendererSource(inlineSource, 'renderStickyDanger') } } },
  render: () => createPersistentStory(renderStickyDanger),
};

export const Imperative: Story = {
  name: 'Called from code',
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderToastButtons') } } },
  render: renderToastButtons,
};

export const Placements: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderPlacements') } } },
  render: renderPlacements,
};

export const WithUndoAction: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderUndoAction') } } },
  render: renderUndoAction,
};

export const Stacking: Story = {
  parameters: { docs: { source: { code: buildRendererSource(source, 'renderStacking') } } },
  render: renderStacking,
};
