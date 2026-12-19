---
'@jsekulowicz/ds-components': patch
---

`ds-nav-group` is now a list item, like `ds-nav-item`, so a `ds-sidenav` with groups exposes a valid list. The `footer` region of `ds-sidenav` is exposed as a list when it holds only `ds-nav-item` and `ds-nav-group` children. Place a standalone `ds-nav-group` in an element with `role="list"`.
