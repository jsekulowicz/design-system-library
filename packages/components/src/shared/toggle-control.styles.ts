import { css } from 'lit';

export const toggleControlStyles = css`
  :host {
    display: inline-flex;
    cursor: pointer;
    font-family: var(--ds-font-body);
    font-size: var(--ds-font-size-body-lg);
    color: var(--ds-color-fg);
  }
  :host(:is([disabled], :disabled)) {
    cursor: not-allowed;
    opacity: 0.5;
  }
  label {
    cursor: inherit;
    display: inline-flex;
    align-items: flex-start;
    gap: var(--ds-space-2);
    line-height: var(--ds-line-height-snug);
  }
  [part~='label'] {
    align-self: baseline;
  }
  label.has-label .control {
    margin-block-start: calc((1lh - 1rem) / 2);
  }
  .control {
    width: 1rem;
    height: 1rem;
    border: var(--ds-border-heavy) solid var(--ds-color-border-strong);
    background: var(--ds-color-bg);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition:
      background var(--ds-duration-fast) var(--ds-easing-standard),
      border-color var(--ds-duration-fast) var(--ds-easing-standard);
  }
  :host(:focus-within) .control {
    outline: var(--ds-border-heavy) solid transparent;
    box-shadow: var(--ds-shadow-focus);
  }
`;
