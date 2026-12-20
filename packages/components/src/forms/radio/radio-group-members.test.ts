import { beforeEach, describe, expect, it } from 'vitest';
import { findRadioGroupMembers } from './radio-group-members.js';

interface FakeRadio extends HTMLElement {
  name: string;
  form: HTMLFormElement | null;
}

beforeEach(() => {
  document.body.innerHTML = '';
});

function addRadio(parent: HTMLElement, name: string, form: HTMLFormElement | null): FakeRadio {
  const radio = document.createElement('ds-radio') as FakeRadio;
  radio.setAttribute('name', name);
  Object.defineProperties(radio, { name: { value: name }, form: { value: form } });
  parent.append(radio);
  return radio;
}

describe('the members of a radio group', () => {
  it('are the radios with the same name inside the same form', () => {
    const form = document.body.appendChild(document.createElement('form'));
    const first = addRadio(form, 'color', form);
    const second = addRadio(form, 'color', form);
    addRadio(form, 'size', form);

    expect(findRadioGroupMembers(first)).toEqual([first, second]);
  });

  it('leave out radios with the same name that belong to a form when the radio has no form', () => {
    const form = document.body.appendChild(document.createElement('form'));
    const loose = addRadio(document.body, 'color', null);
    addRadio(form, 'color', form);

    expect(findRadioGroupMembers(loose)).toEqual([loose]);
  });

  it('leave out radios with the same name in another form', () => {
    const firstForm = document.body.appendChild(document.createElement('form'));
    const secondForm = document.body.appendChild(document.createElement('form'));
    const first = addRadio(firstForm, 'color', firstForm);
    addRadio(secondForm, 'color', secondForm);

    expect(findRadioGroupMembers(first)).toEqual([first]);
  });
});
