import { html } from 'lit';
import '@jsekulowicz/ds-components/drawer/define';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/text-field/define';

import type { DsDrawer } from '@jsekulowicz/ds-components/drawer';

function openDrawer(event: Event): void {
  const button = event.currentTarget as HTMLElement;
  button.parentElement?.querySelector<DsDrawer>('ds-drawer')?.show();
}

function closeNearestDrawer(event: Event): void {
  const button = event.currentTarget as HTMLElement;
  button.closest<DsDrawer>('ds-drawer')?.close();
}

export function renderDrawer({ size = 'sm', side = 'end', dismissible = true, label = '' } = {}) {
  return html`
    <div>
      <ds-button @ds-click=${openDrawer}>Open drawer</ds-button>
      <ds-drawer size=${size} side=${side} ?dismissible=${dismissible} label=${label}>
        <span slot="title">Drawer title</span>
        <p>Body content goes here. Scrolls when it overflows.</p>
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDrawer}> Close </ds-button>
      </ds-drawer>
    </div>
  `;
}

export function renderWithFormFields() {
  const sizeOptions = [
    { value: 'any', label: 'Any size' },
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ];

  const statusOptions = [
    { value: 'any', label: 'Any status' },
    { value: 'draft', label: 'Draft' },
    { value: 'review', label: 'In review' },
    { value: 'published', label: 'Published' },
  ];

  return html`
    <div>
      <ds-button @ds-click=${openDrawer}>Open filters</ds-button>
      <ds-drawer side="end" size="sm" label="Filters">
        <span slot="title">Filters</span>
        <div class="form">
          <ds-select label="Size" .options=${sizeOptions} value="any"></ds-select>
          <ds-select label="Status" .options=${statusOptions} value="any"></ds-select>
          <ds-text-field label="Owner" placeholder="e.g. Alex Morgan"></ds-text-field>
        </div>
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDrawer}> Reset </ds-button>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDrawer}> Apply </ds-button>
      </ds-drawer>
      <style>
        .form {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
        }
      </style>
    </div>
  `;
}

export function renderCustomHeight() {
  return html`
    <div style="--ds-drawer-height: 320px">
      <ds-button @ds-click=${openDrawer}>Open short drawer</ds-button>
      <ds-drawer side="end" size="sm">
        <span slot="title">Filters</span>
        ${Array.from({ length: 8 }, (_, i) => html`<p>Filter group ${i + 1}. Lorem ipsum dolor sit amet.</p>`)}
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDrawer}> Close </ds-button>
      </ds-drawer>
    </div>
  `;
}

export function renderScrollingBody() {
  return html`
    <div>
      <ds-button @ds-click=${openDrawer}>Open scrolling drawer</ds-button>
      <ds-drawer side="end" size="sm">
        <span slot="title">Long content</span>
        ${Array.from(
          { length: 24 },
          (_, i) => html`<p>Section ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>`,
        )}
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDrawer}> Close </ds-button>
      </ds-drawer>
    </div>
  `;
}
