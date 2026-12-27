# @jsekulowicz/ds-react

## 0.96.1

### Patch Changes

- @jsekulowicz/ds-components@0.96.1

## 0.96.0

### Patch Changes

- Updated dependencies [4401227]
- Updated dependencies [ceeb0ab]
- Updated dependencies [d1e762a]
- Updated dependencies [5afa655]
- Updated dependencies [15a223d]
- Updated dependencies [f15a865]
- Updated dependencies [d31ba3c]
- Updated dependencies [a5b85af]
- Updated dependencies [85821a9]
- Updated dependencies [b12c269]
- Updated dependencies [475d73a]
- Updated dependencies [d1470fc]
- Updated dependencies [0b71b0f]
- Updated dependencies [632254f]
- Updated dependencies [51d1384]
- Updated dependencies [7b29174]
- Updated dependencies [4b2b1f0]
- Updated dependencies [f9a6899]
- Updated dependencies [f542881]
- Updated dependencies [aaf2391]
- Updated dependencies [12da184]
- Updated dependencies [f15a865]
- Updated dependencies [c9fcbb4]
- Updated dependencies [4046d95]
- Updated dependencies [d4f3f8e]
- Updated dependencies [db2fe05]
- Updated dependencies [a7ebb8e]
- Updated dependencies [6a89644]
- Updated dependencies [be14668]
- Updated dependencies [de402a1]
- Updated dependencies [b43bd70]
- Updated dependencies [f5564e2]
- Updated dependencies [f5564e2]
- Updated dependencies [d510d79]
- Updated dependencies [04dd5de]
- Updated dependencies [f6a4dea]
- Updated dependencies [6f7a679]
- Updated dependencies [97d4142]
- Updated dependencies [ac664ff]
- Updated dependencies [2a12e24]
- Updated dependencies [51b16f0]
- Updated dependencies [cfa3f89]
- Updated dependencies [c700aa9]
- Updated dependencies [354a137]
- Updated dependencies [b21b2c0]
- Updated dependencies [f263cfa]
- Updated dependencies [89fed26]
- Updated dependencies [bc86448]
- Updated dependencies [4707571]
- Updated dependencies [51d1384]
- Updated dependencies [8085380]
- Updated dependencies [410a8a0]
  - @jsekulowicz/ds-components@0.96.0

## 0.95.1

### Patch Changes

- Updated dependencies [eab3f18]
- Updated dependencies [f9ee604]
- Updated dependencies [8e1e034]
- Updated dependencies [215dc6c]
- Updated dependencies [9298ad9]
- Updated dependencies [5e0bac0]
  - @jsekulowicz/ds-components@0.95.1

## 0.95.0

### Patch Changes

- Updated dependencies [baeb2fb]
- Updated dependencies [e2ccf15]
- Updated dependencies [e2ccf15]
- Updated dependencies [8444b77]
- Updated dependencies [a3e583b]
- Updated dependencies [a3e583b]
- Updated dependencies [423ed17]
  - @jsekulowicz/ds-components@0.95.0

## 0.94.0

### Patch Changes

- Updated dependencies [b937b43]
  - @jsekulowicz/ds-components@0.94.0

## 0.93.0

### Minor Changes

- 03f2d75: `ds-range-input` gains a `range` mode with two thumbs for a lower and an upper value. In that mode it takes `start` and `end`, sends `{ start, end }` in `ds-input` and `ds-change` (`RangeInputChangeDetail` is now `ValueChangeDetail<number> | RangeEndsDetail`), and lets the thumbs pass each other so they never lock on one value. Both modes gain `formatValue` (sets `aria-valuetext` and the shown value), `ticks`, `min-caption` and `max-caption`, and a press on the track moves the nearer thumb there. The track and its fill are now drawn by the component instead of the browser, and the track runs the full width of the field. `min`, `max`, `step`, `start` and `end` set as text properties, the way Vue sets static attributes on custom elements, are read as numbers. `show-value` moves into the label row so the track no longer resizes with the value, and the new parts are `field-header`, `track`, `fill`, `tick` and `captions`.

### Patch Changes

- Updated dependencies [61b5c46]
- Updated dependencies [8d7d28f]
- Updated dependencies [03f2d75]
- Updated dependencies [412c3e4]
  - @jsekulowicz/ds-components@0.93.0

## 0.92.2

### Patch Changes

- Updated dependencies [db4ab92]
  - @jsekulowicz/ds-components@0.92.2

## 0.92.1

### Patch Changes

- Updated dependencies [8c49be7]
  - @jsekulowicz/ds-components@0.92.1

## 0.92.0

### Patch Changes

- Updated dependencies [8387a78]
- Updated dependencies [1b512bf]
  - @jsekulowicz/ds-components@0.92.0

## 0.91.0

### Patch Changes

- Updated dependencies [6c6a1a6]
- Updated dependencies [05394d5]
- Updated dependencies [39e59cc]
- Updated dependencies [fe18bb5]
- Updated dependencies [092753a]
  - @jsekulowicz/ds-components@0.91.0

## 0.90.0

### Patch Changes

- Updated dependencies [5cad979]
- Updated dependencies [a437f23]
- Updated dependencies [4e4d370]
- Updated dependencies [df27374]
- Updated dependencies [8696417]
- Updated dependencies [a48574f]
  - @jsekulowicz/ds-components@0.90.0

## 0.89.0

### Patch Changes

- Updated dependencies [d516265]
- Updated dependencies [cceb428]
- Updated dependencies [853c3a5]
- Updated dependencies [342f7d5]
- Updated dependencies [342f7d5]
- Updated dependencies [4b1672b]
- Updated dependencies [c069953]
  - @jsekulowicz/ds-components@0.89.0

