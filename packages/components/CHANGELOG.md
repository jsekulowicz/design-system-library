# @jsekulowicz/ds-components

## 0.96.1

### Patch Changes

- Updated dependencies [2bc2748]
  - @jsekulowicz/ds-tokens@0.96.1

## 0.96.0

### Minor Changes

- f542881: Breaking: place `ds-form` inside a native `<form>`. Before, `ds-form` rendered its own `<form>` in its shadow root and copied the browser's form behavior by hand:

  ```html
  <ds-form title="Account" action="/save" method="post">...</ds-form>
  ```

  Now the `<form>` goes around it, and its `action`, `method` and `novalidate` move to the `<form>`:

  ```html
  <form action="/save" method="post">
    <ds-form title="Account">...</ds-form>
  </form>
  ```

  The browser now validates, resets and submits the fields itself, so a form with `ds-form` behaves like a native form: reset also restores native inputs, Enter in a text field submits, `novalidate` shows no errors, disabled controls and disabled options are left out, and a custom control can submit entries under its own keys. `ds-submit` carries the browser's own `FormData`, so empty fields are included as empty strings, and elements that are not form controls are no longer submitted. A `ds-radio-group` or `ds-checkbox-group` with a `name` no longer blocks the submit, and its value is no longer added twice. The `form` CSS part is removed.

- db2fe05: Breaking: `ds-select` and `ds-searchable-select` with `multiple` now submit one form entry for each selected value, like a native `<select multiple>`. If your code splits the submitted string on commas, read the list instead.

  For example, `new FormData(form).get('toppings')` used to return `'cheese,olives'`. Use `new FormData(form).getAll('toppings')` to get `['cheese', 'olives']`.

  A value that holds a comma now stays one entry. The `ds-submit` data of `ds-form` holds the same entries. The `value` property still joins the selected values with commas. `FormControlMixin` controls can now pass a `FormData` to `setSubmittedValue`, and `ds-core` exports its `SubmittedFormValue` type.

- 51b16f0: `ds-segmented-control` now works like a native input inside a form. It sends its `value` under its `name`, supports `required` with the new `error` and `invalid` properties, turns disabled with its fieldset, and a form reset brings back its `value` attribute. Only a value that matches one of its options is sent. A failed submit focuses a segment.

### Patch Changes

- 4401227: Add the `--ds-color-backdrop` token. `ds-dialog` and `ds-drawer` now use it to dim the page behind them, so a theme can change the backdrop color. The dark theme uses a darker backdrop.
- ceeb0ab: The sizes of `ds-select`, `ds-searchable-select` and the `ds-table` header now follow `--ds-border-hairline` instead of assuming a 1px border. With thicker borders, a multiple select with one row of tiles is now as tall as a single select, and `--ds-table-header-height` still matches a header with a sort button.
- d1e762a: The `trailing` slot of `ds-breadcrumb` now sits after the list instead of inside it, so the list holds only list items. The trailing controls now always share a line with the current item. Before, they could wrap onto a line of their own. The `list` part no longer has a box of its own, so set spacing between the items on the `nav` part.
- 5afa655: The hover and pressed backgrounds of a primary `ds-button` now move away from its text color instead of toward it, so the contrast grows. Before, the default primary button dropped from 4.56:1 at rest to 3.94:1 on hover and 3.42:1 when pressed, below the 4.5:1 that WCAG asks for. This also applies to custom `--ds-button-bg` and `--ds-button-fg` palettes.
- 15a223d: A loading `ds-button` without `loading-label` now keeps its accessible name. The label under the spinner is made transparent instead of hidden, so screen readers still read it.
- f15a865: A vertical `ds-card` in a flex row is now as wide as its content. Before, it shrank to almost nothing unless you set a width, and its content stuck out. A card with wide content, such as a table, can now also widen an automatic or `1fr` grid column. Use `minmax(0, 1fr)` to prevent that. Horizontal cards work as before.
- d31ba3c: When the `ds-carousel` row overflows, it is now in the tab order and shows the focus ring, also in forced colors mode, so the arrow keys can scroll it even when no item takes focus.
- a5b85af: `ds-carousel` now also watches the size of its items, so its track becomes keyboard-scrollable and its next button shows once wider items make the content overflow. Before, it only noticed changes to its own size.
- 85821a9: Radios, checkboxes, radio groups and checkbox groups now update their form data and validity before they fire `ds-change`, so code that reads the form inside the event sees the new value. This also holds for a radio picked with the arrow keys. Other fixes:

  - A radio group no longer changes its selection with the arrow keys while a disabled fieldset disables it.
  - A required radio group becomes invalid when its checked radio is removed.
  - A checked radio submits its new `radio-value` when that changes.
  - A checkbox becomes invalid when it turns required while unchecked, and a failed submit now focuses it.
  - A radio or checkbox group hides the error it showed after a failed submit once it gets a value from code.
  - A required checkbox group now shows its `error` after a failed submit, as a radio group does.

- b12c269: A `ds-checkbox-group` without a `value` now takes its starting value from the checkboxes with a `checked` attribute. Before, the group unchecked those checkboxes on its first render. When the form resets, they are checked again.
- 475d73a: When a `ds-checkbox-group` is enabled again, a checkbox that was disabled on its own stays disabled. Before, the group removed the `disabled` attribute from every checkbox.
- d1470fc: `ds-checkbox` and `ds-radio` go back to their starting checked state when the form resets, and submit their value again. Before, a reset left them visibly checked but removed their value from the form data. A required radio with nothing checked in its group now blocks the form submit. Checking a `ds-radio` from code unchecks the other radios with the same name. In a required `ds-checkbox-group`, one checked box is now enough.
- 0b71b0f: When the clear button empties a `ds-select` or `ds-searchable-select` with `multiple`, the form data is already empty when `ds-change` fires. Before, `ds-searchable-select` sent one empty entry until it rendered again.
- 632254f: When a required `ds-color-picker` blocks a submit, the browser now moves focus to the picker button.
- 51d1384: An error set with `setCustomValidity()` now stays until you clear it with `setCustomValidity('')`. Before, the first failed submit replaced it with the control's own validity, so a second submit went through.
- 7b29174: A form control disabled by its fieldset is enabled again when the fieldset is enabled again. Before, the control kept a `disabled` attribute of its own and stayed disabled. Disabled styles now also match the `:disabled` state, so a control disabled by its fieldset looks disabled. Form controls also show their inline error when a plain `<form>` submit finds them invalid.
- 4b2b1f0: `ds-footer` is now at least 36px high and grows with its content. Before, its height was fixed, so two lines of content crossed its top border.
- f9a6899: Form controls now take their starting value from the `value` attribute. Before, `ds-text-field`, `ds-text-area`, `ds-select`, `ds-searchable-select` and `ds-color-picker` ignored it. When the form resets, a control goes back to that value and hides an error it showed on its own, such as the one a failed submit shows.
- aaf2391: `ds-form` now emits `ds-invalid` once when a native submit button is clicked while several fields are invalid. Before, it emitted the event once per invalid field. Its documentation now says that `ds-invalid` also fires when code calls `checkValidity()` or `reportValidity()` on the form, as the native `invalid` event does.
- 12da184: A required checkbox group shows its error when its only checked box is disabled. A checked radio that changes groups replaces the previous selection.

  A segmented control skips disabled choices when submitting and focusing the selection. A chosen option that is disabled still looks selected, as a native radio does. Both multiple selects restore their form entries as soon as the form resets.

  Checking the same invalid fields twice in a row now produces two `ds-invalid` events.

- f15a865: `ds-form` in a flex row is now as wide as its content. Before, it shrank to nothing unless you set a width. A form with wide content can now also widen an automatic or `1fr` grid column. Use `minmax(0, 1fr)` to prevent that.
- c9fcbb4: The message below a `ds-fieldset`, `ds-checkbox-group` or `ds-radio-group` now describes its fieldset through `aria-describedby`, so a screen reader reads it when focus enters the group. Inside a required `ds-checkbox-group`, the checkboxes are announced as required only while no checkbox is checked.
- 4046d95: `ds-radio-group` and `ds-checkbox-group` go back to their starting `value` when the form resets, and check the matching radios or boxes again.
- d4f3f8e: `ds-list-item` now keeps its `trailing` content at the end of the row when it has no `leading` content. Before, it sat right after the label.
- a7ebb8e: A `ds-select` or `ds-searchable-select` with `multiple` now submits the values set in its `values` attribute. Before, it submitted nothing until the user changed the selection. When nothing is selected it submits nothing, and when the form resets it goes back to the values in its markup.
- 6a89644: `ds-page-shell` now keeps its page content clear of the aside, by the same distance on every system.

  - While an aside toggle button is shown, the inline padding around the page content is 24px. Before, the button could almost touch the content next to it, such as a breadcrumb. The block padding is 16px in that case, so a breadcrumb at the top is level with the button in wide windows too. Your own `--ds-page-shell-page-padding-inline` and `--ds-page-shell-page-padding-block` values still win.
  - The main region reserves room for its scrollbar only at the end, not on both sides. Where scrollbars take up space, as on Linux and Windows, the content used to start about 10px further from the aside than on a Mac, and out of line with a `page-header`. To center content exactly on pages that do not scroll, set `scrollbar-gutter: stable both-edges` on the `main-scroller` part.

- be14668: `ds-progress-bar` now takes its accessible name from the slotted label when no `label` attribute is set. Before, screen readers announced the bar with no name, because the `progressbar` role hides its own content.
- de402a1: A `ds-radio-group` without a `value` now takes its starting value from a radio with a `checked` attribute. Before, the group unchecked that radio on its first render. When the form resets, the radio is checked again.
- b43bd70: A required `ds-radio-group` with nothing selected now shows its invalid state and its `error` message when it blocks a submit, in a plain `<form>` and in `ds-form`. Choosing a radio or resetting the form hides the error again. A reset leaves an `invalid` you set yourself in place.
- f5564e2: `ds-radio` now finds the other radios of its group across the whole document, so a radio placed outside a form and linked to it with `form="..."` fills a required group inside that form. A radio that gets another `name` now makes its old group check its validity again. `ds-radio-group` now takes the value of a radio checked from code and moves the keyboard tab stop to it.
- f5564e2: Radios with the same `name` in different forms no longer uncheck each other. A radio outside any form is grouped only with other radios outside a form, the same way native radios are.
- d510d79: A `ds-range-input` with `range` now sends its two new ends to the form before `ds-input` and `ds-change` fire. Before, a listener that read the form data inside those events got the previous ends.
- 04dd5de: When `max` does not fall on a step, `ds-range-input` now moves a value above the last step down to that step, as a native range input does. Before, a range input with `max="10"`, `step="3"` and `value="18"` showed 9 but submitted 10.
- f6a4dea: A required `ds-checkbox-group` now blocks the submit again when its only checked checkbox is removed or disabled. Before, the group stayed valid and the form sent no checkbox entries. A disabled checkbox no longer fills a required group, because the form does not send its value.
- 6f7a679: When a form resets a `ds-select` or `ds-segmented-control` whose `value` attribute matches no option, the control now keeps sending nothing. Before, the reset made it send that value. `FormControlMixin` controls get a `buildSubmittedValue()` method that returns the entry the form gets for the current `value`. Override it when a control sends only some values, or sends them in another form.
- 97d4142: When the content of `ds-table`, `ds-page-shell` or `ds-scrollable-page` overflows its scroll region, the region is now in the tab order and shows the focus ring, so a keyboard can scroll it.
- ac664ff: Importing `@jsekulowicz/ds-components/searchable-select/define` no longer loads and registers `ds-select`. Both selects now share a smaller module that registers only `ds-select-option`, which cuts about 10 kB of minified code from the searchable select import.
- 2a12e24: A disabled `ds-segmented-control` is now dimmed as much as a disabled button. Before, it was dimmed twice, which made its labels hard to read.
- cfa3f89: `ds-select` submits only values that match one of its options, as a native select does, so a required select whose value matches no option blocks the submit. Its form data is also up to date when `ds-change` fires, and so is the form data of `ds-searchable-select`. `ds-range-input` now submits the value it shows, so a `value` above `max` or below `min` is submitted as `max` or `min`.
- c700aa9: `ds-select` no longer sends a chosen value whose option is disabled, as a native select does, and it shows only the values it sends: no tile, label or clear button for a value whose option is disabled or removed. When `multiple` is turned off, `ds-select` and `ds-searchable-select` keep only their first value, as a native select does; when it is turned on, their one value becomes the first of many. Before, `ds-searchable-select` sent all its values as one comma-joined entry after `multiple` was turned off.
- 354a137: `ds-nav-group` is now a list item, like `ds-nav-item`, so a `ds-sidenav` with groups exposes a valid list. The `footer` region of `ds-sidenav` is exposed as a list when it holds only `ds-nav-item` and `ds-nav-group` children. Place a standalone `ds-nav-group` in an element with `role="list"`.
- b21b2c0: A `ds-sidenav` footer that holds nav items together with other content, such as a button, no longer leaves those nav items announced as list items outside a list.
- f263cfa: New color tokens for text in a status color: `--ds-color-accent-text`, `--ds-color-success-text`, `--ds-color-warning-text` and `--ds-color-danger-text` for text on the page background or on the matching tint, and `--ds-color-success-fg`, `--ds-color-warning-fg` and `--ds-color-danger-fg` for text on a solid status fill. The text tokens also color the borders that show a state, such as an invalid field or a notice. The dark theme gives the text tokens lighter values, so badges, links, the current nav item, required marks and field messages now meet 4.5:1 contrast in the dark theme, and state borders meet 3:1. The light theme looks the same, except that warning text is a little darker so it meets 4.5:1 on the subtle background. The dark `--ds-color-fg-subtle` is a little lighter, for the same reason. In the dark theme, success and danger buttons use lighter colors so their labels stay readable on outlined and ghost buttons. Solid buttons use the same colors with dark labels.

  If your theme overrides the accent or status colors, also override the matching `-text` tokens.

- 89fed26: Component borders, body text sizes and fully rounded corners now use the border width, font size and radius tokens, and many spacing and size values now use the space and size tokens where a fixed value matched a token exactly. Nothing looks different with the default theme. Some fixed values stay on purpose: focus ring widths, and sizes that only one component uses, such as icon boxes and popover heights.
- bc86448: After a failed submit in a plain `<form>`, `ds-text-field` and `ds-text-area` keep their inline error when the browser focuses them. Before, the focus hid the error at once. The error is checked again once the user types or leaves the field. When the user moves into the field on their own later, it still returns to a clean state.
- 4707571: `ds-text-field` now submits the value its native input shows. A `type="number"` field whose value is not a number submits an empty value, and a `type="email"` field submits its address without the spaces around it. Before, both submitted the value as it was set.
- 51d1384: An empty `ds-text-field` or `ds-text-area` now submits an empty string, as a native input does. Before, it left its name out of the form data.
- 8085380: `ds-popover-button` and `ds-menu-button` no longer set `aria-controls` on their trigger. The panel is inside the component's shadow DOM, so the id it pointed to could not be found from the trigger, and the attribute was invalid. `aria-expanded` still shows whether the panel is open.
- 410a8a0: Form controls now check their validity again when `disabled`, `readonly`, `type`, `pattern`, `min-length`, `max-length`, `min`, `max` or `step` changes, also when a fieldset enables them. Before, a required, empty text field that started disabled let the form submit once it was enabled, and a `pattern` set later was not checked.
- Updated dependencies [4401227]
- Updated dependencies [06012ea]
- Updated dependencies [a099318]
- Updated dependencies [51d1384]
- Updated dependencies [1595f95]
- Updated dependencies [13b49ac]
- Updated dependencies [7b29174]
- Updated dependencies [f9a6899]
- Updated dependencies [db2fe05]
- Updated dependencies [6f7a679]
- Updated dependencies [f263cfa]
- Updated dependencies [bc86448]
- Updated dependencies [410a8a0]
  - @jsekulowicz/ds-tokens@0.96.0
  - @jsekulowicz/ds-core@0.96.0

## 0.95.1

### Patch Changes

- eab3f18: The swatches and the custom color input of `ds-color-picker` now show keyboard focus with the system highlight color in forced colors mode (Windows high contrast). Browsers do not replace the colors of these two, so their transparent outline stayed invisible.
- f9ee604: In forced colors mode (Windows high contrast), `ds-bar-chart`, `ds-pie-chart`, `ds-heatmap-calendar` and `ds-share-bar` now keep the colors that tell their values apart, `ds-progress-bar` shows its filled part, and the labels of the bar chart and the heatmap use the text color of that mode. Before, legend colors, the whole share bar and the progress fill blended into the background.
- 8e1e034: Keyboard focus is now visible in forced colors mode (Windows high contrast) on the components that showed it only with a `box-shadow`, such as links, navigation items, tabs, menus, form fields, tables and scroll regions. Browsers do not draw a `box-shadow` in that mode, so these components now also have a transparent outline, which the browser gives a visible color there. The normal light and dark look does not change.
- 215dc6c: In forced colors mode (Windows high contrast), a checked `ds-checkbox` and `ds-radio` now show their mark, `ds-color-picker` keeps the real colors of its swatches and of the chosen color, and `ds-range-input` shows its track, its filled part and its ticks. Before, these parts blended into the background.
- 9298ad9: `ds-select` and `ds-searchable-select` with `multiple` no longer keep a tile marked as active after focus leaves the field. Before, the mark from the arrow keys stayed on the tile.
- 5e0bac0: A clickable `ds-table` row reached with Shift+Tab in a `scroll-body` table now scrolls to below the sticky header. Before, the header could cover the focused row.
- Updated dependencies [8e1e034]
  - @jsekulowicz/ds-core@0.95.1

