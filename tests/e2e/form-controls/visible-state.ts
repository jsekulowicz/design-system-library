import type { Page } from '@playwright/test';

export function readVisibleState(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const lines: string[] = [];
    function describeElement(element: Element): void {
      if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
        const checked = element instanceof HTMLInputElement ? element.checked : false;
        lines.push(`${element.localName}:${element.value}:${checked}`);
      }
      for (const name of ['checked', 'aria-checked', 'aria-selected']) {
        if (element.hasAttribute(name)) {
          lines.push(`${element.localName}[${name}=${element.getAttribute(name)}]`);
        }
      }
    }
    function describeText(root: Node): void {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent?.trim();
        if (text) {
          lines.push(`text:${text}`);
        }
      }
    }
    function describeTree(root: ParentNode & Node): void {
      describeText(root);
      for (const element of Array.from(root.querySelectorAll('*'))) {
        describeElement(element);
        if (element.shadowRoot) {
          describeTree(element.shadowRoot);
        }
      }
    }
    describeTree(document.getElementById('scope')!);
    return lines;
  });
}