## 0.88.0

### Patch Changes

- Updated dependencies [a626f63]
  - @jsekulowicz/ds-components@0.88.0

## 0.87.0

### Patch Changes

- Updated dependencies [f7c7667]
  - @jsekulowicz/ds-components@0.87.0

## 0.86.3

### Patch Changes

- Updated dependencies [3e5afcb]
  - @jsekulowicz/ds-components@0.86.3

## 0.86.2

### Patch Changes

- Updated dependencies [c4a9ed7]
  - @jsekulowicz/ds-components@0.86.2

## 0.86.1

### Patch Changes

- Updated dependencies [55171ed]
  - @jsekulowicz/ds-components@0.86.1

## 0.86.0

### Minor Changes

- 64d5d3f: Rebuild `ds-progress-bar` around a label on the track. The label sits on the bar, centered by default (`label-align="start|center|end"`), in `--ds-font-size-body-lg` with tabular digits, next to a new `leading` slot for an icon. The track is dark with a light label in both themes, and the fill takes the hue of `--ds-progress-color` at a fixed lightness, so any color stays legible; the dark theme adds an outline around the whole bar. New tokens `--ds-color-progress-track`, `--ds-color-progress-label` and `--ds-color-progress-outline`. Breaking: the `bar` part and `--ds-progress-track-height` are gone, `--ds-progress-height` is now the track's minimum height, and the host no longer forces `width: 100%` - set `width: fit-content` to size the bar to its label.

### Patch Changes

- Updated dependencies [64d5d3f]
- Updated dependencies [d912238]
  - @jsekulowicz/ds-components@0.86.0

## 0.85.0

### Minor Changes

- 747cb76: Add `ds-carousel`: a single row of items that scrolls sideways on native scroll snap, with previous and next buttons that appear only when there is somewhere to go.

### Patch Changes

- Updated dependencies [747cb76]
- Updated dependencies [de2beb2]
  - @jsekulowicz/ds-components@0.85.0

## 0.84.1

### Patch Changes

- Updated dependencies [ce8385b]
  - @jsekulowicz/ds-components@0.84.1

## 0.84.0

### Minor Changes

- 546175a: Every event with a payload now publishes its detail type. Shared shapes (`ValueChangeDetail`, `ValuesChangeDetail`, `SelectionChangeDetail`, `CheckedChangeDetail`, `SearchDetail`, `OverflowClickDetail`, `ClickDetail`, `ActivateDetail`, `DialogCloseDetail`) come from the package root and the new `@jsekulowicz/ds-components/events` subpath; `StepListSelectDetail`, `ToastDismissDetail`, `FormSubmitDetail`, `NavGroupToggleDetail` and `PageShellAsideStateChangeDetail` come with their components. The React wrappers type their event props with them.

### Patch Changes

- Updated dependencies [1828915]
- Updated dependencies [546175a]
  - @jsekulowicz/ds-components@0.84.0

## 0.83.0

### Patch Changes

- Updated dependencies [9fb75c3]
- Updated dependencies [9fb75c3]
  - @jsekulowicz/ds-components@0.83.0

## 0.82.0

### Minor Changes

- 3e90421: Add `ds-step-list`, a numbered progress trail for stepped forms. Renders steps as done, current or upcoming, emits `ds-step-select` for any step the host has not disabled, and switches to a compact layout - the current step above a segmented rail - whenever its full row would not fit on one line, or at any width with `compact`. Labels never wrap in the full row.

### Patch Changes

- Updated dependencies [3e90421]
- Updated dependencies [5202c24]
  - @jsekulowicz/ds-components@0.82.0

## 0.81.0

### Patch Changes

- Updated dependencies [b1606a0]
- Updated dependencies [dc89269]
  - @jsekulowicz/ds-components@0.81.0

## 0.80.0

### Patch Changes

- Updated dependencies [caae31b]
- Updated dependencies [7deff06]
- Updated dependencies [e7a7bd4]
- Updated dependencies [7c45806]
  - @jsekulowicz/ds-components@0.80.0

## 0.79.0

### Patch Changes

- Updated dependencies [5a762e9]
- Updated dependencies [9a1017a]
  - @jsekulowicz/ds-components@0.79.0

## 0.78.0

### Patch Changes

- Updated dependencies [ea7b44c]
- Updated dependencies [2fd687a]
  - @jsekulowicz/ds-components@0.78.0

## 0.77.0

### Patch Changes

- Updated dependencies [0a5ad79]
- Updated dependencies [1337419]
  - @jsekulowicz/ds-components@0.77.0

## 0.76.0

### Patch Changes

- Updated dependencies [c14d6b0]
- Updated dependencies [9922e94]
- Updated dependencies [71f1b94]
  - @jsekulowicz/ds-components@0.76.0

## 0.75.0

### Patch Changes

- Updated dependencies [0723abf]
- Updated dependencies [0723abf]
- Updated dependencies [0723abf]
- Updated dependencies [6856341]
  - @jsekulowicz/ds-components@0.75.0

## 0.74.0

### Minor Changes

- 623dd18: Make the "+n" overflow tile reachable, and harmonize where it sits.

  `max-lines` clips a multi-select's tiles to a fixed number of rows and counts
  what is hidden in a "+n" tile. That tile was a bare `<span>`, and keyboard tile
  navigation deliberately stops at the visible tiles - so a selection scrolled
  out of view could not be seen or removed at all, by mouse or by keyboard. It is
  now a real button that fires `ds-overflow-click` (detail: `{ count }`), leaving
  the consumer to show the full selection however suits them. React consumers get
  it as `onDsOverflowClick`.

  Two fixes alongside it:

  - `ds-select` rendered the overflow tile before the tile list and
    `ds-searchable-select` after it. Both now render it after, so the trigger
    reads "tiles ... +3" either way.
  - Removing a tile emitted `ds-change` but never marked the host interacted or
    re-ran validation, unlike every other selection path. Emptying a required
    multi-select by removing its last tile therefore still looked valid.

