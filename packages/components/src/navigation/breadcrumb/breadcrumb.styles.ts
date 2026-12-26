import { css } from 'lit';

export const breadcrumbStyles = css`
  :host {
    display: block;
    color: var(--ds-color-fg-muted);
    font-family: var(--ds-font-body);
    font-size: var(--ds-font-size-body-md);
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ds-space-1);
  }

  ol {
    display: contents;
    list-style: none;
  }

  ::slotted(ds-breadcrumb-item) {
    display: inline-flex;
    align-items: center;
  }

  ::slotted(ds-breadcrumb-item[last]) {
    max-width: calc(100% - var(--trailing-width, 0px));
    margin-inline-end: var(--trailing-width, 0px);
  }

  [part='trailing'] {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--ds-space-1);
    margin-inline-start: calc(-1 * (var(--trailing-width, 0px) + var(--ds-space-1)));
    padding-inline-start: var(--ds-space-1);
  }

  [hidden] {
    display: none;
  }
`;
