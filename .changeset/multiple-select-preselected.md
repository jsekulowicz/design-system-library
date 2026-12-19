---
'@jsekulowicz/ds-components': patch
---

A `ds-select` or `ds-searchable-select` with `multiple` now submits the values set in its `values` attribute. Before, it submitted nothing until the user changed the selection. When nothing is selected it submits nothing, and when the form resets it goes back to the values in its markup.