### Patch Changes

- Updated dependencies [9092cf4]
- Updated dependencies [623dd18]
- Updated dependencies [bcafa93]
- Updated dependencies [e2c47fb]
  - @jsekulowicz/ds-components@0.74.0

## 0.73.0

### Patch Changes

- Updated dependencies [dd14304]
  - @jsekulowicz/ds-components@0.73.0

## 0.72.0

### Patch Changes

- Updated dependencies [c4fd9da]
- Updated dependencies [4224d65]
  - @jsekulowicz/ds-components@0.72.0

## 0.71.0

### Patch Changes

- Updated dependencies [ccff9b5]
- Updated dependencies [949466d]
  - @jsekulowicz/ds-components@0.71.0

## 0.70.0

### Patch Changes

- Updated dependencies [4a683d6]
- Updated dependencies [7c598fc]
- Updated dependencies [b4339d6]
  - @jsekulowicz/ds-components@0.70.0

## 0.69.1

### Patch Changes

- Updated dependencies [09d6bec]
  - @jsekulowicz/ds-components@0.69.1

## 0.69.0

### Patch Changes

- Updated dependencies [af8fe63]
- Updated dependencies [f30d17b]
- Updated dependencies [56665e9]
- Updated dependencies [315c7ec]
  - @jsekulowicz/ds-components@0.69.0

## 0.68.2

### Patch Changes

- Updated dependencies [8696dca]
  - @jsekulowicz/ds-components@0.68.2

## 0.68.1

### Patch Changes

- Updated dependencies [a74a94f]
  - @jsekulowicz/ds-components@0.68.1

## 0.68.0

### Patch Changes

- Updated dependencies [fa97593]
  - @jsekulowicz/ds-components@0.68.0

## 0.67.7

### Patch Changes

- db73b44: Remove invalid cross-shadow `aria-controls` references from page-shell navigation toggles while retaining their accessible labels and expanded state.
- Updated dependencies [db73b44]
  - @jsekulowicz/ds-components@0.67.7

## 0.67.6

### Patch Changes

- Updated dependencies [dc4ed74]
  - @jsekulowicz/ds-components@0.67.6

## 0.67.5

### Patch Changes

- Updated dependencies [999b95c]
  - @jsekulowicz/ds-components@0.67.5

## 0.67.4

### Patch Changes

- Updated dependencies [2a11e98]
  - @jsekulowicz/ds-components@0.67.4

## 0.67.3

### Patch Changes

- Updated dependencies [43555fd]
  - @jsekulowicz/ds-components@0.67.3

## 0.67.2

### Patch Changes

- Updated dependencies [f5e0d9b]
  - @jsekulowicz/ds-components@0.67.2

## 0.67.1

### Patch Changes

- Updated dependencies [d235875]
- Updated dependencies [d20d80d]
  - @jsekulowicz/ds-components@0.67.1

## 0.67.0

### Minor Changes

- 4dd80f2: Add `ds-share-bar`, a single stacked bar showing how one total splits across categories with a legend. Flex sizes the bar from the raw values, so a tiny share held at `--ds-share-bar-segment-min-width` steals space proportionally instead of overflowing the track. Categories keep the caller's order, and `max-segments` collapses an open-ended tail into one muted `Other` share rather than reusing a color already on the bar.

  Add `--ds-color-chart-7` and `--ds-color-chart-8`, and reorder the default chart ramp so adjacent series never share a hue family. `ds-pie-chart` and `ds-bar-chart` keep the same set of colors but assign them in a different order.

  Fix `ds-table` stacked mode, where several rules written for the flat table still applied: label/value rows now share a 40px minimum height, dividers appear inside every card (including the last), values line up regardless of the column's alignment, zebra striping no longer tints whole cards, and the pinned-column edge border no longer paints a second border down the first cell of each card.

  Fix slot presence detection for text-only content. A slot filled with a bare text node read as empty whenever the host was moved in the light DOM, which is how `ds-progress-bar` lost its label when a consumer re-rendered the wrappers around it.

### Patch Changes

- Updated dependencies [4dd80f2]
  - @jsekulowicz/ds-components@0.67.0

## 0.66.0

### Patch Changes

- Updated dependencies [1bbb277]
  - @jsekulowicz/ds-components@0.66.0

## 0.65.1

### Patch Changes

- Updated dependencies [2e2186a]
- Updated dependencies [dd1af19]
- Updated dependencies [2817f3c]
- Updated dependencies [7537161]
- Updated dependencies [6fff9f7]
- Updated dependencies [f0fa1b1]
- Updated dependencies [8cfd57e]
- Updated dependencies [240caf4]
- Updated dependencies [1c0be41]
- Updated dependencies [fa42eef]
- Updated dependencies [eb8f08e]
  - @jsekulowicz/ds-components@0.65.1

## 0.65.0

### Minor Changes

- ca1fd7b: Add a neutral popover button for rich interactive panels, share its anchored lifecycle with menu buttons, and keep both panels within small viewports.

### Patch Changes

- Updated dependencies [ca1fd7b]
  - @jsekulowicz/ds-components@0.65.0

## 0.64.0

### Minor Changes

- 7a477d2: Add a neutral popover button for rich interactive panels and share its anchored lifecycle with menu buttons.

### Patch Changes

- Updated dependencies [7a477d2]
  - @jsekulowicz/ds-components@0.64.0

## 0.63.0

### Patch Changes

- Updated dependencies [6e8dbd0]
  - @jsekulowicz/ds-components@0.63.0

