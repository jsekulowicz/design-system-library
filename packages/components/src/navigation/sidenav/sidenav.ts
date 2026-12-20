import { html, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsElement } from '@jsekulowicz/ds-core';
import { sidenavStyles } from './sidenav.styles.js';
import { scrollFadeStyles } from '../../shared/scroll-fade.styles.js';
import { ScrollFadeController } from '../../shared/scroll-fade-controller.js';
import { SlotPresenceController } from '../../shared/slot-presence.js';

const COMPACT_TARGETS = 'ds-nav-item, ds-nav-group';

/**
 * @tag ds-sidenav
 * @summary Vertical sidebar navigation. Hosts ds-nav-item / ds-nav-group children. Supports an icon-only collapsed mode.
 * @slot header - Logo / app name (top).
 * @slot default - ds-nav-item and ds-nav-group children.
 * @slot footer - Bottom region (settings, sign-out, theme toggle, etc.). When it holds only ds-nav-item / ds-nav-group children, it is exposed as a second list.
 * @csspart nav - The internal `<nav>` element.
 * @csspart header - The header wrapper.
 * @csspart list - The default-slot list wrapper.
 * @csspart footer - The footer wrapper.
 */
export class DsSidenav extends DsElement {
  static override styles = [...DsElement.styles, scrollFadeStyles, sidenavStyles];

  @property() label = 'Secondary';
  @property({ type: Boolean, reflect: true }) collapsed = false;

  @state() private _footerIsNavList = false;

  readonly #slots = new SlotPresenceController(this, ['header', 'footer']);

  private readonly _scrollFade = new ScrollFadeController(this, () => this.shadowRoot?.querySelector('nav'));

  override updated(changed: PropertyValues): void {
    if (changed.has('collapsed')) {
      this.#syncCompact();
    }
  }

  #syncCompact(): void {
    const targets = this.querySelectorAll<HTMLElement>(COMPACT_TARGETS);
    targets.forEach((el) => {
      el.toggleAttribute('compact', this.collapsed);
    });
  }

  #onDefaultSlotChange = (event: Event): void => {
    this.#syncCompact();
    const listItems = (event.currentTarget as HTMLSlotElement).assignedElements();
    listItems.filter((el) => el.matches(COMPACT_TARGETS)).forEach((el) => el.setAttribute('role', 'listitem'));
  };

  #onFooterSlotChange = (event: Event): void => {
    this.#slots.handleSlotChange(event);
    const footerItems = (event.currentTarget as HTMLSlotElement).assignedElements();
    this._footerIsNavList = footerItems.length > 0 && footerItems.every((el) => el.matches(COMPACT_TARGETS));
    const navItemRole = this._footerIsNavList ? 'listitem' : 'none';
    footerItems.filter((el) => el.matches(COMPACT_TARGETS)).forEach((el) => el.setAttribute('role', navItemRole));
  };

  override render(): TemplateResult {
    return html`<nav class="scroll-fade" part="nav" aria-label=${this.label}>
      <div class="header" part="header" ?hidden=${!this.#slots.has('header')}>
        <slot name="header" @slotchange=${this.#slots.handleSlotChange}></slot>
      </div>
      <div class="list" part="list" role="list">
        <slot @slotchange=${this.#onDefaultSlotChange}></slot>
      </div>
      <div
        class="footer"
        part="footer"
        role=${ifDefined(this._footerIsNavList ? 'list' : undefined)}
        ?hidden=${!this.#slots.has('footer')}
      >
        <slot name="footer" @slotchange=${this.#onFooterSlotChange}></slot>
      </div>
    </nav>`;
  }
}