## 0.95.0

### Minor Changes

- a3e583b: `ds-select` and `ds-searchable-select` options take `tileColor`, a CSS color. In a `multiple` select the option's tile then draws its border, text and remove button in that color, on a light tint of it.
- 423ed17: `ds-select` and `ds-searchable-select` expose each selected tile as the `tile` part, so a page can make its tiles match options that render with their own look.

  In a `multiple` `ds-searchable-select`, the space for the clear button and the chevron is now kept only on the search line, so the tiles under it use the full width of the field. A `multiple` select with `min-lines` of 2 or more now pads the top and bottom of its field by 8px (`--ds-space-2`).

### Patch Changes

- baeb2fb: `ds-dialog`, `ds-drawer`, the `ds-select` and `ds-searchable-select` lists, `ds-menu-button`, `ds-popover-button` and the `ds-color-picker` popover close on a press outside only when the press both starts and ends outside. Dragging a slider thumb or selecting text past their edge no longer closes them. A keyboard click outside still closes them.
- e2ccf15: A long `ds-menu-item` now wraps onto more lines when the menu has no room for it, instead of being cut off with an ellipsis.
- e2ccf15: An open `ds-menu-button` or `ds-popover-button` panel keeps 8px from the screen edge on the side it opens toward, instead of running up to the edge on a narrow screen.
- 8444b77: `ds-range-input` with `range`: once a thumb is released past the other one, the two thumbs swap values and the focus moves with the released value, so Tab always reaches the lower thumb first.
- a3e583b: `ds-searchable-select` stops showing an icon for a selected value once its option comes back without one.

## 0.94.0

### Minor Changes

- b937b43: A `ds-segmented-control` option takes `labelHidden`. With an `icon`, the option then shows only the icon, and its `label` becomes the segment's accessible name, so screen readers still read it. The control also takes `icon-size` (default `lg`), so icons standing alone can be drawn bigger.

## 0.93.0

### Minor Changes

- 03f2d75: `ds-range-input` gains a `range` mode with two thumbs for a lower and an upper value. In that mode it takes `start` and `end`, sends `{ start, end }` in `ds-input` and `ds-change` (`RangeInputChangeDetail` is now `ValueChangeDetail<number> | RangeEndsDetail`), and lets the thumbs pass each other so they never lock on one value. Both modes gain `formatValue` (sets `aria-valuetext` and the shown value), `ticks`, `min-caption` and `max-caption`, and a press on the track moves the nearer thumb there. The track and its fill are now drawn by the component instead of the browser, and the track runs the full width of the field. `min`, `max`, `step`, `start` and `end` set as text properties, the way Vue sets static attributes on custom elements, are read as numbers. `show-value` moves into the label row so the track no longer resizes with the value, and the new parts are `field-header`, `track`, `fill`, `tick` and `captions`.

### Patch Changes

- 61b5c46: A disabled `ds-range-input` no longer traps the keyboard. It now blocks only the keys that move the thumb (arrows, Home, End, Page Up and Page Down), so Tab, Shift+Tab and Escape leave it as on any other field.
- 8d7d28f: A `ds-range-input` thumb shows a grab cursor, and a grabbing cursor while it is pressed, instead of the browser's default arrow, so it reads as something to drag. The track keeps the pointer cursor, and a disabled range input shows not-allowed over its thumbs too.
- 412c3e4: A `ds-range-input` whose scale runs past the browser default of 0 to 100, such as `max="500"` or a negative `min`, now draws each thumb on its value from the first render. Before, the browser clamped the thumb to 0 to 100 before `min` and `max` arrived, so the thumb started in the wrong place, and in `range` mode both thumbs could sit on top of each other, making a drag move the wrong end.

## 0.92.2

### Patch Changes

- db4ab92: `ds-link` no longer adds a space before and after its label. The line breaks around the slot inside the anchor rendered as spaces, so a comma or period right after an inline link sat one space away from it.

## 0.92.1

### Patch Changes

- 8c49be7: `ds-carousel` contains sideways overscroll only while its row overflows. When every item fits, a sideways swipe over the carousel reaches the browser back and forward gestures again. Browsers without scroll-linked animations keep the old behavior and always contain it.

## 0.92.0

### Minor Changes

- 8387a78: `ds-card` reads three new CSS variables: `--ds-card-padding` (default `--ds-space-6`), `--ds-card-gap` (default `--ds-space-4`) and `--ds-card-border-color` (default `--ds-color-border`). Small cards, such as tiles in a row, can now set their padding and border color without `::part(card)` overrides. The `interactive` hover border color still applies on top of a custom border color.
- 1b512bf: `ds-icon size="4xl"` is now `2rem` (32px) instead of `1.875rem` (30px). Outline icons on a 24-unit grid are only sharp on 1x screens at multiples of 8px, and 30px left their edges soft. 32px also fits icons drawn on a 64-unit grid exactly, at half size.

## 0.91.0

### Minor Changes

- 39e59cc: `ds-heatmap-calendar` keeps the tooltip of a clicked or focused day after the pointer leaves the calendar, until focus moves away, another day takes it or Escape hides it. Escape hides a tooltip shown by hover or focus and leaves focus on the day, and clicking that day shows it again; once no tooltip shows, Escape is left to the page. The arrow keys and Tab follow the focused day, not the hovered one, and the focused day keeps its stroke while the pointer shows another. A clicked day gets that stroke instead of the browser's focus outline, and the stroke of the last week and the last weekday is no longer cut off. The tooltip is left-aligned, with the value at the large body size and the date and details at the medium one, and up to 18rem wide so a detail fits on one line. `--ds-heatmap-cell-radius` sets the corner radius of the day and legend cells.
- 092753a: Rename the exported helpers so each name starts with what it does. The old names are gone:

  - `@jsekulowicz/ds-core`: `nextId` is now `createId`, `changedWhatValidityReads` is now `hasValidityInputChanged`.
  - `@jsekulowicz/ds-components/bar-chart`: `niceMax` is now `computeNiceMax`.
  - `@jsekulowicz/ds-components/pie-chart`: `arcPath` is now `buildArcPath`, `labelPlacement` is now `computeLabelPlacement`, `polarPoint` is now `toCartesianPoint`, `innerRadiusFor` is now `computeInnerRadius` and `sliceTotal` is now `sumSliceValues`.
  - `@jsekulowicz/ds-components/heatmap-calendar`: `civilFromDays` is now `toCivilFromDays`, `daysFromCivil` is now `toDaysFromCivil` and `levelForValue` is now `getLevelForValue`.

### Patch Changes

- 6c6a1a6: Size the heatmap canvas with CSS instead of measuring the scroller in JavaScript. Keep scroller padding inside its available width and remove redundant loading styles and unused sizing state.
- 05394d5: Keep the heatmap Tab stop in sync when a hovered day receives focus or the date range shrinks. Clear tooltip state when loading or disconnecting so hidden tooltips do not consume Escape or reopen after reconnecting. Scope Escape handling to the calendar's owning document.
- fe18bb5: `ds-nav-item` and `ds-nav-group` switch their text color at once instead of fading it, so a nav item that swaps its icon for the current page changes icon and color in the same frame. The background still fades.
- Updated dependencies [092753a]
  - @jsekulowicz/ds-core@0.91.0

## 0.90.0

### Minor Changes

- 5cad979: `ds-button` takes `size="xs"`, a 20px button for compact controls such as the clear button inside a field.
- a437f23: An interactive `ds-card` no longer moves up on hover. Its border still turns stronger, so the content under the pointer stays where it is.
- df27374: `ds-heatmap-calendar` days take optional `details`, label and value pairs that break a day's value down. They list under the value in the tooltip, follow it in the cell's accessible name and get a column each in the hidden data table. The tooltip now shows the date first, above the value.
- a48574f: `ds-text-field` takes `clearable`: while the field holds a value, a button empties it, fires `input`, `ds-input` and `ds-change`, and returns focus to the input. `clear-label` names the button. The clear buttons of `ds-text-field`, `ds-select` and `ds-searchable-select` are now one ghost `ds-button` of the new `xs` size, so they share its hover and focus styles.

### Patch Changes

- 4e4d370: `ds-card` documents its `actions` slot, and the `footer` slot no longer claims to hold actions.
- 8696417: `ds-text-area` inside a form adds a new line on Enter instead of submitting the form.

## 0.89.0

### Minor Changes

- d516265: `ds-button` takes `aria-pressed`, so a button can be a toggle. It lands on the internal `<button>`.
- 342f7d5: `ds-select` and `ds-searchable-select` take `min-lines`: the rows a `multiple` field holds from the start, so it does not grow as values are picked. Rows now stay at the top of a field taller than its content.
- 4b1672b: `ds-select` and `ds-searchable-select` take `--ds-select-tile-height`, so selected tiles can grow for slotted content taller than text. The trigger padding, the `max-lines` cap and the "+n" overflow count follow the new height.
- c069953: `ds-share-bar` data take an optional `icon`, drawn on a square tile in its share's color and centered on the share, so it stays legible on a thin bar. The tile is the `segment-icon` part, sized by `--ds-share-bar-icon-size` and `--ds-share-bar-icon-tile-size`, rounded by `--ds-share-bar-icon-radius` and colored by `--ds-share-bar-icon-color`.

### Patch Changes

- cceb428: An open `ds-select` or `ds-searchable-select` claims Escape, so pressing it inside a `ds-dialog` closes only the list. A closed select still lets Escape close the dialog.
- 853c3a5: `ds-select-option` and `ds-menu-item` no longer leave a gap for an empty `leading` or `trailing` slot, so rows without an icon line up with the field's own text.
- 342f7d5: The clear button of a `multiple` select sits on the first row next to the caret, instead of wrapping onto a row of its own. The search input of `ds-searchable-select` keeps the same height with or without selected tiles.

## 0.88.0

### Minor Changes

- a626f63: `ds-select` and `ds-searchable-select` no longer virtualize their options: every option renders at its own height, so a long option wraps onto as many lines as it needs, however many options the list holds or later fetches. The arrow keys and reopening the list bring the focused option fully into view from its rendered position, below the dropdown `hint` when there is one. A list meant to hold thousands of options belongs behind search or `ds-scroll-end` pagination.

## 0.87.0

### Minor Changes

- f7c7667: `ds-tooltip` takes an `inline` attribute that lets a text trigger wrap with the sentence around it, in that sentence's font and color. The tooltip no longer renders whitespace around its trigger, so a comma or period right after an inline tooltip sits flush instead of after a stray space. The `anchor` and `tooltip` parts are now `span` elements; both keep the display they had.

## 0.86.3

### Patch Changes

- 3e5afcb: `ds-table-pagination` decides its compact mode from its laid-out width before the first render, so a narrow pagination no longer paints the wide layout for one frame and then jumps to the compact one. The first render and the ResizeObserver both measure the border box, so the two always agree, and a pagination that has no width yet keeps its current `compact` value until it can be measured.

## 0.86.2

### Patch Changes

- c4a9ed7: Preserve individually disabled radio options when a radio group updates or is re-enabled, and keep keyboard navigation in sync when an option's disabled state changes.

## 0.86.1

### Patch Changes

- 55171ed: The progress bar, the share bar and the carousel's scroll buttons round their corners by `--ds-radius-xs`, like every other surface. The carousel buttons were circles, and the progress and share bars used `--ds-radius-sm`.
- Updated dependencies [92974e1]
  - @jsekulowicz/ds-tokens@0.86.1

## 0.86.0

### Minor Changes

- 64d5d3f: Rebuild `ds-progress-bar` around a label on the track. The label sits on the bar, centered by default (`label-align="start|center|end"`), in `--ds-font-size-body-lg` with tabular digits, next to a new `leading` slot for an icon. The track is dark with a light label in both themes, and the fill takes the hue of `--ds-progress-color` at a fixed lightness, so any color stays legible; the dark theme adds an outline around the whole bar. New tokens `--ds-color-progress-track`, `--ds-color-progress-label` and `--ds-color-progress-outline`. Breaking: the `bar` part and `--ds-progress-track-height` are gone, `--ds-progress-height` is now the track's minimum height, and the host no longer forces `width: 100%` - set `width: fit-content` to size the bar to its label.
- d912238: Add `segment-spacing` to `ds-share-bar`: a CSS length left between segments, so neighboring shares read apart without telling their colors apart.

### Patch Changes

- Updated dependencies [64d5d3f]
  - @jsekulowicz/ds-tokens@0.86.0

## 0.85.0

### Minor Changes

- 747cb76: Add `ds-carousel`: a single row of items that scrolls sideways on native scroll snap, with previous and next buttons that appear only when there is somewhere to go.

### Patch Changes

- de2beb2: `ds-dialog` leaves more room above its footer actions, so the last field no longer crowds the buttons.

## 0.84.1

### Patch Changes

- ce8385b: Keep tooltip text selectable during drag selection, close selected tips on outside press or Escape, and prevent tip clicks from activating the trigger.

## 0.84.0

### Minor Changes

- 1828915: The spacing scale is contiguous up to 40px: `--ds-space-7` (28px) and `--ds-space-9` (36px) fill the two gaps below `--ds-space-10`, and the sizing utilities gain `ds-w-7`, `ds-w-9`, `ds-h-7`, `ds-h-9`, `ds-size-7` and `ds-size-9` to match.
- 546175a: Every event with a payload now publishes its detail type. Shared shapes (`ValueChangeDetail`, `ValuesChangeDetail`, `SelectionChangeDetail`, `CheckedChangeDetail`, `SearchDetail`, `OverflowClickDetail`, `ClickDetail`, `ActivateDetail`, `DialogCloseDetail`) come from the package root and the new `@jsekulowicz/ds-components/events` subpath; `StepListSelectDetail`, `ToastDismissDetail`, `FormSubmitDetail`, `NavGroupToggleDetail` and `PageShellAsideStateChangeDetail` come with their components. The React wrappers type their event props with them.

### Patch Changes

- Updated dependencies [1828915]
  - @jsekulowicz/ds-tokens@0.84.0

## 0.83.0

### Minor Changes

- 9fb75c3: Add `trigger="manual"` to Tooltip so `open` alone controls visibility: hover, focus and Escape no longer show or hide the tip, and the host owns those interactions. Automatic tooltip behavior remains the default.

### Patch Changes

- 9fb75c3: Dismiss the previous StepList reason when another disabled step's reason appears on hover or focus, including when the previous reason was pinned by a click. Keep only the new explanation visible in both the full row and compact rail. A reason pinned by a click now stays pinned while its text is selected, instead of closing on the press.

## 0.82.0

### Minor Changes

- 3e90421: Add `ds-step-list`, a numbered progress trail for stepped forms. Renders steps as done, current or upcoming, emits `ds-step-select` for any step the host has not disabled, and switches to a compact layout - the current step above a segmented rail - whenever its full row would not fit on one line, or at any width with `compact`. Labels never wrap in the full row.

### Patch Changes

- 5202c24: `ds-tooltip` now hides on Escape when it is showing because of hover or focus, and stays hidden until the pointer or focus next enters the trigger (WCAG 1.4.13). A tooltip held up by the `open` property is unaffected.

## 0.81.0

### Minor Changes

- b1606a0: A value set from code is now checked for validity the way a typed one is.
  `ds-select`, `ds-searchable-select`, `ds-text-field`, `ds-text-area`,
  `ds-range-input` and `ds-color-picker` only re-checked themselves from their own
  event handlers, so a required field filled programmatically - restoring a draft,
  prefilling a form - still reported `valueMissing`. The form refused to submit
  and pointed at a field with an answer sitting in it.

  `ds-core` exports `changedWhatValidityReads(changed)`, which each field asks
  in `updated`. `ds-checkbox` already did this in `willUpdate` and is unchanged.

- dc89269: `ds-alert` no longer removes itself from the DOM when it is dismissed. It sets
  a reflected `dismissed` attribute and hides where it stands, so the tree that
  rendered it still owns every node it put there.

  Pulling itself out was corrupting frameworks that track their own nodes: Vue
  kept rendering against an element whose parent was gone, and what rendered
  next - a route change, anything after the alert - landed in the wrong place or
  nowhere at all. A consumer that renders the alert conditionally can still drop
  it on `ds-dismiss`; one that reuses the element clears `dismissed` to show it
  again.

### Patch Changes

- Updated dependencies [b1606a0]
  - @jsekulowicz/ds-core@0.81.0

## 0.80.0

### Minor Changes

- caae31b: No form field delegates focus into its shadow root any more. A click on a
  field's message row stays there, so its text can be selected and a link in it
  clicked, instead of being handed to the control above it - which, on a select,
  opened the dropdown.

  Every path focus used to travel is now taken deliberately, and some of them
  reach further than they did:

  - `focus()` on the element forwards to the control, as before.
  - The control is the anchor a select reports invalid, so a native form submit
    focuses it. The other fields already anchored theirs.
  - A click inside the box a field draws - its padding, an adornment, the chevron
    of a select - focuses the control, so what follows is typed into it.
  - Pressing a dropdown option keeps focus on the select until its click selects
    the value, so losing focus cannot dismiss the list before selection.
  - A click on the label focuses the control, and opens what opens: a select's
    dropdown, a color picker's panel - the way a native `<select>`'s label opens
    its picker. `ds-select` and `ds-color-picker` name a trigger no `for` can
    label, so their labels reached nothing before.

