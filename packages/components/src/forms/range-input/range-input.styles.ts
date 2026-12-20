import { css } from 'lit';

export const rangeInputStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-1);
    width: 100%;
    --ds-range-track-height: 0.375rem;
    --ds-range-thumb-size: 1.125rem;
  }
  :host([size='sm']) {
    --ds-range-track-height: 0.25rem;
    --ds-range-thumb-size: 0.875rem;
  }
  :host([size='lg']) {
    --ds-range-track-height: 0.5rem;
    --ds-range-thumb-size: 1.375rem;
  }
  .wrap {
    position: relative;
    height: var(--ds-range-thumb-size);
    cursor: pointer;
    touch-action: pan-y;
  }
  .track {
    --ds-range-travel: calc(100% - var(--ds-range-thumb-size));
    position: absolute;
    inset-inline: 0;
    top: 50%;
    height: var(--ds-range-track-height);
    translate: 0 -50%;
    border-radius: var(--ds-radius-full);
    background: var(--ds-color-bg-subtle);
  }
  .fill {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--ds-range-thumb-size) / 2 + var(--ds-range-travel) * var(--ds-range-start));
    inset-inline-end: calc(var(--ds-range-thumb-size) / 2 + var(--ds-range-travel) * (1 - var(--ds-range-end)));
    border-radius: inherit;
    background: var(--ds-color-accent);
  }
  :host(:not([range])) .fill {
    inset-inline-start: 0;
  }
  .tick {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--ds-range-thumb-size) / 2 + var(--ds-range-travel) * var(--ds-range-tick));
    width: var(--ds-range-track-height);
    translate: -50% 0;
    background: var(--ds-color-border-strong);
  }
  .tick:first-of-type {
    inset-inline-start: 0;
    translate: 0;
    border-start-start-radius: inherit;
    border-end-start-radius: inherit;
  }
  .tick:last-of-type {
    inset-inline: auto 0;
    translate: 0;
    border-start-end-radius: inherit;
    border-end-end-radius: inherit;
  }
  .tick--within {
    background: var(--ds-color-accent-fg);
  }
  .thumb {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    background: transparent;
    pointer-events: none;
    appearance: none;
  }
  .thumb::-webkit-slider-runnable-track {
    height: 100%;
  }
  .thumb::-moz-range-track {
    background: transparent;
  }
  .thumb::-webkit-slider-thumb {
    appearance: none;
    width: var(--ds-range-thumb-size);
    height: var(--ds-range-thumb-size);
    border-radius: var(--ds-radius-full);
    border: var(--ds-border-heavy) solid var(--ds-color-accent);
    background: var(--ds-color-bg);
    box-shadow: var(--ds-shadow-sm);
    pointer-events: auto;
    cursor: grab;
  }
  .thumb::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--ds-range-thumb-size);
    height: var(--ds-range-thumb-size);
    border-radius: var(--ds-radius-full);
    border: var(--ds-border-heavy) solid var(--ds-color-accent);
    background: var(--ds-color-bg);
    box-shadow: var(--ds-shadow-sm);
    pointer-events: auto;
    cursor: grab;
  }
  .thumb:active::-webkit-slider-thumb {
    cursor: grabbing;
  }
  .thumb:active::-moz-range-thumb {
    cursor: grabbing;
  }
  .thumb:focus-visible {
    outline: none;
  }
  .thumb:focus-visible::-webkit-slider-thumb {
    outline: var(--ds-border-heavy) solid transparent;
    box-shadow: var(--ds-shadow-focus);
  }
  .thumb:focus-visible::-moz-range-thumb {
    outline: var(--ds-border-heavy) solid transparent;
    box-shadow: var(--ds-shadow-focus);
  }
  :host([invalid]) .fill {
    background: var(--ds-color-danger);
  }
  :host([invalid]) .thumb::-webkit-slider-thumb {
    border-color: var(--ds-color-danger-text);
  }
  :host([invalid]) .thumb::-moz-range-thumb {
    border-color: var(--ds-color-danger-text);
  }
  :host(:is([disabled], :disabled)) {
    opacity: 0.5;
  }
  :host(:is([disabled], :disabled)) .wrap {
    cursor: not-allowed;
  }
  :host(:is([disabled], :disabled)) .thumb::-webkit-slider-thumb {
    cursor: not-allowed;
  }
  :host(:is([disabled], :disabled)) .thumb::-moz-range-thumb {
    cursor: not-allowed;
  }
  .captions {
    display: flex;
    justify-content: space-between;
    gap: var(--ds-space-3);
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-body-sm);
    line-height: var(--ds-line-height-normal);
  }
  output {
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-body-md);
    line-height: var(--ds-line-height-normal);
    font-variant-numeric: tabular-nums;
  }
`;
