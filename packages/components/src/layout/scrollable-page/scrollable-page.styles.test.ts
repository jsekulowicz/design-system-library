import { describe, expect, it } from 'vitest';
import { getDeclarationsOf } from '../../shared/css-rules.test-helpers.js';
import { scrollablePageStyles } from './scrollable-page.styles.js';

describe('the scrollable page styles', () => {
  it('draw the scroller focus ring inside its edges, where a clipping parent cannot cut it off', () => {
    expect(getDeclarationsOf(scrollablePageStyles, '.scroller:focus-visible')).toContain(
      'box-shadow: inset var(--ds-shadow-focus)',
    );
  });
});