## 0.62.0

### Patch Changes

- Updated dependencies [54cdec7]
  - @jsekulowicz/ds-components@0.62.0

## 0.61.0

### Patch Changes

- Updated dependencies [f569725]
  - @jsekulowicz/ds-components@0.61.0

## 0.60.0

### Patch Changes

- ecbbafe: Stop shipping stale build output, and drop two export paths that no longer resolve.

  `@jsekulowicz/ds-core` declared `./theme-controller` and `./responsive` in its export map, but
  neither source file exists any more — importing either would fail on any clean build. Both entries
  are removed.

  No package cleaned `dist/` before `tsc`, so the published tarballs carried artefacts from deleted
  modules: 23 files in `ds-components` (including the removed `molecules/field` and
  `organisms/navbar` components) and 2 in `ds-core`. Every package build now cleans first.

  `ds-react` no longer declares a `lit` dependency it never imported.

- Updated dependencies [4c34dc3]
- Updated dependencies [ecbbafe]
- Updated dependencies [9467ff9]
  - @jsekulowicz/ds-components@0.60.0

## 0.59.0

### Patch Changes

- Updated dependencies [439d8ab]
  - @jsekulowicz/ds-components@0.59.0

## 0.58.3

### Patch Changes

- Updated dependencies [f148ccd]
  - @jsekulowicz/ds-components@0.58.3

## 0.58.2

### Patch Changes

- Updated dependencies [176301d]
  - @jsekulowicz/ds-components@0.58.2

## 0.58.1

### Patch Changes

- Updated dependencies [60f56e4]
  - @jsekulowicz/ds-components@0.58.1

## 0.58.0

### Patch Changes

- Updated dependencies [915bc79]
- Updated dependencies [917d1b7]
  - @jsekulowicz/ds-components@0.58.0

## 0.57.0

### Patch Changes

- Updated dependencies [9fb3417]
  - @jsekulowicz/ds-components@0.57.0

## 0.56.0

### Patch Changes

- Updated dependencies [e8aafec]
- Updated dependencies [76478d3]
  - @jsekulowicz/ds-components@0.56.0

## 0.55.0

### Patch Changes

- Updated dependencies [3401aec]
  - @jsekulowicz/ds-components@0.55.0

## 0.54.3

### Patch Changes

- Updated dependencies [c17f71a]
  - @jsekulowicz/ds-components@0.54.3

## 0.54.2

### Patch Changes

- Updated dependencies [4908a55]
  - @jsekulowicz/ds-components@0.54.2

## 0.54.1

### Patch Changes

- Updated dependencies [1684749]
  - @jsekulowicz/ds-components@0.54.1

## 0.54.0

### Patch Changes

- Updated dependencies [4867e13]
- Updated dependencies [31ed504]
- Updated dependencies [fe835a6]
  - @jsekulowicz/ds-components@0.54.0

## 0.53.0

### Patch Changes

- Updated dependencies [63c8ac1]
- Updated dependencies [bdac906]
- Updated dependencies [9b77168]
  - @jsekulowicz/ds-components@0.53.0

## 0.52.0

### Patch Changes

- Updated dependencies [379f267]
  - @jsekulowicz/ds-components@0.52.0

## 0.51.0

### Patch Changes

- Updated dependencies [5bef858]
  - @jsekulowicz/ds-components@0.51.0

## 0.50.1

### Patch Changes

- Updated dependencies [8033422]
  - @jsekulowicz/ds-components@0.50.1

## 0.50.0

### Minor Changes

- 4f324eb: Add `ds-pie-chart` (pie and donut) and move all charts to a shared accessibility pattern.

  `ds-pie-chart` renders part-to-whole data with focusable slices, tooltips, an optional donut centre (`center` slot), long-tail grouping via `max-slices` / `other-threshold`, and `ds-slice-focus` / `ds-slice-select` events.

  `ds-bar-chart` and `ds-heatmap-calendar` no longer use `role="application"` + `aria-activedescendant`. Each data point is now a real focusable element (`role="graphics-symbol"`, roving tabindex) inside an SVG exposed as a `graphics-document`, and the visually-hidden data table sits outside the graphic so browse mode can navigate it with real table semantics. No public API changes, but the rendered DOM and ARIA structure changed — consumers asserting on chart internals may need to update. Keyboard behaviour is unchanged apart from `Tab` now landing on a data point.

### Patch Changes

- Updated dependencies [18eb75a]
- Updated dependencies [4f324eb]
  - @jsekulowicz/ds-components@0.50.0

## 0.49.0

### Patch Changes

- Updated dependencies [9368546]
  - @jsekulowicz/ds-components@0.49.0

## 0.48.3

### Patch Changes

- Updated dependencies [b497ca8]
  - @jsekulowicz/ds-components@0.48.3

## 0.48.2

### Patch Changes

- Updated dependencies [e6894a5]
  - @jsekulowicz/ds-components@0.48.2

## 0.48.1

### Patch Changes

- Updated dependencies [32a451b]
  - @jsekulowicz/ds-components@0.48.1

## 0.48.0

### Minor Changes

- ec038d6: Add `ds-stat-tile` with flexible sizing, optional label and hint content, and value loading. Add skeleton loading states to `ds-bar-chart` and `ds-heatmap-calendar`.

### Patch Changes

- Updated dependencies [ec038d6]
  - @jsekulowicz/ds-components@0.48.0

## 0.47.2

### Patch Changes

- Updated dependencies [195e22b]
  - @jsekulowicz/ds-components@0.47.2

## 0.47.1

### Patch Changes

- Updated dependencies [6d6f007]
  - @jsekulowicz/ds-components@0.47.1

## 0.47.0

