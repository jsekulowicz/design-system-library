import type { ReactiveController, ReactiveControllerHost } from 'lit';

type BreadcrumbHost = ReactiveControllerHost & HTMLElement;

export class TrailingWidthController implements ReactiveController {
  readonly #host: BreadcrumbHost;
  #observer: ResizeObserver | null = null;

  constructor(host: BreadcrumbHost) {
    this.#host = host;
    host.addController(this);
  }

  hostConnected(): void {
    if (typeof ResizeObserver === 'undefined') {
      return;
    }
    this.#observer = new ResizeObserver(this.#publishWidth);
    this.#observeTrailing();
  }

  hostUpdated(): void {
    this.#observeTrailing();
  }

  hostDisconnected(): void {
    this.#observer?.disconnect();
    this.#observer = null;
  }

  #observeTrailing(): void {
    const trailing = this.#findPart('trailing');
    if (trailing) {
      this.#observer?.observe(trailing);
    }
  }

  #publishWidth = (): void => {
    const width = Math.ceil(this.#findPart('trailing')?.getBoundingClientRect().width ?? 0);
    this.#findPart('nav')?.style.setProperty('--trailing-width', `${width}px`);
  };

  #findPart(name: string): HTMLElement | null {
    return this.#host.shadowRoot?.querySelector<HTMLElement>(`[part='${name}']`) ?? null;
  }
}
