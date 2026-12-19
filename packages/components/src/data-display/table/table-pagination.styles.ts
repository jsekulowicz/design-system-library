import { css } from 'lit';

export const tablePaginationStyles = css`
  :host {
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: var(--ds-space-4);
    row-gap: var(--ds-space-3);
    flex-wrap: wrap;
    color: var(--ds-color-fg);
    font-family: var(--ds-font-body);
    font-size: var(--ds-font-size-body-md);
  }

  nav {
    display: flex;
    align-items: center;
    gap: var(--ds-space-2);
  }

  .list {
    display: flex;
    align-items: center;
    gap: var(--ds-space-2);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  button {
    position: relative;
    min-width: var(--ds-size-sm);
    height: var(--ds-size-sm);
    padding: 0 var(--ds-space-2);
    background: transparent;
    color: var(--ds-color-fg);
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    border-radius: var(--ds-radius-xs);
    font: inherit;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--ds-space-1);
  }
  button:hover:not(:disabled) {
    background: var(--ds-color-bg-muted);
  }
  button:focus-visible {
    border-color: var(--ds-color-focus);
    box-shadow: var(--ds-shadow-focus);
    z-index: var(--ds-z-index-raised);
  }
  button:disabled {
    color: var(--ds-color-fg-subtle);
    cursor: not-allowed;
    opacity: 0.6;
  }
  button[aria-current='page'] {
    background: var(--ds-color-accent);
    color: var(--ds-color-accent-fg);
    border-color: var(--ds-color-accent);
  }
  button[aria-current='page']:hover:not(:disabled) {
    background: var(--ds-color-accent-hover);
    border-color: var(--ds-color-accent-hover);
  }

  .ellipsis {
    display: inline-flex;
    min-width: var(--ds-size-sm);
    justify-content: center;
    color: var(--ds-color-fg-muted);
  }

  .size {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-2);
    color: var(--ds-color-fg-muted);
  }

  select {
    padding: var(--ds-space-1) var(--ds-space-2);
    background: var(--ds-color-bg);
    color: var(--ds-color-fg);
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    border-radius: var(--ds-radius-xs);
    font: inherit;
  }
  select:focus-visible {
    border-color: var(--ds-color-focus);
    box-shadow: var(--ds-shadow-focus);
  }

  .summary {
    color: var(--ds-color-fg-muted);
  }

  svg {
    width: 1em;
    height: 1em;
  }

  :host([compact]) .label {
    display: none;
  }
`;
