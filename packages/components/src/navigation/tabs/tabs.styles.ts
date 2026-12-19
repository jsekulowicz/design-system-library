import { css } from 'lit';

export const tabsStyles = css`
  :host {
    display: block;
    width: 100%;
  }
  .tablist {
    display: flex;
    gap: var(--ds-space-2);
    border-bottom: var(--ds-border-hairline) solid var(--ds-color-border);
    padding: var(--ds-space-1) var(--ds-space-1) 0;
    margin: calc(-1 * var(--ds-space-1)) calc(-1 * var(--ds-space-1)) 0;
  }
  .panels {
    padding-top: var(--ds-space-4);
  }
`;
