---
'@jsekulowicz/ds-components': patch
---

A `ds-checkbox-group` without a `value` now takes its starting value from the checkboxes with a `checked` attribute. Before, the group unchecked those checkboxes on its first render. When the form resets, they are checked again.
