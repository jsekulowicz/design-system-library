const KEYBOARD_CLICK_DETAIL = 0;

function isKeyboardClick(event: Event): boolean {
  return event instanceof MouseEvent && event.detail === KEYBOARD_CLICK_DETAIL;
}

export function isOutsideOf(host: Element): (event: Event) => boolean {
  return (event) => !event.composedPath().includes(host);
}

export class OutsidePressWatcher {
  #pressedOutside = false;

  constructor(
    private readonly isOutside: (event: Event) => boolean,
    private readonly onOutsidePress: () => void,
  ) {}

  watch(target: EventTarget = document): void {
    target.addEventListener('pointerdown', this.onPointerDown, true);
    target.addEventListener('pointerup', this.onPointerUp, true);
    target.addEventListener('click', this.onClick);
  }

  unwatch(target: EventTarget = document): void {
    target.removeEventListener('pointerdown', this.onPointerDown, true);
    target.removeEventListener('pointerup', this.onPointerUp, true);
    target.removeEventListener('click', this.onClick);
    this.#pressedOutside = false;
  }

  onPointerDown = (event: Event): void => {
    this.#pressedOutside = this.isOutside(event);
  };

  onPointerUp = (event: Event): void => {
    this.#pressedOutside &&= this.isOutside(event);
  };

  onClick = (event: Event): void => {
    const pressedOutside = this.#pressedOutside || isKeyboardClick(event);
    this.#pressedOutside = false;
    if (pressedOutside && this.isOutside(event)) {
      this.onOutsidePress();
    }
  };
}
