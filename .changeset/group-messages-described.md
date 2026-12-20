---
'@jsekulowicz/ds-components': patch
---

The message below a `ds-fieldset`, `ds-checkbox-group` or `ds-radio-group` now describes its fieldset through `aria-describedby`, so a screen reader reads it when focus enters the group. Inside a required `ds-checkbox-group`, the checkboxes are announced as required only while no checkbox is checked.
