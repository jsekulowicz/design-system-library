import { html } from 'lit';
import '@jsekulowicz/ds-components/toast/define';
import '@jsekulowicz/ds-components/button/define';
import type { ToastPlacement } from '@jsekulowicz/ds-components/toast';
import { toast } from '@jsekulowicz/ds-components/toast';

export function renderToastButtons() {
  return html`
    <div style="display:flex;gap:var(--ds-space-2);flex-wrap:wrap">
      <ds-button @ds-click=${() => toast.info('Heads up', { body: 'A new comment was posted.' })}> Info </ds-button>
      <ds-button @ds-click=${() => toast.success('Saved', { body: 'Your changes are live.' })}> Success </ds-button>
      <ds-button @ds-click=${() => toast.warning('Heads up', { body: 'Unsaved drafts in another tab.' })}>
        Warning
      </ds-button>
      <ds-button @ds-click=${() => toast.danger("Couldn't save", { body: 'Network error. Please try again.' })}>
        Danger
      </ds-button>
    </div>
  `;
}

export function renderPlacements() {
  return html`
    <div style="display:flex;gap:var(--ds-space-2);flex-wrap:wrap">
      ${(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as ToastPlacement[]).map(
        (placement) => html`
          <ds-button
            @ds-click=${() =>
              toast.success(`Hello from ${placement}`, {
                body: 'A toast can open in any corner.',
                placement,
              })}
          >
            ${placement}
          </ds-button>
        `,
      )}
    </div>
  `;
}

export function renderUndoAction() {
  return html`
    <ds-button
      @ds-click=${() => {
        toast({
          tone: 'success',
          heading: 'Item moved to trash',
          body: 'It will be deleted permanently in 30 days.',
          duration: 0,
          actions: (controller) => html`
            <ds-button
              variant="ghost"
              size="sm"
              @ds-click=${() => {
                controller.dismiss();
                toast.success('Item restored');
              }}
            >
              Undo
            </ds-button>
          `,
        });
      }}
    >
      Move to trash
    </ds-button>
  `;
}

export function renderStacking() {
  return html`
    <ds-button
      @ds-click=${() => {
        for (let i = 1; i <= 7; i += 1) {
          toast.info(`Notification ${i}`, { body: 'The stack shows 5 at most and drops the oldest.' });
        }
      }}
    >
      Fire 7 toasts
    </ds-button>
  `;
}
