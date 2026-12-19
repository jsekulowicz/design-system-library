import { css, unsafeCSS } from 'lit';
import { breakpoint } from '@jsekulowicz/ds-tokens';

const belowTabletBreakpoint = unsafeCSS(`calc(${breakpoint.md} - 0.02px)`);

export const formStyles = css`
  :host {
    display: block;
    container-type: inline-size;
  }
  form {
    display: flex;
    flex-direction: column;
  }
  .section {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-4);
    padding: var(--ds-space-6);
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    border-radius: var(--ds-radius-xs);
    background: var(--ds-color-bg);
  }
  .actions {
    display: flex;
    gap: var(--ds-space-3);
    justify-content: flex-start;
    margin-top: var(--ds-space-5);
  }
  @media (max-width: ${belowTabletBreakpoint}) {
    .actions {
      justify-content: flex-end;
    }
  }
  .title {
    margin: 0 0 var(--ds-space-4);
    font-family: var(--ds-font-display);
    font-size: var(--ds-font-size-heading-md);
    line-height: var(--ds-line-height-tight);
    letter-spacing: var(--ds-letter-spacing-display);
    color: var(--ds-color-fg);
  }
`;