### Minor Changes

- 2351d06: Add a scrollable page template with an optional non-scrolling header and automatic PageShell integration.

### Patch Changes

- Updated dependencies [2351d06]
  - @jsekulowicz/ds-components@0.47.0

## 0.46.0

### Patch Changes

- Updated dependencies [f360b77]
  - @jsekulowicz/ds-components@0.46.0

## 0.45.1

### Patch Changes

- Updated dependencies [5a27ef9]
  - @jsekulowicz/ds-components@0.45.1

## 0.45.0

### Patch Changes

- Updated dependencies [13b7d0e]
  - @jsekulowicz/ds-components@0.45.0

## 0.44.0

### Patch Changes

- Updated dependencies [678533e]
- Updated dependencies [4ccd140]
  - @jsekulowicz/ds-components@0.44.0

## 0.43.0

### Patch Changes

- Updated dependencies [a5be4b2]
- Updated dependencies [bfd8856]
  - @jsekulowicz/ds-components@0.43.0

## 0.42.0

### Patch Changes

- Updated dependencies [f0944bd]
- Updated dependencies [5cdc68b]
  - @jsekulowicz/ds-components@0.42.0

## 0.41.0

### Patch Changes

- Updated dependencies [32193e8]
  - @jsekulowicz/ds-components@0.41.0

## 0.40.0

### Patch Changes

- Updated dependencies [6e65809]
- Updated dependencies [feae3df]
  - @jsekulowicz/ds-components@0.40.0

## 0.39.0

### Patch Changes

- Updated dependencies [b5aafc7]
  - @jsekulowicz/ds-components@0.39.0

## 0.38.0

### Patch Changes

- Updated dependencies [dae5752]
  - @jsekulowicz/ds-components@0.38.0

## 0.37.0

### Patch Changes

- Updated dependencies [d6d8d57]
- Updated dependencies [e09d7a0]
  - @jsekulowicz/ds-components@0.37.0

## 0.36.2

### Patch Changes

- Updated dependencies [90c90ff]
  - @jsekulowicz/ds-components@0.36.2

## 0.36.1

### Patch Changes

- Updated dependencies [7be1721]
  - @jsekulowicz/ds-components@0.36.1

## 0.36.0

### Patch Changes

- Updated dependencies [c5940b0]
  - @jsekulowicz/ds-components@0.36.0

## 0.35.0

### Patch Changes

- Updated dependencies [4d2ffe0]
  - @jsekulowicz/ds-components@0.35.0

## 0.34.0

### Patch Changes

- Updated dependencies [b9af766]
  - @jsekulowicz/ds-components@0.34.0

## 0.33.0

### Patch Changes

- Updated dependencies [79e3959]
  - @jsekulowicz/ds-components@0.33.0

## 0.32.0

### Patch Changes

- Updated dependencies [e9addf3]
- Updated dependencies [e9addf3]
  - @jsekulowicz/ds-components@0.32.0

## 0.31.0

### Patch Changes

- Updated dependencies [b47cf5f]
  - @jsekulowicz/ds-components@0.31.0

## 0.30.0

### Patch Changes

- Updated dependencies [a1ff5f7]
  - @jsekulowicz/ds-components@0.30.0

## 0.29.0

### Patch Changes

- Updated dependencies [74a4eff]
  - @jsekulowicz/ds-components@0.29.0

## 0.28.0

### Patch Changes

- Updated dependencies [cfafcce]
  - @jsekulowicz/ds-components@0.28.0

## 0.27.0

### Patch Changes

- Updated dependencies [c3e2918]
- Updated dependencies [1a6f1c0]
  - @jsekulowicz/ds-components@0.27.0

## 0.26.0

### Patch Changes

- Updated dependencies [5f22d3f]
  - @jsekulowicz/ds-components@0.26.0

## 0.25.0

### Patch Changes

- Updated dependencies [a78aeb3]
- Updated dependencies [d37e755]
  - @jsekulowicz/ds-components@0.25.0

## 0.24.0

### Patch Changes

- Updated dependencies [3a2fa00]
  - @jsekulowicz/ds-components@0.24.0

## 0.23.1

### Patch Changes

- Updated dependencies [270fe6a]
- Updated dependencies [fe44fc7]
  - @jsekulowicz/ds-components@0.23.1

## 0.23.0

### Patch Changes

- Updated dependencies [89fbba2]
  - @jsekulowicz/ds-components@0.23.0

## 0.22.0

### Patch Changes

- Updated dependencies [b0fdd8d]
  - @jsekulowicz/ds-components@0.22.0

## 0.21.0

### Patch Changes

- Updated dependencies [1a0aa68]
  - @jsekulowicz/ds-components@0.21.0

## 0.20.0

### Patch Changes

- Updated dependencies [78ba1e1]
  - @jsekulowicz/ds-components@0.20.0

## 0.19.1

### Patch Changes

- Updated dependencies [117af3a]
  - @jsekulowicz/ds-components@0.19.1

## 0.19.0

### Minor Changes

- 0ee579a: Add opt-in desktop start and end aside controls to `ds-page-shell`, including compact and hidden
  states, mirrored border-aligned buttons, smooth collapse and expand animations, scroll fades, and
  the `ds-aside-state-change` event with its React wrapper callback.

  Prevent clickable `ds-table` rows from activating after users drag or select cell text.

### Patch Changes

- Updated dependencies [0ee579a]
  - @jsekulowicz/ds-components@0.19.0

## 0.18.2

### Patch Changes

- Updated dependencies [73112b5]
  - @jsekulowicz/ds-components@0.18.2

## 0.18.1

### Patch Changes

- Updated dependencies [15fb39c]
  - @jsekulowicz/ds-components@0.18.1

