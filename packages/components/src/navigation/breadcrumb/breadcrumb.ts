import { html, type TemplateResult } from 'lit';
import { property, queryAssignedElements } from 'lit/decorators.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { breadcrumbStyles } from './breadcrumb.styles.js';
import type { DsBreadcrumbItem } from './breadcrumb-item.js';
import { TrailingWidthController } from './trailing-width-controller.js';
import { SlotPresenceController } from '../../shared/slot-presence.js';

/**
 * @tag ds-breadcrumb
 * @summary Navigational trail of ancestor pages. Marks the last slotted item as the current page.
 * @slot default - `ds-breadcrumb-item` children in ancestor-to-current order.
 * @slot trailing - Controls that belong beside the current item. They sit after the list, outside it,
 * and always share a line with the current item.
 * @csspart nav - The internal `<nav>` element.
 * @csspart list - The ordered `<ol>` list. It has no box of its own, so set the spacing between items on `nav`.
 * @csspart trailing - The wrapper around the trailing slot.
 */
export class DsBreadcrumb extends DsElement {
  static override styles = [...DsElement.styles, breadcrumbStyles];

  @property() label = 'Breadcrumb';

  @queryAssignedElements({ selector: 'ds-breadcrumb-item' })
  private _items!: DsBreadcrumbItem[];

  readonly #slots = new SlotPresenceController(this, ['trailing']);

  #sync = (): void => {
    const items = this._items;
    items.forEach((item, index) => {
      const isLast = index === items.length - 1;
      item.toggleAttribute('last', isLast);
      item.toggleAttribute('current', isLast);
    });
  };

  constructor() {
    super();
    new TrailingWidthController(this);
  }

  override render(): TemplateResult {
    return html`
      <nav part="nav" aria-label=${this.label}>
        <ol part="list" role="list">
          <slot @slotchange=${this.#sync}></slot>
        </ol>
        <span part="trailing" ?hidden=${!this.#slots.has('trailing')}>
          <slot name="trailing" @slotchange=${this.#slots.handleSlotChange}></slot>
        </span>
      </nav>
    `;
  }
}
