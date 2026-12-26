import { html } from 'lit';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/icon/define';
import '@jsekulowicz/ds-components/icon/magnifying-glass';

export function renderToggle() {
  function onToggle(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
    button.setAttribute('variant', pressed ? 'secondary' : 'primary');
  }
  return html`
    <div style="display:flex;gap:var(--ds-space-2);flex-wrap:wrap">
      <ds-button size="sm" variant="primary" aria-pressed="true" @ds-click=${onToggle}>Daily</ds-button>
      <ds-button size="sm" variant="secondary" aria-pressed="false" @ds-click=${onToggle}>Weekly</ds-button>
      <ds-button size="sm" variant="secondary" aria-pressed="false" @ds-click=${onToggle}>Monthly</ds-button>
    </div>
  `;
}

export function renderLoadingLabel() {
  function onToggleLoading(event: Event): void {
    const group = (event.currentTarget as HTMLElement).parentElement;
    for (const button of group?.querySelectorAll('ds-button[data-demo]') ?? []) {
      button.toggleAttribute('loading');
    }
  }
  return html`
    <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 1rem;">
      <ds-button id="toggle" variant="ghost" @ds-click=${onToggleLoading}>Toggle loading</ds-button>
      <ds-button data-demo loading-label="Playing...">
        <ds-icon slot="leading" name="magnifying-glass" size="sm"></ds-icon>
        Preview
      </ds-button>
      <ds-button data-demo variant="secondary">
        <ds-icon slot="leading" name="magnifying-glass" size="sm"></ds-icon>
        No loading label
      </ds-button>
      <div style="width: 22rem;">
        <ds-button data-demo full-width loading-label="Saving...">Save changes</ds-button>
      </div>
    </div>
  `;
}
