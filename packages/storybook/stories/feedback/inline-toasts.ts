import { html } from 'lit';
import type { DsToast } from '@jsekulowicz/ds-components/toast';
import '@jsekulowicz/ds-components/toast/define';
import '@jsekulowicz/ds-components/button/define';

export function renderPlayground({ tone = 'info', heading = 'Saved', duration = 0, dismissible = true } = {}) {
  return html`
    <ds-toast tone=${tone} heading=${heading} duration=${duration} ?dismissible=${dismissible}>
      Your changes are live.
    </ds-toast>
  `;
}

export function renderTones() {
  return html`
    <div style="display:flex;flex-direction:column;gap:var(--ds-space-3);max-width:420px">
      <ds-toast tone="info" heading="Heads up" duration=${0}> We've added a new collaborator role. </ds-toast>
      <ds-toast tone="success" heading="Saved" duration=${0}> Your changes are live. </ds-toast>
      <ds-toast tone="warning" heading="Heads up" duration=${0}> You have unsaved drafts in another tab. </ds-toast>
      <ds-toast tone="danger" heading="Couldn't save" duration=${0}> Network error. Please try again. </ds-toast>
    </div>
  `;
}

export function renderWithAction() {
  function onUndo(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    const message = button.closest<DsToast>('ds-toast');
    if (message) {
      message.heading = 'Item restored';
      message.replaceChildren('The item is back in its original folder.');
    }
  }

  return html`
    <ds-toast tone="success" heading="Item moved to trash" duration=${0}>
      It will be deleted permanently in 30 days.
      <ds-button slot="actions" variant="ghost" size="sm" @ds-click=${onUndo}>Undo</ds-button>
    </ds-toast>
  `;
}

export function renderStickyDanger() {
  return html`
    <ds-toast tone="danger" heading="Couldn't connect" duration=${0}>
      Check your connection and try again. Sticky until dismissed.
    </ds-toast>
  `;
}
