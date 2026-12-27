# @jsekulowicz/ds-tokens

## 0.96.1

### Patch Changes

- 2bc2748: The dark theme `--ds-color-danger` and `--ds-color-danger-text` change from `#FF6852` to `#F45149`: a little darker and less orange. Text in this red keeps 4.5:1 contrast on the page background, and has about 4:1 on lighter surfaces such as `--ds-color-bg-subtle` and the danger tint. Labels on solid danger buttons stay dark.

## 0.96.0

### Minor Changes

- 4401227: Add the `--ds-color-backdrop` token. `ds-dialog` and `ds-drawer` now use it to dim the page behind them, so a theme can change the backdrop color. The dark theme uses a darker backdrop.
- 06012ea: Darken three light theme colors so text on them meets the WCAG AA contrast minimum of 4.5:1:

  - `cobalt-500`, the default `accent`: `#4A72CC` to `#456ECB`. Text on primary buttons and selected segments was 4.33:1.
  - `warning-500`, the `warning` color: `#A6620B` to `#9F5E0B`. Text on warning badges was 4.25:1.
  - `ink-400`, the `fg-muted` color: `#6B6B6E` to `#69696C`. Placeholder text in invalid fields was 4.47:1.

  The changes are small, but screenshots of your pages may differ slightly.

- 1595f95: Lighten the dark theme `--ds-color-border-strong` from `#56565B` to `#86868A`. The outlines of fields, checkboxes, radios and secondary buttons now meet 3:1 contrast in the dark theme, and stay visible when the control is disabled.
- f263cfa: New color tokens for text in a status color: `--ds-color-accent-text`, `--ds-color-success-text`, `--ds-color-warning-text` and `--ds-color-danger-text` for text on the page background or on the matching tint, and `--ds-color-success-fg`, `--ds-color-warning-fg` and `--ds-color-danger-fg` for text on a solid status fill. The text tokens also color the borders that show a state, such as an invalid field or a notice. The dark theme gives the text tokens lighter values, so badges, links, the current nav item, required marks and field messages now meet 4.5:1 contrast in the dark theme, and state borders meet 3:1. The light theme looks the same, except that warning text is a little darker so it meets 4.5:1 on the subtle background. The dark `--ds-color-fg-subtle` is a little lighter, for the same reason. In the dark theme, success and danger buttons use lighter colors so their labels stay readable on outlined and ghost buttons. Solid buttons use the same colors with dark labels.

  If your theme overrides the accent or status colors, also override the matching `-text` tokens.

## 0.86.1

### Patch Changes

- 92974e1: In the dark theme, the empty part of the progress bar is transparent, so it takes the color of whatever surface the bar sits on instead of a near-black track. The light outline still marks the bar's edge. The light theme keeps its dark track.

## 0.86.0

### Minor Changes

- 64d5d3f: Rebuild `ds-progress-bar` around a label on the track. The label sits on the bar, centered by default (`label-align="start|center|end"`), in `--ds-font-size-body-lg` with tabular digits, next to a new `leading` slot for an icon. The track is dark with a light label in both themes, and the fill takes the hue of `--ds-progress-color` at a fixed lightness, so any color stays legible; the dark theme adds an outline around the whole bar. New tokens `--ds-color-progress-track`, `--ds-color-progress-label` and `--ds-color-progress-outline`. Breaking: the `bar` part and `--ds-progress-track-height` are gone, `--ds-progress-height` is now the track's minimum height, and the host no longer forces `width: 100%` - set `width: fit-content` to size the bar to its label.

## 0.84.0

### Minor Changes

- 1828915: The spacing scale is contiguous up to 40px: `--ds-space-7` (28px) and `--ds-space-9` (36px) fill the two gaps below `--ds-space-10`, and the sizing utilities gain `ds-w-7`, `ds-w-9`, `ds-h-7`, `ds-h-9`, `ds-size-7` and `ds-size-9` to match.

## 0.69.0

### Minor Changes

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

## 0.67.0

### Minor Changes

- 4dd80f2: Add `ds-share-bar`, a single stacked bar showing how one total splits across categories with a legend. Flex sizes the bar from the raw values, so a tiny share held at `--ds-share-bar-segment-min-width` steals space proportionally instead of overflowing the track. Categories keep the caller's order, and `max-segments` collapses an open-ended tail into one muted `Other` share rather than reusing a color already on the bar.

  Add `--ds-color-chart-7` and `--ds-color-chart-8`, and reorder the default chart ramp so adjacent series never share a hue family. `ds-pie-chart` and `ds-bar-chart` keep the same set of colors but assign them in a different order.

  Fix `ds-table` stacked mode, where several rules written for the flat table still applied: label/value rows now share a 40px minimum height, dividers appear inside every card (including the last), values line up regardless of the column's alignment, zebra striping no longer tints whole cards, and the pinned-column edge border no longer paints a second border down the first cell of each card.

  Fix slot presence detection for text-only content. A slot filled with a bare text node read as empty whenever the host was moved in the light DOM, which is how `ds-progress-bar` lost its label when a consumer re-rendered the wrappers around it.