- 7deff06: A field's message row can hold a link. Every form field now renders its
  description, warning and error text through a slot of that name, so a consumer
  can pass markup - `<span slot="warning">Awaiting <ds-link>review</ds-link></span>` -
  and keep the icon, color and reserved row the attribute would have given them.
  The attribute still decides which row shows, and its text remains the fallback.

  The warning and error icon now sits on the first line of a message that wraps,
  rather than centered on the whole block.

- e7a7bd4: `ds-searchable-select` no longer opens its listbox the moment focus lands in it.
  Tabbing through a form used to drop an open list over whatever followed the
  field; now focus alone leaves it shut.

  Every way of asking for the list still opens it: a click on the control or its
  label, `ArrowDown`, and the first character typed - which clears the search
  first, as it already did, so the keystroke lands in an empty input. A consumer
  that relied on focus alone should call `focus()` and send `ArrowDown`, or click
  the control.

  Pasting or inserting text without a character keydown also opens the list and
  preserves the inserted query.

### Patch Changes

- 7c45806: Keep an open select unchanged when its label is clicked again. Label presses
  preserve control focus, preventing the dropdown from closing and reopening and
  clearing the searchable select's query.

## 0.79.0

### Minor Changes

- 9a1017a: `ds-tooltip` takes a `--ds-tooltip-padding` custom property. The default stays
  tuned for a one-line hint - tighter above and below than beside - and a tip
  holding a panel of content can now square it up.

  The `+n` tile on `ds-select` and `ds-searchable-select` sets it, since its tip
  holds the selections it is hiding rather than a sentence.

### Patch Changes

- 5a762e9: `ds-menu` caps its item list at 328px instead of 320px. Eight items are 320px
  tall on their own, so with the list's padding the old cap scrolled a full menu
  by 8px, clipping the last item and hiding the bottom padding.
  `--ds-menu-max-height` still overrides it.

## 0.78.0

### Minor Changes

- ea7b44c: The "+n" tile on `ds-select` and `ds-searchable-select` can now show what it is
  hiding. Fill the new `overflow-tip` slot and the tile carries a tooltip with it:
  hovering shows the tip, and tapping the tile focuses it so the tip stays up
  until the reader clicks or tabs away. Left empty, the tile behaves exactly as
  before, and `ds-overflow-click` still fires either way for consumers that would
  rather open something of their own.

  `ds-tooltip` no longer opens when nothing filled its `tip` slot. It was showing
  an empty bubble on hover, which is what made an always-rendered tooltip around
  the tile impossible to add without it.

### Patch Changes

- 2fd687a: `SlotPresenceController` now records presence against the slot that listened
  rather than the one the event came from. `slotchange` bubbles, so a slot
  assigned into a tracked slot delivered its own name instead, leaving the
  tracked slot's state stale and writing a name nothing was watching.

  No component nested slots that way until now, so nothing on the shipped
  components changes.

## 0.77.0

### Minor Changes

- 0a5ad79: `ds-nav-group` exposes its heading label as a `label` part, the way `ds-nav-item`
  already does, and its chevron as the `chevron` part the manifest has always
  listed - that one was documented but never actually rendered, so a consumer
  styling `::part(chevron)` was styling nothing.

  The rest is documentation catching up with what the components already render.
  Thirteen of them exposed parts the manifest never mentioned, so anyone reading
  the API had no way to learn they were there: `ds-link`, `ds-badge`,
  `ds-divider`, `ds-alert`, `ds-form`, `ds-list`, `ds-list-item`, `ds-toast`,
  `ds-settings-page`, `ds-page-shell` and `ds-nav-group` itself, plus the
  `loading` overlay on `ds-bar-chart` and `ds-pie-chart` that `ds-table` was
  alone in documenting. Nothing about their rendering changes.

  Two names went the other way. `ds-range-input` listed a `track` part, but the
  track is the native slider's own pseudo-element and never was a separate element
  to select; `--ds-range-track-height` and `--ds-range-thumb-size` are documented
  in its place. `ds-color-picker` listed a `swatch` part that lives three shadow
  roots down in `ds-color-picker-swatch`, which `::part()` does not reach. Neither
  selector ever matched anything, so nothing that worked before stops working.

  Every part the library renders is now documented, and every part it documents is
  now rendered.

- 1337419: Every field's label is now a `label` CSS part, so a consumer can size or place
  it without redefining a type token on the host and hoping nothing else inside
  reads that token. `ds-text-field`, `ds-text-area`, `ds-range-input`, `ds-select`,
  `ds-searchable-select`, `ds-segmented-control` and `ds-color-picker` all render
  the shared field label, so all seven gain it.

  `ds-fieldset`, `ds-radio-group` and `ds-checkbox-group` name a group rather than
  a single control, and their `<legend>` is styled by that same shared rule, so it
  answers to `label` as well as the `legend` it has always answered to. One
  selector now reaches the label of every field, whichever shape it is, which is
  the point of having one.

  What it unlocks: a label beside its control rather than above it. Laying the
  host out as a row already puts the two on one line, but the label could not then
  be told apart from the control's own text - `::part(label)` is what makes that
  arrangement styleable, and the group keeps the accessible name its `label`
  property gives it.

  The char counter stays outside the part, as it stays outside the `<label>`: it
  is not part of the field's name.

  Nothing else moves, but a few long-standing parts get their first mention.
  `ds-checkbox` and `ds-radio` word their labels differently - a slot rather than a
  `label` property - and already exposed `label` beside `box` and `dot`, the group
  fields already exposed `fieldset` and `legend`, and the text fields already
  exposed `wrap`, `input` and the `field-header` row their character counter sits
  in. Only the manifest never said so; it does now, so
  every part a field offers is one a consumer can find.

## 0.76.0

### Minor Changes

- c14d6b0: A `ds-tooltip` held open by its consumer takes pointer events, so its text can
  be selected and copied. A tip that follows the pointer still cannot: it sits
  under the cursor, and taking the hover it is answering would make it flicker.
  Only the component knows which of the two it is, which is why the rule lives
  here rather than in a consumer's `::part(tooltip)`.
- 9922e94: `ds-breadcrumb` takes a `trailing` slot for controls that belong beside the
  current crumb. They join the trail's own flex row, so they follow the last
  crumb onto whichever line it wraps to instead of sitting against the block.
  The wrapper is `role="none"`, keeping the control out of the list semantics.
- 71f1b94: Tooltips take the page's own colors instead of inverting them. `ds-tooltip` and
  the chart point tooltip now paint on `--ds-color-bg` with `--ds-color-fg` text,
  a hairline border and a shadow to lift them off what they cover. An inverted
  chip suits a two-word hint; these carry a title and a paragraph, and a dark
  panel in a light page read as a different surface from the one it explains -
  next to a consumer's own themed tooltip it read as a bug.

## 0.75.0

### Minor Changes

- 0723abf: **Breaking:** `ds-checkbox` and `ds-radio` take their value as `checkbox-value`
  and `radio-value`. They previously answered only to `checkboxvalue` and
  `radiovalue` - Lit derives an attribute by lowercasing the property name, and
  those two were the last places relying on it rather than declaring the name.

  Rename the attributes where you set them in markup:

  ```diff
  -<ds-checkbox checkboxvalue="email">Email</ds-checkbox>
  +<ds-checkbox checkbox-value="email">Email</ds-checkbox>
  -<ds-radio radiovalue="monthly">Monthly</ds-radio>
  +<ds-radio radio-value="monthly">Monthly</ds-radio>
  ```

  Nothing changes if you set the `checkboxValue` / `radioValue` property, which
  is what the React wrappers and any `.prop=` binding already do.

### Patch Changes

- 0723abf: `announce-on-connect` works as an attribute on `ds-alert`. Lit derives the
  default attribute name by lowercasing, so the property answered to
  `announceonconnect` and the documented kebab-case form set nothing - an alert
  asking to be announced on mount was rendered silently instead.
- 0723abf: `max-lines` works as an attribute on `ds-select` and `ds-searchable-select`.
  Lit derives the default attribute name by lowercasing, so `maxLines` answered
  to `maxlines` and the documented `max-lines` set nothing at all - the tile
  list rendered every row it had.
- 6856341: The "+n" tile counts hidden tiles from the first tile rather than from the
  offset parent. `ds-searchable-select` sits its tiles below a search input, and
  that gap was being measured as overflow, so the badge claimed more hidden
  tiles than there were.

## 0.74.0

### Minor Changes

- 9092cf4: Every field that renders a message row gains a `warning` property: a caution
  about the value it holds, outranked by `error` and outranking `description`.
  It announces politely and leaves the field valid, and the tone lives in the
  icon so the text keeps body-copy contrast.

  Without it a consumer with something to warn about had to build the row
  itself, outside the field, where it could not inherit the field's own
  spacing.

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

- bcafa93: `required` no longer implies a clear button on `ds-select` and
  `ds-searchable-select`. Required says a value must be there, so offering
  one click to take it away worked against the field's own rule; re-picking
  is what a select is for. Set `clearable` alongside `required` to keep it.
- e2c47fb: Add `description-lines` to `ds-segmented-control`.

  A description that changes with the selected option changes height with it,
  and everything below the control moves. `description-lines` holds room for a
  fixed number of subtext rows so the layout stays put - for whichever message
  occupies the row, description or otherwise.

  It takes a count rather than measuring: the control only ever sees one
  description at a time and cannot know the longest of the set, so only the
  consumer can say. Opt-in, for the same reason `message-space` is - 0.61.0
  reserved those rows for everybody and 0.63.0 took it back out.

## 0.73.0

### Minor Changes

- dd14304: Let the imperative `toast()` name its dismiss button. `ds-toast` gained a `dismiss-label` property, but a toast raised through `toast()` is created by the library rather than written in a template, so there was no way to reach it: every toast in a translated app still announced "Dismiss".

  `dismissLabel` joins the other `ToastOptions` and is forwarded to the element it creates. Omitting it leaves the element's own default.

## 0.72.0

### Minor Changes

- 4224d65: Let every component be translated. `ds-table-pagination` was the first, but the same gap ran through the library: strings a component renders on its own behalf were English literals with no way past them. A page translated everywhere else still announced itself in English to a screen reader, and printed English on screen in the chart screen-reader tables, the heatmap legend, the pie chart's empty state and the color picker's panel. The charts also declared their `aria-roledescription` in English, which a screen reader announces in place of the role itself.

  New properties, each defaulting to what the component rendered before:

  - `ds-dialog`, `ds-drawer`: `close-label`
  - `ds-alert`, `ds-toast`: `dismiss-label`
  - `ds-select`, `ds-searchable-select`: `remove-label`, `overflow-label`, `clear-label`
  - `ds-color-picker`: `picker-label`, `compact-label`, `hex-label`, `hex-placeholder`, `clear-label`, `done-label`, `custom-label`
  - `ds-table-sort-button`: `sort-label`, `sort-by-label`, `ascending-label`, `descending-label`
  - `ds-page-shell`: `collapse-aside-label`, `expand-aside-label`, `hide-aside-end-label`, `show-aside-end-label`
  - `ds-settings-page`: `sections-label`
  - `ds-pie-chart`: `chart-label`, `donut-label`, `data-table-label`, `summary-label`, `empty-label`, `category-header`, `value-header`, `share-header`, `total-header`, `role-description`
  - `ds-bar-chart`: `chart-label`, `data-table-label`, `summary-label`, `stacked-summary-label`, `group-total-label`, `total-header`, `role-description`
  - `ds-heatmap-calendar`: `calendar-label`, `data-table-label`, `summary-label`, `legend-label`, `legend-less-label`, `legend-more-label`, `date-header`, `value-header`, `role-description`

  The ones that carry values interpolate named placeholders - `{label}`, `{count}`, `{column}`, `{name}`, `{title}`, `{slices}`, `{groups}`, `{series}`, `{days}`, `{total}` - and a placeholder a component does not recognize is left in place rather than printed as `undefined`.

  Nothing changes for consumers who set none of them, with one exception: a donut chart with no `title` now announces itself as "Donut chart" rather than "Pie chart", matching what its own summary already said.

### Patch Changes

- c4fd9da: Stop `ScrollFadeController` leaving work behind when its host goes away. The controller retries attaching to a scroller that has not rendered yet, up to ten animation frames, but the retry handle was never stored, so `#detach` could not cancel it: a dialog opened and closed quickly left the rest of the chain running against a host that was gone.

  The retry is tracked and cancelled now, and the frame loop is reached through the same `typeof` guard the controller already uses for `ResizeObserver` and `MutationObserver`, so a host that updates in an environment without one no longer throws.

## 0.71.0

### Minor Changes

- 949466d: Let `ds-table-pagination` be translated. Its summary and prev/next button text were already slottable, but the strings a screen reader depends on were not: the `<nav>` landmark, both button accessible names, each page button's "Page N", and the page-size select were English literals with no way past them, as was the "Page N of M" text `hide-page-numbers` renders. A Spanish page read as Spanish and announced as English.

  Every user-facing string is now a property, defaulting to what the component rendered before: `label`, `prev-page-label`, `next-page-label`, `page-label`, `page-of-label`, `rows-per-page-label`, `summary-label` and `empty-label`. The three that need values interpolate `{page}`, `{total}`, `{start}` and `{end}`; an unrecognised placeholder is left alone rather than printed as `undefined`.

  `summary-label` is worth preferring over the `summary` slot: the component already clamps `page` to the last real page, and a consumer that rebuilds the sentence itself has to repeat that clamping or print a range that does not exist.

  Nothing changes for consumers who set none of them.

### Patch Changes

- ccff9b5: Blank anchor attributes are now omitted instead of rendered empty. `ds-breadcrumb-item` (`target`, `rel`, `download`, `hreflang`, `type`, `referrerpolicy`), `ds-nav-item` and `ds-button` (`target`, `rel`) and `ds-link` (`target`) treated an empty string as a value and passed it through, so binding an unset field produced `rel=""` on the `<a>`. They now drop the attribute, matching what an unset property already did.

  One case changes behaviour rather than just markup: `download=""` on an `<a>` means "download this, deriving the filename from the URL", so a `ds-breadcrumb-item` given an empty `download` used to download and now navigates. Pass a filename, or `download` as a bare attribute on your own anchor, if you relied on it.

  `@jsekulowicz/ds-core` exports the `omitWhenBlank` helper this uses.

- Updated dependencies [ccff9b5]
  - @jsekulowicz/ds-core@0.71.0

## 0.70.0

### Minor Changes

- 4a683d6: Make `message-space` actually reserve its row on form fields. The subtext row floored itself with `calc(font-size * line-height)`, but the line-height tokens resolve to lengths rather than ratios, so the multiplication was invalid and the declaration was dropped. The empty spacer has no text to give it a line box, so it measured 0 and a field with `message-space` still jumped by one line the moment its error appeared - the shift the opt-in exists to prevent.

  The spacer now carries the same type as the description and error rows it stands in for, and all three reserve one line box.

  Fields that set `message-space` grow by one body-sm line (12px at the default scale) when they have no message. That is the reserve working; fields without the attribute are unchanged.

### Patch Changes

- 7c598fc: Keep the PageShell mobile menu button square by applying its configured size to both dimensions.
- b4339d6: Keep StatTile the same height while its value loads. The value row floored itself with `calc(font-size * line-height)`, but the line-height tokens resolve to lengths rather than ratios, so the multiplication was invalid and the declaration was dropped - the row measured 28px around the skeleton and 36px around the loaded value. It now reserves one line box.

## 0.69.1

### Patch Changes

- 09d6bec: A toast now reads as its own surface. It filled with `--ds-color-bg`, the same
  value the page background uses, so in both themes it had no fill to speak of -
  only a shadow separated it from whatever it floated over, and where the shadow
  was faint or the corners squared off, nothing did. It now fills with
  `--ds-color-bg-subtle`, one step up from the page. `--ds-toast-bg` overrides it
  for a consumer that wants a surface of its own.

  Loading no longer moves anything. A searchable select's spinner carried a
  `margin-left` the caret it replaces does not, so every load widened the trigger
  by one space step - enough to shift a content-sized column of them all at once
  while options were fetched. The trigger already spaces its own children, so the
  margin is gone and the spinner occupies exactly the caret's box.

  A button with `loading-label` holds its label still for the same reason. Its
  spinner was drawn at 1.25rem while `ds-icon` defaults to 1.125rem, so a button
  whose loading label matched its idle label - the two sharing one grid cell -
  still grew and slid its text sideways on every state change. The in-flow spinner
  now takes the icon's default size. Override `--ds-spinner-size` when the leading
  icon is a different one.

## 0.69.0

### Minor Changes

