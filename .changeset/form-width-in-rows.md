---
'@jsekulowicz/ds-components': patch
---

`ds-form` in a flex row is now as wide as its content. Before, it shrank to nothing unless you set a width. A form with wide content can now also widen an automatic or `1fr` grid column. Use `minmax(0, 1fr)` to prevent that.
