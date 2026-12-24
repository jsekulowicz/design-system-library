import { css } from 'lit';

export const tableFocusOutlineStyles = css`
  :host {
    position: relative;
  }

  .scroll {
    anchor-name: --ds-table-scroll;
  }
  .scroll:focus-visible {
    outline-offset: -2px;
  }

  .scroll-outline {
    display: none;
    position: absolute;
    position-anchor: --ds-table-scroll;
    top: anchor(top);
    left: anchor(left);
    width: anchor-size(width);
    height: anchor-size(height);
    z-index: calc(var(--ds-z-index-raised) + 2);
    outline: 2px solid transparent;
    outline-offset: -2px;
    border-radius: var(--ds-radius-xs);
    pointer-events: none;
  }
  @supports (anchor-name: --ds-table-scroll) {
    .scroll:focus-visible + .scroll-outline {
      display: block;
    }
  }

  tbody tr.clickable:has(.row-action:focus-visible)::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    outline: 2px solid transparent;
    outline-offset: -2px;
    pointer-events: none;
  }
`;
