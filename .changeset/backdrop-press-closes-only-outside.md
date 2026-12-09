---
'@jsekulowicz/ds-components': patch
---

`ds-dialog`, `ds-drawer`, the `ds-select` and `ds-searchable-select` lists, `ds-menu-button`, `ds-popover-button` and the `ds-color-picker` popover close on a press outside only when the press both starts and ends outside. Dragging a slider thumb or selecting text past their edge no longer closes them. A keyboard click outside still closes them.