## 0.61.0

### Minor Changes

- f569725: Rebuild the line-height scale, validate fields on blur, and reserve a line for the field message.

  **Line heights.** The `--ds-line-height-*` tokens existed but almost nothing used them: thirteen rules across the components hardcoded five different values, and the scale had no entry for the `line-height: 1` that single-line controls need. The scale is now `none` 1, `tight` 1.25, `snug` 1.375, `normal` 1.5, `relaxed` 1.75, and every component style consumes it. `.ds-leading-none` and `.ds-leading-snug` join the utility classes.

  This is a visible change — every value moved up. Notice goes 1.5 → 1.75, the text inputs 1.4 → 1.5 (which changes their control height), and toggle and stat-tile labels 1.25 → 1.375.

  **Validation timing.** `markInteracted` fired on every keystroke, so "after first interaction" meant after the first _character_: typing `j` into a required email field reddened it mid-word. Only blur, change, and a rejected submit promote a field now, and refocusing returns it to a clean state until the next blur.

  `ds-checkbox` and `ds-searchable-select` bypassed the validation mixin entirely. Checkbox was red on mount when `required`, ignored `showValidity()`, and overwrote a consumer-assigned `invalid` — which silently wiped server-side errors on a toggle. Searchable-select could never reveal its error on a rejected submit. Both now go through the mixin.

  **Field messages.** The footer was removed entirely when a field had nothing to say, so an error appearing added a row plus a gap and pushed the rest of the form down. The row is now always rendered, sized to one line from the font-size and line-height tokens, with description and error swapping in place within it. Dense layouts opt out with the `no-message-space` attribute.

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

## 0.46.0

### Minor Changes

- f360b77: Replace the generic font-size scale with non-overlapping body and heading scales, including a 1.125rem small-heading step.

## 0.37.0

### Minor Changes

- d6d8d57: Focus shadows are now theme-aware. `--ds-shadow-focus` moved from the primitive layer to the semantic layer, so the dark theme finally gets its lighter focus ring instead of the light-theme cobalt. New `--ds-shadow-focus-danger` token for invalid-control focus states.

  Breaking: the `shadow` primitive export no longer has a `focus` key, and `base.css` no longer defines `--ds-shadow-focus` (both theme files still do — consumers loading `theme-default.css` are unaffected).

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

## 0.14.0

### Minor Changes

- 6a809dd: Increase the default radius scale so `--ds-radius-sm` is 8px, giving cards,
  buttons, inputs, menus, dialogs, and other baseline surfaces a rounder default
  while preserving token-based radius usage.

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

## 0.4.1

### Patch Changes

- ba32207: Two bug fixes raised from a consumer integration:
  - **`FormControlMixin` (ds-core):** form-associated DS controls (`ds-text-field`, `ds-select`, `ds-checkbox`, `ds-radio`, …) now submit the surrounding form when **Enter** is pressed inside the field, matching native input behaviour. The host listens for `keydown` and calls `internals.form.requestSubmit()` (falling back to `closest('form')` for environments without full `ElementInternals` form association). Bare Enter only — modifier keys, IME composition, disabled state, and `textarea`-typed controls are skipped.
  - **`ds-page-shell`:** `<main>` now declares `min-width: 0` and `overflow: auto`. Without `min-width: 0`, a CSS grid item's intrinsic minimum is `auto`, so a wide descendant (long unwrapped string, wide table, `flex-wrap: nowrap` row) would push the `1fr` content track past the viewport and cause the whole page to scroll horizontally. `overflow: auto` keeps any truly oversized content scrollable inside `<main>` (rather than clipping it or letting it escape into the page chrome).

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

## 0.3.1

### Patch Changes

- 25209ac: ### `ds-page-shell`: brand and main content now share the same x coordinate

  The 0.3.0 content cap left a 20 px gap between the brand text in the header and the first column of main content — header chrome had its horizontal padding on the `<header>` outer element, while main's padding was inside the centred column.

  The horizontal padding now lives on `.shell-inner` instead of `<header>`/`<footer>`, so brand, main content, and footer content all start at the same x at any viewport width. Header and footer chrome (border, sticky backdrop) still extend to the viewport edges.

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
