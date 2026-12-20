import type { Page } from '@playwright/test';

export type FormContainer = 'form' | 'ds-form';

export interface SubmitResult {
  blocked: boolean;
  entries: string[];
}

const STORY_URL = '/iframe.html?id=forms-textfield--playground&viewMode=story';

export async function mountPage(page: Page, html: string): Promise<void> {
  await page.goto(STORY_URL);
  await page.locator('ds-text-field').first().waitFor();
  await page.evaluate((markup) => {
    document.querySelector('#storybook-root')!.innerHTML = markup;
  }, html);
  await waitForControlsToSettle(page);
}

export async function mountInForm(page: Page, container: FormContainer, markup: string): Promise<void> {
  const content = container === 'ds-form' ? `<ds-form>${markup}</ds-form>` : markup;
  await mountPage(page, `<form id="scope">${content}</form>`);
}

const MOST_UPDATE_ROUNDS = 20;

export async function waitForControlsToSettle(page: Page): Promise<void> {
  const settled = await page.evaluate(async (mostRounds) => {
    for (let round = 0; round < mostRounds; round++) {
      const elements = Array.from(document.querySelectorAll<HTMLElement & { updateComplete?: Promise<unknown> }>('*'));
      const finished = await Promise.all(elements.map((element) => element.updateComplete));
      await new Promise(requestAnimationFrame);
      if (finished.every((done) => done !== false)) {
        return true;
      }
    }
    return false;
  }, MOST_UPDATE_ROUNDS);
  if (!settled) {
    throw new Error(`The controls were still updating after ${MOST_UPDATE_ROUNDS} rounds.`);
  }
}

export async function submitAndRead(page: Page): Promise<SubmitResult> {
  const result = await page.evaluate(() => {
    const form = document.getElementById('scope') as HTMLFormElement;
    const dsForm = form.querySelector('ds-form');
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
    if (dsForm) {
      dsForm.addEventListener('ds-submit', recordDsSubmit, { once: true });
    } else {
      form.addEventListener('submit', recordPlainSubmit, { once: true });
    }
    form.requestSubmit();
    form.removeEventListener('submit', recordPlainSubmit);
    dsForm?.removeEventListener('ds-submit', recordDsSubmit);
    return outcome;
  });
  await waitForControlsToSettle(page);
  return result;
}

export async function resetForm(page: Page): Promise<void> {
  await page.evaluate(() => {
    (document.getElementById('scope') as HTMLFormElement).reset();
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
      (element) =>
        (element.constructor as { formAssociated?: boolean }).formAssociated === true ||
        element.matches('input, select, textarea'),
    );
    return controls.map((control) => ({
      disabled: control.matches(':disabled'),
      disabledAttribute: control.hasAttribute('disabled'),
    }));
  });
}

export function readVisibleErrors(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const hosts = Array.from(document.querySelectorAll('#scope *')).filter((element) => element.shadowRoot);
    const rows = hosts.flatMap((host) => Array.from(host.shadowRoot!.querySelectorAll<HTMLElement>('p.error')));
    return rows.filter((row) => row.checkVisibility()).map((row) => row.textContent!.trim());
  });
}

export function isFocusOnFirstInvalidControl(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('#scope *'));
    const firstInvalid = elements.find((element) => element.matches(':invalid') && !element.matches('form, fieldset'));
    return firstInvalid !== undefined && document.activeElement === firstInvalid;
  });
}
