import type { Page } from '@playwright/test';

export type FormContainer = 'form' | 'ds-form';

export interface SubmitResult {
  blocked: boolean;
  entries: string[];
}

const STORY_URL = '/iframe.html?id=forms-textfield--playground&viewMode=story';

export async function mountInForm(page: Page, container: FormContainer, markup: string): Promise<void> {
  await page.goto(STORY_URL);
  await page.locator('ds-text-field').first().waitFor();
  await page.evaluate(
    ({ tag, content }) => {
      document.querySelector('#storybook-root')!.innerHTML = `<${tag} id="scope">${content}</${tag}>`;
    },
    { tag: container, content: markup },
  );
  await waitForControlsToSettle(page);
}

export async function waitForControlsToSettle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let round = 0; round < 3; round++) {
      const elements = Array.from(document.querySelectorAll<HTMLElement & { updateComplete?: Promise<unknown> }>('*'));
      await Promise.all(elements.map((element) => element.updateComplete));
      await new Promise(requestAnimationFrame);
    }
  });
}

export async function submitAndRead(page: Page): Promise<SubmitResult> {
  const result = await page.evaluate(() => {
    const scope = document.getElementById('scope')!;
    const form = scope instanceof HTMLFormElement ? scope : scope.shadowRoot!.querySelector('form')!;
    let outcome: { blocked: boolean; entries: string[] } = { blocked: true, entries: [] };
    function recordEntries(data: FormData): void {
      outcome = { blocked: false, entries: data.getAll('field').map(String) };
    }
    function recordPlainSubmit(event: Event): void {
      event.preventDefault();
      recordEntries(new FormData(form));
    }
    function recordDsSubmit(event: Event): void {
      recordEntries((event as CustomEvent<{ data: FormData }>).detail.data);
    }
    if (scope === form) {
      form.addEventListener('submit', recordPlainSubmit, { once: true });
    } else {
      scope.addEventListener('ds-submit', recordDsSubmit, { once: true });
    }
    form.requestSubmit();
    form.removeEventListener('submit', recordPlainSubmit);
    scope.removeEventListener('ds-submit', recordDsSubmit);
    return outcome;
  });
  await waitForControlsToSettle(page);
  return result;
}

export async function resetForm(page: Page): Promise<void> {
  await page.evaluate(() => {
    const scope = document.getElementById('scope')!;
    const form = scope instanceof HTMLFormElement ? scope : scope.shadowRoot!.querySelector('form')!;
    form.reset();
  });
  await waitForControlsToSettle(page);
}

export async function setFieldsetDisabled(page: Page, disabled: boolean): Promise<void> {
  await page.evaluate((next) => {
    document.querySelector<HTMLFieldSetElement>('#scope fieldset')!.disabled = next;
  }, disabled);
  await waitForControlsToSettle(page);
}

export function readFormControlStates(page: Page): Promise<{ disabled: boolean; disabledAttribute: boolean }[]> {
  return page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('#scope *'));
    const controls = elements.filter(
      (element) => (element.constructor as { formAssociated?: boolean }).formAssociated === true,
    );
    return controls.map((control) => ({
      disabled: control.matches(':disabled'),
      disabledAttribute: control.hasAttribute('disabled'),
    }));
  });
}

export function countVisibleErrors(page: Page): Promise<number> {
  return page.evaluate(() => document.querySelectorAll('#scope [invalid]').length);
}