## 0.18.0

### Patch Changes

- Updated dependencies [d3ca1fd]
- Updated dependencies [63c0ebd]
  - @jsekulowicz/ds-components@0.18.0

## 0.16.2

### Patch Changes

- Updated dependencies [5fcde03]
- Updated dependencies [3a29037]
- Updated dependencies [3dd1dda]
- Updated dependencies [7bb55e3]
  - @jsekulowicz/ds-components@0.16.2

## 0.16.1

### Patch Changes

- Updated dependencies [cf6d02a]
  - @jsekulowicz/ds-components@0.16.1

## 0.16.0

### Patch Changes

- Updated dependencies [fd04da6]
- Updated dependencies [fd04da6]
  - @jsekulowicz/ds-components@0.16.0

## 0.15.0

### Minor Changes

- 922ac10: Add React wrappers for `ds-drawer`, `ds-progress-bar`, and `ds-segmented-control`,
  keeping the React package in sync with the component library.

## 0.14.0

### Patch Changes

- Updated dependencies [7aff821]
  - @jsekulowicz/ds-components@0.14.0

## 0.13.3

### Patch Changes

- Updated dependencies [0829ac5]
- Updated dependencies [5b3ae65]
  - @jsekulowicz/ds-components@0.13.3

## 0.13.2

### Patch Changes

- Updated dependencies [db10aec]
  - @jsekulowicz/ds-components@0.13.2

## 0.13.1

### Patch Changes

- Updated dependencies [92ed746]
  - @jsekulowicz/ds-components@0.13.1

## 0.13.0

### Patch Changes

- Updated dependencies [b40e335]
  - @jsekulowicz/ds-components@0.13.0

## 0.12.0

### Patch Changes

- Updated dependencies [e3f3ff1]
  - @jsekulowicz/ds-components@0.12.0

## 0.11.3

### Patch Changes

- Updated dependencies [9d2d6b4]
  - @jsekulowicz/ds-components@0.11.3

## 0.11.2

### Patch Changes

- Updated dependencies [67b6139]
- Updated dependencies [87d2316]
  - @jsekulowicz/ds-components@0.11.2

## 0.11.1

### Patch Changes

- Updated dependencies [7514ee2]
  - @jsekulowicz/ds-components@0.11.1

## 0.11.0

### Patch Changes

- Updated dependencies [6919eae]
- Updated dependencies [3040b76]
  - @jsekulowicz/ds-components@0.11.0

## 0.10.0

### Patch Changes

- Updated dependencies [8e3d42b]
- Updated dependencies [6053562]
- Updated dependencies [ae94a65]
- Updated dependencies [fa21a3b]
- Updated dependencies [08eea74]
- Updated dependencies [ef79e77]
- Updated dependencies [0fcebad]
- Updated dependencies [c3f9db5]
- Updated dependencies [ff76ccc]
- Updated dependencies [c9c7c44]
  - @jsekulowicz/ds-components@0.10.0

## 0.9.13

### Patch Changes

- Updated dependencies [3cda329]
  - @jsekulowicz/ds-components@0.9.13

## 0.9.12

### Patch Changes

- Updated dependencies [ff033eb]
- Updated dependencies [05278e7]
  - @jsekulowicz/ds-components@0.9.12

## 0.9.11

### Patch Changes

- Updated dependencies [a08e779]
  - @jsekulowicz/ds-components@0.9.11

## 0.9.10

### Patch Changes

- Updated dependencies [89ba94e]
- Updated dependencies [3537373]
  - @jsekulowicz/ds-components@0.9.10

## 0.9.9

### Patch Changes

- Updated dependencies [a317876]
- Updated dependencies [81e2db9]
  - @jsekulowicz/ds-components@0.9.9

## 0.9.8

### Patch Changes

- Updated dependencies [08486eb]
  - @jsekulowicz/ds-components@0.9.8

## 0.9.7

### Patch Changes

- Updated dependencies [d72c7ef]
  - @jsekulowicz/ds-components@0.9.7

## 0.9.6

### Patch Changes

- Updated dependencies [2349175]
  - @jsekulowicz/ds-components@0.9.6

## 0.9.5

### Patch Changes

- Updated dependencies [29debdf]
  - @jsekulowicz/ds-components@0.9.5

## 0.9.4

### Patch Changes

- Updated dependencies [4d01634]
  - @jsekulowicz/ds-components@0.9.4

## 0.9.3

### Patch Changes

- Updated dependencies [84314fc]
- Updated dependencies [1dcaf00]
  - @jsekulowicz/ds-components@0.9.3

## 0.9.2

### Patch Changes

- Updated dependencies [baf76ce]
  - @jsekulowicz/ds-components@0.9.2

## 0.9.1

### Patch Changes

- Updated dependencies [9b0edc7]
  - @jsekulowicz/ds-components@0.9.1

## 0.9.0

### Patch Changes

- Updated dependencies [a4d7075]
  - @jsekulowicz/ds-components@0.9.0

## 0.8.0

### Patch Changes

- Updated dependencies [acde301]
  - @jsekulowicz/ds-components@0.8.0

## 0.7.2

### Patch Changes

- Updated dependencies [8626736]
  - @jsekulowicz/ds-components@0.7.2

## 0.7.1

### Patch Changes

- Updated dependencies [4c544df]
  - @jsekulowicz/ds-components@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [d29c384]
  - @jsekulowicz/ds-components@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [f71cbfb]
  - @jsekulowicz/ds-components@0.6.1

## 0.6.0

### Minor Changes

