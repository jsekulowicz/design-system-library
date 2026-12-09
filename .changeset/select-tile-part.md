---
'@jsekulowicz/ds-components': minor
---

`ds-select` and `ds-searchable-select` expose each selected tile as the `tile` part, so a page can make its tiles match options that render with their own look.

In a `multiple` `ds-searchable-select`, the space for the clear button and the chevron is now kept only on the search line, so the tiles under it use the full width of the field. A `multiple` select with `min-lines` of 2 or more now pads the top and bottom of its field by 8px (`--ds-space-2`).
