---
'@jsekulowicz/ds-components': patch
---

`ds-select` no longer sends a chosen value whose option is disabled, as a native select does, and it shows only the values it sends: no tile, label or clear button for a value whose option is disabled or removed. When `multiple` is turned off, `ds-select` and `ds-searchable-select` keep only their first value, as a native select does; when it is turned on, their one value becomes the first of many. Before, `ds-searchable-select` sent all its values as one comma-joined entry after `multiple` was turned off.