- af8fe63: Fix three layout problems the base line-height exposed, and one it did not.

  `ds-pie-chart`'s donut center no longer leaves a text line box taller than the
  text it holds: the value gets `none` leading and the label `tight`. The value
  also stops breaking mid-number - `overflow-wrap: anywhere` split `$315,900`
  across two lines - and instead scales down to the width of the donut hole,
  capped at `heading-sm`, so nothing changes at normal chart sizes and small
  charts shrink the number rather than mangling it. Tune the assumed widest value
  with `--ds-pie-center-value-widest-em`.

  `ds-pie-chart`, `ds-bar-chart` and `ds-heatmap-calendar` share one point-anchored
  tooltip. Each had rolled its own bubble styling and its own placement maths -
  percentage offsets, a measured above/below/contained switch, a scroll-compensated
  `clamp()` - and each could be clipped by the screen edge on a narrow viewport.
  The shared one renders in the Popover API top layer, so no ancestor overflow or
  transform can trap it, and CSS anchor positioning flips or realigns it away from
  the edge. `bar-chart-tooltip-position.ts` and the heatmap's scroll-offset state
  are gone with it; the heatmap no longer re-renders on every scroll frame.

  Chart tooltips now carry `data-open` rather than `hidden`, and their element is
  `.point-tooltip`. Their width is tunable through `--ds-point-tooltip-min-width`
  and `--ds-point-tooltip-max-width`; bar and heatmap previously disagreed on a
  minimum (120px against 8rem) for no reason, and both now take the shared
  default. The heatmap tooltip's count and date sit on their own lines
  again, which the shared bubble had collapsed onto one.

  A multi-select trigger pins its caret and any leading icon to the first row
  rather than letting them drift: the caret used to wrap below the tiles once they
  filled a row, and the icon centered itself against the whole stack of tiles.
  Selected tiles now share that first row and wrap one at a time instead of moving
  as a block, and the search field no longer reserves a column beside them - it
  collapses while the field is closed and takes a row of its own once opened, so a
  tile that fits on the first row stays there. A multi-select that already has
  tiles shows no placeholder at all; it only ever appeared clipped to whatever
  width the tiles left over.

  The `.ds-text-xl`, `.ds-text-2xl` and `.ds-text-3xl` utilities and the card,
  dialog and form titles now declare their own leading. At those sizes the
  inherited body line-height was shorter than the font.

- f30d17b: Land text and centered content on whole pixels.

  Nothing set a base line-height, so any element that did not reach for a token
  fell through to CSS `normal` - 21.5px for the body font at 16px. On a 1x display
  that put a majority of the page on half pixels, and everything centered below a
  run of text inherited the offset. `:root` now carries
  `line-height: var(--ds-line-height-normal)`.

  The line-height tokens are emitted as `round(up, <multiplier>em, 2px)` instead of
  bare multipliers, so every font-size pairs with every line-height to give a whole,
  even line box. Previously `snug` was fractional at five of the ten font sizes, and
  `tight` and `relaxed` were fractional at `body-md` and `heading-xs`. Because `em`
  resolves at the element using the token, this also holds when a consumer overrides
  a component's font-size through a part. Values are computed at computed-value time
  and cost nothing at runtime. This raises no browser floor: the library already
  requires CSS anchor positioning, which lands later than `round()` everywhere.

  `ds-table` switches to `border-collapse: separate`. Collapsed 1px borders are
  split across adjacent cells, which started every cell's content box on a half
  pixel and pushed centered cell content off the grid.

  `ds-popover-button`'s wrapper is `inline-flex` rather than `inline-block`, so its
  trigger no longer sits in a baseline line box whose height moves with the
  inherited line-height.

  `ds-checkbox` and `ds-radio` center their box on the first line of the label from
  the used line height (`1lh`) rather than by re-deriving it from the line-height
  token. The token is no longer a bare multiplier, so multiplying it by `1em` gave a
  length times a length, which is invalid at computed-value time and silently
  dropped the offset, leaving the box flush with the top of the line box.

### Patch Changes

- 56665e9: A multi-select trigger no longer grows a row when the search field opens. The
  field used to claim a full row of its own once tiles existed, which changed the
  trigger's height the moment a first tile was selected. It now shares the tile
  rows, and the tiles simply outgrow it, so a tile that fits beside the leading
  icon still stays there.
- 315c7ec: A searchable multi-select lays its trigger out the way it reads: selected tiles
  first, then the search field filling what is left of the row. Once the tiles no
  longer fit beside the field the rows invert, so the field keeps the first row -
  level with the search icon and the caret - and the tiles stack underneath it
  rather than pushing the field out of reach. The overflow counter always travels
  with the field, immediately to its left.

  The field no longer reserves a column of its own beside the tiles, which used to
  leave a gap between them, and the tiles no longer stretch past their content.

  The field also keeps the height of a tile row, so its text sits level with the
  search icon and the caret whether or not an overflow counter shares the row, and
  it keeps its placeholder once something is selected - reading as a prompt to
  search rather than the idle prompt to choose. It reserves that room regardless,
  so hiding the text only made the row look empty and left mouse users guessing
  where to click.

  `--ds-select-search-width` sets how much room the field asks for, and
  `--ds-select-leading-size` the space reserved for a leading icon.

- Updated dependencies [f30d17b]
  - @jsekulowicz/ds-tokens@0.69.0

## 0.68.2

### Patch Changes

- 8696dca: Render crisply on 1x displays.

  `ds-table` header cells now use an integer line-height, so the header is exactly
  the `--ds-table-header-height` it already declares (41px, was 46.5px) and the
  body below it starts on a whole pixel instead of a half one. This also corrects
  the scroll-fade offset in scroll-body mode, which was derived from that token.

  `ds-icon` drops 24/outline strokes from 1.5 to 1 at `2xl` below 1.5dppx, where a
  1.5 stroke straddles three pixels instead of filling one. Higher densities are
  unchanged.

  `ds-top-bar`'s height now carries the 1px rule on top of its 48px band rather
  than inside it. The band was 47px, so anything centred in it -- the brand, and
  every action button and its icon -- sat on a half pixel. The bar is 1px taller
  as a result.

  `ds-select`'s listbox hint and `ds-stat-tile`'s value swap to line-heights that
  resolve to whole pixels at their font sizes (16.5px to 18px, 38.5px to 35px).

## 0.68.1

### Patch Changes

- a74a94f: Align `ds-checkbox` and `ds-radio` controls with the first line of a wrapping label instead of centering them on the whole text block, so a label that runs onto several lines keeps its box where reading starts.

  Stop form controls stealing interaction from interactive content slotted into them. Space and Enter on a link or button inside a checkbox or radio label now activate it rather than toggling the control, clicking one no longer selects a radio, and Enter no longer submits the surrounding form. Consumers that worked around this with `@click.stop` or similar on the slotted element can drop it.

- Updated dependencies [a74a94f]
  - @jsekulowicz/ds-core@0.68.1

## 0.68.0

### Minor Changes

- fa97593: Expose `--ds-button-bg` and `--ds-button-fg` for custom primary palettes, with derived hover and active backgrounds and explicit state overrides.

## 0.67.7

### Patch Changes

- db73b44: Remove invalid cross-shadow `aria-controls` references from page-shell navigation toggles while retaining their accessible labels and expanded state.

## 0.67.6

### Patch Changes

- dc4ed74: Keep the `ds-page-shell` prerender fallback and runtime mobile styles together in a focused stylesheet.

## 0.67.5

### Patch Changes

- 999b95c: Keep the prerendered `ds-page-shell` mobile fallback below 768px so its initial layout matches the component's runtime breakpoint without exposing desktop side navigation.

## 0.67.4

### Patch Changes

- 2a11e98: Allow deferred custom elemenets registration. Set **DS_DEFER_CUSTOM_ELEMENTS** global variable before running flushCustomElementDefinitions() and before running main.ts file in order to filter and register only the required custom elements at the initial load.

## 0.67.3

### Patch Changes

- 43555fd: Center short values in `ds-table` stacked cells. A value shorter than a line box - an icon scale, a rating - was pinned to the top of its row and read as lifted next to its label. Stacked cell content now reserves one line box, so a short value centers on the label's line while wrapped text still starts on the label's first line.

  Give the action cell of a stacked row - the one with no label, holding a delete or remove button - its full vertical padding back. It is the last row of the card and buys legibility for the height.

## 0.67.2

### Patch Changes

- f5e0d9b: Reduce the vertical padding of `ds-table` stacked cells now that `min-block-size` sets the row height. The padding used to stack on top of that floor, so any cell holding a control near 40px tall - a progress bar, an icon button - pushed its row well past every neighbouring row. Rows of plain text are unaffected: they were already at the floor and stay centered in it.

## 0.67.1

### Patch Changes

- d235875: Fix `ds-table` stacked cells centering their label and value independently, so a two-line label sat visibly lower than the three-line value beside it. Label and value now start on the same line, while a row whose content is shorter than the 40px minimum stays centered in it.
- d20d80d: Fix `ds-table` losing its row hover and focus highlight on even-numbered cards in stacked mode. The rule added in 0.67.0 to stop zebra striping tinting whole cards outranked the interactive-state rules, so hovering the 2nd, 4th or 6th card gave no feedback while odd cards tinted normally - and on a table with a pinned column, only the pinned cell reacted. The striping reset now applies to resting rows only.

## 0.67.0

### Minor Changes

- 4dd80f2: Add `ds-share-bar`, a single stacked bar showing how one total splits across categories with a legend. Flex sizes the bar from the raw values, so a tiny share held at `--ds-share-bar-segment-min-width` steals space proportionally instead of overflowing the track. Categories keep the caller's order, and `max-segments` collapses an open-ended tail into one muted `Other` share rather than reusing a color already on the bar.

  Add `--ds-color-chart-7` and `--ds-color-chart-8`, and reorder the default chart ramp so adjacent series never share a hue family. `ds-pie-chart` and `ds-bar-chart` keep the same set of colors but assign them in a different order.

  Fix `ds-table` stacked mode, where several rules written for the flat table still applied: label/value rows now share a 40px minimum height, dividers appear inside every card (including the last), values line up regardless of the column's alignment, zebra striping no longer tints whole cards, and the pinned-column edge border no longer paints a second border down the first cell of each card.

  Fix slot presence detection for text-only content. A slot filled with a bare text node read as empty whenever the host was moved in the light DOM, which is how `ds-progress-bar` lost its label when a consumer re-rendered the wrappers around it.

### Patch Changes

- Updated dependencies [4dd80f2]
  - @jsekulowicz/ds-tokens@0.67.0

## 0.66.0

### Minor Changes

- 1bbb277: `ds-button` accepts `href`, `target` and `rel`, rendering an `<a part="button">` instead of a `<button>`.

  Wrapping a `ds-button` in a router link or an `<a>` produced two tab stops: the outer anchor, then the shadow `<button>`, which are both focusable. Keyboard users had to press Tab twice to get past one control, and the focus ring changed appearance between the two. Setting `href` now renders the anchor inside the shadow root instead, so a button-shaped link is a single tab stop with the standard focus ring.

  `part="button"` and the `.btn` class are unchanged, so `::part(button)` consumers keep working. In link mode `type` is ignored and the button never submits or resets a surrounding form.

## 0.65.1

### Patch Changes

- 2e2186a: Constrain PieChart donut center content to the configured inner radius.
- dd1af19: Render SegmentedControl option icons at the large icon size.
- 2817f3c: Use consistent body typography and spacing for Menu header and footer regions.
- 7537161: Render every Toast tone on an opaque surface in light and dark themes.
- 6fff9f7: Normalize user-facing defaults and public documentation to American English and ASCII punctuation.
- f0fa1b1: Allow Tooltips to grow to 24rem on larger viewports, stay within their available placement area, and expose
  `--ds-tooltip-max-width` for overrides.
- 8cfd57e: Reserve Y-axis space from formatted BarChart tick labels so the axis title never overlaps them.
- 240caf4: Expose list item semantics without rendering orphaned list elements inside component shadow roots.
- 1c0be41: Keep Select and SearchableSelect at their configured height when the first multiple-selection tile appears.
- fa42eef: Let vertical dividers stretch to the available cross-axis height.
- eb8f08e: Use the `radius-xs` token as the default for standard controls and surfaces while preserving geometry-driven rounded shapes.

## 0.65.0

### Minor Changes

- ca1fd7b: Add a neutral popover button for rich interactive panels, share its anchored lifecycle with menu buttons, and keep both panels within small viewports.

## 0.64.0

### Minor Changes

- 7a477d2: Add a neutral popover button for rich interactive panels and share its anchored lifecycle with menu buttons.

## 0.63.0

### Minor Changes

- 6e8dbd0: Make reserved field-message space opt-in through `message-space` on every component that renders field subtext. Descriptions and errors still render without opting in, while empty fields no longer add a blank message row by default.

## 0.62.0

### Minor Changes

- 54cdec7: Tighten the reserved field-message row, and give `ds-checkbox` one.

  **Message row.** The row reserved under every field was 18px, which reads as a large gap. It now sizes off `--ds-line-height-none`, so 12px. The `line-height` on the message text moved with it: `min-block-size` is a floor, so leaving the text at `normal` would have kept the row at 18px regardless. The error icon changes from `1rem` to `1em` for the same reason — a 16px icon in the flex row sets the row height on its own.

  **`ds-checkbox` messages.** It had no message support at all: `invalid` only recoloured the box, so consumers hand-rolled an error element underneath with their own font size and colour. It now accepts `description` and `error` and renders the same subtext as every other field.

  Reserving the row is opt-in on a checkbox, via the new `message-space` attribute. A checkbox inside a `ds-checkbox-group` is slotted, so reserving by default would add a blank row per option — underneath a group that already renders its own message.

  **`ds-checkbox-group` / `ds-radio-group` / `ds-fieldset`.** The reserved spacer was missing the `margin-top` that `.description` and `.error` get, so those groups still shifted by 4px when a message appeared.

  **`ds-color-picker`.** The compact trigger and the swatch check colour read `getComputedStyle` to pick a contrasting foreground. Lit flushes asynchronously, so those runs can land after the view is gone — a torn-down test environment, or SSR — where the global does not exist. Both feature-detect it now; the rendered result is unchanged wherever a view exists.

## 0.61.0

### Minor Changes

- f569725: Rebuild the line-height scale, validate fields on blur, and reserve a line for the field message.

  **Line heights.** The `--ds-line-height-*` tokens existed but almost nothing used them: thirteen rules across the components hardcoded five different values, and the scale had no entry for the `line-height: 1` that single-line controls need. The scale is now `none` 1, `tight` 1.25, `snug` 1.375, `normal` 1.5, `relaxed` 1.75, and every component style consumes it. `.ds-leading-none` and `.ds-leading-snug` join the utility classes.

  This is a visible change — every value moved up. Notice goes 1.5 → 1.75, the text inputs 1.4 → 1.5 (which changes their control height), and toggle and stat-tile labels 1.25 → 1.375.

  **Validation timing.** `markInteracted` fired on every keystroke, so "after first interaction" meant after the first _character_: typing `j` into a required email field reddened it mid-word. Only blur, change, and a rejected submit promote a field now, and refocusing returns it to a clean state until the next blur.

  `ds-checkbox` and `ds-searchable-select` bypassed the validation mixin entirely. Checkbox was red on mount when `required`, ignored `showValidity()`, and overwrote a consumer-assigned `invalid` — which silently wiped server-side errors on a toggle. Searchable-select could never reveal its error on a rejected submit. Both now go through the mixin.

  **Field messages.** The footer was removed entirely when a field had nothing to say, so an error appearing added a row plus a gap and pushed the rest of the form down. The row is now always rendered, sized to one line from the font-size and line-height tokens, with description and error swapping in place within it. Dense layouts opt out with the `no-message-space` attribute.

### Patch Changes

- Updated dependencies [f569725]
  - @jsekulowicz/ds-tokens@0.61.0
  - @jsekulowicz/ds-core@0.61.0

## 0.60.0

### Minor Changes

- 4c34dc3: Type the attributes that components forward to inner elements, so lit template analyzers stop
  reporting `no-incompatible-type-binding` in editors.

  `@jsekulowicz/ds-core` now exports `AriaRole`, `AriaBoolean`, `AriaChecked`, `AriaInvalid`,
  `AriaHasPopup`, `LinkTarget` and `AutocompleteToken`. `ds-button`'s `role`/`aria-*` properties,
  `ds-breadcrumb-item`'s `target`/`referrerpolicy`, and the `autocomplete` property on `ds-text-field`
  and `ds-text-area` use them instead of `string`.

  TypeScript consumers passing arbitrary strings to these properties will now see a type error; the
  runtime behaviour of the underlying attributes is unchanged.

  Optional attribute bindings moved from `?? nothing` to the `ifDefined` directive throughout. Same
  rendered output — the attribute is still omitted when the value is absent.

### Patch Changes

- ecbbafe: Stop shipping stale build output, and drop two export paths that no longer resolve.

  `@jsekulowicz/ds-core` declared `./theme-controller` and `./responsive` in its export map, but
  neither source file exists any more — importing either would fail on any clean build. Both entries
  are removed.

  No package cleaned `dist/` before `tsc`, so the published tarballs carried artefacts from deleted
  modules: 23 files in `ds-components` (including the removed `molecules/field` and
  `organisms/navbar` components) and 2 in `ds-core`. Every package build now cleans first.

  `ds-react` no longer declares a `lit` dependency it never imported.

- 9467ff9: Add `types` to the 43 subpath exports that only declared `import`, so
  `@jsekulowicz/ds-components/button/define` and friends resolve to their type
  declarations instead of nothing. The `.d.ts` files were always emitted; the export map just
  never pointed at them.
- Updated dependencies [4c34dc3]
- Updated dependencies [ecbbafe]
  - @jsekulowicz/ds-core@0.60.0
  - @jsekulowicz/ds-tokens@0.60.0

## 0.59.0

### Minor Changes

- 439d8ab: - 439d8ab4: Drop the fully collapsed start aside from `ds-page-shell`: the `aside-toggle` control now switches between full and compact only, and `PageShellAsideState` narrows to `'visible' | 'compact'`
  - b5ef969a: Add 'bar' part to progress-bar component
  - 06c6f67b: Move flexbox styles from progress-bar wrapper to label so the label is more customizable

## 0.58.3

### Patch Changes

