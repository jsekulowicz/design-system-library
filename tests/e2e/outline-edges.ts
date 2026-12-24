import type { Locator, Page } from '@playwright/test';
import type { Edge } from './drawn-outline-cases.js';

function findEdgesThatChanged([before, after]: string[]): Promise<Edge[]> {
  const outlineWidth = 2;
  const strongColorChange = 300;
  const shareOfEdgeDrawn = 0.75;

  async function decodePixels(screenshot: string): Promise<ImageData> {
    const image = new Image();
    image.src = `data:image/png;base64,${screenshot}`;
    await image.decode();
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, image.width, image.height);
  }

  function hasChangedAt(first: ImageData, second: ImageData, x: number, y: number): boolean {
    const start = (y * first.width + x) * 4;
    const change = [0, 1, 2].reduce((sum, channel) => {
      return sum + Math.abs(first.data[start + channel]! - second.data[start + channel]!);
    }, 0);
    return change > strongColorChange;
  }

  function isDrawn(length: number, hasChanged: (along: number, depth: number) => boolean): boolean {
    const drawn = Array.from({ length }, (_, along) => {
      return Array.from({ length: outlineWidth }, (_line, depth) => depth).some((depth) => hasChanged(along, depth));
    });
    return drawn.filter(Boolean).length >= length * shareOfEdgeDrawn;
  }

  return Promise.all([decodePixels(before!), decodePixels(after!)]).then(([first, second]) => {
    const { width, height } = first;
    const drawnEdges: Record<Edge, boolean> = {
      top: isDrawn(width, (along, depth) => hasChangedAt(first, second, along, depth)),
      right: isDrawn(height, (along, depth) => hasChangedAt(first, second, width - 1 - depth, along)),
      bottom: isDrawn(width, (along, depth) => hasChangedAt(first, second, along, height - 1 - depth)),
      left: isDrawn(height, (along, depth) => hasChangedAt(first, second, depth, along)),
    };
    return (Object.keys(drawnEdges) as Edge[]).filter((edge) => drawnEdges[edge]);
  });
}

async function blurFocusedElement(page: Page): Promise<void> {
  await page.evaluate(() => {
    let focused = document.activeElement;
    while (focused?.shadowRoot?.activeElement) {
      focused = focused.shadowRoot.activeElement;
    }
    (focused as HTMLElement | null)?.blur();
  });
}

async function takeScreenshotAround(page: Page, region: Locator, outset: number): Promise<Buffer> {
  const { x, y, width, height } = (await region.boundingBox())!;
  const clip = { x: x - outset, y: y - outset, width: width + 2 * outset, height: height + 2 * outset };
  return outset === 0 ? region.screenshot() : page.screenshot({ clip });
}

export async function findEdgesDrawnByFocus(page: Page, region: Locator, outset = 0): Promise<Edge[]> {
  const focused = await takeScreenshotAround(page, region, outset);
  await blurFocusedElement(page);
  const unfocused = await takeScreenshotAround(page, region, outset);
  return page.evaluate(findEdgesThatChanged, [unfocused.toString('base64'), focused.toString('base64')]);
}
