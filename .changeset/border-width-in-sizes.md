---
'@jsekulowicz/ds-components': patch
---

The sizes of `ds-select`, `ds-searchable-select` and the `ds-table` header now follow `--ds-border-hairline` instead of assuming a 1px border. With thicker borders, a multiple select with one row of tiles is now as tall as a single select, and `--ds-table-header-height` still matches a header with a sort button.
