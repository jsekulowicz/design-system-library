---
'@jsekulowicz/ds-components': patch
---

When a `ds-checkbox-group` is enabled again, a checkbox that was disabled on its own stays disabled. Before, the group removed the `disabled` attribute from every checkbox.
