---
'@jsekulowicz/ds-components': patch
---

`ds-text-field` now submits the value its native input shows. A `type="number"` field whose value is not a number submits an empty value, and a `type="email"` field submits its address without the spaces around it. Before, both submitted the value as it was set.
