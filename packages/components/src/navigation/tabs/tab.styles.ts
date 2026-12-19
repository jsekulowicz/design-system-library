import { css } from 'lit';

export const tabStyles = css`
  :host {
    display: inline-flex;
  }
  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.5;
  }
  .tab {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-2);
    padding: var(--ds-space-3) var(--ds-space-2);
    color: var(--ds-color-fg-muted);
    font-family: var(--ds-font-body);
    font-size: var(--ds-font-size-body-lg);
    font-weight: var(--ds-font-weight-medium);
    line-height: var(--ds-line-height-none);
    cursor: pointer;
    border-bottom: var(--ds-border-heavy) solid transparent;
    margin-bottom: calc(-1 * var(--ds-border-hairline));
    transition:
      color var(--ds-duration-fast) var(--ds-easing-standard),
      border-color var(--ds-duration-fast) var(--ds-easing-standard);
    user-select: none;
    white-space: nowrap;
  }
  :host(:hover:not([disabled])) .tab {
    color: var(--ds-color-fg);
  }
  :host([selected]) .tab {
    color: var(--ds-color-accent);
    border-bottom-color: var(--ds-color-accent);
  }
  :host(:focus-visible) .tab {
    border-radius: var(--ds-radius-xs);
    box-shadow: var(--ds-shadow-focus);
  }
`;
