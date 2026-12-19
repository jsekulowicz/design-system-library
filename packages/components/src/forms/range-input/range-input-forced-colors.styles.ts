import { css } from 'lit';

export const rangeInputForcedColorsStyles = css`
  @media (forced-colors: active) {
    .track {
      outline: var(--ds-border-hairline) solid CanvasText;
    }
    .fill,
    :host([invalid]) .fill {
      background: Highlight;
    }
    .tick {
      background: CanvasText;
    }
    .tick--within {
      background: HighlightText;
    }
  }
`;
