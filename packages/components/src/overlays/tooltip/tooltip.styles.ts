import { css } from 'lit';

export const tooltipStyles = css`
  :host {
    display: inline-flex;
    position: relative;
  }
  :host([full-width]) {
    display: flex;
    width: 100%;
  }
  .anchor {
    position: relative;
    display: inline-flex;
    anchor-name: --ds-tooltip-anchor;
  }
  :host([full-width]) .anchor {
    display: flex;
    width: 100%;
  }
  :host([inline]) {
    font-family: inherit;
    color: inherit;
  }
  :host([inline]),
  :host([inline]) .anchor {
    display: inline;
  }
  .tooltip {
    position: fixed;
    position-anchor: --ds-tooltip-anchor;
    position-area: top;
    position-try-fallbacks: flip-block, --ds-tooltip-top-start, --ds-tooltip-top-end;
    margin: var(--ds-space-1);
    inset: auto;
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    width: fit-content;
    height: auto;
    overflow: hidden;
    overflow-wrap: anywhere;
    text-align: start;
    white-space: normal;
    z-index: var(--ds-z-index-tooltip);
    background: var(--ds-color-bg);
    color: var(--ds-color-fg);
    box-shadow: var(--ds-shadow-md);
    font-family: var(--ds-font-body);
    font-size: var(--ds-font-size-body-md);
    line-height: var(--ds-line-height-normal);
    padding: var(--ds-tooltip-padding, var(--ds-space-1) var(--ds-space-3));
    border-radius: var(--ds-radius-xs);
    max-width: min(var(--ds-tooltip-max-width, 24rem), calc(100% - var(--ds-space-2)));
    pointer-events: auto;
    user-select: text;
  }
  :host([placement='bottom']) .tooltip {
    position-area: bottom;
    position-try-fallbacks: flip-block, --ds-tooltip-bottom-start, --ds-tooltip-bottom-end;
  }
  :host([placement='left']) .tooltip {
    position-area: left;
    justify-self: end;
    position-try-fallbacks: flip-inline;
  }
  :host([placement='right']) .tooltip {
    position-area: right;
    justify-self: start;
    position-try-fallbacks: flip-inline;
  }

  @position-try --ds-tooltip-top-start {
    position-area: top span-right;
  }
  @position-try --ds-tooltip-top-end {
    position-area: top span-left;
  }
  @position-try --ds-tooltip-bottom-start {
    position-area: bottom span-right;
  }
  @position-try --ds-tooltip-bottom-end {
    position-area: bottom span-left;
  }
`;
