import { describe, expect, it } from 'vitest';
import { getDeclarationsOf } from '../../shared/css-rules.test-helpers.js';
import { selectCommonStyles } from './select.common-styles.js';

describe('selectCommonStyles', () => {
  it('fits one selected tile inside each configured control size, counting the border width a theme sets', () => {
    expect(selectCommonStyles.cssText).toMatch(
      /padding:\s*max\(\s*1px,\s*calc\(\(var\(--ds-select-size\)\s*-\s*\(var\(--ds-select-tile-height\)\s*\+\s*2 \* var\(--ds-border-hairline\)\)\)\s*\/\s*2\),/,
    );
  });

  it('pads a trigger kept to two or more lines by 8px, since it never has to fit one line of the control size', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.trigger-multiple')).toMatch(
      /--ds-select-trigger-block-padding: max\(.*calc\(min\(1, var\(--ds-select-min-lines\) - 1\) \* var\(--ds-space-2\)\)/,
    );
  });
});

describe('the select listbox styles', () => {
  it('lay the listbox out in flow below the trigger where the Popover API is missing', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.listbox')).toContain('position: absolute');
  });

  it('give the listbox a thin scrollbar on a transparent track, since the default one painted over its rounded corners', () => {
    const listbox = getDeclarationsOf(selectCommonStyles, '.listbox');
    expect(listbox).toContain('scrollbar-width: thin');
    expect(listbox).not.toContain('scrollbar-gutter');
  });

  it('anchor the open popover to the trigger at its width, so long options wrap and scrolling needs no script', () => {
    const popover = getDeclarationsOf(selectCommonStyles, '.listbox[popover]:popover-open');
    expect(popover).toContain('position-anchor: --ds-select-trigger');
    expect(popover).toContain('width: anchor-size(width)');
    expect(popover).toContain('position-try-fallbacks: flip-block');
  });
});

describe('the colored tile styles', () => {
  it('draw the border in the tile color and tint the background with it', () => {
    const tile = getDeclarationsOf(selectCommonStyles, '.tile-colored');
    expect(tile).toContain('border-color: var(--ds-select-tile-color)');
    expect(tile).toContain('background: color-mix(in oklab, var(--ds-select-tile-color) 14%, var(--ds-color-bg))');
  });

  it('give the remove button the tile text color, so the whole tile reads as one color', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.tile-colored .tile-remove')).toContain('color: inherit');
  });

  it('come before the focused tile styles, so a focused colored tile still shows the accent border', () => {
    const css = selectCommonStyles.cssText;
    expect(css.indexOf('.tile-colored {')).toBeLessThan(css.indexOf('.tile-focused {'));
  });
});

describe('the multiple trigger styles', () => {
  it('reserve the clear button and caret space at the end of the trigger when no search line exists to carry it', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.trigger-multiple')).toContain(
      'padding-inline-end: calc(var(--ds-space-3) + var(--ds-select-controls-space))',
    );
  });

  it('reserve that space only beside the search line, so the tiles under it use the full width', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.trigger-multiple:has(.search-input)')).toContain(
      'padding-inline-end: var(--ds-space-3)',
    );
    expect(getDeclarationsOf(selectCommonStyles, '.trigger-multiple .search-input')).toContain(
      'margin-inline-end: var(--ds-select-controls-space)',
    );
  });

  it('widen the reserved space by the clear button once one shows', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.trigger-multiple:has(.clear-btn)')).toMatch(
      /--ds-select-controls-space: calc\(.*var\(--ds-select-clear-size\)/,
    );
  });
});
