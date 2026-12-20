---
'@jsekulowicz/ds-components': patch
---

A required `ds-checkbox-group` now blocks the submit again when its only checked checkbox is removed or disabled. Before, the group stayed valid and the form sent no checkbox entries. A disabled checkbox no longer fills a required group, because the form does not send its value.
