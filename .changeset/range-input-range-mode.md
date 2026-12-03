---
'@jsekulowicz/ds-components': minor
'@jsekulowicz/ds-react': minor
---

`ds-range-input` gains a `range` mode with two thumbs for a lower and an upper value. In that mode it takes `start` and `end`, sends `{ start, end }` in `ds-input` and `ds-change` (`RangeInputChangeDetail` is now `ValueChangeDetail<number> | RangeEndsDetail`), and lets the thumbs pass each other so they never lock on one value. Both modes gain `formatValue` (sets `aria-valuetext` and the shown value), `ticks`, `min-caption` and `max-caption`, and a press on the track moves the nearer thumb there. The track and its fill are now drawn by the component instead of the browser, and the track runs the full width of the field. `min`, `max`, `step`, `start` and `end` set as text properties, the way Vue sets static attributes on custom elements, are read as numbers. `show-value` moves into the label row so the track no longer resizes with the value, and the new parts are `field-header`, `track`, `fill`, `tick` and `captions`.
