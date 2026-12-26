import { beforeEach, describe, expect, it } from 'vitest';
import type { DsForm } from './form.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

async function mountForm(fields: string, formAttributes = ''): Promise<{ form: HTMLFormElement; host: DsForm }> {
  const form = await mount<HTMLFormElement>(`<form ${formAttributes}><ds-form>${fields}</ds-form></form>`);
  const host = form.querySelector<DsForm>('ds-form')!;
  await host.updateComplete;
  return { form, host };
}

function recordEvents(host: DsForm, type: string): Event[] {
  const events: Event[] = [];
  host.addEventListener(type, (event) => events.push(event));
  return events;
}

describe('<ds-form>', () => {
  it('renders the title as a heading above the fields', async () => {
    const form = await mount<HTMLFormElement>('<form><ds-form title="Account"></ds-form></form>');
    const host = form.querySelector<DsForm>('ds-form')!;
    await host.updateComplete;

    expect(host.shadowRoot!.querySelector('h2')!.textContent).toBe('Account');
  });

  it('emits ds-submit with the data of the form around it instead of letting the browser submit', async () => {
    const { form, host } = await mountForm('<input name="city" value="Oslo" /><input name="note" value="" />');
    const submits = recordEvents(host, 'ds-submit') as CustomEvent<{ data: FormData }>[];
    const nativeSubmit = new SubmitEvent('submit', { cancelable: true });

    form.dispatchEvent(nativeSubmit);

    expect(nativeSubmit.defaultPrevented).toBe(true);
    expect(submits).toHaveLength(1);
    expect(Array.from(submits[0]!.detail.data.entries())).toEqual([
      ['city', 'Oslo'],
      ['note', ''],
    ]);
  });

  it('emits ds-invalid once when the browser reports several invalid fields in one submit', async () => {
    const { form, host } = await mountForm('<input name="first" required /><input name="second" required />');
    const invalids = recordEvents(host, 'ds-invalid');

    form.reportValidity();
    await Promise.resolve();

    expect(invalids).toHaveLength(1);
  });

  it('emits ds-invalid again for the next submit that fails', async () => {
    const { form, host } = await mountForm('<input name="first" required />');
    const invalids = recordEvents(host, 'ds-invalid');

    form.reportValidity();
    await new Promise((resolve) => setTimeout(resolve));
    form.reportValidity();

    expect(invalids).toHaveLength(2);
  });

  it('reports both failed checks when code checks the same fields twice in one task', async () => {
    const { form, host } = await mountForm('<input required /><input required />');
    const invalids = recordEvents(host, 'ds-invalid');

    form.checkValidity();
    form.reportValidity();

    expect(invalids).toHaveLength(2);
  });

  it('reports both checks when a different field fails on the second check', async () => {
    const { form, host } = await mountForm('<fieldset><input required /><input value="ok" required /></fieldset>');
    const invalids = recordEvents(host, 'ds-invalid');
    const [first, second] = form.querySelectorAll('input');

    form.checkValidity();
    first!.value = 'ok';
    second!.value = '';
    form.checkValidity();

    expect(invalids).toHaveLength(2);
  });

  it('stops listening to the form once it leaves it', async () => {
    const { form, host } = await mountForm('<input name="city" value="Oslo" />');
    const submits = recordEvents(host, 'ds-submit');
    host.remove();

    form.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));

    expect(submits).toHaveLength(0);
  });
});
