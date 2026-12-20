---
'@jsekulowicz/ds-components': patch
---

When the clear button empties a `ds-select` or `ds-searchable-select` with `multiple`, the form data is already empty when `ds-change` fires. Before, `ds-searchable-select` sent one empty entry until it rendered again.
