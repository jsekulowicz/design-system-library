---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

After a failed submit in a plain `<form>`, `ds-text-field` and `ds-text-area` keep their inline error when the browser focuses them. Before, the focus hid the error at once. The error is checked again once the user types or leaves the field. When the user moves into the field on their own later, it still returns to a clean state.
