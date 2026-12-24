import { describe, expect, it } from 'vitest';
import type { CSSResult } from 'lit';
import { focusVisibleStyles } from '@jsekulowicz/ds-core';
import { getDeclarationsOf } from './css-rules.test-helpers.js';
import { cardBodyScrollFadeStyles } from './scroll-fade.styles.js';
import { toggleControlStyles } from './toggle-control.styles.js';
import { tableFocusOutlineStyles } from '../data-display/table/table-focus-outline.styles.js';
import { toastStyles } from '../feedback/toast/toast.styles.js';
import { colorPickerSwatchStyles } from '../forms/color-picker/color-picker-swatch.styles.js';
import { rangeInputStyles } from '../forms/range-input/range-input.styles.js';
import { searchableSelectStyles } from '../forms/searchable-select/searchable-select.styles.js';
import { selectCommonStyles } from '../forms/select/select.common-styles.js';
import { selectOptionStyles } from '../forms/select/select-option.styles.js';
import { textFieldStyles } from '../forms/text-field/text-field.styles.js';
import { pageShellStyles } from '../layout/page-shell/page-shell.styles.js';
import { scrollablePageStyles } from '../layout/scrollable-page/scrollable-page.styles.js';

const TRANSPARENT_OUTLINE = 'outline: 2px solid transparent';
const OUTLINE_INSIDE_THE_BOX = 'outline-offset: -2px';

const ringsDrawnAwayFromFocus: [string, CSSResult, string][] = [
  ['the box of a checkbox or radio', toggleControlStyles, ':host(:focus-within) .control'],
  ['the text field frame', textFieldStyles, '.wrap:focus-within'],
  ['the searchable select frame', searchableSelectStyles, '.trigger:focus-within'],
  ['the slider thumb in Chromium and Safari', rangeInputStyles, '.thumb:focus-visible::-webkit-slider-thumb'],
  ['the slider thumb in Firefox', rangeInputStyles, '.thumb:focus-visible::-moz-range-thumb'],
  ['the toast surface', toastStyles, ':host(:focus-visible) .notice'],
  ['the clickable table row', tableFocusOutlineStyles, 'tbody tr.clickable:has(.row-action:focus-visible)::after'],
  ['the selected tile reached with the arrow keys', selectCommonStyles, '.tile-focused'],
  ['the option reached with the arrow keys', selectOptionStyles, ':host([active])'],
];

const clippedScrollRegions: [string, CSSResult, string][] = [
  ['ds-dialog and ds-drawer', cardBodyScrollFadeStyles, 'ds-card::part(body):focus-visible'],
  ['ds-page-shell', pageShellStyles, 'aside:focus-visible, .main-scroller:focus-visible'],
  ['ds-scrollable-page', scrollablePageStyles, '.scroller:focus-visible'],
];

describe('keyboard focus in forced colors mode, where browsers do not draw box-shadow', () => {
  it('keeps a transparent outline on every focused element, because the browser gives it a visible color', () => {
    expect(getDeclarationsOf(focusVisibleStyles, ':host(:focus-visible), :host :focus-visible')).toContain(
      TRANSPARENT_OUTLINE,
    );
  });

  it.each(ringsDrawnAwayFromFocus)(
    'outlines %s, because the focused element itself is hidden, borderless or only marked as active',
    (_part, styles, selector) => {
      expect(getDeclarationsOf(styles, selector)).toContain(TRANSPARENT_OUTLINE);
    },
  );

  it.each(clippedScrollRegions)(
    'draws the outline of the %s scroll region inside its box, because the edge around it is clipped or masked',
    (_tag, styles, selector) => {
      expect(getDeclarationsOf(styles, selector)).toContain(OUTLINE_INSIDE_THE_BOX);
    },
  );

  it('removes the fade mask of a focused table body, because the mask would cut its outline off', () => {
    expect(getDeclarationsOf(tableFocusOutlineStyles, ':host([scroll-body]) .scroll:focus-visible')).toContain(
      'mask-image: none',
    );
  });

  it('draws the outline of the active tile inside the tile, because max-lines clips the tile list', () => {
    expect(getDeclarationsOf(selectCommonStyles, '.tile-focused')).toContain(OUTLINE_INSIDE_THE_BOX);
  });

  it('forces the outline color of a color swatch, because the styles of the swatch group around it win otherwise', () => {
    expect(colorPickerSwatchStyles.cssText).toContain('outline-color: Highlight !important');
  });
});
