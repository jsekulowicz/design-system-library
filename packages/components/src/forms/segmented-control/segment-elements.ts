import { html, nothing, type TemplateResult } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { IconSize } from '../../data-display/icon/icon.js';
import type { SegmentedControlOption } from './segmented-control-option.js';

interface SegmentState {
  selected: boolean;
  tabStop: boolean;
  disabled: boolean;
  small: boolean;
  iconSize: IconSize;
  onSelect: () => void;
}

type SegmentElement = HTMLElement & { updateComplete?: Promise<unknown> };

function getSegments(root: ParentNode): SegmentElement[] {
  return Array.from(root.querySelectorAll<SegmentElement>('.segment'));
}

export function findSegmentButton(root: ParentNode, index: number): HTMLElement | undefined {
  const segments = getSegments(root);
  const segment = segments[index] ?? segments[0];
  return segment?.shadowRoot?.querySelector<HTMLElement>('button') ?? undefined;
}

export function waitForSegments(root: ParentNode): Promise<unknown> {
  return Promise.all(getSegments(root).map((segment) => segment.updateComplete));
}

export function renderSegment(option: SegmentedControlOption, state: SegmentState): TemplateResult {
  const iconOnly = option.labelHidden === true && option.icon !== undefined;
  return html`
    <ds-button
      class="segment"
      part="segment"
      size=${state.small ? 'sm' : 'md'}
      variant=${state.selected ? 'primary' : 'ghost'}
      full-width
      label=${ifDefined(iconOnly ? option.label : undefined)}
      .roleAttr=${'radio'}
      .ariaCheckedAttr=${state.selected ? 'true' : 'false'}
      .tabIndexAttr=${state.tabStop ? 0 : -1}
      ?disabled=${state.disabled}
      @ds-click=${state.onSelect}
    >
      ${option.icon ? html`<ds-icon slot="leading" name=${option.icon} size=${state.iconSize}></ds-icon>` : nothing}
      ${iconOnly ? nothing : option.label}
    </ds-button>
  `;
}
