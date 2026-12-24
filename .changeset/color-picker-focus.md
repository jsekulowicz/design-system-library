---
'@jsekulowicz/ds-components': patch
---

The swatches and the custom color input of `ds-color-picker` now show keyboard focus with the system highlight color in forced colors mode (Windows high contrast). Browsers do not replace the colors of these two, so their transparent outline stayed invisible.
