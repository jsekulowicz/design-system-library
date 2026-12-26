---
'@jsekulowicz/ds-components': patch
---

`ds-page-shell` now keeps its page content clear of the aside, by the same distance on every system.

- While an aside toggle button is shown, the inline padding around the page content is 24px. Before, the button could almost touch the content next to it, such as a breadcrumb. The block padding is 16px in that case, so a breadcrumb at the top is level with the button in wide windows too. Your own `--ds-page-shell-page-padding-inline` and `--ds-page-shell-page-padding-block` values still win.
- The main region reserves room for its scrollbar only at the end, not on both sides. Where scrollbars take up space, as on Linux and Windows, the content used to start about 10px further from the aside than on a Mac, and out of line with a `page-header`. To center content exactly on pages that do not scroll, set `scrollbar-gutter: stable both-edges` on the `main-scroller` part.
