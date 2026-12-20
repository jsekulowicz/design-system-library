import { css } from 'lit';

export const TILE_HEIGHT = 28;
export const TILE_GAP = 4;

export const selectCommonStyles = css`
  :host {
    --ds-select-size: var(--ds-size-md);
    --ds-select-tile-height: ${TILE_HEIGHT}px;
    --ds-select-clear-size: var(--ds-space-5);
    display: inline-flex;
    flex-direction: column;
    gap: var(--ds-space-1);
    width: 100%;
  }
  :host([size='sm']) {
    --ds-select-size: var(--ds-size-sm);
  }
  :host([size='lg']) {
    --ds-select-size: var(--ds-size-lg);
  }
  .control-wrap {
    position: relative;
    width: 100%;
  }
  .trigger {
    anchor-name: --ds-select-trigger;
    display: flex;
    align-items: center;
    gap: var(--ds-space-2);
    width: 100%;
    height: var(--ds-select-size);
    padding: 0 var(--ds-space-3);
  }
  :host(:is([disabled], :disabled)) .trigger {
    pointer-events: none;
  }
  .trigger-multiple {
    --ds-select-trigger-block-padding: max(
      1px,
      calc((var(--ds-select-size) - (var(--ds-select-tile-height) + 2 * var(--ds-border-hairline))) / 2),
      calc(min(1, var(--ds-select-min-lines) - 1) * var(--ds-space-2))
    );
    --ds-select-caret-size: 1.25rem;
    --ds-select-search-width: 10rem;
    --ds-select-leading-size: 1.25rem;
    --ds-select-min-lines: 1;
    --ds-select-min-lines-gaps: calc((var(--ds-select-min-lines) - 1) * ${TILE_GAP}px);
    --ds-select-controls-space: calc(var(--ds-select-caret-size) + var(--ds-space-2));
    position: relative;
    height: auto;
    min-height: max(
      var(--ds-select-size),
      calc(
        var(--ds-select-min-lines) * var(--ds-select-tile-height) + var(--ds-select-min-lines-gaps) + 2 *
          var(--ds-select-trigger-block-padding) + 2 * var(--ds-border-hairline)
      )
    );
    padding: var(--ds-select-trigger-block-padding) var(--ds-space-3);
    padding-inline-end: calc(var(--ds-space-3) + var(--ds-select-controls-space));
    flex-wrap: wrap;
    align-content: flex-start;
    align-items: center;
    gap: var(--ds-space-2);
    overflow: visible;
  }
  .trigger-multiple .leading {
    align-self: flex-start;
    height: var(--ds-select-tile-height);
    align-items: center;
  }
  .trigger-multiple:has(.search-input) {
    --ds-select-min-lines-gaps: calc(
      (var(--ds-select-min-lines) - 1) * ${TILE_GAP}px + min(1, var(--ds-select-min-lines) - 1) *
        (var(--ds-space-2) - ${TILE_GAP}px)
    );
    padding-inline-end: var(--ds-space-3);
    flex-wrap: wrap-reverse;
    align-content: flex-end;
  }
  .trigger-multiple:has(.search-input):has(.leading:not([hidden])) {
    padding-inline-start: calc(var(--ds-space-3) + var(--ds-select-leading-size) + var(--ds-space-2));
  }
  .trigger-multiple:has(.search-input) .leading {
    position: absolute;
    top: calc(
      var(--ds-select-trigger-block-padding) + (var(--ds-select-tile-height) - var(--ds-select-leading-size)) / 2
    );
    inset-inline-start: var(--ds-space-3);
    height: var(--ds-select-leading-size);
    align-self: center;
  }
  .trigger-multiple .caret {
    position: absolute;
    top: calc(
      var(--ds-select-trigger-block-padding) + (var(--ds-select-tile-height) - var(--ds-select-caret-size)) / 2
    );
    inset-inline-end: var(--ds-space-3);
  }
  .trigger-multiple:has(.clear-btn) {
    --ds-select-controls-space: calc(
      var(--ds-select-caret-size) + var(--ds-space-2) + var(--ds-select-clear-size) + var(--ds-space-2)
    );
  }
  .trigger-multiple .clear-btn {
    position: absolute;
    top: calc(
      var(--ds-select-trigger-block-padding) + (var(--ds-select-tile-height) - var(--ds-select-clear-size)) / 2
    );
    inset-inline-end: calc(var(--ds-space-3) + var(--ds-select-caret-size) + var(--ds-space-2));
  }
  .tiles {
    display: flex;
    flex: 0 1 auto;
    flex-wrap: wrap;
    gap: ${TILE_GAP}px;
    min-width: 0;
  }
  .trigger-multiple .search-input {
    min-height: var(--ds-select-tile-height);
    margin-inline-end: var(--ds-select-controls-space);
  }
  .trigger-multiple .trigger-label {
    line-height: var(--ds-select-tile-height);
  }
  .trigger-multiple:has(.tiles) .search-input {
    flex: 1 1 var(--ds-select-search-width);
  }
  .tile {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-1);
    max-width: 100%;
    height: var(--ds-select-tile-height);
    padding: 0 var(--ds-space-1) 0 var(--ds-space-2);
    background: var(--ds-color-bg-subtle);
    border: var(--ds-border-hairline) solid var(--ds-color-border);
    border-radius: var(--ds-radius-xs);
    color: var(--ds-color-fg);
    font-size: var(--ds-font-size-body-md);
    white-space: nowrap;
  }
  .tile-colored {
    background: color-mix(in oklab, var(--ds-select-tile-color) 14%, var(--ds-color-bg));
    border-color: var(--ds-select-tile-color);
    color: color-mix(in oklab, var(--ds-select-tile-color) 68%, var(--ds-color-fg));
  }
  .tile-focused {
    outline: var(--ds-border-heavy) solid transparent;
    outline-offset: -2px;
    border-color: var(--ds-color-accent);
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--ds-color-accent) 35%, transparent);
  }
  .tile-overflow-tip {
    --ds-tooltip-padding: var(--ds-space-3);
  }

  .tile-overflow {
    padding: 0 var(--ds-space-2);
    background: var(--ds-color-accent-subtle);
    border-color: var(--ds-color-accent);
    color: var(--ds-color-accent);
    font-family: inherit;
    font-size: var(--ds-font-size-body-md);
    font-weight: var(--ds-font-weight-medium);
    line-height: var(--ds-line-height-none);
    cursor: pointer;
  }
  .tile-overflow:focus-visible {
    box-shadow: var(--ds-shadow-focus);
  }
  .tile-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile-remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    background: none;
    color: var(--ds-color-fg-muted);
    cursor: pointer;
    border-radius: var(--ds-radius-xs);
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }
  .tile-remove:hover {
    color: var(--ds-color-fg);
    background: var(--ds-color-border);
  }
  .tile-colored .tile-remove {
    color: inherit;
  }
  .tile-colored .tile-remove:hover {
    background: color-mix(in oklab, var(--ds-select-tile-color) 28%, transparent);
  }
  .leading {
    display: inline-flex;
    align-items: center;
    color: var(--ds-color-fg-muted);
    flex-shrink: 0;
  }
  .leading[hidden] {
    display: none;
  }
  .caret {
    color: var(--ds-color-fg-muted);
    pointer-events: none;
    flex-shrink: 0;
    transition: transform var(--ds-duration-fast) var(--ds-easing-standard);
  }
  .listbox {
    position: absolute;
    inset: calc(100% + var(--ds-space-1)) 0 auto;
    z-index: var(--ds-z-index-dropdown);
    max-height: 240px;
    overflow-y: auto;
    background: var(--ds-color-bg);
    border: var(--ds-border-hairline) solid var(--ds-color-border-strong);
    border-radius: var(--ds-radius-xs);
    box-shadow: var(--ds-shadow-md);
    scrollbar-color: var(--ds-color-fg-subtle) transparent;
    scrollbar-width: thin;
  }

  .listbox[popover]:popover-open {
    position: fixed;
    position-anchor: --ds-select-trigger;
    inset: auto;
    top: calc(anchor(bottom) + var(--ds-space-1));
    left: anchor(left);
    width: anchor-size(width);
    margin: 0;
    padding: 0;
    position-try-fallbacks: flip-block;
  }

  .listbox-hint {
    position: sticky;
    top: 0;
    z-index: var(--ds-z-index-raised);
    padding: var(--ds-space-2) var(--ds-space-3);
    background: var(--ds-color-bg);
    border-bottom: var(--ds-border-hairline) solid var(--ds-color-border-strong);
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-body-sm);
    line-height: var(--ds-line-height-normal);
  }
`;
