import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Mock } from 'vitest';
import { isOutsideOf, OutsidePressWatcher } from './outside-press.js';

const POINTER_CLICK = { bubbles: true, composed: true, detail: 1 };

function press(pressed: Element, released: Element, clicked: Element, init: MouseEventInit = POINTER_CLICK): void {
  pressed.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true }));
  released.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, composed: true }));
  clicked.dispatchEvent(new MouseEvent('click', init));
}

describe('OutsidePressWatcher', () => {
  let inside: HTMLElement;
  let outside: HTMLElement;
  let onOutsidePress: Mock<() => void>;
  let watcher: OutsidePressWatcher;

  beforeEach(() => {
    inside = document.createElement('div');
    outside = document.createElement('div');
    document.body.append(inside, outside);
    onOutsidePress = vi.fn();
    watcher = new OutsidePressWatcher(isOutsideOf(inside), onOutsidePress);
    watcher.watch();
  });

  afterEach(() => {
    watcher.unwatch();
    inside.remove();
    outside.remove();
  });

  it('reports a press that starts and ends outside', () => {
    press(outside, outside, outside);
    expect(onOutsidePress).toHaveBeenCalledOnce();
  });

  it('ignores a press that starts inside and ends outside, as when a slider thumb is dragged past the edge', () => {
    press(inside, outside, document.body);
    expect(onOutsidePress).not.toHaveBeenCalled();
  });

  it('ignores a press that starts outside and ends inside', () => {
    press(outside, inside, document.body);
    expect(onOutsidePress).not.toHaveBeenCalled();
  });

  it('reports a keyboard click outside, which comes without a press', () => {
    outside.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true, detail: 0 }));
    expect(onOutsidePress).toHaveBeenCalledOnce();
  });

  it('forgets an outside press once it stops watching, so it cannot close what opens next', () => {
    outside.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true }));
    watcher.unwatch();
    watcher.watch();
    outside.dispatchEvent(new MouseEvent('click', POINTER_CLICK));
    expect(onOutsidePress).not.toHaveBeenCalled();
  });
});
