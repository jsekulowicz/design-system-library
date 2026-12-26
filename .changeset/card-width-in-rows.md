---
'@jsekulowicz/ds-components': patch
---

A vertical `ds-card` in a flex row is now as wide as its content. Before, it shrank to almost nothing unless you set a width, and its content stuck out. A card with wide content, such as a table, can now also widen an automatic or `1fr` grid column. Use `minmax(0, 1fr)` to prevent that. Horizontal cards work as before.
