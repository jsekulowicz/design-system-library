import { html } from 'lit';
import '@jsekulowicz/ds-components/dialog/define';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/checkbox/define';
import '@jsekulowicz/ds-components/select/define';
import '@jsekulowicz/ds-components/text-field/define';

import type { DsDialog } from '@jsekulowicz/ds-components/dialog';

function openDialog(event: Event): void {
  const button = event.currentTarget as HTMLElement;
  button.parentElement?.querySelector<DsDialog>('ds-dialog')?.show();
}

function closeNearestDialog(event: Event): void {
  const button = event.currentTarget as HTMLElement;
  button.closest<DsDialog>('ds-dialog')?.close();
}

export function renderDialog({ size = 'md', dismissible = true, label = '' } = {}) {
  return html`
    <div>
      <ds-button @ds-click=${openDialog}>Open dialog</ds-button>
      <ds-dialog size=${size} ?dismissible=${dismissible} label=${label}>
        <span slot="title">Confirm action</span>
        <p>Are you sure you want to proceed? This action cannot be undone.</p>
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDialog}> Cancel </ds-button>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Confirm </ds-button>
      </ds-dialog>
    </div>
  `;
}

export function renderScrollingBody() {
  return html`
    <div>
      <ds-button @ds-click=${openDialog}>Open scrolling dialog</ds-button>
      <ds-dialog>
        <span slot="title">Terms of service</span>
        ${Array.from(
          { length: 24 },
          (_, i) =>
            html`<p>
              Section ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>`,
        )}
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDialog}> Decline </ds-button>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Accept </ds-button>
      </ds-dialog>
    </div>
  `;
}

export function renderWithFormFields() {
  const sampleOptions = [
    { value: 'any', label: 'Any format' },
    { value: 'brief', label: 'Brief' },
    { value: 'standard', label: 'Standard' },
    { value: 'detailed', label: 'Detailed' },
  ];

  const sampleSizes = [
    { value: 'any', label: 'Any layout' },
    { value: 'compact', label: 'Compact' },
    { value: 'standard', label: 'Standard' },
    { value: 'spacious', label: 'Spacious' },
  ];

  return html`
    <div>
      <ds-button @ds-click=${openDialog}>Open form dialog</ds-button>
      <ds-dialog size="sm" label="Choose a report template">
        <span slot="title">Choose a template</span>
        <p>Set a few preferences and we'll suggest a suitable report template.</p>
        <div class="form">
          <ds-select label="Format" .options=${sampleOptions} value="any"></ds-select>
          <ds-select label="Layout" .options=${sampleSizes} value="any"></ds-select>
          <ds-text-field
            label="Topic"
            description="Optional - leave blank for any topic"
            placeholder="e.g. finance, operations"
          ></ds-text-field>
        </div>
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDialog}> Cancel </ds-button>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Choose template </ds-button>
      </ds-dialog>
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

export function renderTrailingCheckbox() {
  return html`
    <div>
      <ds-button @ds-click=${openDialog}>Open dialog</ds-button>
      <ds-dialog size="sm" label="Report a problem">
        <span slot="title">Report a problem</span>
        <p>Tell us what went wrong and we'll take a look.</p>
        <ds-checkbox>Include a copy of the diagnostic report</ds-checkbox>
        <ds-button slot="footer" variant="ghost" @ds-click=${closeNearestDialog}> Cancel </ds-button>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Send </ds-button>
      </ds-dialog>
    </div>
  `;
}

export function renderCustomMaxHeight() {
  return html`
    <div style="--ds-dialog-max-height: 320px">
      <ds-button @ds-click=${openDialog}>Open low dialog</ds-button>
      <ds-dialog>
        <span slot="title">Terms of service</span>
        ${Array.from(
          { length: 12 },
          (_, i) => html`<p>Section ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>`,
        )}
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Accept </ds-button>
      </ds-dialog>
    </div>
  `;
}

export function renderNotDismissible() {
  return html`
    <div>
      <ds-button @ds-click=${openDialog}>Open blocking dialog</ds-button>
      <ds-dialog ?dismissible=${false}>
        <span slot="title">Saving changes...</span>
        <p>The Escape key and backdrop are disabled. Choose an action to continue.</p>
        <ds-button slot="footer" variant="primary" @ds-click=${closeNearestDialog}> Got it </ds-button>
      </ds-dialog>
    </div>
  `;
}
