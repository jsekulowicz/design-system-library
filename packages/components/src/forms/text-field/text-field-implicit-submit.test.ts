import { beforeEach, describe, expect, it } from 'vitest';
import type { DsTextField } from './text-field.js';
import './define.js';
import '../../actions/button/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

async function mountFormWithButton(button: string): Promise<{ form: HTMLFormElement; field: DsTextField }> {
  const form = await mount<HTMLFormElement>(`<form><ds-text-field name="email"></ds-text-field>${button}</form>`);
  const field = form.querySelector<DsTextField>('ds-text-field')!;
  await field.updateComplete;
  return { form, field };
}

function recordSubmitters(form: HTMLFormElement): (HTMLElement | null)[] {
  const submitters: (HTMLElement | null)[] = [];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitters.push(event.submitter);
  });
  return submitters;
}

function pressEnter(field: DsTextField): void {
  field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
}

describe('<ds-text-field> when Enter is pressed in a form with a submit button', () => {
  it('submits through that button, so the form sends its name and value as a native field does', async () => {
    const { form, field } = await mountFormWithButton('<button type="submit" name="intent" value="save">Save</button>');
    const submitters = recordSubmitters(form);

    pressEnter(field);

    expect(submitters).toEqual([form.querySelector('button')]);
  });

  it('does not submit while that button is disabled, as a native field does not', async () => {
    const { form, field } = await mountFormWithButton('<button type="submit" disabled>Save</button>');
    const submitters = recordSubmitters(form);

    pressEnter(field);

    expect(submitters).toEqual([]);
  });
});

describe('<ds-text-field> when Enter is pressed in a form with two submit buttons', () => {
  it('does not submit while the first one, a disabled ds-button, comes before an enabled native one', async () => {
    const { form, field } = await mountFormWithButton(
      '<ds-button type="submit" disabled>Save</ds-button><button type="submit">Send</button>',
    );
    const submitters = recordSubmitters(form);

    pressEnter(field);

    expect(submitters).toEqual([]);
  });
});
