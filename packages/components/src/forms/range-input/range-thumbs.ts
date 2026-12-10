import type { ReactiveControllerHost } from 'lit';
import { clickBelongsToTheControl } from '../../shared/form-field.js';
import {
  findFractionAlongTrack,
  findNearestThumb,
  findStartThumb,
  toEnds,
  toValueAtFraction,
  type RangeEndsDetail,
  type RangeScale,
} from './range-scale.js';

export type ThumbEventName = 'ds-input' | 'ds-change';

export interface RangeThumbsHost extends Pick<ReactiveControllerHost, 'requestUpdate' | 'updateComplete'>, RangeScale {
  readonly shadowRoot: ShadowRoot | null;
  range: boolean;
  disabled: boolean;
}

const KEYS_THAT_MOVE_A_THUMB = new Set([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
]);

export class RangeThumbs {
  #values: number[] = [0];
  readonly #host: RangeThumbsHost;
  readonly #onMove: (eventName: ThumbEventName) => void;

  constructor(host: RangeThumbsHost, onMove: (eventName: ThumbEventName) => void) {
    this.#host = host;
    this.#onMove = onMove;
  }

  get values(): readonly number[] {
    return this.#values;
  }

  get startThumb(): number {
    return findStartThumb(this.#values);
  }

  getEnds(): RangeEndsDetail {
    return toEnds(this.#host, this.#values, this.#host.range);
  }

  placeOnValue(value: number): void {
    this.#values = [value];
  }

  placeOnEnds(first: number, second: number): void {
    const { start, end } = this.getEnds();
    if (this.#values.length !== 2 || Math.min(first, second) !== start || Math.max(first, second) !== end) {
      this.#values = [first, second];
    }
  }

  focusStart(options?: FocusOptions): void {
    this.#findInputs()[this.startThumb]?.focus(options);
  }

  onThumbEvent = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    const index = Number(input.dataset['thumb']);
    if (this.#host.disabled) {
      input.value = String(this.#values[index]);
      return;
    }
    const released = event.type === 'change';
    this.#move(index, Number(input.value), released ? 'ds-change' : 'ds-input');
    if (released) {
      void this.#putTheStartThumbFirst();
    }
  };

  blockKeysWhileDisabled = (event: KeyboardEvent): void => {
    if (this.#host.disabled && KEYS_THAT_MOVE_A_THUMB.has(event.key)) {
      event.preventDefault();
    }
  };

  onTrackPress = (event: PointerEvent): void => {
    if (this.#host.disabled) {
      event.preventDefault();
      return;
    }
    if (event.target instanceof HTMLInputElement) {
      return;
    }
    event.preventDefault();
    const pressed = this.#findValueAt(event);
    const index = findNearestThumb(this.#values, pressed);
    this.#move(index, pressed, 'ds-change');
    this.#findInputs()[index]?.focus();
  };

  focusOnWrapClick = (event: Event): void => {
    const thumbFocused = this.#host.shadowRoot?.activeElement instanceof HTMLInputElement;
    if (!this.#host.disabled && !thumbFocused && clickBelongsToTheControl(event)) {
      this.focusStart();
    }
  };

  #findInputs(): HTMLInputElement[] {
    return Array.from(this.#host.shadowRoot?.querySelectorAll('input') ?? []);
  }

  #findFocusedThumb(): number {
    return this.#findInputs().findIndex((input) => input === this.#host.shadowRoot?.activeElement);
  }

  #move(index: number, next: number, eventName: ThumbEventName): void {
    this.#values[index] = next;
    this.#host.requestUpdate();
    this.#onMove(eventName);
  }

  async #putTheStartThumbFirst(): Promise<void> {
    if (!this.#host.range || this.startThumb === 0) {
      return;
    }
    const focusedThumb = this.#findFocusedThumb();
    this.#values = [...this.#values].reverse();
    this.#host.requestUpdate();
    await this.#host.updateComplete;
    const inputs = this.#findInputs();
    if (focusedThumb !== -1 && this.#findFocusedThumb() === focusedThumb) {
      inputs[1 - focusedThumb]?.focus({ preventScroll: true });
    }
  }

  #findValueAt(event: PointerEvent): number {
    const wrap = event.currentTarget as HTMLElement;
    const box = wrap.getBoundingClientRect();
    const fraction = findFractionAlongTrack({
      pointerX: event.clientX,
      trackLeft: box.left,
      trackWidth: box.width,
      thumbSize: this.#findInputs()[0]?.offsetHeight ?? 0,
      rightToLeft: wrap.matches(':dir(rtl)'),
    });
    return toValueAtFraction(this.#host, fraction);
  }
}
