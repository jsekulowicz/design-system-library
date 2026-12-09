import { describe, expect, it } from 'vitest';
import { getDeclarationsOf } from './css-rules.test-helpers.js';
import { anchoredPopoverStyles } from './anchored-popover.styles.js';

describe('the anchored popover styles', () => {
  it('keep a panel that opens toward the end off the screen edge on that side', () => {
    expect(
      getDeclarationsOf(anchoredPopoverStyles, ":host([placement$='-start']) .panel[popover]:popover-open"),
    ).toContain('margin-inline-end: var(--ds-space-2)');
  });

  it('keep a panel that opens toward the start off the screen edge on that side', () => {
    expect(
      getDeclarationsOf(anchoredPopoverStyles, ":host([placement$='-end']) .panel[popover]:popover-open"),
    ).toContain('margin-inline-start: var(--ds-space-2)');
  });
});
