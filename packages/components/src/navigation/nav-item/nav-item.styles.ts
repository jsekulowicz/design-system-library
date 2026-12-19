import { css } from 'lit';
import { spinnerStyles } from '../../shared/spinner.js';
import { navControlStyles } from './nav-control.styles.js';

export const navItemStyles = [
  navControlStyles,
  spinnerStyles,
  css`
    :host(:not([compact])):host-context(ds-nav-group) .nav-control {
      display: flex;
      width: 100%;
      padding-inline-start: var(--ds-space-5);
    }
    :host([current]) .link {
      background: var(--ds-color-accent-subtle);
      color: var(--ds-color-accent-active);
    }
    :host([disabled]) .link,
    :host([loading]) .link {
      color: var(--ds-color-fg-subtle);
      cursor: not-allowed;
    }
    :host([disabled]) {
      --ds-color-accent: var(--ds-color-fg-subtle);
    }
    :host([loading]) .link {
      cursor: wait;
    }
  `,
];
