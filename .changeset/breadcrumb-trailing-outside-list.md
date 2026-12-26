---
'@jsekulowicz/ds-components': patch
---

The `trailing` slot of `ds-breadcrumb` now sits after the list instead of inside it, so the list holds only list items. The trailing controls now always share a line with the current item. Before, they could wrap onto a line of their own. The `list` part no longer has a box of its own, so set spacing between the items on the `nav` part.
