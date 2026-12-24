import { css } from 'lit';

export const tableFocusOutlineStyles = css`
  .scroll:focus-visible {
    outline-offset: -1px;
  }

  @media (forced-colors: active) {
    :host([scroll-body]) .scroll:focus-visible {
      mask-image: none;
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