- f148ccd: - f17caab: Rework progress-bar so the label is above the bar

## 0.58.2

### Patch Changes

- 176301d: - 5ff2678: Rework progress-bar so it shows label background

## 0.58.1

### Patch Changes

- 60f56e4: Fix a render loop that froze the tab when scrolling a listbox whose rows aren't all the same height.

  0.58.0 re-measured a row on every listbox render. But the measured height picks `startIdx`, which picks the row measured next — so a list holding two row heights can settle into a cycle where each height selects a row of the other. The two measurements then chase each other through the microtask queue, starving the event loop and freezing the tab. It needs enough scroll depth for the two heights to disagree about `startIdx` (roughly 1600px, or 40-odd rows), which is why it only bit a page or two into a long list.

  Both selects now measure once per open. Rows still have to be uniform for the window to track the scroll position exactly; that was always true, but getting it wrong is now a small drift rather than a hang.

## 0.58.0

### Minor Changes

- 917d1b7: Let a select option render framework-owned content, and give both selects real icons.

  `ds-select` and `ds-searchable-select` now render each option's label inside a `option:{value}` slot, mirroring the per-cell slots `ds-table` already uses. `ds-select` adds `selected:{value}` for its trigger and both add `tile:{value}` for the tiles of a `multiple` select — a node can only be projected once, so each surface takes its own. Every slot falls back to the label it replaces, so existing consumers are untouched, and `option.label` stays the option's accessible name. Projected content must fit the 36px row the listbox virtualises on; `ds-searchable-select` has no `selected:` slot because its single-value trigger is a text input.

  **Breaking:** this replaces `SelectOption.badge`, which is removed along with the `option-badge` and `tile-badge` parts. It shipped in 0.57.0 but never worked — it passed colours as inline style on the `ds-badge` host, where the badge's own opaque background painted over them. Pass a badge through the `option:{value}` slot instead.

  The hand-rolled caret and clear SVGs are now `ds-icon` `chevron-down` / `x-mark` at `xl`, as is the tile remove button and `ds-nav-group`'s chevron. Selected tiles grow to 28px with a `body-md` label to carry the larger controls.

### Patch Changes

- 915bc79: Measure the listbox row instead of assuming 36px, so long option lists stop drifting.

  The virtual list reserved `ITEM_HEIGHT = 36` per unrendered row, but nothing pins an option to that height: no line-height is set anywhere in the option chain, so the row follows the font's metrics — 37.5px in Chrome at the default size. Every row was 1.5px shorter than the space reserved for it, and the error compounded: over 200 options the listbox came up 280px short, leaving the last rows unreachable and the visible window increasingly out of step with the scroll position. Projected option content could shift the height again.

  Both selects now measure a rendered row and feed that height to the spacers, the focus-into-view maths and the `ds-scroll-end` threshold, re-measuring whenever the listbox re-renders. `36` stays as the estimate used before the first measurement. Rows still have to be uniform — an option whose text wraps is taller than its neighbours, which no fixed-height virtual list can track.

## 0.57.0

### Minor Changes

- 9fb3417: Let a select option render its label as a badge, in the listbox and on the selected tile.

  `SelectOption` gains an optional `badge?: { tone?, background?, color? }`, mirroring the existing `icon?: { name, color }` — presentation passed through the data, which is what works for a virtualised listbox where slots cannot reach. `background`/`color` take raw CSS so a consumer can hand over its own custom properties (they inherit into the shadow root) without the component knowing their names; supplying a background also clears the tone's border. Options without a `badge` are unchanged.

  `ds-searchable-select` keeps the badge in an additive map beside its label/icon maps, so a selected value that search has filtered out of `options` still renders formatted. New `option-badge` and `tile-badge` parts.

## 0.56.0

### Minor Changes

- 76478d3: Move the character counter into the label row, and let a dialog override the width its size sets.
  - `ds-text-field` and `ds-text-area` render `4/20` right-aligned beside the label instead of below the control, so a counted field no longer spends a whole row on it. The counter is a sibling of `<label>`, not a child — inside it, a screen reader folds the count into the field's accessible name and clicking it focuses the input. New `field-header` part; the footer keeps description and error and disappears when there is neither. Unlabelled counted fields still show their counter.
  - New `--ds-dialog-max-width`, mirroring `--ds-dialog-max-height`. Each `size` keeps its current value (sm 400px, md 560px, lg 800px) as the fallback, so a dialog whose content wants a narrower column can say so without reaching for `::part(dialog)`.

### Patch Changes

- e8aafec: Fix `ds-fieldset` laying its controls out in a column, and expose the row as a part.

  `.items` inherited `flex-direction: column` from the shared field-group styles and never reset it, so a horizontal fieldset silently stacked its controls and `align-items: flex-end` shrank them to their content width. The direction is now explicit, `align-items` is `flex-start` so controls of different heights line up on their labels rather than their footers, and `part="items"` lets consumers restyle the row.

## 0.55.0

### Minor Changes

- 3401aec: Stop the loading state from resizing `ds-button`, close nested modals with their container, and add `ds-fieldset`.
  - `ds-button`: the spinner no longer joins the flex row. Without a `loading-label` it renders as an overlay centred on the button while the content keeps its box and only loses visibility, so toggling `loading` cannot change the button's width or height. With a `loading-label` both states share one grid cell, including the spinner, so the resting width already covers the wider of the two.
  - `ds-dialog` / `ds-drawer`: closing (or disconnecting) now closes any open `<dialog>` in the slotted content first. A nested modal used to survive its container being hidden and keep the whole document inert — a frozen page with no way back but a reload.
  - New `ds-fieldset`: groups related controls under one legend with the same label typography as every other field. Horizontal wrapping row by default, `orientation="vertical"` and `borderless` variants, `--ds-fieldset-gap`.
  - `SelectSize` is now exported from `@jsekulowicz/ds-components/select` and the package root, alongside `SelectOption`. It was the one size type consumers had to reach into `dist/` for.

## 0.54.3

### Patch Changes

- c17f71a: `ds-select` and `ds-searchable-select`: show the listbox before restoring its
  scroll position.

  Opening a select with a selection already made left a blank block above the
  first option, sized `max(0, index - 5) * 36px`. The listbox is `popover="manual"`
  and therefore `display: none` until it is shown, so it has no scroll box — the
  seeded `scrollTop` was silently discarded and the virtual list's top spacer was
  left standing. Any later render (hovering an option, arrowing, scrolling)
  re-synced it, which is why the gap seemed to fix itself.

  `required` on `ds-select` now actually validates, for `multiple` too. It
  previously rendered the `*` and set validity only when picking an option in a
  single select, so an untouched required select reported valid and a required
  multi-select never reported anything — `checkValidity()` and `ds-form` waved
  both through. Error styling still waits for the first interaction or an explicit
  `showValidity()`.

  Note for consumers already shipping a required `ds-select`: a genuinely empty
  one now blocks `ds-form` submission where it previously did not.

## 0.54.2

### Patch Changes

- 4908a55: `ds-alert`'s dismiss button now uses `ds-button` and `ds-icon` instead of a raw
  `<button>` wrapping an inline SVG, so it matches `ds-dialog` and `ds-toast` —
  same ghost/sm/square button, same `x-mark` at `2xl`, and the same focus ring and
  hit area every other close button has.

  It also exposes a `close-button` CSS part, matching the other two.

  Consumers styling the old internals via `::part(alert) button.close` need to
  move to `::part(close-button)`; the `.close` class no longer exists.

## 0.54.1

### Patch Changes

- 1684749: Stop form controls turning red before the user has touched them. `ds-text-field`, `ds-text-area` and `ds-color-picker` synced their `invalid` flag from native validity in `firstUpdated`, so a `required` field with an empty value was styled as an error from the moment it rendered — a sign-up form opened with every input outlined in danger.

  `FormControlMixin` now tracks interaction: `markInteracted()` records that the user has typed in, committed or left the control, and `resolveInvalid(current, fromValidity)` returns what `invalid` should become, or `null` to leave it alone. The form still receives the true validity via `setValidity` from the first render, so submit-time validation and `:invalid` form matching are unchanged — only the visual flag waits.

  The same change fixes a second problem: `resolveInvalid` returns `null` once a consumer has assigned `invalid` itself, so an app-supplied error (a duplicate name, a rejected credential — anything the browser cannot know about) is no longer wiped out by the next keystroke or blur. Consumers that worked around this by re-asserting `invalid` on `ds-change` can drop the workaround.

  Text fields and text areas now also validate on blur, so tabbing out of a required field you left empty flags it. And `ds-form` calls the new `showValidity()` on its controls when a submit is rejected — the field that blocked it is exactly the one nobody visited, so it must not stay unstyled.

- Updated dependencies [1684749]
  - @jsekulowicz/ds-core@0.54.1

## 0.54.0

### Minor Changes

- 31ed504: `ds-dialog` and `ds-drawer` let apps drive their own height cap, and forward the card's parts.
  - New `--ds-dialog-max-height` (default `min(90vh, 720px)`) and `--ds-drawer-height` (default `100dvh`). The outer `<dialog>` and the inner card read the same property, so lowering the cap — to keep clear of phone toolbars, say — no longer leaves a card that overflows the dialog box and a body that scrolls on content that would have fitted. Prefer these over `::part(dialog) { max-height }`, which only sizes the outer box.
  - The inner `ds-card` now carries `exportparts="card,body"` instead of `part="card"`. `::part(card)` therefore targets the card surface (padding, background, border, height) rather than the `ds-card` host, and the documented `::part(body)` scroll container is finally reachable. Both can be overridden from the app, which the DS's own `ds-card::part(card)` rules previously made impossible.

  Breaking for anyone styling `ds-dialog::part(card)` / `ds-drawer::part(card)` today: those rules used to land on the `ds-card` host and now land on the card surface inside it.

- fe835a6: `ds-table` now scrolls back to the top when a slotted `ds-table-pagination` emits `ds-page-change`, so a new page always starts at its first row. In `scroll-body` mode the body scroller is reset; otherwise the table is brought back into view.

### Patch Changes

- 4867e13: Fix `ds-checkbox` / `ds-radio` overflowing their own host box by ~2px. The label used `line-height: 1`, so the host box was shorter than the text it rendered and the host's baseline was synthesized from the (textless) control box: a `getBoundingClientRect().height` of 16 contributed 18px to the parent's `scrollHeight`. The label now uses `--ds-line-height-snug` and takes the host's baseline from the label text, so the control occupies a line exactly like a word does. As a side effect the control row is ~4px taller; the box and label are still centred on each other.

  The most visible symptom was in `ds-dialog`: a checkbox as the last body element made the body count as scrollable, and the scroll fade painted a full `--ds-scroll-fade-depth` over the checkbox row, which then looked cut off. `ScrollFadeController` now also ignores up to 2px of overflow, rather than 1px, before treating a container as scrollable.

## 0.53.0

### Minor Changes

- bdac906: `ds-table`: new `pinnedColumns` property freezes columns into a contiguous left region while the rest of the table scrolls horizontally. It takes an array of column `name`s (any column is eligible, not just the leftmost; pinning one column never pins the columns before it), gathers them on the left in their original relative order, and keeps their natural width (offsets are measured at runtime). A separator marks the boundary and a shadow fades in once the body is scrolled sideways. The region can never cover the whole viewport — pinning falls back to a plain scrolling table when it would exceed `--ds-table-pin-max-ratio` (default `0.75`) of the container. Columns can opt out with `pinnable: false`. The prop is fully controlled, so consuming apps own and can persist the value.

### Patch Changes

- 63c8ac1: `ds-table`: the horizontal scroll container no longer rubber-band bounces or chains to the page (`overscroll-behavior-x: none`), matching the vertical behaviour already used in `scroll-body` mode.
- 9b77168: `ds-table`: the caption now stays fixed at the start during horizontal scroll instead of scrolling off with the (wider-than-viewport) table body. It still wraps within the container in the stacked responsive layout.

## 0.52.0

### Minor Changes

- 379f267: `ds-bar-chart`: horizontal x-axis tick labels now stay inside their band — rendered in a band-wide HTML label that wraps at word boundaries and line-clamps to two lines with an ellipsis (the tooltip keeps the full title) — and a new `barColor(domain, seriesKey)` property lets single-series charts color-code bars per category, falling back to the series color.

## 0.51.0

### Minor Changes

- 5bef858: Chart readability improvements:
  - `ds-pie-chart` widens sub-minimum slivers to a visible sweep (`min-slice-percent`, default 1) while labels and tooltips keep the true share, keeps zero-value categories in the legend and screen-reader table when `include-zero-slices` is set, and renders legend/tooltip values as `value (percent)` instead of `value · percent`.
  - `ds-bar-chart` accepts a `formatTooltipTitle` formatter so tooltip titles can carry richer text than the axis tick labels (falls back to `formatDomain`).

## 0.50.1

### Patch Changes

- 8033422: Fix `ds-heatmap-calendar` stretching the page: `:host` now sets `position: relative` (matching `ds-bar-chart` and `ds-pie-chart`), so the absolutely positioned visually-hidden data table is contained by the host instead of the nearest positioned ancestor. Without it the 1px table wrapper landed at its static position below the heatmap, escaped overflow clipping, and could add phantom empty scroll space to the page.

## 0.50.0

### Minor Changes

- 18eb75a: Stable `ds-button` loading width and a spinner that actually spins.
  - `ds-button` gains `loading-label`: while `loading`, it replaces the slotted label and pins the
    button to the wider of the two labels, so toggling `loading` no longer reflows neighbouring
    controls.
  - Without `loading-label`, the leading slot now shares a grid cell with the spinner instead of
    being swapped out, so entering the loading state can never shrink the button.
  - Fixed the spinner arc: `stroke-dasharray` equalled the circle's circumference, so it drew a
    closed ring and rotating it was a visual no-op. Extracted to a shared module reused by
    `ds-button`, `ds-nav-item` and `ds-searchable-select`, all of which had the same bug.
  - `reducedMotionStyles` now exempts elements marked `.ds-allow-motion`. Spinners are essential
    status feedback, so they keep animating under `prefers-reduced-motion` at roughly half speed
    instead of being frozen by the global clamp.

- 4f324eb: Add `ds-pie-chart` (pie and donut) and move all charts to a shared accessibility pattern.

  `ds-pie-chart` renders part-to-whole data with focusable slices, tooltips, an optional donut centre (`center` slot), long-tail grouping via `max-slices` / `other-threshold`, and `ds-slice-focus` / `ds-slice-select` events.

  `ds-bar-chart` and `ds-heatmap-calendar` no longer use `role="application"` + `aria-activedescendant`. Each data point is now a real focusable element (`role="graphics-symbol"`, roving tabindex) inside an SVG exposed as a `graphics-document`, and the visually-hidden data table sits outside the graphic so browse mode can navigate it with real table semantics. No public API changes, but the rendered DOM and ARIA structure changed — consumers asserting on chart internals may need to update. Keyboard behaviour is unchanged apart from `Tab` now landing on a data point.

### Patch Changes

- Updated dependencies [18eb75a]
  - @jsekulowicz/ds-core@0.50.0

## 0.49.0

### Minor Changes

- 9368546: Expose public button tint custom properties (`--ds-button-solid`, `--ds-button-solid-hover`, `--ds-button-solid-active`, `--ds-button-on-solid`, `--ds-button-line`, `--ds-button-text`) on the host so consumers can define custom button palettes per instance. The `color` attribute now presets these knobs, and primary hover/active feedback works for every color, not just accent.

## 0.48.3

### Patch Changes

- b497ca8: nav-item: dim an accent-coloured slotted icon (icons coloured with
  `--ds-color-accent`) alongside the label when the item is `disabled`.

## 0.48.2

### Patch Changes

- e6894a5: Ensure tooltip content wraps and uses logical start alignment even when the trigger inherits no-wrap or alignment styles.

## 0.48.1

### Patch Changes

- 32a451b: Remeasure `ds-bar-chart` after its loading skeleton is replaced so the rendered chart uses the container width without stretching its SVG content. Keep `ds-stat-tile` loading values in the same line box as loaded values to prevent layout shifts.

## 0.48.0

### Minor Changes

- ec038d6: Add `ds-stat-tile` with flexible sizing, optional label and hint content, and value loading. Add skeleton loading states to `ds-bar-chart` and `ds-heatmap-calendar`.

## 0.47.2

### Patch Changes

- 195e22b: Route the hardcoded corner radii in bar-chart and heatmap-calendar through `--ds-radius-xs` instead of literal pixel values, so consumers that zero their radius tokens get square corners.
  - `bar-chart`: the keyboard focus ring rect no longer forces `rx="4"`; it reads `--ds-radius-xs` via CSS.
  - `heatmap-calendar`: day cells (and their active/focus outline) and the legend swatches now read `--ds-radius-xs` instead of a fixed `2px`.

## 0.47.1

### Patch Changes

- 6d6f007: Keep PageShell scrollbars edge-aligned by padding its optional page header and inner content instead of the scrolling region.

## 0.47.0

### Minor Changes

- 2351d06: Add a scrollable page template with an optional non-scrolling header and automatic PageShell integration.

## 0.46.0

### Minor Changes

- f360b77: Replace the generic font-size scale with non-overlapping body and heading scales, including a 1.125rem small-heading step.

### Patch Changes

- Updated dependencies [f360b77]
  - @jsekulowicz/ds-tokens@0.46.0

## 0.45.1

### Patch Changes

- 5a27ef9: Keep heatmap tooltips visible outside the horizontal scroller, align the legend and padded focus frame with the calendar width, and prevent bar-chart tooltip labels from wrapping away from their series indicator.