- 529dda9: Replace the former Navbar component with TopBar and align the surrounding page chrome.
  - `ds-navbar` has been removed in favor of `ds-top-bar`. The new TopBar is a simpler application chrome component with `brand` and `actions` slots only; primary navigation should live in `ds-sidenav` or other navigation components.
  - Component package imports move from `@jsekulowicz/ds-components/navbar` to `@jsekulowicz/ds-components/top-bar`.
  - React wrapper consumers should replace `Navbar` with `TopBar`.
  - `ds-page-shell` now composes `ds-top-bar` in its header, preserves the footer slot without an extra shell wrapper, and keeps main/footer/header alignment consistent.
  - `ds-footer` and `ds-top-bar` now use fixed chrome heights with symmetric inline padding.
  - Breadcrumb item focus rings have a little more horizontal breathing room.

### Patch Changes

- Updated dependencies [529dda9]
  - @jsekulowicz/ds-components@0.6.0

## 0.5.4

### Patch Changes

- Updated dependencies [c2d60d1]
  - @jsekulowicz/ds-components@0.5.4

## 0.5.3

### Patch Changes

- Updated dependencies [f5ff508]
  - @jsekulowicz/ds-components@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies [fdb812e]
  - @jsekulowicz/ds-components@0.5.2

## 0.5.1

### Patch Changes

- Updated dependencies [de6c4d6]
  - @jsekulowicz/ds-components@0.5.1

## 0.5.0

### Minor Changes

- e7b6442: Two layout improvements to `ds-page-shell` raised from a consumer integration:
  - **The desktop aside now sits flush with its column edge.** The aside previously used `scrollbar-gutter: stable`, permanently reserving ~14 px on the inline-end side for a potential scrollbar. Stacked with `<main>`'s padding, that produced a noticeably asymmetric horizontal gap between aside content and main content that consumers couldn't account for in their own layout. The base aside selector drops the reservation so `<main>` solely owns the gap; the scrollbar appears on demand when the aside genuinely overflows. The mobile drawer keeps `scrollbar-gutter: auto` as before.
  - **New `aside-end` slot.** Mirrors the existing `aside` (inline-start) for inline-end side regions — table-of-contents columns, contextual help panels, etc. Driven by a new `end-label` attribute (defaults to `Secondary navigation`) applied as `aria-label` on the secondary `<aside>`. The grid template adapts to which sides are populated (`auto 1fr auto` / `1fr auto` / `auto 1fr` / `1fr`). Mobile layout hides the inline-end region in v1; consumers can re-surface it via `::part(aside-end)`. The primary aside now also receives `aria-label` from `menu-label` for a11y parity.

### Patch Changes

- 96eeb67: **`ds-page-shell` — symmetric scrollbar gutter on `<main>`.** When `<main>`'s content exceeds the viewport, `overflow: auto` brings in a vertical scrollbar that consumed ~14 px on the inline-end side only, leaving the inline-start padding intact. Visually the content sat off-centre — smaller left margin than right. Adds `scrollbar-gutter: stable both-edges` to `<main>` so a gutter is reserved on both inline sides regardless of whether the scrollbar is currently visible; horizontal content position stays consistent and both visual margins match.

  Below the desktop breakpoint, `<main>` now uses compact responsive padding: `var(--ds-space-4) var(--ds-space-2)`. This keeps 20 px padding on desktop, while mobile and tablet layouts use 16 px vertical and 8 px horizontal padding without changing the symmetric scrollbar gutter behavior.

  Page chrome padding is now aligned across `ds-page-shell`, `ds-footer`, and `ds-navbar`: header and footer regions use 20 px horizontal padding on desktop and 16 px below the desktop breakpoint.

  `ds-icon` now supports `xl` (20 px) and `2xl` (24 px) sizes, and the PageShell/Navbar menu toggles use `xl` for clearer 20 px menu icons. The labeled icon role binding now uses `ifDefined` so Lit's type checker no longer reports an incompatible `role` binding.

- Updated dependencies [e7b6442]
- Updated dependencies [96eeb67]
  - @jsekulowicz/ds-components@0.5.0

## 0.4.1

### Patch Changes

- ba32207: Two bug fixes raised from a consumer integration:
  - **`FormControlMixin` (ds-core):** form-associated DS controls (`ds-text-field`, `ds-select`, `ds-checkbox`, `ds-radio`, …) now submit the surrounding form when **Enter** is pressed inside the field, matching native input behaviour. The host listens for `keydown` and calls `internals.form.requestSubmit()` (falling back to `closest('form')` for environments without full `ElementInternals` form association). Bare Enter only — modifier keys, IME composition, disabled state, and `textarea`-typed controls are skipped.
  - **`ds-page-shell`:** `<main>` now declares `min-width: 0` and `overflow: auto`. Without `min-width: 0`, a CSS grid item's intrinsic minimum is `auto`, so a wide descendant (long unwrapped string, wide table, `flex-wrap: nowrap` row) would push the `1fr` content track past the viewport and cause the whole page to scroll horizontally. `overflow: auto` keeps any truly oversized content scrollable inside `<main>` (rather than clipping it or letting it escape into the page chrome).

- Updated dependencies [ba32207]
  - @jsekulowicz/ds-components@0.4.1

## 0.4.0

### Minor Changes

- 1dcf3a2: Update component visuals, responsive behavior, and release tooling.
  - Added `ds-button square` for icon-sized square buttons.
  - Changed the display font token from Fraunces to Source Serif 4.
  - Refined form and card action alignment across mobile, tablet, and desktop layouts.
  - Improved `ds-page-shell` footer handling so empty footers do not render and slotted footer content is tracked dynamically.
  - Shared common select/dropdown styles between `ds-select` and `ds-searchable-select`.
  - Added Playwright visual regression coverage and CI support for visual snapshot updates.
  - Improved Storybook docs previews, including viewport-sized examples and live light/dark theme sync inside story iframes.
  - Added lint coverage for Storybook files and unused imports.

