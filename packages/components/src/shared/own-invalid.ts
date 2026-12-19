interface InvalidHost {
  invalid: boolean;
}

export class OwnInvalidTracker {
  readonly #host: InvalidHost;
  #shownByHost = false;

  constructor(host: InvalidHost) {
    this.#host = host;
  }

  show(): void {
    if (this.#host.invalid) {
      return;
    }
    this.#shownByHost = true;
    this.#host.invalid = true;
  }

  hide(): void {
    this.#shownByHost = false;
    this.#host.invalid = false;
  }

  hideOwn(): void {
    if (this.#shownByHost) {
      this.hide();
    }
  }
}
