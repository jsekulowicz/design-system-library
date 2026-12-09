import { css } from 'lit';

export const anchoredPopoverStyles = css`
  :host {
    display: inline-block;
    position: relative;
  }
  .control-wrap {
    position: relative;
    display: inline-flex;
  }
  .trigger-wrap {
    anchor-name: --ds-popover-trigger;
    display: inline-flex;
  }
  .panel {
    position: absolute;
    z-index: var(--ds-z-index-dropdown);
    min-width: max-content;
    margin: 0;
    border: 0;
    padding: 0;
    background: transparent;
    overflow: visible;
  }
  :host([placement='bottom-start']) .panel {
    inset-inline-start: 0;
    inset-block-start: 100%;
    margin-block-start: var(--ds-space-1);
  }
  :host([placement='bottom-end']) .panel {
    inset-inline-end: 0;
    inset-block-start: 100%;
    margin-block-start: var(--ds-space-1);
  }
  :host([placement='top-start']) .panel {
    inset-inline-start: 0;
    inset-block-end: 100%;
    margin-block-end: var(--ds-space-1);
  }
  :host([placement='top-end']) .panel {
    inset-inline-end: 0;
    inset-block-end: 100%;
    margin-block-end: var(--ds-space-1);
  }
  .panel[popover]:popover-open {
    position: fixed;
    position-anchor: --ds-popover-trigger;
    inset: auto;
    min-width: 0;
    max-width: calc(100dvw - var(--ds-space-4));
    max-height: calc(100dvh - var(--ds-space-4));
    position-try-fallbacks: flip-block, flip-inline;
  }
  .panel[popover]:popover-open > ds-menu,
  .panel[popover]:popover-open > slot::slotted(*) {
    box-sizing: border-box;
    max-width: inherit;
    max-height: inherit;
  }
  :host([placement$='-start']) .panel[popover]:popover-open {
    margin-inline-end: var(--ds-space-2);
  }
  :host([placement$='-end']) .panel[popover]:popover-open {
    margin-inline-start: var(--ds-space-2);
  }
  :host([placement='bottom-start']) .panel[popover]:popover-open {
    position-area: bottom span-right;
    justify-self: start;
  }
  :host([placement='bottom-end']) .panel[popover]:popover-open {
    position-area: bottom span-left;
    justify-self: end;
  }
  :host([placement='top-start']) .panel[popover]:popover-open {
    position-area: top span-right;
    justify-self: start;
  }
  :host([placement='top-end']) .panel[popover]:popover-open {
    position-area: top span-left;
    justify-self: end;
  }
`;
