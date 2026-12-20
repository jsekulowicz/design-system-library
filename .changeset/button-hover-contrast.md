---
'@jsekulowicz/ds-components': patch
---

The hover and pressed backgrounds of a primary `ds-button` now move away from its text color instead of toward it, so the contrast grows. Before, the default primary button dropped from 4.56:1 at rest to 3.94:1 on hover and 3.42:1 when pressed, below the 4.5:1 that WCAG asks for. This also applies to custom `--ds-button-bg` and `--ds-button-fg` palettes.