### Patch Changes

- Updated dependencies [1dcf3a2]
  - @jsekulowicz/ds-components@0.4.0

## 0.3.1

### Patch Changes

- 25209ac: ### `ds-page-shell`: brand and main content now share the same x coordinate

  The 0.3.0 content cap left a 20 px gap between the brand text in the header and the first column of main content — header chrome had its horizontal padding on the `<header>` outer element, while main's padding was inside the centred column.

  The horizontal padding now lives on `.shell-inner` instead of `<header>`/`<footer>`, so brand, main content, and footer content all start at the same x at any viewport width. Header and footer chrome (border, sticky backdrop) still extend to the viewport edges.

- Updated dependencies [25209ac]
  - @jsekulowicz/ds-components@0.3.1

## 0.3.0

### Minor Changes

- 651ccb8: ### `ds-page-shell` caps and centres its content column on wide viewports

  The shell now keeps a single centred column for header inner content, the aside + main row, and footer inner content. On viewports above the cap (default `90rem` / 1440 px), brand, sidenav, and main all line up vertically; below the cap, layout is unchanged.
  - **New CSS custom property: `--ds-page-shell-max-width`.** Defaults to `90rem`. Consumers override per-app, e.g. `ds-page-shell { --ds-page-shell-max-width: 96rem; }` for a wider dashboard or `64rem` for a marketing-narrow look.
  - **Header and footer chrome stay full-bleed.** The sticky header's border + backdrop blur and the footer's border still extend to the viewport edges — only the content inside each is centred. That preserves the "application chrome" feel without sprawl.
  - **Aside + main share the cap.** When a sidenav is present, sidenav width + main width together equal the cap (sidenav at its natural width, main flexes to fill the rest). When the aside slot is empty, main alone fills the centred column.
  - **Mobile drawer behaviour is unchanged.** Below 768 px the aside still becomes an absolute drawer over main with backdrop and Escape-to-close.

  ### Internal restructure

  The shadow DOM gained two intermediate wrappers: `.shell-inner` inside `<header>` and `<footer>`, and a `.shell-body` (exposed as `part="body"`) wrapping aside + main. Direct selectors like `aside`, `main`, `.menu-toggle`, `.mobile-backdrop` are unchanged, so most consumer styles continue to work. If you were targeting the host's grid template directly with custom CSS, expect to update — the host now uses flex column with grid only inside `.shell-body`.

### Patch Changes

- Updated dependencies [651ccb8]
  - @jsekulowicz/ds-components@0.3.0

## 0.2.0

### Minor Changes

- 69f9cb6: ### New atoms
  - **`ds-divider`** — hairline separator with built-in vertical breathing room (--ds-space-3 top + bottom by default; vertical orientation does the equivalent on the inline axis). Renders `role="separator"` for assistive tech. New mdx + stories under Atoms/Divider.
  - **`ds-list` + `ds-list-item`** — vertical stack with `bordered` (default) or `plain` variants. Items expose leading / default / trailing slots; leading and trailing wrappers auto-hide when their slot is empty. The bordered variant doesn't clip overflow, so popovers anchored inside a row escape the list correctly.

  ### New icons (Heroicons v2)

  `eye`, `eye-slash`, `plus`, `moon`, `sun`. Available as `@jsekulowicz/ds-components/icon/<name>` side-effect imports.

  ### `ds-page-shell`
  - **Auto-detects empty `aside` slot.** When nothing is slotted in, the host reflects `aside-empty`, collapses to a single-column grid, and skips rendering the hamburger toggle, drawer, and aside region. Replaces the need for a `no-aside` prop — single-section apps work out of the box.
  - **Auto-detects empty `footer` slot.** Reflects `footer-empty` for downstream styling hooks.
  - **Footer wrapper is now bare** — no padding, no border-top. Slotted content (e.g. `ds-footer`) provides its own. Removes the duplicate divider visible in the SettingsPage example.
  - **Header padding** is now `--ds-space-2 / --ds-space-5` (8 px / 20 px); `align-items: center`. The horizontal padding matches main content padding so brand and header actions align with the start/end of the page.

  ### `ds-card`
  - Header (eyebrow + title) and footer regions auto-hide when their slots are empty — no more empty header strip on a body-only card.

  ### `ds-button`
  - Horizontal padding consolidated to `0 var(--ds-space-2)` across `sm` / `md` / `lg` (was `0 var(--ds-space-4)` and `0 var(--ds-space-5)`). Buttons now sit closer to their adjacent text and stay compact in toolbars.

  ### `ds-tooltip`
  - New `full-width` reflective attribute. When set, the host and the inner anchor stretch to fill their parent, so a tooltipped full-width button stays full-width instead of collapsing to inline-flex.

  ### `ds-breadcrumb-item` and `ds-badge`
  - Drop their horizontal cell padding. The trail's first item and badges now align flush with whatever sits below them (page title, content). Badges keep their internal 2 px / `--ds-space-2` padding for the chip shape.

  ### `ds-table-pagination`
  - Explicit `column-gap: --ds-space-4` / `row-gap: --ds-space-3`. Summary + nav stay on a single row at any reasonable width and only break onto two lines on truly narrow screens, with proper vertical breathing room when they do.

  ### `ds-footer`
  - Horizontal padding aligns with `ds-page-shell` header at `--ds-space-5` (was `--ds-space-6`) so when both pass through the page shell, the start and end edges line up exactly.

  ### Typography docs
  - Recommend `xl` (22 px) for page-level `h1`; `2xl`–`3xl` reserved for editorial moments.

### Patch Changes

- Updated dependencies [69f9cb6]
  - @jsekulowicz/ds-components@0.2.0
