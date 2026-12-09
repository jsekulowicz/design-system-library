import { describe, expect, it } from 'vitest';
import { getDeclarationsOf } from '../../shared/css-rules.test-helpers.js';
import { menuItemStyles } from './menu-item.styles.js';

describe('the menu item styles', () => {
  it('wrap a long item onto more lines rather than cut it off, since a cut-off action cannot be read on a narrow screen', () => {
    const primary = getDeclarationsOf(menuItemStyles, '.primary');
    expect(primary).toContain('overflow-wrap: break-word');
    expect(primary).not.toContain('nowrap');
    expect(primary).not.toContain('ellipsis');
  });

  it('let the item text shrink below its full width, so it can wrap inside a menu kept within the screen', () => {
    expect(getDeclarationsOf(menuItemStyles, '.content')).toContain('min-width: 0');
  });
});
