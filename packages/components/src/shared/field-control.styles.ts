import { css } from 'lit';

export const fieldControlStyles = css`
  .field-control {
    background: var(--ds-color-bg);
    border: var(--ds-border-hairline) solid var(--ds-color-border-strong);
    border-radius: var(--ds-radius-xs);
    transition:
      border-color var(--ds-duration-fast) var(--ds-easing-standard),
      box-shadow var(--ds-duration-fast) var(--ds-easing-standard);
  }
  .field-control:hover {
    border-color: var(--ds-color-fg-subtle);
  }
  :host([invalid]) .field-control {
    border-color: var(--ds-color-danger-text);
    background: var(--ds-color-danger-subtle);
  }
  :host([invalid]) .field-control:is(:focus-visible, :focus-within) {
    box-shadow: var(--ds-shadow-focus-danger);
  }
  :host(:is([disabled], :disabled)) .field-control {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--ds-color-bg-subtle);
  }
`;
