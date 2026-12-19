import { describe, expect, it } from 'vitest';
import { getDeclarationsOf } from '../../shared/css-rules.test-helpers.js';
import { rangeInputStyles } from './range-input.styles.js';

const THUMB_PSEUDO_ELEMENTS = ['::-webkit-slider-thumb', '::-moz-range-thumb'];

describe('the range input styles', () => {
  it('show a pointer over the track, since a press there moves the nearer thumb', () => {
    expect(getDeclarationsOf(rangeInputStyles, '.wrap')).toContain('cursor: pointer');
  });

  it.each(THUMB_PSEUDO_ELEMENTS)(
    'show a grab cursor over a %s, since the browser default arrow hides that a thumb can be dragged',
    (pseudo) => {
      expect(getDeclarationsOf(rangeInputStyles, `.thumb${pseudo}`)).toContain('cursor: grab');
    },
  );

  it.each(THUMB_PSEUDO_ELEMENTS)('show a grabbing cursor over a pressed %s', (pseudo) => {
    expect(getDeclarationsOf(rangeInputStyles, `.thumb:active${pseudo}`)).toContain('cursor: grabbing');
  });

  it.each(THUMB_PSEUDO_ELEMENTS)('show not-allowed over a disabled %s, as over the rest of the track', (pseudo) => {
    expect(getDeclarationsOf(rangeInputStyles, `:host(:is([disabled], :disabled)) .thumb${pseudo}`)).toContain(
      'cursor: not-allowed',
    );
  });
});