## 0.45.0

### Minor Changes

- 13b7d0e: Add the accessible `ds-heatmap-calendar` molecule with responsive rendering, keyboard navigation, tooltips, a legend, and a screen-reader data table.

## 0.44.0

### Minor Changes

- 678533e: NavItem: keep disabled links keyboard-focusable and add a focusable `loading` state with busy semantics and a spinner. Disabled standalone controls now consistently remain keyboard-focusable and expose `aria-disabled`.
- 4ccd140: NavItem: add a `tooltip` slot for rich compact-mode tooltip content, with the item label retained as the default.

## 0.43.0

### Minor Changes

- a5be4b2: NavGroup: add the `compactHoverTooltipDelay` prop and `compact-hover-tooltip-delay` attribute for configuring the compact-mode hover tooltip delay.

### Patch Changes

- bfd8856: Compact NavItem and NavGroup tooltips now open on keyboard focus as well as pointer hover.

## 0.42.0

### Minor Changes

- 5cdc68b: NavItem: add the `compactHoverTooltipDelay` prop and `compact-hover-tooltip-delay` attribute for configuring the compact-mode hover tooltip delay. Storybook API pages now show Props tables for NavItem, NavGroup, Breadcrumb, Tabs, and BarChart components.

### Patch Changes

- f0944bd: Checkbox and radio option labels now use `--ds-font-size-md`; labels above grouped fields continue to use `--ds-font-size-sm`.

## 0.41.0

### Minor Changes

- 32193e8: Segmented control: segment buttons no longer force `--ds-font-size-sm` via `::part(button)`; they now use the button's own `--ds-font-size-md`, consistent with `ds-button` and the table's md default.

## 0.40.0

### Minor Changes

- 6e65809: Button: split intent colour out of `variant` into a new `color` prop (`accent` | `success` | `danger`, default `accent`). `variant` is now just the emphasis — `primary` | `secondary` | `ghost` — and `color` tints it: background for `primary`, border + text for `secondary`, text for `ghost`. The `accent` default leaves `secondary`/`ghost` neutral, so existing quiet buttons are unchanged.

  BREAKING: the `danger` and `success` **variants** are removed. Migrate `variant="danger"` → `variant="primary" color="danger"` (and likewise for `success`); use `secondary`/`ghost` with a `color` for outlined or text-only intent buttons.

- feae3df: Table: default font size is now `--ds-font-size-md` (was `--ds-font-size-sm`), matching the base body size. Slotted cell content that inherits font size — including progress-bar labels — scales with it.

## 0.39.0

### Minor Changes

- b5aafc7: Toast: return focus and deduplicate repeats.
  - When `focusOnShow` moves focus into a toast, dismissing it (Escape, close button, or an action) now returns focus to whatever was focused when it opened — as long as focus is still inside the toast, so the user isn't yanked if they've moved on. Exposed as the `restoreFocusTo` property for manual control.
  - New `key` option on the imperative `toast()`: raising a toast whose `key` matches a still-visible one refreshes its content and restarts its timer instead of stacking a duplicate. New `resetTimer()` method on the element restarts the auto-dismiss countdown.

## 0.38.0

### Minor Changes

- dae5752: Toast: redesigned layout and keyboard accessibility to match `ds-dialog`.
  - Vertical stack: title on its own row with a `2xl` close button in the corner, full-width body, and a footer-aligned action row (previously the title, body, and actions competed for one horizontal row).
  - Data-driven action buttons now default to the `secondary` (outline) variant instead of `ghost`, so they read as actions.
  - The toast is now programmatically focusable (`tabindex="-1"`, out of the tab sequence) and dismisses on `Escape` while focused.
  - New `focusOnShow` option on the imperative `toast()` moves focus to the toast when it appears — for actionable toasts raised in response to a user action, so keyboard users land on the notification and its buttons.

## 0.37.0

### Minor Changes

- e09d7a0: Toast: `actions` now accepts a data-driven `ToastAction[]` (label + onClick + optional variant) in addition to the existing lit render function. Callers can add action buttons without hand-writing lit templates; the toast renders `ds-button`s and passes the controller to each `onClick`.

### Patch Changes

- d6d8d57: Code-quality audit pass, no public API changes:
  - Invalid form controls now use the `--ds-shadow-focus-danger` token instead of a hardcoded light-theme colour, fixing their focus ring in dark theme.
  - Duplicated CSS collapsed into shared modules (field-control chrome, alert/toast notice surface, menu-item/select-option rows, checkbox/radio toggles, group fieldsets, visually-hidden).
  - Shadow-DOM markup cleanup: wrapper spans that were restyled to block/flex are plain divs now; internal class names changed (`sr-only` → `visually-hidden`, checkbox `box` / radio `dot` → `control`, alert/toast root → `notice`). All `part` names are unchanged.
  - z-index values map to `--ds-z-index-*` tokens instead of magic numbers.
  - bar-chart and page-shell split into smaller modules; behaviour identical.

- Updated dependencies [d6d8d57]
- Updated dependencies [d6d8d57]
  - @jsekulowicz/ds-core@0.37.0
  - @jsekulowicz/ds-tokens@0.37.0

## 0.36.2

### Patch Changes

- 90c90ff: `ds-table`: cells (`.cell-content`) now use `display: flex; align-items: center` instead of `display: block`, so custom slotted content (icon scales, badges, links) centres vertically against text cells. Horizontal alignment is preserved — `align="right"`/`"center"` columns map to `justify-content`, and `text-align` still governs wrapped text.

## 0.36.1

### Patch Changes

- 7be1721: `ds-icon`: anchor the icon registry on `globalThis` (keyed by `Symbol.for`) so duplicate copies of the module share one registry. Previously a per-module `Map` could let icon registrations land in a copy that `<ds-icon>` never read — surfacing intermittently (e.g. around Vite dep re-optimization) as `unknown icon "…"` warnings and blank icons.

## 0.36.0

### Minor Changes

- c5940b0: Progress bar height change:
  - `ds-progress-bar`: the label's font size increased to default --ds-font-size-md (1rem).

## 0.35.0

### Minor Changes

