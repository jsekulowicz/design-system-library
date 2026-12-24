---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

Keyboard focus is now visible in forced colors mode (Windows high contrast) on every component. Most components showed focus only with a `box-shadow`, which browsers do not draw in that mode. They now also have a transparent outline, which the browser gives a visible color there. The normal light and dark look does not change.
