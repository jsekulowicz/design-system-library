import { html } from 'lit';
import '@jsekulowicz/ds-components/color-picker/define';
import '@jsekulowicz/ds-components/button/define';
import '@jsekulowicz/ds-components/form/define';
import '@jsekulowicz/ds-components/text-field/define';

const brandColors = [
  { label: 'Ocean', value: '#0EA5E9' },
  { label: 'Leaf', value: '#22C55E' },
  { label: 'Violet', value: '#7C3AED' },
  { label: 'Rose', value: '#E11D48' },
  { label: 'Amber', value: '#F59E0B' },
  { label: 'Slate', value: '#334155' },
];

const neutralColors = [
  { label: 'Ink', value: '#111827' },
  { label: 'Graphite', value: '#374151' },
  { label: 'Stone', value: '#78716C' },
  { label: 'Mist', value: '#CBD5E1' },
  { label: 'Disabled', value: '#F3F4F6', disabled: true },
];

export function renderColorPicker({
  label = 'Accent color',
  placeholder = 'Select a color',
  description = '',
  error = 'Select a valid color.',
  invalid = false,
  disabled = false,
  required = false,
  clearable = true,
  compact = false,
  messageSpace = false,
} = {}) {
  return html`
    <ds-color-picker
      label=${label}
      placeholder=${placeholder}
      description=${description}
      error=${error}
      ?invalid=${invalid}
      ?disabled=${disabled}
      ?required=${required}
      ?clearable=${clearable}
      ?compact=${compact}
      ?message-space=${messageSpace}
      .colors=${brandColors}
    ></ds-color-picker>
  `;
}

export function renderPresetPalette() {
  return html`
    <ds-color-picker
      label="Neutral color"
      description="Disabled swatches remain visible but cannot be selected."
      value="#374151"
      .colors=${neutralColors}
    ></ds-color-picker>
  `;
}

export function renderCustomOnly() {
  return html`
    <ds-color-picker
      label="Custom color"
      description="Use when presets are not needed."
      value="#22C55E"
    ></ds-color-picker>
  `;
}

export function renderRequiredInvalid() {
  return html`
    <ds-color-picker
      label="Brand color"
      placeholder="Choose a brand color"
      error="A brand color is required."
      required
      invalid
      .colors=${brandColors}
    ></ds-color-picker>
  `;
}

export function renderDisabled() {
  return html`
    <ds-color-picker
      label="Accent color"
      description="This color is managed by the workspace theme."
      value="#7C3AED"
      disabled
      .colors=${brandColors}
    ></ds-color-picker>
  `;
}

export function renderNarrowMobile() {
  return html`
    <div style="width: 320px; max-width: 100%;">
      <ds-color-picker
        label="Mobile color"
        description="The popover and custom controls stack at narrow widths."
        clearable
        .colors=${brandColors}
      ></ds-color-picker>
    </div>
  `;
}

export function renderCompactInTextField() {
  return html`
    <div style="display: grid; gap: var(--ds-space-4);">
      <ds-text-field label="Primary brand" placeholder="e.g. Marketing site">
        <ds-color-picker
          slot="leading"
          compact
          placeholder="Brand color"
          value="#EF4444"
          .colors=${brandColors}
        ></ds-color-picker>
      </ds-text-field>
      <ds-text-field label="Secondary brand" placeholder="e.g. Help center">
        <ds-color-picker
          slot="leading"
          compact
          placeholder="Brand color"
          value="#2563EB"
          .colors=${brandColors}
        ></ds-color-picker>
      </ds-text-field>
    </div>
  `;
}

export function renderFormUsage() {
  return html`
    <form>
      <ds-form title="Theme">
        <ds-color-picker label="Accent color" name="accent" required .colors=${brandColors}></ds-color-picker>
        <ds-button slot="actions" type="submit">Save</ds-button>
      </ds-form>
    </form>
  `;
}
