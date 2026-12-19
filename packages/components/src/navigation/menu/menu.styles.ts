import { css } from 'lit';

export const menuStyles = css`
  :host {
    display: inline-block;
    background: var(--ds-color-bg);
    color: var(--ds-color-fg);
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    border-radius: var(--ds-radius-xs);
    box-shadow: var(--ds-shadow-md);
    overflow: hidden;
    min-width: 180px;
    font-family: var(--ds-font-body);
  }
  .header,
  .footer {
    padding: var(--ds-space-2) var(--ds-space-3);
    color: var(--ds-color-fg-subtle, var(--ds-color-fg));
    font-size: var(--ds-font-size-body-lg);
  }
  .header {
    border-bottom: var(--ds-border-hairline) solid var(--ds-color-border);
    font-weight: var(--ds-font-weight-medium);
  }
  .footer {
    border-top: var(--ds-border-hairline) solid var(--ds-color-border);
  }
  .items {
    padding: var(--ds-space-1);
    max-height: var(--ds-menu-max-height, 328px);
    overflow-y: auto;
  }
`;
