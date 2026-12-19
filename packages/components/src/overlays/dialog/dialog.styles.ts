import { css } from 'lit';

export const dialogStyles = css`
  :host {
    display: contents;
  }
  dialog {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    width: calc(100% - var(--ds-space-4));
    max-height: var(--ds-dialog-max-height, min(90vh, 720px));
    border-radius: var(--ds-radius-xs);
    box-shadow: var(--ds-shadow-md);
    overflow: visible;
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  :host([size='sm']) dialog {
    max-width: var(--ds-dialog-max-width, 400px);
  }
  :host([size='md']) dialog {
    max-width: var(--ds-dialog-max-width, 560px);
  }
  :host([size='lg']) dialog {
    max-width: var(--ds-dialog-max-width, 800px);
  }
  dialog::backdrop {
    background: var(--ds-color-backdrop);
  }
  ds-card {
    flex: 1;
    min-height: 0;
    min-width: 0;
  }
  ds-card::part(card) {
    max-height: var(--ds-dialog-max-height, min(90vh, 720px));
    box-shadow: none;
    border-color: transparent;
    gap: var(--ds-space-3);
  }
  .title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--ds-space-3);
  }
  .title-text {
    margin: 0;
    flex: 1;
    font-family: var(--ds-font-display);
    font-size: var(--ds-font-size-heading-md);
    line-height: var(--ds-line-height-tight);
    font-weight: var(--ds-font-weight-semibold);
    letter-spacing: var(--ds-letter-spacing-display);
  }
  .title-text ::slotted(*) {
    font: inherit;
    margin: 0;
    letter-spacing: inherit;
  }
  .close-btn {
    margin-block-start: calc(var(--ds-space-3) * -1);
    margin-inline-end: calc(var(--ds-space-3) * -1);
  }
  .footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--ds-space-2);
    margin-block-start: var(--ds-space-3);
  }
  .footer[hidden] {
    display: none;
  }
`;
