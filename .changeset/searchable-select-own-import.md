---
'@jsekulowicz/ds-components': patch
---

Importing `@jsekulowicz/ds-components/searchable-select/define` no longer loads and registers `ds-select`. Both selects now share a smaller module that registers only `ds-select-option`, which cuts about 10 kB of minified code from the searchable select import.
