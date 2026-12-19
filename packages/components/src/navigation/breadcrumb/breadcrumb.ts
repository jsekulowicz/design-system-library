import { html, type TemplateResult } from 'lit';
import { property, queryAssignedElements } from 'lit/decorators.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { breadcrumbStyles } from './breadcrumb.styles.js';
import type { DsBreadcrumbItem } from './breadcrumb-item.js';

/**
 * @tag ds-breadcrumb
 * @summary Navigational trail of ancestor pages. Marks the last slotted item as the current page.
 * @slot default - `ds-breadcrumb-item` children in ancestor-to-current order.
 * @slot trailing - Controls that belong beside the trail. They sit after the list, outside it,
 * and stay beside the trail when it wraps onto more lines.
 * @csspart nav - The internal `<nav>` element.
 * @csspart list - The ordered `<ol>` list.
 * @csspart trailing - The wrapper around the trailing slot.
 */
export class DsBreadcrumb extends DsElement {
  static override styles = [...DsElement.styles, breadcrumbStyles];

  @property() label = 'Breadcrumb';

  @queryAssignedElements({ selector: 'ds-breadcrumb-item' })
  private _items!: DsBreadcrumbItem[];

  #sync = (): void => {
    const items = this._items;
    items.forEach((item, index) => {
      const isLast = index === items.length - 1;
      item.toggleAttribute('last', isLast);
      item.toggleAttribute('current', isLast);
    });
  };

  override render(): TemplateResult {
    return html`
      <nav part="nav" aria-label=${this.label}>
        <ol part="list" role="list">
          <slot @slotchange=${this.#sync}></slot>
        </ol>
        <span part="trailing"><slot name="trailing"></slot></span>
      </nav>
    `;
  }
}