- 4d2ffe0: Progress bar and table refinements:
  - `ds-progress-bar`: the label is now bare text (no chip) that **auto-flips colour at the fill boundary** — `--ds-color-bg` over the filled track, `--ds-progress-color` over the empty track — via a hard-stop gradient painted through the glyphs (`background-clip: text`), so it stays legible without any outline (works per-glyph, mid-letter). Inline icons keep their own colour, so give them their own contrast (a badge/pill). A single `--ds-progress-color` custom property (default `--ds-color-accent`) recolours the track border, the filled indicator and the label together; the empty track is `--ds-color-bg`. The default label size is now `sm` (was `xs`). The border is painted on top of the fill and the indicator no longer rounds its own corners (the track clips them), so rounded tracks no longer show a seam between the fill and the border at the corners. (The flip is left-to-right; RTL is not yet handled.)
  - `ds-table`: each cell is now rendered inside a `cell:{columnName}:{rowKey}` named slot (with the column's `render`/`field` as fallback), so consumers can project framework-rendered cell content. Requires `row-key` to be set; tables without it are unchanged.

## 0.34.0

### Minor Changes

- b9af766: Progress bar and table refinements:
  - `ds-progress-bar`: the label is now bare text (no chip) with a **crisp `--ds-color-bg` outline** (`-webkit-text-stroke` + `paint-order`) so it stays legible over both the filled and empty track; inline icons aren't stroked, so give them their own contrast (a badge/pill). A single `--ds-progress-color` custom property (default `--ds-color-accent`) recolours the track border, the filled indicator and the label together; the empty track is `--ds-color-bg`. The default label size is now `sm` (was `xs`). The border is painted on top of the fill and the indicator no longer rounds its own corners (the track clips them), so rounded tracks no longer show a seam between the fill and the border at the corners.
  - `ds-table`: each cell is now rendered inside a `cell:{columnName}:{rowKey}` named slot (with the column's `render`/`field` as fallback), so consumers can project framework-rendered cell content. Requires `row-key` to be set; tables without it are unchanged.

## 0.33.0

### Minor Changes

- 79e3959: `ds-page-shell`: tighten the mobile navigation drawer.
  - Remove the large gap between the drawer's title row and the nav links on mobile — the sidenav now sits directly under the header (previously it was pushed down by the drawer card's inter-row gap). Desktop is unaffected.
  - The mobile drawer title now matches the top bar's brand size (`--ds-font-size-lg`) instead of the drawer's larger default title.

  `ds-drawer` gains two custom properties to enable this (defaults unchanged):
  - `--ds-drawer-card-gap` — gap between the title row, body and footer (default `--ds-space-3`).
  - `--ds-drawer-title-font-size` — title text size (default `--ds-font-size-xl`).

## 0.32.0

### Minor Changes

- e9addf3: Rework the font-size scale for readability and consistency.

  **Tokens** (`@jsekulowicz/ds-tokens`):
  - Removed `--ds-font-size-3xs` (11px) and `--ds-font-size-2xs` (12px). Remap `2xs` usages to `xs` — the new `xs` equals the old `2xs` value, so no visual change.
  - Retuned the scale to a rounder progression: `xs` 12px, `sm` 14px, `md` 16px, `lg` 20px, `xl` 24px, `2xl` 28px, `3xl` 32px, `4xl` 48px, `5xl` 64px. Value changes: `xs` 13→12px, `lg` 18→20px, `xl` 22→24px, `3xl` 36→32px.

  **Components** (`@jsekulowicz/ds-components`):
  - Body and control text now uses `md` (16px) by default. Buttons, text fields, text areas, selects, searchable selects, tabs, nav items, menu items and select options render at 16px regardless of `size` — the previous per-size font shrinking on controls is gone (a `size="sm"` button/input is no longer 12–13px).
  - Alert and toast titles bump to `lg` to stay above the larger body text.
  - Tooltip text goes from 12px to `sm` (14px).
  - Checkbox and radio labels stay at `sm` (14px), consistent with form-field labels. Segmented control option labels also stay at `sm` (they are compact toggles, not primary buttons). Labels, descriptions, helper/meta text, tables and breadcrumbs also keep their smaller sizes for density.

- e9addf3: Add sizing utility classes that reference the existing `--ds-space-*` scale, for width, height and square dimensions.
  - `.ds-w-{n}`, `.ds-h-{n}`, `.ds-size-{n}` (square) over the full space scale (`0`–`32`).
  - Keyword sizes: `.ds-w-auto|full|screen|min|max|fit` and the matching `.ds-h-*`, plus `.ds-size-full`.
  - Constraints: `.ds-min-w-*`, `.ds-min-h-*`, `.ds-max-w-*`, `.ds-max-h-*`.

  Shipped as a separate, independently-importable file (`@jsekulowicz/ds-components/css/utilities/sizing.css`) and included in the `css/utilities.css` barrel. All classes live in `@layer ds.utilities` with plain class selectors, so a consumer-side purge/content-scan step can eliminate unused classes.

### Patch Changes

- Updated dependencies [e9addf3]
  - @jsekulowicz/ds-tokens@0.32.0

## 0.31.0

### Minor Changes

- b47cf5f: `ds-page-shell`: add a `header-status` slot for indicator widgets (rendered in the top bar before `header-actions`), a `mobile-menu-button-position` prop (`start` | `end`, default `end`) that places the mobile navigation toggle as a peer of the action buttons via DOM order, a `menu-toggle` CSS part, and a `--ds-page-shell-menu-toggle-size` custom property to size the toggle.

## 0.30.0

### Minor Changes

- a1ff5f7: Add `4xl` icon size (1.875rem) to `ds-icon`.

## 0.29.0

### Minor Changes

- 74a4eff: Add `char-count` support to text field and text area components.

## 0.28.0

### Minor Changes

- cfafcce: New `ds-text-area`: a multi-line text input that shares the styling, label/description/error, and native form participation of `ds-text-field`. A `rows` prop sizes the field to exactly that many text rows, and a `resize` prop (`none` by default, or `vertical`) controls whether the user can drag it taller.

## 0.27.0

### Minor Changes

- c3e2918: ds-select and ds-searchable-select accept a `hint` — an informative note rendered at the top of the open dropdown (sticky above the options, `part="hint"`, `role="note"`). Use it to explain, for the whole menu, why a choice is unavailable, so the reason is visible the moment the dropdown opens rather than only on hovering a disabled option.
- 1a6f1c0: ds-select and ds-searchable-select options accept a `disabledReason` — shown as a hover tooltip and exposed to screen readers (announced when the option is reached by keyboard), so a disabled option can explain why it can't be picked.

## 0.26.0

### Minor Changes

- 5f22d3f: ds-searchable-select now renders its dropdown in the top layer via the Popover API and CSS anchor positioning, matching ds-select. The listbox escapes `overflow`/scroll-container clipping and flips above the trigger when there's no room below, so a select near the bottom of a scroll panel no longer opens off-screen.

  Both ds-select and ds-searchable-select now close their dropdown when focus leaves the combobox — tabbing out of the field, or onto the clear button, dismisses the open list instead of leaving it stuck open.

## 0.25.0

### Minor Changes

- d37e755: Add `input-label` to `ds-select`, mirroring `ds-text-field`. It sets the trigger's accessible name without rendering a visible stacked label, so a select can carry a compact inline label (e.g. alongside its own text) instead of the stacked one. The no-label accessibility warning now accepts either `label` or `input-label`.

### Patch Changes

- a78aeb3: Fix `ds-menu-button` dropdown clipping and overflowing the viewport. The panel is now shown via the Popover API (`popover="manual"`), so it renders in the top layer and escapes `overflow: hidden`/scroll ancestors, and it is positioned with CSS anchor positioning that flips into view near a viewport edge — mirroring `ds-select`. UA popover defaults (border, padding, background, margin) are reset on the panel so only the inner `ds-menu` surface shows.

## 0.24.0

### Minor Changes

- 3a2fa00: Add `ds-range-input`: an accessible slider atom for picking a numeric value within a min/max range. Built on a native `<input type="range">` with form participation via ElementInternals, it supports `min`/`max`/`step`, `sm`/`md`/`lg` sizes, an optional `show-value` output, label/description/error, and consumer-controlled `invalid` state. Emits `ds-input` (while dragging) and `ds-change` (on commit) with a numeric `value` detail. When `disabled`, the control stays focusable and exposes `aria-disabled="true"` so assistive tech can find and announce it, while keyboard and pointer interaction are blocked.

## 0.23.1

### Patch Changes

- 270fe6a: ds-searchable-select now truncates a long selected value with an ellipsis instead of hard-clipping it (the input still scrolls normally while focused and typing).
- fe44fc7: Selected tiles in a multiple ds-select (and ds-searchable-select) now grow to the full row width before ellipsizing, instead of being hard-capped to a narrow fixed width that wrapped early and wasted the rest of the row. Long labels still truncate with an ellipsis, preserved whether the dropdown is open or closed.

## 0.23.0

### Minor Changes

- 89fbba2: ds-select and ds-tooltip now position their popovers with CSS anchor positioning instead of JS. The dropdown/bubble stays glued to its trigger on scroll without any script, matches the trigger width (select), flips to the opposite side when there's no room, and slides to stay within the viewport near a screen edge — fixing the off-screen overflow when a trigger sits near an edge. Requires a browser with CSS anchor positioning support (Chromium 125+, Safari 26+, recent Firefox).

## 0.22.0

### Minor Changes

- b0fdd8d: ds-select and ds-searchable-select dropdown options now wrap long primary text onto multiple lines instead of truncating it with an ellipsis, so long labels (e.g. full clue sentences) can be read in full. The option keeps its single-line height as a baseline and grows only when the text wraps; the closed trigger still truncates. The ds-select dropdown now matches the trigger's width (clamped to the viewport, with its left edge kept on-screen) instead of growing to the widest option — so long options wrap within the menu rather than pushing it past the trigger or off the side of a narrow/mobile viewport.

## 0.21.0

### Minor Changes

- 1a0aa68: ds-select and ds-searchable-select emit `ds-scroll-end` once each time their option listbox is scrolled near the bottom (re-armed after scrolling away or reopening). Hook for consumers that paginate options with infinite scroll.

## 0.20.0

### Minor Changes

- 78ba1e1: Enhance `ds-select` and `ds-searchable-select` with sizing, option icons, and a leaner empty-label layout.
  - **Size**: add a reflected `size` property (`sm` | `md` | `lg`) that drives the trigger height via `--ds-select-size`, matching `ds-button` sizing. Defaults to `md`.
  - **Option icons**: `SelectOption` gains an optional `icon` field (`{ name: string; color?: string }`). The icon renders in the dropdown option rows, in the `ds-select` trigger for the selected value, and as a leading adornment in the `ds-searchable-select` trigger. Per-option `color` customizes the icon color.
  - **Selected icon overrides the leading slot**: when a single option with an icon is selected, its icon takes precedence over any consumer-provided `slot="leading"` content (consistent across both components).
  - **Multi-select tiles**: each selected tile shows its option's icon (`ds-icon`, `size="md"`), and the tile remove control now uses `ds-icon name="x-mark"` (`size="sm"`).
  - **Empty label**: when `label` is empty the `<label>` element is no longer rendered, removing the `4px` label gap and reducing the component's overall height.
  - **Search re-entry fix** (`ds-searchable-select`): typing or pressing Backspace while the input keeps focus but the dropdown is closed (after pressing Escape or selecting an option) now re-enters search mode instead of swallowing the keystroke — starting from an empty query (Backspace/Space) or the typed character.

## 0.19.1

### Patch Changes

- 117af3a: Fix `ds-nav-item` children of a `ds-nav-group` losing their start indentation in
  expanded (non-compact) sidenavs. The `:not([compact])` guard was placed as a bare
  compound selector alongside `:host(...)`, so it never matched the featureless shadow
  host and the indentation rule was dropped entirely. Moving the guard inside `:host()`
  (`:host([role='listitem']:not([compact]))`) restores the indent in expanded mode while
  keeping compact items centered.

## 0.19.0

### Minor Changes

- 0ee579a: Add opt-in desktop start and end aside controls to `ds-page-shell`, including compact and hidden
  states, mirrored border-aligned buttons, smooth collapse and expand animations, scroll fades, and
  the `ds-aside-state-change` event with its React wrapper callback.

  Prevent clickable `ds-table` rows from activating after users drag or select cell text.

## 0.18.2

### Patch Changes

- 73112b5: Make `ds-segmented-control` use regular buttons by default and add a `small` property for compact buttons.

## 0.18.1

### Patch Changes

- 15fb39c: Render breadcrumb items without an href as non-link text.

## 0.18.0

### Minor Changes

- d3ca1fd: Generate Heroicons 24/solid variants for every glyph, available under the `<name>-solid` icon name.

### Patch Changes

- 63c0ebd: Use `--ds-radius-sm` instead of `--ds-radius-full` for the progress bar track and fill, keeping the right side of the fill square until progress reaches 100%.

## 0.16.2

### Patch Changes

- 5fcde03: Improve `ds-table` keyboard and screen reader behavior for clickable rows, sorting, responsive stack layout, and loading states.
- 3a29037: Improve visible focus rings for table sort controls, pagination controls, and clickable rows.
- 3dd1dda: Round table last-row edge cells so focused clickable rows follow the table container shape.
- 7bb55e3: Limit clickable row focus styling to the row action itself so focused child controls do not receive duplicate row rings.

## 0.16.1

### Patch Changes

- cf6d02a: Fix the `ds-segmented-control` focus ring being clipped by the neighbouring
  segment. The focused segment is now lifted above its siblings so the full ring
  is visible on all sides, including against an adjacent selected (accent)
  segment.

## 0.16.0

### Minor Changes

- fd04da6: Add proper radiogroup keyboard navigation (roving tabindex) to
  `ds-segmented-control` and `ds-radio-group`. Each control is now a single
  `Tab` stop that lands on the selected option; `←/→/↑/↓` and `Home/End` move
  between options with selection following focus, wrapping at the ends and
  skipping disabled options. This matches the WAI-ARIA radiogroup pattern (and
  makes `ds-radio-group` behave as its docs already described).

  Supporting changes: `ds-button` can now forward `tabindex` to its inner
  button (alongside the existing `role`/`aria-checked` forwarding) and exposes a
  `focus()` that delegates to it; `ds-radio` gains a `tab-stop` property and a
  delegating `focus()`. A shared `resolveRovingTarget` helper holds the
  navigation math.

  `ds-checkbox-group` is intentionally left unchanged — independent checkboxes
  should each remain in the tab order per the APG, rather than adopting roving
  tabindex.

- fd04da6: `ds-segmented-control` now renders a visible field `label` and an optional
  `description`, matching the layout of other form fields (`ds-select`,
  `ds-text-field`). Segments are built from small `ds-button`s instead of
  bespoke native buttons, so they inherit the design system's button styling,
  sizing and focus states, and stretch to share the track evenly.

  `ds-button` gains `role` / `aria-checked` forwarding (bound as properties) so
  it can act as a radio within the segmented control's `radiogroup` — the role
  and checked state land on the focusable element, never duplicated onto the
  host.

## 0.14.0

### Minor Changes

- 7aff821: Add `ds-segmented-control`: a single-select segmented control rendering a
  connected row of mutually-exclusive options, each with an optional leading
  icon. Token-styled (no hardcoded colors or radii) and theme-aware, it's an
  inline alternative to a dropdown for a small set of choices and emits
  `ds-change` with `{ value }`.

### Patch Changes

- Updated dependencies [6a809dd]
  - @jsekulowicz/ds-tokens@0.14.0

## 0.13.3

### Patch Changes

- 0829ac5: `ds-dialog`, `ds-drawer`: the body scroll fade is now driven by a small
  `ScrollFadeController` (a `scroll` listener + `ResizeObserver` + `MutationObserver`,
  rAF-throttled) instead of a scroll-progress timeline. It sets
  `--ds-scroll-fade-top` / `--ds-scroll-fade-bottom` from the real scroll position,
  so the content mask fades the bottom edge while more is below, the top edge once
  scrolled, and NOTHING when the content fits — fading content into the background
  (theme-aware, works in light and dark) with no phantom fade on non-scrollable
  content, including a dialog whose scrollable form is swapped for a short
  confirmation. `ds-table` keeps its existing fade.
- 5b3ae65: Share the scroll-fade across `ds-dialog`, `ds-drawer` and `ds-table`. The
  gradient is now defined once as `--ds-scroll-fade-mask` (tunable via
  `--ds-scroll-fade-depth` and `--ds-scroll-fade-offset`), the identical card-body
  scroll styles live in one place, and all three are driven by the same
  `ScrollFadeController` — the table no longer uses a scroll-progress timeline, so
  a short, non-scrolling table no longer shows a phantom fade either. The fade is
  also deeper now (`--ds-space-8`) for a more obvious cue.

## 0.13.2

### Patch Changes

- db10aec: `ds-table` `scroll-body`: in the stacked (mobile) layout the header is hidden, so
  the top fade is no longer offset by the header height — it now fades from the
  very top like the dialog and drawer.

  The scroll-driven fade keeps its original at-rest cues: the top edge fades once
  you scroll down, and the bottom edge fades while there is more content below.
  (Reverts the earlier experiment that hid the resting-edge fade.)

## 0.13.1

### Patch Changes

- 92ed746: `ds-dialog`, `ds-drawer`, `ds-table`: the scroll-driven fade no longer shows a
  phantom fade on content that isn't scrollable. The resting keyframe now paints
  no fade, so a panel that fits its content stays clean even on engines that clamp
  an inactive scroll-progress timeline to its 0% keyframe instead of deactivating
  it. Trade-off: a scrollable surface no longer shows the bottom fade at its exact
  resting top (it appears as soon as you scroll).

  `ds-table` `scroll-body`: in the stacked (mobile) layout the header is hidden, so
  the top fade is no longer offset by the header height — it now fades from the
  very top like the dialog and drawer.

## 0.13.0

### Minor Changes

- b40e335: `ds-table`: add a `scroll-body` attribute. When set, the body scrolls under a
  pinned header (the `footer` slot stays pinned too). The scrollbar is hidden and
  overflow is signalled by scroll-driven top and bottom fades (about half a row
  deep so the cue stays visible), with the top fade offset below the header so it
  dims the body, not the header. The header pins to a fixed, CSS-configurable
  `--ds-table-header-height` (no JS measurement), and natural `table-layout: auto`
  column widths are preserved, and headers never wrap so the header row keeps a
  constant height. The overscroll bounce is suppressed so the rubber-band does
  not glitch against the pinned header and scroll-fade. The host must be given a
  bounded height by its container (e.g. `flex: 1` in a flex column).

  Header and body cell padding is slightly reduced (`--ds-space-2 --ds-space-3`)
  for denser rows. The scroll-driven fade used by `ds-dialog`, `ds-drawer` and
  `ds-table` is now a single shared definition (`--ds-scroll-fade-top` /
  `--ds-scroll-fade-bottom` + the `ds-scroll-fade` keyframes).

## 0.12.0

### Minor Changes

- e3f3ff1: Add `ds-progress-bar`, a determinate horizontal progress indicator.
  - `value` / `max` drive the fill (clamped to 0–100%); the track exposes
    `role="progressbar"` with `aria-valuemin` / `aria-valuemax` / `aria-valuenow`.
  - A default slot renders an optional label on a small card-like chip centred
    both ways over the bar, so the text stays legible regardless of the fill
    colour behind it. The chip is hidden automatically when no label is provided.
  - The bar is `1.5rem` tall by default and filled with `--ds-color-success`.
    Both are overridable via CSS parts: `::part(track)` for height (and track
    background/radius), `::part(indicator)` for the fill colour, and
    `::part(label)` for the chip.

## 0.11.3

### Patch Changes

- 9d2d6b4: - `ds-radio` and `ds-checkbox` now render crisply and stay centred on 1x / scaled external monitors. The controls used a `1.5px` border and fractional `rem` dimensions, which don't land on the device-pixel grid at 100% zoom: the browser splits the half-pixel border unevenly (shifting the dot off-centre) and offsets the checkbox tick by a fractional amount (blurring its diagonal edge). Both controls now use a `2px` border and integer-resolving sizes (`1rem` box, `0.5rem` radio dot, `1rem` tick) so every offset is a whole pixel.
  - Indicators (`ds-radio`'s dot and `ds-checkbox`'s tick) keep their size next to wide labels (`flex-shrink: 0`).
  - The control label uses `line-height: 1` so the 16px box defines the row height and lands on a whole pixel. Previously the box was vertically centred against the inherited (fractional) text line box, nudging it onto a half-pixel — invisible for the round radio dot but enough to smear the checkbox tick's diagonal edge on a 1x display.

## 0.11.2

### Patch Changes

- 67b6139: - `ds-drawer`'s close button now sits in its natural flex position inside the title row, vertically centred with the title. Removed the negative-margin offset that was carried over from `ds-dialog`; that offset was there to compensate for the dialog's 24px card padding pulling the X button away from the corner, but the drawer's title row owns its own padding (and is often 0-padded in the page-shell sidenav case), so the offset just produced a misaligned button.
- 87d2316: - `ds-drawer` no longer shows a 1px white strip around the card. The previous `border-color: transparent` on `ds-card::part(card)` kept a 1px border _width_, and ds-card's white background filled the border area via the default `background-clip: border-box`. Replaced with `border: 0`.
  - `ds-drawer`'s title row now vertically centres its slotted brand and close button. The h2 wrapping the title slot had its default line-height inflating the row's height, pushing content to the baseline. Made `.title-text` a flex container with `align-items: center` and `line-height: 1` so the title row collapses to the actual content height and `align-items: center` on the title row can do its job.

## 0.11.1

### Patch Changes

- 7514ee2: - `ds-drawer`'s `.card` now fills the dialog's full viewport height (`height: 100vh / 100dvh`) instead of sizing to its content. Fixes a regression where short drawer content (e.g. a 4-item sidenav in `ds-page-shell`'s mobile nav) caused the visible drawer to stop partway down the screen, leaving the page bleeding through below the drawer's bottom edge.
  - New `--ds-drawer-title-min-height` CSS variable on `ds-drawer` so consumers can match the title row to their surrounding chrome height.
  - `ds-page-shell`'s mobile-nav drawer now sets `--ds-drawer-title-min-height: 48px` and `--ds-drawer-title-padding: 0 var(--ds-space-4)` so the title row is the same height as `ds-top-bar` (48px). Before this fix the title row was visibly taller than the topbar because its block padding inflated the natural height of the slotted brand element.

## 0.11.0

### Minor Changes

- 3040b76: - `ds-drawer` now exposes CSS custom properties so consumers can theme the title-row chrome and remove the default card padding when the drawer's content (e.g. a navigation list) wants to reach the panel edges. New vars:
  - `--ds-drawer-card-padding` (default `var(--ds-space-6)`) — controls the inset of all drawer content inside the underlying `ds-card`. Set to `0` to let slotted body content go full-width and let the title-row chrome paint edge-to-edge.
  - `--ds-drawer-title-bg` (default `transparent`) — title-row background.
  - `--ds-drawer-title-fg` (default `inherit`) — title-row foreground; also applied to the close button so the icon keeps contrast against a coloured background.
  - `--ds-drawer-title-border-color` (default `transparent`) — bottom border on the title row.
  - `--ds-drawer-title-padding` (default `0`) — inline / block padding on the title row, useful when `--ds-drawer-card-padding` is `0` so the title row carries its own breathing room.
  - `ds-page-shell`'s mobile-nav drawer now wires those vars through from the existing `--ds-page-shell-drawer-header-bg` / `-fg` / `-border-color` contract that was preserved from the pre-0.10.0 page-shell. Consumer apps that set those vars on the page-shell host (e.g. xwords' `AppShell.vue` mapping them to its topbar colours) get the same blue-header / themed drawer look back without any app-side changes. The card padding is force-set to `0` for the page-shell drawer use case so sidenav items reach the drawer's inline edges.

### Patch Changes

- 6919eae: - `ds-dialog` and `ds-drawer` body now scrolls when content overflows the modal's height cap. The previous `ds-card::part(card) { height: 100%; max-height: 100% }` chain didn't resolve reliably through `ds-card`'s `display: block` host — when the percentage broke, `.card` sized to its content, the body's `flex: 1 + overflow-y: auto` had no height to scroll against, and overflowing content painted outside the dialog. Replaced both percentages with an explicit viewport-based cap (`min(90vh, 720px)` for dialog, `100dvh` for drawer) so the body always has a constrained parent height to flex inside of.
  - `ds-dialog` now also has an 8px minimum horizontal gutter on narrow viewports. Switched `width: 100%` to `width: calc(100% - var(--ds-space-4))` — native `margin: auto` continues to centre the dialog within whatever space remains after `max-width` caps it, so wider viewports are unchanged.

## 0.10.0

### Minor Changes

- 0fcebad: - New `ds-drawer` molecule: edge-anchored modal panel built on the native `<dialog>` element, mirroring `ds-dialog`'s API and chrome. Pinned at `side="start"` or `side="end"`, sized via `size="sm" | "md" | "lg"` (capped at `90vw` on narrow viewports), with the same sticky title row, scrolling body and footer slots, and the same `square sm` close-button affordance you get in `ds-dialog`. Inherits all of `ds-dialog`'s free benefits from the native `<dialog>`: top-layer rendering (escapes ancestor overflow/clip), focus trap, Escape-to-close, automatic `aria-modal`. Slide-in animation via CSS transform + `@starting-style`, slide-out via `transition-behavior: allow-discrete`. Body region uses the same focus-ring escape trick as `ds-dialog` (`padding-inline` + matching negative `margin-inline`) so focused full-width children's outlines paint fully. Replaces the need for bespoke teleported `<aside>` drawers in consumer apps.
- c9c7c44: - `ds-page-shell`'s mobile navigation now wraps its `aside` slot in a `ds-drawer` instead of hand-rolling its own slide-in chrome. This unifies the visual language across mobile nav and consumer-built drawers (same square `sm` close button, same backdrop, same animation), and the mobile nav inherits all of `ds-drawer`'s free benefits: native focus trap, top-layer rendering, automatic `aria-modal`, Escape-to-close. The bespoke `.mobile-backdrop` element, `.drawer-header` row, and all mobile-drawer positioning/animation CSS were deleted.

  **Breaking changes to the parts API:**
  - Removed parts: `drawer-header`, `drawer-brand`, `drawer-close`. Consumers styling these directly will need to migrate to `ds-drawer`'s own parts (`close-button`, etc.) via the page-shell's `aside` part, e.g. `ds-page-shell::part(aside)::part(close-button)`.
  - Removed CSS custom properties: `--ds-page-shell-drawer-header-bg`, `--ds-page-shell-drawer-header-fg`, `--ds-page-shell-drawer-header-border-color`, `--ds-page-shell-drawer-header-height`, `--ds-page-shell-drawer-close-hover-bg`. The drawer header is now `ds-drawer`'s title row inside its own shadow DOM; restyle through `ds-drawer`'s tokens or its `close-button` part instead.

  **Preserved public API:**
  - `drawer-brand` slot (now forwards into `ds-drawer`'s `title` slot)
  - `menu-toggle` button + `aria-expanded`
  - `data-mobile-nav-open` host attribute
  - `aside` part name (now applies to the `ds-drawer` element in mobile layout, plain `<aside>` in desktop)
  - All desktop-layout behavior unchanged.

### Patch Changes

- 8e3d42b: - Dropped the `backdrop-filter: blur(2px)` from `ds-dialog` and `ds-drawer`'s `::backdrop`. The dark overlay alone is enough to signal modality, the blur was decorative, and removing it cuts paint cost on lower-end devices. With no blur, the page-behind-modal looks less visually busy on the rare occasion that the user scrolls _over the backdrop_ (which is allowed by design — modal content's own scroll is still contained by `overscroll-behavior: contain` on the body, but scrolling over the backdrop is now treated as a deliberate user choice to look at the page, the same way Notion / Linear / GitHub modals behave).
- 6053562: - Closed `ds-dialog` and `ds-drawer` no longer render their content inline below the page. The flex-column rule I added previously to make the body scroll on short viewports was applied to `dialog` unscoped, which overrode the UA's `dialog:not([open]) { display: none }` default — so storybook docs pages (and any consumer with a closed dialog in the DOM) would show the dialog's title and content rendered inline alongside its trigger. Scoped the rule to `dialog[open]` so closed dialogs stay hidden by the UA default; open dialogs still get the flex column for height-cap propagation.
  - Bumped the body fade-mask zone from `var(--ds-space-5)` to `var(--ds-space-7)` on both `ds-dialog` and `ds-drawer`. The previous size was readable but easy to miss against light backgrounds; the bigger band makes the "more content here" cue noticeably more obvious without crossing into "feels cropped" territory.
- ae94a65: - `ds-dialog` and `ds-drawer` no longer leak scroll to the page behind them. Wheel/touch scrolling at the top of the body when there's nothing above (or in a body that doesn't overflow at all) used to chain up to the document and shift the underlying page, even though the modal itself was on top. Added `overscroll-behavior: contain` on the scrollable body part — the scroll stops at the modal's boundary instead of escaping to whatever's behind it.
- fa21a3b: - `ds-dialog` and `ds-drawer` no longer rely on a `padding-block` buffer to keep their body edges sharp at rest. The fade-mask is now driven by an actual scroll-progress timeline (`animation-timeline: scroll(self)`), so the top fade only appears once the user has scrolled and the bottom fade flips off as you reach the end of the content. With no scroll progress = no top fade and no bottom fade, content sits sharp against the body edges. The `padding-block: var(--ds-space-8)` (32px) buffer that v0.9.x added has been removed entirely, recovering ~64px of vertical real estate per modal. Implementation uses two `@property`-declared color custom properties (`--ds-{dialog,drawer}-body-top-fade` / `-bottom-fade`) so the keyframes can crossfade gradient stops instead of jumping. Falls back gracefully on browsers without `animation-timeline` support: the initial-values render both stops opaque (no fades), so older browsers just see a hidden scrollbar with natural content truncation.
- 08eea74: - `ds-dialog` and `ds-drawer` bodies hide the native scrollbar and signal overflow with a soft top / bottom fade-mask instead. Before, the native vertical scrollbar floated mid-way inside the card's right padding (a side-effect of the focus-ring escape padding-margin trick), which looked uncanny. The bar is now hidden via `scrollbar-width: none` + `::-webkit-scrollbar { display: none }`, and a `mask-image` linear-gradient fades the top and bottom edges of the body. A matching `padding-block: var(--ds-space-3)` keeps content out of the fade zone at rest so edges stay sharp when nothing overflows; when content scrolls past that buffer it visibly fades into transparency, indicating more content above or below. Aligns with Linear, Notion and most modern modal surfaces.
- ef79e77: - `ds-dialog`'s body now reliably scrolls when content exceeds the dialog's max-height, including on short mobile viewports. The native `<dialog>` element was given `max-height: min(90vh, 720px)` and `overflow: visible` but no explicit `height`, and the inner `ds-card` used `height: 100%` to fill — but `height: 100%` only resolves against a parent with an _explicit_ height, not just `max-height`, so it computed to `auto`, `ds-card` sized to its content, and the body's `flex: 1 + overflow-y: auto` never got a height to scroll against. Overflowing content painted visibly past the dialog edge instead, most noticeably on mobile where `90vh` actually bit. Switched `<dialog>` to `display: flex; flex-direction: column` and `ds-card` to `flex: 1; min-height: 0` so the height cap propagates and the body scrolls.
- c3f9db5: Expose PageShell mobile drawer header parts and theme hooks so apps can align drawer chrome with their top bar.
- ff76ccc: Default PageShell to a fluid content width. PageShell and SettingsPage stories now use the fluid default, with one PageShell story explicitly showing the capped layout opt-in.

