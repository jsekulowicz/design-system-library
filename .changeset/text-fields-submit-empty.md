---
'@jsekulowicz/ds-components': patch
---

An empty `ds-text-field` or `ds-text-area` now submits an empty string, as a native input does. Before, it left its name out of the form data.
