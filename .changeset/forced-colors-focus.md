---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

Keyboard focus is now visible in forced colors mode (Windows high contrast) on the components that showed it only with a `box-shadow`, such as links, navigation items, tabs, menus, form fields, tables and scroll regions. Browsers do not draw a `box-shadow` in that mode, so these components now also have a transparent outline, which the browser gives a visible color there. The normal light and dark look does not change.