## 0.9.13

### Patch Changes

- 3cda329: - `ds-dialog`'s body now reliably lets focus rings on full-width children (`ds-select`, `ds-text-field`, etc.) escape its inline clip box, even in browsers where `overflow-clip-margin-inline` is silently ignored. Replaced the previous `overflow-clip-margin-inline` declaration — which the spec says applies to a single clipped axis, but which renders inconsistently across recent Chromium/Firefox/Safari builds — with a `padding-inline: var(--ds-space-2)` + matching negative `margin-inline` pair. The scrollport edge moves outward 8px past the original content edge so focused children's box-shadow rings paint inside it, while the negative margin keeps the visible content area exactly where it was. No reliance on a partially-supported CSS property.

## 0.9.12

### Patch Changes

- ff033eb: - `ds-dialog`'s body now actually lets focus outlines escape its inline padding edge. The previous fix added `overflow-clip-margin` but kept `overflow-y: auto`, and per spec `overflow-clip-margin` only applies when `overflow` is `clip` — so it was a no-op and a focused `ds-select` or `ds-text-field` still had its left/right outline shaved off. Switched to `overflow-x: clip; overflow-y: auto` with `overflow-clip-margin-inline`, which gives outlines ~8px of breathing room on the inline axis while preserving block-axis scrolling.
- 05278e7: - `ds-page-shell`'s `aside` and `main` regions no longer clip focus outlines on the inline axis. The aside already used `overflow-x: clip; overflow-y: auto;` so a focused `ds-nav-item` near the inline edge had its left/right outline shaved off; added `overflow-clip-margin-inline: var(--ds-space-2)` to let outlines escape while preserving the vertical scroll. `main` was `overflow: auto` (both axes scroll), where `overflow-clip-margin` has no effect by spec — switched it to `overflow-x: clip; overflow-y: auto` so the inline axis stops being a scrollport and outlines get the same breathing room. Consumers who relied on horizontal page scrolling now need to enable it on their own wrapper.

## 0.9.11

### Patch Changes

- a08e779: - `ds-dialog`'s body region no longer clips focus outlines (or any other decoration that extends a few pixels beyond a child's border box). The body needs `overflow-y: auto` for scroll, and `overflow-y` clipping applies to both axes by spec, so previously a focused `ds-select` or `ds-text-field` inside a dialog showed its top/bottom outline but had the left/right sides shaved off where they crossed the body's padding edge. Added `overflow-clip-margin: var(--ds-space-2)` so non-scrolling overflow (outlines, ring decorations, popover shadows) gets ~8px of breathing room beyond the clip box before being trimmed; scrolling content still clips at the same boundary it did before.

## 0.9.10

### Patch Changes

- 89ba94e: - `ds-card`'s `.body` now grows to fill leftover height (`flex: 1`) regardless of orientation. Previously this only applied to horizontal cards, which meant that when a parent grid or flex container stretched several vertical cards to a common height, their bodies stayed content-sized and their actions / footer rows ended up at different Y positions — `Card A` footer halfway down, `Card B` footer at the bottom, etc. With body growing, the bottom block (actions, footer) is anchored to the card's bottom edge so footers line up across rows. Cards in an auto-height context are unchanged — body still wraps its content because there's no leftover space to absorb. The narrow-container override that resets body back to `flex: unset` for horizontal cards is unchanged.
- 3537373: - `ds-dialog`'s header close button is now a `ds-button` (variant=ghost, size=md, square) with the `x-mark` icon instead of a hand-rolled `<button>` + inline SVG. Same `part="close-button"` exposure, same `Close` aria-label, and clicks still emit `ds-close` with `{ returnValue: 'close' }`. Visual upshot: the hit area grows from 32px to ds-button's sm size, hover / focus / disabled states match every other action in the system, and the button sits closer to the card's top-right corner via negative margin offsets that absorb part of `ds-card`'s padding instead of leaving the X stranded mid-padding. The X icon's size is now 2xl.

## 0.9.9

### Patch Changes

- a317876: - `ds-dialog` normalises any element slotted into the `title` slot. Previously a consumer who wrote `<h2 slot="title">Foo</h2>` (a perfectly reasonable semantic choice) got the inner heading's UA defaults applied on top of the dialog's own `.title-text` styling — a `font-size: 1.5em` compound that made the title visibly larger than `--ds-font-size-xl`, plus large UA `margin-block` that pushed the dialog body down. Added a scoped `.title-text ::slotted(*) { font: inherit; margin: 0; letter-spacing: inherit; }` so plain text, spans, and h1-h6 all render at the dialog's intended size with no extra spacing.
- 81e2db9: - `ds-select` now renders its dropdown via the Popover API. Browsers that support `HTMLElement.prototype.showPopover` hoist the listbox into the top layer, so it escapes any `overflow: hidden` / `overflow: auto` ancestor (dialogs, scroll containers, fixed-height panels) instead of being clipped or expanding the container. JS positions the popover under the trigger via `position: fixed` and the trigger's bounding rect, flipping above when there isn't enough room below. Scroll and resize listeners re-position the popover while it's open, and the listeners self-clean on close / disconnect. Browsers without Popover API support keep the existing in-flow `position: absolute` behaviour so they still work — they just clip in dialogs as before.

## 0.9.8

### Patch Changes

- 08486eb: - `ds-table-pagination` no longer flashes its active page button back to the muted surface colour on hover. The generic `button:hover:not(:disabled)` rule was outranking the `[aria-current="page"]` rule on specificity, so the navy/accent active state was overwritten with grey as soon as the pointer touched it. Added an explicit `button[aria-current="page"]:hover:not(:disabled)` step using the existing `--ds-color-accent-hover` token, so the active button stays on-brand throughout hover.

## 0.9.7

### Patch Changes

- d72c7ef: - `ds-table-pagination` now adapts to narrow containers automatically. A ResizeObserver flips the new reflected `compact` attribute on whenever the host renders below ~480px. In compact mode the Previous / Next buttons collapse to icons only (their text label is hidden but stays in the DOM so consumers can re-show it via `::part(prev-next-label)`), the visible page range tightens to "first … current … last", and `sibling-count` is forced to 0. The `compact` boolean property / attribute can also be set explicitly by consumers if they want to opt into the layout at wider widths.
  - `buildPaginationRange` no longer silently clamps `maxVisiblePages` up to 5. The minimum is now 3, which is what the new compact mode needs. Callers that were already passing 5+ are unaffected.
  - The Previous / Next button now exposes its slotted label through a new `prev-next-label` csspart, so consumers can target the text region (e.g. to keep labels visible at narrow widths) without leaking into other parts of the button.

## 0.9.6

### Patch Changes

- 2349175: - `ds-table` no longer renders its `toolbar` and `footer` wrapper divs when nothing is slotted into them. Previously both wrappers were always in the DOM (just hidden via `:empty { display: none }`), which gave them part(toolbar) / part(footer) presence even when unused and could interfere with consumer CSS that targets those parts. The component now mirrors the existing `caption` slot pattern: a MutationObserver tracks whether any element with `slot="toolbar"` or `slot="footer"` is present and skips rendering the wrapper otherwise.

## 0.9.5

### Patch Changes

- 29debdf: - Expose the `<table>`'s outer scroll wrapper as `part(scroll)` on `ds-table`. Consumers can now delegate vertical scrolling to it (or re-target the scroller entirely) without having to break the table layout from outside. Useful for fixed-header + scrolling-tbody patterns where the host needs to be a flex column and the scroll wrapper needs to carry the remaining height.

## 0.9.4

### Patch Changes

- 4d01634: - Move nested `ds-nav-group` item indentation onto each child nav control and add spacing between the group heading and its nested items.

## 0.9.3

### Patch Changes

- 84314fc: - Stretch `ds-nav-item` controls to full width when rendered inside `ds-nav-group`.
- 1dcaf00: - Move nested `ds-nav-group` item indentation onto each slotted `ds-nav-item` and add spacing between the group heading and its nested items.

## 0.9.2

### Patch Changes

- baf76ce: - Render the internal `<caption>` element only when `slot="caption"` content is provided.
  - Add `responsive="stack" | "scroll"` to `ds-table`, defaulting to stacked rows in narrow containers.
  - Make the table skeleton use compact stacked cards in narrow containers when responsive stacking is enabled.
  - Align stacked table skeleton cells with the real label/value mobile layout and allow long stacked content to wrap.

## 0.9.1

### Patch Changes

- 9b0edc7: - Treat `ds-table` `loading` as a boolean property without reflecting it to a string attribute.
  - Parse `loading="false"` and `loading="0"` as false for string-based integrations.
  - Prioritize the skeleton state when `loading` is true and no rows are present; keep the loading overlay for refreshes with existing rows.

## 0.9.0

### Minor Changes

- a4d7075: - Make `lg` the default `ds-icon` size and use a distinct rem-based size scale from `sm` through `3xl`.
  - Add table loading states with a customizable `loading` slot and skeleton fallback rendering while columns are not initialized.
  - Tune `ds-skeleton` shimmer timing, make the animation loop seamless, and disable shimmer for reduced-motion users.
  - Add opt-in token-based utility CSS entry points for spacing, layout, and typography helpers.

## 0.8.0

### Minor Changes

- acde301: - e8660bc: Increase spacings from ds-space-1 to ds-space-2 in case of leading and trailing slots and also some horizontal list elements
  - acde301: Generate and export all Heroicons outline icons as `@jsekulowicz/ds-components/icon/<name>` modules, with `icon/all` and `icon/names` helper exports.

## 0.7.2

### Patch Changes

- 8626736: Add standalone NavGroup docs, align nav group heading styles with nav items, and avoid rendering an empty nav group icon wrapper.

## 0.7.1

### Patch Changes

- 4c544df: Constrain `ds-page-shell` to the viewport so its internal main region owns page scrolling instead of the document.

## 0.7.0

### Minor Changes

- d29c384: `ds-top-bar` and `ds-footer` now wrap their content in an inner wrapper whose max-width is configurable via `--ds-top-bar-content-max-width` / `--ds-footer-content-max-width` (default `none`). Chrome (background, border, fixed height) still spans the full element width.

  `ds-page-shell` sets both properties to `var(--ds-page-shell-max-width)` on the embedded top-bar and on any slotted `ds-footer`, so on viewports wider than the shell's content cap the top-bar's brand/actions and the footer's start/end regions align with the aside + main columns below.

## 0.6.1

### Patch Changes

- f71cbfb: Give `ds-page-shell` real 16px inline padding below the desktop breakpoint instead of relying on scrollbar gutter width to approximate the mobile content spacing.

## 0.6.0

### Minor Changes

- 529dda9: Replace the former Navbar component with TopBar and align the surrounding page chrome.
  - `ds-navbar` has been removed in favor of `ds-top-bar`. The new TopBar is a simpler application chrome component with `brand` and `actions` slots only; primary navigation should live in `ds-sidenav` or other navigation components.
  - Component package imports move from `@jsekulowicz/ds-components/navbar` to `@jsekulowicz/ds-components/top-bar`.
  - React wrapper consumers should replace `Navbar` with `TopBar`.
  - `ds-page-shell` now composes `ds-top-bar` in its header, preserves the footer slot without an extra shell wrapper, and keeps main/footer/header alignment consistent.
  - `ds-footer` and `ds-top-bar` now use fixed chrome heights with symmetric inline padding.
  - Breadcrumb item focus rings have a little more horizontal breathing room.

## 0.5.4

### Patch Changes

- c2d60d1: Center `ds-page-shell` brand slot content vertically in the header.

## 0.5.3

### Patch Changes

- f5ff508: Add the `3xl` icon size at `1.75rem` and use it for design-system mobile menu buttons.

## 0.5.2

### Patch Changes

- fdb812e: Add the `user-circle` icon export, keep mobile menu triggers as bars icons while open, order mobile `ds-page-shell` header content as brand, menu toggle, then header actions, and hide `ds-navbar`'s mobile toggle when no links are slotted.

## 0.5.1

### Patch Changes

- de6c4d6: Align `ds-sidenav` and mobile drawer spacing with page-shell chrome, and add a `drawer-brand` slot for mobile drawer branding while preserving compact horizontal padding in collapsed mode.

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
  - @jsekulowicz/ds-core@0.5.0
  - @jsekulowicz/ds-tokens@0.5.0

## 0.4.1

### Patch Changes

- ba32207: Two bug fixes raised from a consumer integration:
  - **`FormControlMixin` (ds-core):** form-associated DS controls (`ds-text-field`, `ds-select`, `ds-checkbox`, `ds-radio`, …) now submit the surrounding form when **Enter** is pressed inside the field, matching native input behaviour. The host listens for `keydown` and calls `internals.form.requestSubmit()` (falling back to `closest('form')` for environments without full `ElementInternals` form association). Bare Enter only — modifier keys, IME composition, disabled state, and `textarea`-typed controls are skipped.
  - **`ds-page-shell`:** `<main>` now declares `min-width: 0` and `overflow: auto`. Without `min-width: 0`, a CSS grid item's intrinsic minimum is `auto`, so a wide descendant (long unwrapped string, wide table, `flex-wrap: nowrap` row) would push the `1fr` content track past the viewport and cause the whole page to scroll horizontally. `overflow: auto` keeps any truly oversized content scrollable inside `<main>` (rather than clipping it or letting it escape into the page chrome).

- Updated dependencies [ba32207]
  - @jsekulowicz/ds-core@0.4.1
  - @jsekulowicz/ds-tokens@0.4.1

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
  - @jsekulowicz/ds-tokens@0.4.0
  - @jsekulowicz/ds-core@0.4.0

## 0.3.1

### Patch Changes

- 25209ac: ### `ds-page-shell`: brand and main content now share the same x coordinate

  The 0.3.0 content cap left a 20 px gap between the brand text in the header and the first column of main content — header chrome had its horizontal padding on the `<header>` outer element, while main's padding was inside the centred column.

  The horizontal padding now lives on `.shell-inner` instead of `<header>`/`<footer>`, so brand, main content, and footer content all start at the same x at any viewport width. Header and footer chrome (border, sticky backdrop) still extend to the viewport edges.

- Updated dependencies [25209ac]
  - @jsekulowicz/ds-tokens@0.3.1
  - @jsekulowicz/ds-core@0.3.1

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
  - @jsekulowicz/ds-tokens@0.3.0
  - @jsekulowicz/ds-core@0.3.0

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
  - @jsekulowicz/ds-tokens@0.2.0
  - @jsekulowicz/ds-core@0.2.0
