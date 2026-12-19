import type { ReactiveController, ReactiveControllerHost } from 'lit';

const SUBPIXEL_ROUNDING_OVERFLOW_PX = 2;

export type ScrollAxes = 'block' | 'inline' | 'both';

function overflowsInline(el: HTMLElement): boolean {
  return el.scrollWidth - el.clientWidth > SUBPIXEL_ROUNDING_OVERFLOW_PX;
}

function overflowsBlock(el: HTMLElement): boolean {
  return el.scrollHeight - el.clientHeight > SUBPIXEL_ROUNDING_OVERFLOW_PX;
}

function isScrollable(el: HTMLElement, axes: ScrollAxes): boolean {
  const inline = axes !== 'block' && overflowsInline(el);
  return inline || (axes !== 'inline' && overflowsBlock(el));
}

export class ScrollRegionController implements ReactiveController {
  readonly #getScroller: () => HTMLElement | null | undefined;
  readonly #axes: ScrollAxes;
  #scroller: HTMLElement | null = null;
  #resize?: ResizeObserver;

  constructor(host: ReactiveControllerHost, axes: ScrollAxes, getScroller: () => HTMLElement | null | undefined) {
    this.#getScroller = getScroller;
    this.#axes = axes;
    host.addController(this);
  }

  hostConnected(): void {
    this.#attach();
  }

  hostUpdated(): void {
    this.#attach();
  }

  hostDisconnected(): void {
    this.#observe(null);
  }

  #attach(): void {
    const el = this.#getScroller() ?? null;
    if (el !== this.#scroller) {
      this.#observe(el);
    }
    this.#updateTabStop();
  }

  #observe(el: HTMLElement | null): void {
    this.#resize?.disconnect();
    this.#resize = undefined;
    this.#scroller = el;
    if (!el || typeof ResizeObserver === 'undefined') {
      return;
    }
    this.#resize = new ResizeObserver(this.#updateTabStop);
    this.#resize.observe(el);
    if (el.firstElementChild) {
      this.#resize.observe(el.firstElementChild);
    }
  }

  #updateTabStop = (): void => {
    const el = this.#scroller;
    if (!el?.isConnected) {
      return;
    }
    if (isScrollable(el, this.#axes)) {
      el.setAttribute('tabindex', '0');
    } else {
      el.removeAttribute('tabindex');
    }
  };
}
