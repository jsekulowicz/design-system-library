import { css } from 'lit';

export const checkboxStyles = css`
  .stack {
    display: inline-flex;
    flex-direction: column;
    gap: var(--ds-space-1);
    min-inline-size: 0;
  }
  .control {
    border-radius: var(--ds-radius-xs);
  }
  :host([checked]) .control,
  :host([indeterminate]) .control {
    background: var(--ds-color-accent);
    border-color: var(--ds-color-accent);
  }
  :host([invalid]) .control {
    border-color: var(--ds-color-danger-text);
  }
  .check {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
    color: var(--ds-color-bg);
    visibility: hidden;
    opacity: 0;
    transition: opacity var(--ds-duration-fast) var(--ds-easing-standard);
  }
  :host([checked]) .check,
  :host([indeterminate]) .check {
    visibility: visible;
    opacity: 1;
  }
  @media (forced-colors: active) {
    .check {
      color: CanvasText;
    }
  }
`;
