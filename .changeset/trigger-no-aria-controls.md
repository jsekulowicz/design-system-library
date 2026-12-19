---
'@jsekulowicz/ds-components': patch
---

`ds-popover-button` and `ds-menu-button` no longer set `aria-controls` on their trigger. The panel is inside the component's shadow DOM, so the id it pointed to could not be found from the trigger, and the attribute was invalid. `aria-expanded` still shows whether the panel is open.
