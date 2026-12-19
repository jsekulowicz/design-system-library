import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { ScrollRegionController, type ScrollAxes } from './scroll-region-controller.js';
import { resetTestDom } from '../test-utils/mount.js';

interface Geometry {
  scrollWidth?: number;
  scrollHeight?: number;
}

const VIEWPORT_PX = 200;

let resizeCallbacks: Array<() => void> = [];

class FakeResizeObserver {
  constructor(callback: () => void) {
    resizeCallbacks.push(callback);
  }
  observe(): void {}
  disconnect(): void {}
}

function createHost(): ReactiveControllerHost & { update: () => void; disconnect: () => void } {
  const controllers: ReactiveController[] = [];
  return {
    addController: (controller: ReactiveController) => controllers.push(controller),
    removeController: () => {},
    requestUpdate: () => {},
    updateComplete: Promise.resolve(true),
    update: () => controllers.forEach((controller) => controller.hostUpdated?.()),
    disconnect: () => controllers.forEach((controller) => controller.hostDisconnected?.()),
  };
}

function createScroller({ scrollWidth = VIEWPORT_PX, scrollHeight = VIEWPORT_PX }: Geometry): HTMLElement {
  const el = document.createElement('div');
  document.body.appendChild(el);
  Object.defineProperties(el, {
    scrollWidth: { configurable: true, value: scrollWidth },
    scrollHeight: { configurable: true, value: scrollHeight },
    clientWidth: { configurable: true, value: VIEWPORT_PX },
    clientHeight: { configurable: true, value: VIEWPORT_PX },
  });
  return el;
}

function attach(scroller: HTMLElement, axes: ScrollAxes = 'block'): ReturnType<typeof createHost> {
  const host = createHost();
  new ScrollRegionController(host, axes, () => scroller);
  host.update();
  return host;
}

beforeEach(() => {
  resetTestDom();
  resizeCallbacks = [];
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ScrollRegionController', () => {
  it('puts a region that scrolls in the tab order, so a keyboard can scroll it', () => {
    const scroller = createScroller({ scrollHeight: 400 });

    attach(scroller);

    expect(scroller.getAttribute('tabindex')).toBe('0');
  });

  it('keeps a region out of the tab order while its content fits', () => {
    const scroller = createScroller({});

    attach(scroller);

    expect(scroller.hasAttribute('tabindex')).toBe(false);
  });

  it('ignores overflow on an axis the region clips instead of scrolling', () => {
    const scroller = createScroller({ scrollWidth: 400 });

    attach(scroller, 'block');

    expect(scroller.hasAttribute('tabindex')).toBe(false);
  });

  it('watches both axes of a region that scrolls both ways', () => {
    const scroller = createScroller({ scrollWidth: 400 });

    attach(scroller, 'both');

    expect(scroller.getAttribute('tabindex')).toBe('0');
  });

  it('takes the region out of the tab order once a resize makes the content fit', () => {
    const scroller = createScroller({ scrollHeight: 400 });
    attach(scroller);

    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 400 });
    resizeCallbacks.forEach((callback) => callback());

    expect(scroller.hasAttribute('tabindex')).toBe(false);
  });

  it('stops watching the region when the host disconnects', () => {
    const scroller = createScroller({});
    const host = attach(scroller);
    host.disconnect();

    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 400 });
    resizeCallbacks.forEach((callback) => callback());

    expect(scroller.hasAttribute('tabindex')).toBe(false);
  });
});
